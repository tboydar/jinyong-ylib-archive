# 史料室

[閱讀茶館小史及逐段出處](https://tboydar.github.io/jinyong-ylib-archive/archive/) · [查電子報](https://tboydar.github.io/jinyong-ylib-archive/archive/letters.html) · [回館藏](../README.md)

這批公開檔案於 2026 年 12 月 25 日整理。解壓整份 GitHub 儲存庫，從根目錄的 index.html 開始即可離線翻閱。照片、導讀、題名、日期與出處都在這份儲存庫裡。外部連結只在點選之後才會開啟。

## 可帶走的資料

| 檔案 | 筆數 | 日期及用途 |
| --- | ---: | --- |
| [catalog.csv](catalog.csv) | 630 | 六類館藏的原刊期、題名、導讀、核對狀態及原目錄 |
| [home.csv](home.csv) | 901 | jinyong.ylib.com.tw 根目錄的擷取時間和回放連結 |
| [newsletters.csv](newsletters.csv) | 147 | 聯合電子報所列日期、主旨、網頁及目錄頁碼 |
| [columns.csv](columns.csv) | 921 | 電子報內曾連到茶館的題名、舊站網址及報份出處 |
| [wayback.csv.gz](wayback.csv.gz) | 157,739 | 兩站的擷取時間、原網址、檔案類型、來源摘要及回放連結。先用 gzip 解壓縮 |
| [commoncrawl.csv](commoncrawl.csv) | 40 | Common Crawl 擷取時間、來源批次、檔名及原始紀錄在檔案內的位置 |

六份表均為 UTF-8 CSV，含欄名。舊站刊期保留到來源可確認的精度，資料空白表示未知。擷取時間以 UTC 記錄。可在這個目錄執行 `shasum -a 256 -c SHA256SUMS` 確認網頁、照片和表格的完整性。

## 如何查證

1. [遠流出版沿革](https://ylib.com/club/yuanliou-4.asp)和[國資圖館刊](https://www.nlpi.edu.tw/Publications/libpub/fc93fc86-82ee-4ac2-b285-f775096e3a2e/Journal/a5e6a20a-9949-4ffb-812d-b8f3d0200668/Articles?articleId=1a3d1cc3-5e68-4902-89f1-73eac1b3b6ff)記錄開站經過。1998 年研討會可對照[總統府新聞](https://www.president.gov.tw/NEWS/5063)、[原站議程入口](https://web.archive.org/web/20001021055510/http://jinyong.ylib.com.tw/research/main.htm)和[論文集](https://www.books.com.tw/products/0010165487)。小史中的書展、閱讀器和研討會都附有各自的出處。這次用 Felo CLI v2 搜尋 12 組主題，得到 466 筆候選資料，按網址去重為 367 個。包含同名和無關結果，只引用查回來源且與茶館相關的資料。
2. 翻閱[聯合電子報第一頁](https://paper.udn.com/papers.php?pname=POJ0001)至[第十五頁](https://paper.udn.com/papers.php?pname=POJ0001&page=15)，包含[停刊公告](https://paper.udn.com/udnpaper/POJ0001/315130/web/)。整理時 146 個報份網址可讀。2010 年 2 月 25 日〈西毒、中神通再度現世？〉的原頁回傳 404，題名和網址保留在 [第八頁](https://paper.udn.com/papers.php?pname=POJ0001&page=8)及 CSV。
3. 由電子報 Big5 原頁取有題名的連結。部分連結經遠流轉址，從目標網址參數辨識原路徑，將討論版網址中的驚嘆號和小老鼠符號還原為問號和 &。同報份、同目標只取一筆，共 145 個報份、792 個不同網址。連結文字有時是欄名或活動名。以原網址完全相同為條件，比對到 477 筆。選用刊期當日或之後首次擷取的版本，僅有更早紀錄時採用最近的一筆。網址可能重複使用，對應的頁面內容仍需另行核對。
4. [Wayback Machine](https://web.archive.org/) 的 [CDX 索引](https://github.com/internetarchive/wayback/tree/master/wayback-cdx-server)分別查詢 [jinyong.ylib.com.tw](https://web.archive.org/web/*/http://jinyong.ylib.com.tw/*) 和 [jinyong.ylib.com](https://web.archive.org/web/*/http://jinyong.ylib.com/*)。HTTP 200 篩選、每頁五個索引區塊，兩站分別取得 23 及 4 個分頁。合併先前的目錄查詢，正規化預設埠，以時間和網址去重。公開清單選取已知目錄、檔案類型與討論區閱讀參數，略過會員、操作頁和未知參數，涉及 36,188 個網址及 3,757 個擷取日。來源只提供部分欄位時留空。索引可能指向錯誤頁、空白框架、遺失資源或不同版面。
5. [Common Crawl](https://index.commoncrawl.org/) 另選 2009–2010、2012 和 2017 年批次。表中的位元組位置和長度對應壓縮的 ARC 或 WARC 單筆紀錄，整個批次檔案可能很大。不同資料表之間有重疊。

## 圖片與文字

| 儲存檔 | 攝影者及原始說明頁 | 授權 |
| --- | --- | --- |
| [shelf.jpg](photos/shelf.jpg) | [Jansonygood・金庸全套](https://commons.wikimedia.org/wiki/File:金庸全套.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [portrait.jpg](photos/portrait.jpg) | [S19991002・Jin Yong, July 2007](https://commons.wikimedia.org/wiki/File:Jin_Yong,_July_2007.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [go.jpg](photos/go.jpg) | [Loawn naiaco Hoalsie・香港文化博物館金庸展廳館圍棋](https://commons.wikimedia.org/wiki/File:HKHM_沙田_Shatin_香港文化博物館_HK_Heritage_Museum_金庸展廳館_Jin_Yong_Gallery_March_2017_IX1_圍棋_GO_board_game.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

三張照片均取自 Wikimedia Commons，移除內嵌中繼資料，保留原尺寸和畫面。再利用時請保留作者與各張照片的授權資訊。照片的授權不延伸到其他檔案。首頁水墨圖為新製示意圖。文章、論壇發言、電子報內文與舊站原圖的權利屬各自權利人，公開保存以題名、出處、索引與自撰導讀為主。
