# 交通法令實戰防雷攻略｜道安講習 50 分鐘互動教材（第 2 門課）

本專案採用 **方案 B「單課輕量模組化」純前端架構**：**無需架設伺服器、不踩離線 `file://` CORS 限制**，雙擊 `index.html` 即可離線開啟上課，同時也支援直接於 GitHub Pages 線上播放；未來開第 3、第 4 門道安課程時，只需複製 `css/` 與 `js/course-engine.js`，替換 `js/course-data.js` 即可快速誕生新課程！

## 🌐 線上直接開啟（GitHub Pages）

- **🖥️ 50 分鐘互動教學網頁（首頁）**：[https://ntccar01.github.io/traffic-regulations-2026/](https://ntccar01.github.io/traffic-regulations-2026/)
- **📄 A4 單頁學員防雷口袋卡（可直接列印／存 PDF）**：[https://ntccar01.github.io/traffic-regulations-2026/交通法令_學員防雷口袋卡_A4列印版.html](https://ntccar01.github.io/traffic-regulations-2026/交通法令_學員防雷口袋卡_A4列印版.html)

## 📁 檔案結構說明

| 檔案／資料夾 | 說明 |
| :--- | :--- |
| `index.html` | 50 分鐘互動教材主頁面（支援全尺寸螢幕與延伸投影自動縮放、鍵盤 `←` / `→` 切關、`L` 切換雷射筆）。 |
| `css/course-theme.css` | 共用深色高對比投影樣式、全螢幕零捲軸自適應排版、**🎯 雷射筆**與**🔴 紅字透視**樣式。 |
| `js/course-engine.js` | 共用互動教學引擎（50 分鐘倒數計時器、14 張法規與處罰圖解、⚡ 處罰名詞 3 題盲猜、12 點記點生命條、6 大 SVG 路權判案場、10 組雙面 3D 翻牌、💰 今日省錢計數器、🎲 破冰提問）。 |
| `js/course-data.js` | ⭐ **唯一需要維護的課程資料檔**：所有法規內容、紅字標記、幽默話術與互動資料皆集中於此。 |
| `assets/` | 53 張高畫質無感壓縮 WebP 手繪圖解（總計僅約 8.68 MB）。 |
| `tools/compress_images.py` | 圖片批次無感壓縮轉 WebP Python 工具。 |
| `交通法令_學員防雷口袋卡_A4列印版.html` | A4 單頁學員隨堂講義（瀏覽器開啟按 `Ctrl+P` 即印）。 |
| `交通法令_50分鐘講師逐頁腳本.md` | 00:00–50:00 完整 5 關講師口語話術、笑點與互動操作指令。 |
