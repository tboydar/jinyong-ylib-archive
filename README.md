# 金庸茶館｜遠流舊站典藏

[開啟典藏](https://tboydar.github.io/jinyong-ylib-archive/) · [茶館小史](https://tboydar.github.io/jinyong-ylib-archive/archive/) · [電子報](https://tboydar.github.io/jinyong-ylib-archive/archive/letters.html) · [下載保存檔及查閱來源](archive/) · [Wayback Machine 的原始日曆](https://web.archive.org/web/*/http://jinyong.ylib.com.tw/)

這是一份非官方的舊站目錄。從 [遠流的紀錄](https://ylib.com/club/yuanliou-4.asp) 可以追溯到 1997 年 3 月的金庸茶館。現在可以沿著書名、人名、專欄或舊網址查找網頁，也可以從特定日子的首頁重訪當年的話題。

## 可下載的紀錄

[史料室](archive/) 保存自撰小史、三張開放授權照片和六份資料表。下載整個儲存庫後，可用瀏覽器開啟各頁的 HTML 或直接讀取 CSV。外部原站和回放連結仍需連網。

- 以兩個舊站名整理 [Wayback 擷取索引](archive/wayback.csv.gz)，共有 157,739 筆，涉及 36,188 個不同網址。另存 [Common Crawl 索引](archive/commoncrawl.csv) 40 筆。
- [聯合電子報目錄](archive/newsletters.csv) 共 147 筆，含停刊通知。[報內連結](archive/columns.csv) 共 921 筆，其中 477 筆附相同網址的快照連結。
- [六類館藏](archive/catalog.csv) 和 [歷年首頁](archive/home.csv) 分開整理。這些清單有重疊，各類數字不宜直接相加。

## 收錄方式

- 六類共 630 筆，包含 598 條不同的頁面路徑及 32 個頁內段落。分類沿用舊站名稱，編排與導讀由本站重整。
- 首頁涵蓋 1999 至 2026 年的 901 個不重複擷取時間。按 UTC 年份、月日與時間選取。不同時間可能留存同一版內容。六期另有導讀。
- 「已讀原頁」表示整理時能讀取該快照內容。「目錄紀錄」表示舊站目錄中有題名、Wayback CDX 索引中有對應網址。舊站目錄題名與內頁標題有時不同。
- 目錄刊期按舊站標註，民國年換算為西元年。擷取時間取自 Wayback Machine，兩者分開列示。
- 舊站文章與原圖請由回放連結查閱。本站沒有重刊小說、漫畫、會員名冊或論壇留言全文。部分連結可能遇到服務暫停、框架或圖片遺失。登入、發文、舊外掛和測驗後端未重建。

## 來源與核對

1. 透過 [Wayback CDX](https://web.archive.org/cdx/search/cdx?url=jinyong.ylib.com.tw/&output=json&filter=statuscode:200&fl=timestamp,original) 取得成功擷取的時間和網址。原站以 HTTP 為主，回放網站使用 HTTPS。歷年首頁依根路徑與擷取秒數去重。
2. 依 Big5 解讀存檔，在[圖書館](https://web.archive.org/web/20100209210548/http://jinyong.ylib.com.tw/lib/aboutjy.htm)、[新聞](https://web.archive.org/web/20150404074030/http://jinyong.ylib.com.tw/lib/jynews.htm)、[金迷聊聊天](https://web.archive.org/web/20020609133938/http://jinyong.ylib.com.tw/works/v1.0/works/talk/talk0824.htm)、[詩詞金庸](https://web.archive.org/web/20170130211336/http://jinyong.ylib.com.tw/works/v1.0/works/poem.htm)等目錄提取題名與站內路徑，交叉比對 CDX。只選錄有依據的條目。目錄有題名但沒有比對到單頁的項目未列入，例如茶館叢書 D4020。
3. 每筆資料可由「舊站網址」與「快照時間」回溯。從目錄彙入者另有「查看原目錄」。[館藏檔](assets/catalog.js) 只含公開索引、導讀與來源資料。630 筆不代表全站存檔總數或可完整回放的篇數。

## 開發

不需安裝依賴。從本目錄執行以下命令，開啟 <http://127.0.0.1:8080/>。驗收時也要測試專案子路徑。

```sh
node tools/check.mjs
python3 tools/check-archive.py
python3 -m http.server 8080 --bind 127.0.0.1
```

驗收包含六個分類、專欄篩選、關鍵字和網址搜尋、空結果、翻頁、鍵盤關閉詳情、六期首頁導讀及年份切換。GitHub Pages 發布來源為 main 根目錄。

題字採用 [Yuji Boku](https://fonts.google.com/specimen/Yuji+Boku) 四字子集，附 [SIL Open Font License](assets/OFL.txt)。[茶館插畫](assets/teahouse.webp) 是為這次整理新製的 AI 示意圖，沒有用作歷史證據。
