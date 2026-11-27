# LoyalKit — Vercel 正式版

一個 Vercel project 包含兩部分：
- **前端**：`index.html`、6 個 JS 檔同 `stand.webp`
- **API**：`api/` 入面嘅 Functions

前端同 API 喺同一個網域，網站掃描會自動連接，唔使填「Scan service」地址。

## 流程

1. 商戶輸入網址，`/api/scan` 讀取網站嘅 HTML 同 CSS，抽出顏色、Logo 同圖片。
2. 預覽期間，圖片經 `/api/img` 即時轉發，唔會儲存。
3. 商戶揀好圖片，剔「確認有權使用」，再撳 **Save and apply**：
   - `/api/asset` 逐張下載圖片，檢查係真圖片（PNG、JPEG、WebP、GIF、AVIF），然後存入 Vercel Blob。
   - `/api/brand` 將 4 組顏色、圖片連結同授權確認存成一個 JSON。
4. 預覽改用 Blob 嘅固定連結，原網站之後換圖都唔受影響。

## 部署步驟

1. 將呢個 `vercel/` 資料夾放上 GitHub，喺 Vercel 用 **Add New → Project** import。亦可以喺呢個資料夾行 `npx vercel deploy`。
2. 開 Blob store：**Storage → Create → Blob**，然後 **Connect to project**。Vercel 會自動加入 `BLOB_READ_WRITE_TOKEN`。
3. 建議開限流儲存：**Storage → Marketplace → Upstash Redis**，然後 Connect。冇開都用得，但限流只係每部機各自計，唔夠準。
4. 內部用：開 **Settings → Deployment Protection → Vercel Authentication**。外部商戶用：之後要另外加登入。
5. 重新 Deploy，再打開 `https://<your-app>.vercel.app/api/health`。見到 `"storage": true` 就代表成功。

## 環境變數

| 變數 | 必要 | 用途 |
|---|---|---|
| `BLOB_READ_WRITE_TOKEN` | 要 | 儲存圖片同品牌資料（Connect Blob 後自動加入） |
| `UPSTASH_REDIS_REST_URL` / `_TOKEN` | 建議 | 準確限流（Connect Upstash 後自動加入） |
| `ALLOWED_ORIGIN` | 可選 | 容許其他網域 POST，用逗號分隔 |
| `RATE_MAX` | 可選 | 每 IP 每分鐘掃描次數上限，預設 30 |
| `ASSET_RATE_MAX` | 可選 | 每 IP 每分鐘儲存圖片數上限，預設 60 |

## API

- `GET /api/health`：回傳 `{ ok, version, storage }`
- `GET /api/scan?url=`：回傳顏色、Logo 同圖片列表。CDN 會快取 10 分鐘。
- `GET /api/img?u=`：預覽用嘅圖片轉發，唔會儲存。
- `POST /api/asset`：傳入 `{ slot, site, url }` 或 `{ slot, site, dataUrl }`，回傳 `{ url }`（Blob 連結）。
- `POST /api/brand`：傳入 `{ site, siteName, colors, assets, consent }`，回傳 `{ id, url }`。

## 儲存結構（Vercel Blob）

```
brands/<網域>/assets/<slot>-<隨機碼>.webp
brands/<網域>/<id>.json      ← 4 組顏色 + 圖片連結 + 授權確認
```

`colors` 格式跟 backend 規格一樣：

```json
{
  "brand": { "bg": "#D12420", "on": "#FFFFFF" },
  "accent": { "bg": "#512C1F", "on": "#F6F0EC" },
  "content": null,
  "home_header": null
}
```

`null` 代表未設定，App 用預設值。

## 限制

- **SVG：**SVG logo 唔會儲存，因為有安全風險。冇 PNG logo 嘅話，可以叫商戶自己上載。
- **JavaScript 網站：**要等 JavaScript 載入先有圖嘅網站（React、部分 Shopify 主題），會搵唔到圖。
- **上載大小：**每次上載唔可以大過 4.5MB。用戶自己上載嘅圖，前端會先縮細到最長邊 1600px。
- **公開連結：**Blob 連結係公開嘅，靠隨機碼避免俾人估到。

## 更新前端

前端由 Claude 輸出，直接用新版 zip 入面嘅 `index.html`、`*.js` 同 `stand.webp` 覆蓋舊檔就得，`api/`、`package.json` 同 `vercel.json` 唔使改。
