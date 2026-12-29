# Log Solution 雙語手冊驗證 · 2026-12-29

[開啟繁中版](../../Manual/index.html) · [英文版](../../Manual/index-en.html) · [截圖來源與校驗碼](../../Manual/Photo/generated/manifest.json)

## 桌面擷取

- 以 GitHub 44fccc7 的 App（擷取時 HEAD 200f238）、Python 3.12.10、Tk 8.6，在 macOS Aqua 擷取實際 Tk 視窗。擷取時工作樹有文件變動。核對 manifest 中所有來源檔 SHA-256 均一致。
- [主畫面](evidence/2026-12-29/home.log)、[設定](evidence/2026-12-29/settings.log)、[通知與恢復](evidence/2026-12-29/recovery.log)、[衝突與整輪警報](evidence/2026-12-29/review.log)、[歷史與診斷](evidence/2026-12-29/history.log) 五項桌面測試通過。
- [準備與監控](evidence/2026-12-29/li1.log)及[人工停止](evidence/2026-12-29/li2.log)兩項 smoke 完成。較早一次 LI2 在裁決後的人工停止標記檢查失敗，完整重跑七個情境後通過，同步遠端 PR #148–150 後再完整重拍七個情境，全部通過，採用最後一次輸出。
- 主畫面樣本 752 × 1612 像素。圖 2a、3 在受控情境中已顯示監控狀態，底部仍為 Preparing。手冊已註明此差異。擷取範圍是 App 視窗內容，實體 KVM、現場 DFU 與原生選擇器另待實機驗收。

## 離線閱讀與交付

- [Chrome 驗證結果](evidence/2026-12-29/browser.json)涵蓋中英文各 15 章、23 張圖，1440 與 390 px 無橫向溢出。圖片解碼、放大及 Escape、拒絕剪貼簿時選取文字、手機導覽、列印樣式、跨語言章節定位、停用 JavaScript 均通過。
- 兩版共引用全部 33 張產圖，包含雙語各 12 張及英文輪次 9 張。每版另有 2 張舊產線照片。打包腳本驗證相對路徑、章節順序、圖片 SHA-256、ZIP CRC 及 41 個檔案內容。
