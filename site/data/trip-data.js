window.TRIP_DATA = {
meta: {
title: "沖繩家族旅遊",
subtitle: "領隊版 PWA",
dates: "2026-12-17/2026-12-22",
timezone: "Asia/Tokyo",
sourceFile: "沖繩家族旅遊_領隊版_v16.pdf",
importedSource: "沖繩家族旅遊_領隊版_v16.pdf（2026-09-28 核對版）",
sourceSha256: "7d98924c60db129a6ba82b338c09fe21979486cd94f48160e9cfc53d948d7cfd",
importedAt: "2026-09-28T00:00:00+09:00",
note: "行程、餐廳與附錄以本頁為主；航班、景點營業時間請依官方最新資訊。"
},
map: {
provider: "Leaflet + OpenStreetMap",
tileUrl: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
coordinateSource: "OpenStreetMap Nominatim／OSM 圖徵固定錨點",
coordinateCheckedAt: "2026-08-27",
coordinateNote: "座標已寫入資料；導航請以 Google Maps 現場為準。"
},
lodging: {
alaMahaina: {
name: "阿拉馬海納",
english: "Ala MAHAINA CONDO HOTEL",
address: "〒905-0205 沖繩縣國頭郡本部町山川 1421-1",
phone: "+81-980-51-7800",
map: { query: "Ala MAHAINA CONDO HOTEL, Okinawa Motobu Yamagawa 1421-1"},
website: "https://www.ala-mahaina.com/en/",
source: "v16 手冊",
parking: "410 台・屋外・1 泊 1 台 1,000 円（上限 2,000 円）・不可預約",
bath: "11F 展望大浴場（男女分開、全裸入浴，非泳衣 spa）6:00–10:00、16:00–24:00。勿穿室內服／睡衣前往；費用與兒童規定官網未載，入住時確認。2F 室外泳池冬季不開放（2026 年 4/1–10/31）。",
note: "Day 1-2 住宿基地。"
},
lagent: {
name: "La'gent Hotel Okinawa Chatan（北谷柔婕閣）",
english: "La'gent Hotel Okinawa Chatan",
address: "〒904-0115 沖繩縣中頭郡北谷町美浜 25-3",
phone: "+81-98-926-0210",
email: "okinawa-chatan@lagent.jp",
map: { query: "La'gent Hotel Okinawa Chatan, Okinawa Chatan Mihama 25-3"},
website: "https://lagent.jp/chatan/contact",
source: "v16 手冊",
note: "Day 3 住宿；已訂 3 間房、8 位，現場支付 ¥43,596。",
parking: "72 格・550 円／晚（官網 FAQ 另載 500 円，入住時確認）・先到先得。",
},
nestNishi: {
name: "Nest Hotel 那覇西（那霸西 Nest 飯店）",
english: "Nest Hotel Naha Nishi",
address: "〒900-0036 沖繩縣那霸市西 1-20-19",
phone: "+81-98-988-9696",
map: { query: "ネストホテル那覇西, 沖縄県那覇市西1丁目20-19"},
website: "https://www.nesthotel.co.jp/",
source: "使用者訂房截圖＋JAL/ANA 飯店資料",
parking: "40 台・機械式立體・1,500 円／晚・先到先得（不可預約）；車高上限 1.5m。",
note: "Day 0 A 隊住宿；好萊塢雙床房 1 間（2 大人＋1 兒童 9 歲・不含餐）；Check-in 15:00、Check-out 11:00；旭橋站步行約 5 分。"
},
anteroom: {
name: "HOTEL ANTEROOM NAHA",
english: "HOTEL ANTEROOM NAHA",
address: "〒900-0016 沖繩縣那霸市前島 3-27-11",
phone: "+81-98-860-5151",
email: "info@anteroom-naha.com",
map: { query: "HOTEL ANTEROOM NAHA, 沖縄県那覇市前島3丁目27番地11"},
website: "https://www.uds-hotels.com/anteroom/naha/",
source: "v16 手冊",
parking: "52 格・1,500 円／晚・先到先得。",
note: "Day 4 住宿；已訂 3 間房；Check-in 15:00、Check-out 11:00。"
},
home: {
name: "溫暖的家",
english: "Home Sweet Home",
address: "台灣・自家",
note: "Day5 還車返台，今晚睡自己家。",
source: "行程安排"
}
},
days: [
{
id: "day0",
label: "Day 0",
date: "2026-12-17",
dateLabel: "12/17 Thu",
title: "前鋒隊抵達那霸",
intro: "A 隊搭乘樂桃 MM930，18:20 自桃園起飛、20:50 抵達那霸；完成入境與領行李後，入住那覇西的 Nest Hotel 那覇西（旭橋站步行約 5 分）。",
mode: "arrival",
lodgingKey: "nestNishi",
weather: { label: "那霸市區／旭橋", lat: 26.212445, lng: 127.6713381},
schedule: [
{ time: "18:20", title: "A 隊：樂桃 MM930 桃園起飛", detail: "12/17 樂桃 MM930，桃園 18:20 起飛。", tag: "A 隊／航班", type: "source"},
{ time: "20:50", title: "MM930 抵達那霸", detail: "A 隊抵達後完成入境、領行李；今晚不取租車。B 隊 BR112 於 12/18 06:55–09:15 抵達。", tag: "A 隊／抵達", type: "source"},
{ time: "抵達後", title: "入住 Nest Hotel 那覇西", detail: "那霸市西 1-20-19；Yui Rail 旭橋站步行約 5 分（機場搭單軌 5 站約 11 分／¥290），或計程車約 10–13 分。", tag: "A 隊／住宿", type: "source"}
],
route: {
source: "v16 路線：那霸機場 → 那覇西住宿（Yui Rail 至旭橋約 11 分＋步行約 5 分，或計程車約 10–13 分）",
routeType: "mixed",
navigationMode: "driving",
stops: [
{ id: "airport", label: "那霸機場國內線航廈", query: "那覇空港 国内線旅客ターミナル", lat: 26.2062776, lng: 127.6508031, mapcode: "33 123 249*76"},
{ id: "nest-nishi", label: "Nest Hotel 那覇西", query: "Nest Hotel Naha Nishi, 沖縄県那覇市西1-20-19", lat: 26.212445, lng: 127.6713381, mapcode: "33 155 023*72"}
],
legs: [
{ id: "L1", name: "那霸機場 → Nest Hotel 那覇西", from: "那霸機場", to: "Nest Hotel 那覇西", stopIds: ["airport", "nest-nishi"], distanceKm: null, minutes: "15-20", roads: "Yui Rail＋步行／計程車", openLabel: "開啟 Google Maps 路線參考", note: "今晚尚未取租車；單軌至旭橋站後步行前往飯店，地圖線為方向示意。"}
]
},
},
{
id: "day1",
label: "Day 1",
date: "2026-12-18",
dateLabel: "12/18 Fri",
title: "抵達、取車、北上入住",
intro: "全程最長的一天：入境、取車後北上，重點是日落前抵達北部。許田後直達阿拉馬海納。",
mode: "driving",
lodgingKey: "alaMahaina",
weather: { label: "本部町（住宿基地）", lat: 26.6826085, lng: 127.8834902},
schedule: [
{ time: "06:55-09:15", title: "B 隊：BR112 抵達那霸", detail: "長榮 BR112：桃園 T2 起飛 → 那霸 T1 抵達。", tag: "航班", type: "source"},
{ time: "09:00", title: "A 隊退房", detail: "09:15 自旭橋駅搭單軌（5 站約 11 分／¥290）往那霸機場。", tag: "A 隊", type: "source"},
{ time: "09:15-10:20", title: "入境、全隊會合", detail: "國際線到達大廳會合；保留排隊緩衝。", tag: "集合", type: "source"},
{ time: "10:20-11:40", title: "接駁前往 OTS 豐崎租車", detail: "接駁約 15–20 分；兩台車分別辦手續（OTS1504557／OTS1501685），駕駛出示護照＋台灣駕照正本＋日文譯本；全程錄影車況。文件放同一文件袋，QR 碼截圖各自存好。", tag: "租車", type: "source", image: { src: "./images/ots-pickup-guide.jpg", caption: "那霸機場 → OTS 豐崎圖解：1F 4 號出口過馬路到租車接駁區，找 10-A（R-10）站牌搭免費接駁車（車程約 15–20 分）" }},
{ time: "12:00-13:30", title: "瀨長島午餐", detail: "SEE THE SEA（免預約）＞ A Happy Pancake（不接受訂位，現場排隊）＞ POSILLIPO。推車：無電梯、坡道只在一側，先定午餐樓層只走該層。", tag: "午餐", type: "conditional"},
{ time: "13:40-14:10", title: "業務超市小祿店（可跳過）", detail: "09:30–20:00；行程緊可直接跳過。若 13:30 離開瀨長島已 delay 30 分鐘以上，直接跳過，保證 18:30 前到飯店。", tag: "彈性停靠", type: "conditional"},
{ time: "15:10-15:50", title: "萬座毛（優先保留）", detail: "設施 08:00–19:00、觀覽區至日落；每人 ¥100，學齡前免費。推車：無障礙遊歩道約 10 分，強風不建議推車去。", tag: "主要景點", type: "source"},
{ time: "16:30-17:30", title: "許田休息站", detail: "通常 08:30–19:00；買土產、水果、美麗海優惠票（成人 ¥2,000／小中學生 ¥650，特產物賣場櫃檯、僅現金）。", tag: "休息／採買", type: "source", infoPanel: {
buttonLabel: "門票販售資訊",
title: "許田休息站門票販售（只收現金）",
intro: "2026/12/12 網友現場貼圖回報",
sections: [
{ heading: "1. 美麗海水族館", lines: ["大人 ¥2,180 → ¥2,000", "中人（高中生）¥1,440 → ¥1,300", "小人（小・中學生）¥710 → ¥650", "6歲未滿（未就學兒）免費"]},
{ heading: "2. 沖繩水果樂園 OKINAWA Fruit Land", lines: ["大人 ¥1,200 → ¥1,080", "小人（4歲～小學生）¥600 → ¥540", "3歲以下免費"]},
{ heading: "3. Bios之丘", lines: ["大人（中學生以上）¥2,200 → ¥1,800", "小人（4歲～小學生）¥1,100 → ¥900", "3歲以下免費"]},
{ heading: "4. 琉球村", lines: ["大人（16歲以上）¥2,000 → ¥1,500", "小人（6～15歲）¥800 → ¥600", "5歲以下免費"]},
{ heading: "5. 沖繩世界 Okinawa World", lines: ["大人 ¥2,000 → ¥1,900", "小人（4～14歲）¥1,000 → ¥950", "3歲以下免費"]},
{ heading: "6. 世界遺產 今歸仁城跡", lines: ["大人（大學生以上）¥1,000 → ¥800", "小人（中學生～高中生）¥500 → ¥400", "小學生以下免費"]},
{ heading: "7. DINO恐龍PARK 山原亞熱帶之森", lines: ["大人 ¥1,000 → ¥800", "小人（4～15歲）¥600 → ¥500", "3歲以下免費"]},
{ heading: "8. 部瀨名海中公園", lines: ["・海中展望台：大人 ¥1,050 → ¥840／小人（4歲～中學生）¥530 → ¥420", "・玻璃船：大人 ¥1,560 → ¥1,250／小人 ¥780 → ¥620", "・套票（玻璃船＋海中展望台）：大人 ¥2,100 → ¥1,700／小人 ¥1,050 → ¥840", "3歲以下免費"]},
{ heading: "9. Neo Park 沖繩（附輕便鐵道）", lines: ["大人 ¥2,600 → ¥1,800", "小人（4歲～小學生）¥1,600 → ¥1,000", "年票：大人 ¥2,500／小人 ¥1,500", "3歲以下免費"]},
{ heading: "10. 名護鳳梨園", lines: ["大人（高中生以上）¥1,500", "小人（4～15歲）¥800", "3歲以下免費"]},
{ heading: "11. 古宇利海洋塔", lines: ["大人（高中生以上）¥1,000", "小人（6～15歲）¥500", "5歲以下免費"]},
{ heading: "美麗海水族館＋從20個設施中選4個", lines: ["大人（18歲以上）¥5,900／高中生 ¥5,100／兒童（6歲～中學生）¥2,700"]},
{ heading: "從18個設施中選3個", lines: ["大人（18歲以上）¥3,800／高中生 ¥3,300／兒童（6歲～中學生）¥2,000"]}
],
note: "注意事項：門票只收現金；各設施營業狀況請自行確認；美麗海水族館、DINO恐龍PARK、美麗海Tokutoku 5 Pass、沖繩Tokutoku 3 Pass 等票券依規定不可退換。"
}},
{ time: "17:55-18:00", title: "抵達阿拉馬海納，check in", detail: "1421-1 Yamagawa, Motobu；許田直達約 25 分。", tag: "住宿", type: "source"},
{ time: "19:30-21:00", title: "晚餐（若許田未用餐）", detail: "以海邦丸、world kitchen 兩間為主，皆在 Hanasaki Marche 內、步行可達。海邦丸晚餐不接受訂位，現場排隊請提早到，素食靠客製；world kitchen 11:00–20:30（L.O.），無官方素食標示。", tag: "晚餐", type: "conditional"}
],
route: {
source: "v16 路線：OTS 豐崎 → 瀨長島 → 業務超市 → 萬座毛 → 許田 → 阿拉馬海納",
stops: [
{ id: "ots", label: "OTS 豐崎", query: "OTSレンタカー 豊崎営業所 沖縄", lat: 26.1588693, lng: 127.6544462, mapcode: "232 543 532*73"},
{ id: "umikaji", label: "瀨長島ウミカジテラス", query: "瀬長島ウミカジテラス 沖縄", lat: 26.1763883, lng: 127.6404055, mapcode: "33 002 486*08"},
{ id: "gyomu", label: "業務超市小祿店", query: "業務スーパー 小禄店 沖縄県那覇市具志875", lat: 26.179921, lng: 127.6540684, mapcode: "33 033 111*85"},
{ id: "manzamo", label: "萬座毛", query: "万座毛 沖縄", lat: 26.5050087, lng: 127.8502564, mapcode: "206 282 820*23"},
{ id: "kyoda", label: "許田休息站", query: "道の駅許田 やんばる物産センター 沖縄", lat: 26.5521328, lng: 127.9695154, mapcode: "206 476 672*81"},
{ id: "ala", label: "阿拉馬海納", query: "Ala MAHAINA CONDO HOTEL 沖縄", lat: 26.6826085, lng: 127.8834902, mapcode: "553 046 398*80"}
],
legs: [
{ id: "L1", name: "OTS 豐崎 → 瀨長島", stopIds: ["ots", "umikaji"], distanceKm: null, minutes: "7", roads: "縣道249 → 國道331 → 瀨長島海中道路", note: "取車後前往瀨長島。"},
{ id: "L2", name: "瀨長島 → 業務超市小祿店", stopIds: ["umikaji", "gyomu"], distanceKm: null, minutes: "約 10", roads: "同區彈性繞行", note: "已 delay 45 分鐘以上就跳過此站。"},
{ id: "L3", name: "業務超市小祿店 → 萬座毛", stopIds: ["gyomu", "manzamo"], distanceKm: null, minutes: "61", roads: "國道331 → E58 沖繩自動車道 → 國道58", note: "萬座毛優先保留。"},
{ id: "L4", name: "萬座毛 → 許田休息站", stopIds: ["manzamo", "kyoda"], distanceKm: null, minutes: "38", roads: "國道58", note: "買土產、水果與水族館優惠票。"},
{ id: "L5", name: "許田 → 阿拉馬海納", stopIds: ["kyoda", "ala"], distanceKm: null, minutes: "25", roads: "國道58 → 449 → 縣道114", note: "許田後直達；以 17:55–18:00 入住為目標。"}
]
},
},
{
id: "day2",
label: "Day 2",
date: "2026-12-19",
dateLabel: "12/19 Sat",
title: "美麗海水族館＋古宇利島",
intro: "上午走完水族館主線，下午去古宇利島，避免當日折返。",
mode: "driving",
lodgingKey: "alaMahaina",
weather: { label: "本部町／古宇利島", lat: 26.6826085, lng: 127.8834902},
schedule: [
{ time: "07:30", title: "飯店早餐", detail: "確認票券、兒童用品與雨具。", tag: "集合", type: "source"},
{ time: "08:15", title: "抵達停車場、整理嬰兒車", detail: "從 4F 入口準備第一場入館。P7 到館約 5 分無遮蔽，雨天用推車雨罩；館內電梯坡道。", tag: "水族館", type: "source"},
{ time: "08:30", title: "美麗海水族館開館入場", detail: "通常期 08:30–18:30；4F→3F→2F 走主線。", tag: "水族館", type: "source"},
{ time: "08:30-09:20", title: "Ocean Blue 水槽旁付費席（S）", detail: "現場先到先得；S 席每 50 分鐘 1,000 日圓，派 2 位代表抽取。", tag: "S／先到先得", type: "conditional"},
{ time: "09:30", title: "黑潮之海給餌解說（S）", detail: "官方每日 09:30；可看鬼蝠魟與鯨鯊。", tag: "S／節目", type: "source"},
{ time: "10:00", title: "海豚餵食體驗（S）", detail: "每組 ¥1,000（僅信用卡／PayPay），各場 30 分前 QR 取整理券；其他場次 13:30／15:30（11:00 已休止）。", tag: "S／名額有限", type: "conditional"},
{ time: "10:30-10:45", title: "Oki-chan 海豚秀（S）", detail: "約 10–15 分鐘；其他場次 11:30／13:00／15:00／17:00。", tag: "S／節目", type: "source"},
{ time: "11:00-11:20", title: "海龜餵食（A）", detail: "11:00–12:00 或 14:00–15:00，現場先到先得。", tag: "A／先到先得", type: "conditional"},
{ time: "11:20-11:50", title: "海龜館、海牛館", detail: "依現場動線完成親子主線。", tag: "水族館", type: "source"},
{ time: "11:50-12:20", title: "核心展區快逛", detail: "保留給孩子與拍照；不安排館內完整午餐。", tag: "主線", type: "source"},
{ time: "12:20-12:35", title: "黑潮之海最後巡覽", detail: "完成最後拍照與出口前確認。", tag: "水族館", type: "source"},
{ time: "12:35-13:00", title: "離館緩衝，13:00 準時出發", detail: "不二次入館；午餐到古宇利島處理。", tag: "硬時間點", type: "source"},
{ time: "13:00-13:40", title: "開車前往古宇利島", detail: "車程約 30–40 分。", tag: "自駕", type: "source"},
{ time: "順路", title: "副標示｜Crazy Garlic Shrimp 8（葷食者可選）", detail: "本部町谷茶 29-70（水納島渡船場對面餐車）；090-5220-2021；8:00–16:00、不定休；Google ★4.9。美麗海南下順路約 10 分、幾乎不繞路，外帶為主、停車約 10 台。僅 13:00 準時離館才停 10–15 分；延誤或排隊直接跳過，不壓縮 L LOTA（L.O. 14:30）。蒜蝦含五辛，非素食選項。", tag: "副標示／不影響主行程", type: "note" },
{ time: "13:40-15:00", title: "古宇利島午餐 L LOTA（全員）", detail: "全員一起用餐，不分組。L LOTA 為首選，僅列參考、先不預定；Earthful Burger 備援（離島後約 10 分，僅土日營業）。餐後順遊旁邊的モリンガの木（cafe＆shop），15:00 出發。", tag: "午餐", type: "conditional" },
{ time: "備選", title: "副標示｜KOURI SHRIMP（葷食者可選）", detail: "今帰仁村古宇利 314，距 L LOTA 約 200 公尺；0980-56-1242；11:00–16:00（內用至 15:00，之後僅外帶）、不定休。座位不接受預約、常排隊；要吃先用官方 App 行動點餐選取餐時間，不現場排隊，以免撞 15:05 海洋塔。蒜蝦含五辛，非素食選項。", tag: "副標示／不影響主行程", type: "note" },
{ time: "15:05-16:40", title: "古宇利海洋塔（全員）", detail: "全員登塔看景，停第 1 駐車場；門票已購妥（6 大 1 小，3 歲免費）。推車：自動カート來回各摺車一次，塔內 1–3 樓展開搭電梯；屋上只有樓梯，雨天放棄屋上。16:40 離開。", tag: "主要景點", type: "source" },
{ time: "16:40-17:30", title: "繞島一圈、返回飯店", detail: "環古宇利島一圈後經古宇利大橋返回本部，17:30 抵達阿拉馬海納；稍作休息後 18:00 超市採買晚餐（回程順路也可先買）。", tag: "返程", type: "source" },
{ time: "18:00", title: "晚餐：超市採買（主方案）", detail: "サンエーV21もとぶ食品館（本部町谷茶 29-62，9:00–23:00，距飯店車程約 8 分）採買便當熟食回飯店；かねひで もとぶ美ら海市場（7:00–23:00）備選。嚴格素食先看成分標示。TO-PU（僅收現金）、涮涮鍋僅列參考，皆未預定。", tag: "晚餐", type: "conditional"}
],
route: {
source: "v16 路線：阿拉馬海納 → 美麗海 → 古宇利島（L LOTA → モリンガの木 → 海洋塔）→ 阿拉馬海納",
stops: [
{ id: "ala", label: "阿拉馬海納", query: "Ala MAHAINA CONDO HOTEL 沖縄", lat: 26.6826085, lng: 127.8834902, mapcode: "553 046 398*80"},
{ id: "churaumi", label: "海洋博公園／美麗海水族館", query: "沖縄美ら海水族館", lat: 26.6943689, lng: 127.8780380, mapcode: "553 075 592*44"},
{ id: "llota", label: "L LOTA 餐廳", query: "Restaurant L LOTA 古宇利島", lat: 26.6982301, lng: 128.0206417, mapcode: "485 692 322*77" },
{ id: "moringa", label: "モリンガの木", query: "モリンガの木 古宇利島", lat: 26.6976479, lng: 128.0193877, mapcode: "485 692 226*71" },
{ id: "kouri-tower", label: "古宇利海洋塔", query: "古宇利オーシャンタワー", lat: 26.6995805, lng: 128.0241140, mapcode: "485 693 423*71" },
{ id: "ala-return", label: "回本部住宿", query: "Ala MAHAINA CONDO HOTEL 沖縄", lat: 26.6826085, lng: 127.8834902, mapcode: "553 046 398*80"}
],
legs: [
{ id: "L1", name: "阿拉馬海納 → 海洋博公園", stopIds: ["ala", "churaumi"], distanceKm: null, minutes: null, roads: "縣道114號", note: "早上短程前往水族館。"},
{ id: "L2", name: "美麗海 → 古宇利島 L LOTA", stopIds: ["churaumi", "llota"], distanceKm: null, minutes: "30-40", roads: "縣道114 → 505 → 248 → 110 → 247號", note: "車程 30–40 分。"},
{ id: "L3", name: "L LOTA → モリンガの木", stopIds: ["llota", "moringa"], distanceKm: null, minutes: "約 5", roads: "古宇利島內", note: "島內短程；餐後順遊。"},
{ id: "L4", name: "モリンガの木 → 古宇利海洋塔", stopIds: ["moringa", "kouri-tower"], distanceKm: null, minutes: "約 5", roads: "古宇利島內", note: "前往海洋塔第 1 駐車場。"},
{ id: "L5", name: "古宇利海洋塔 → 回本部", stopIds: ["kouri-tower", "ala-return"], distanceKm: null, minutes: "約 50", roads: "古宇利大橋 → 返程原路", note: "16:40–17:00 繞島一圈，17:00–17:30 返回本部。"}
]
}
},
{
id: "day3",
label: "Day 3",
date: "2026-12-20",
dateLabel: "12/20 Sun",
title: "兩隊平行行程：名護與美國村",
intro: "A 隊 3 人：飯店慢活 → 漫畫倉庫名護店 → 藏壽司沖縄名護店 → 永旺名護店＋MEGA 唐吉訶德名護店 → 晴雨二選一 → La'gent → 美國村。B 隊 5 人：熱帶夢幻中心・海牛館・海龜館 → Birthday → 藏壽司沖縄名護店 → 名護鳳梨園 → 21 世紀之森公園 → 美國村。兩隊中午在藏壽司同店會合，A 隊 18:20 抵達美國村後與 B 隊會合；20:30 在 La'gent 集合（最後點名；3 間房、8 位，現場支付）。",
mode: "driving",
lodgingKey: "lagent",
weather: { label: "北谷町（住宿基地）", lat: 26.3210666, lng: 127.7552524},
scheduleGroups: [
{ id: "a", label: "A 隊", title: "3 人｜飯店慢活・名護購物・晴雨二選一", summary: "阿拉馬海納早餐・Spa＋Sky Lounge → 漫畫倉庫名護店 → 藏壽司沖縄名護店 → 永旺名護店＋MEGA 唐吉訶德名護店 → 晴雨二選一 → La'gent → 美國村逛街＋晚餐"},
{ id: "b", label: "B 隊", title: "5 人｜夢幻中心・海牛海龜・鳳梨園・美國村", summary: "阿拉馬海納 → 熱帶夢幻中心・海牛館・海龜館 → Birthday 名護店 → 藏壽司沖縄名護店 → 名護鳳梨園 → 21 世紀之森公園 → 美國村"},
{ id: "common", label: "集合", title: "20:30 La'gent", summary: ""}
],
schedule: [
{ group: "a", time: "07:30-08:30", title: "A 隊：飯店早餐", detail: "阿拉馬海納度假村 アラマハイナ コンドホテル。", tag: "A 隊／早餐", type: "source"},
{ group: "a", time: "09:00-10:30", title: "A 隊：飯店 Spa＋Sky Lounge", detail: "在飯店內。Spa 為 11F 展望大浴場，10:00 關。", tag: "A 隊", type: "source"},
{ group: "a", time: "11:40-12:40", title: "A 隊：漫畫倉庫 マンガ倉庫 名護店", detail: "停留 1 小時。", tag: "A 隊", type: "source", travelBefore: "🚗 11:00 上車・車程約 40 分", mapcodes: [{ label: "漫畫倉庫 マンガ倉庫 名護店", code: "206 686 470*00"}]},
{ group: "a", time: "12:50-13:55", title: "A 隊：藏壽司 くら寿司 沖縄名護店", detail: "停留 1 小時；已訂位 3 人，預約編號 263，13:00；到店在受付機選「予約あり」以編號報到。與 B 隊同店會合。", tag: "A 隊／午餐", type: "source", travelBefore: "🚗 12:40 離開・車程約 10 分", mapcodes: [{ label: "藏壽司 くら寿司 沖縄名護店", code: "206 688 504*54"}]},
{ group: "a", time: "14:00-15:30", title: "A 隊：永旺 イオン名護店＋MEGA 唐吉訶德 ドン・キホーテ 名護店", detail: "停留 1 小時 30 分。", tag: "A 隊／購物", type: "source", travelBefore: "🚗 13:55 離開・車程約 5 分", mapcodes: [{ label: "永旺 イオン名護店", code: "206 688 609*01"}, { label: "MEGA 唐吉訶德 ドン・キホーテ 名護店", code: "206 688 366*42"}]},
{ group: "a", time: "16:20-17:00", title: "A 隊：晴雨二選一", detail: "依當時天氣擇一。", tag: "A 隊／晴雨二選一", type: "conditional", travelBefore: "🚗 15:30 離開・車程約 50 分", branches: [
{ kind: "sun", label: "晴天", place: "Panza Okinawa Zipline PANZA沖縄", detail: "滑索＋燈塔", stay: "停留 40 分", mapcodes: [{ label: "Panza Okinawa Zipline PANZA沖縄", code: "206 127 804*05"}]},
{ kind: "rain", label: "雨天", place: "鐘乳洞 CAVE OKINAWA", detail: "", stay: "停留 40 分", mapcodes: [{ label: "鐘乳洞 CAVE OKINAWA", code: "33 892 880*75"}]}
]},
{ group: "a", time: "17:40-18:10", title: "A 隊：沖繩北谷柔婕閣酒店與旅舍 ラ・ジェント・ホテル（La'gent）", detail: "停留 30 分。", tag: "A 隊／住宿", type: "source", travelBefore: "🚗 17:00 離開・車程約 40 分", mapcodes: [{ label: "沖繩北谷柔婕閣酒店與旅舍 ラ・ジェント・ホテル（La'gent）", code: "33 555 055*16"}]},
{ group: "a", time: "18:20", title: "A 隊：美國村 美浜タウンリゾート・アメリカンビレッジ", detail: "逛街＋晚餐；抵達後與 B 隊會合。", tag: "A 隊／晚餐", type: "source", travelBefore: "🚶 18:10 離開・走路 8–10 分", mapcodes: [{ label: "美國村 美浜タウンリゾート・アメリカンビレッジ", code: "33 525 381*35"}]},
{ group: "b", time: "07:40", title: "B 隊：早餐、行李放大廳", detail: "B 隊 5 人 → 熱帶夢幻中心・海牛館・海龜館 → Birthday → 鳳梨園 → 美國村。", tag: "B 隊", type: "source"},
{ group: "b", time: "09:00-10:00", title: "B 隊：熱帶夢幻中心（60 分鐘）", detail: "海洋博公園內；8:30–17:30；大人 ¥760／中學生以下免費，只收現金。P8 夢幻中心前停車免費；溫室為主、半室內，停車場到入口與部分銜接仍可能淋雨，傘與推車雨罩備齊，入園先問避中庭路線。推車、電梯可。", tag: "B 隊", type: "source", mapcodes: [{ label: "熱帶夢幻中心", code: "553 075 320*07"}]},
{ group: "b", time: "10:00-10:10", title: "B 隊：開車換停車場 P8 → P7", detail: "P7 北ゲート立體停車場，免費、海牛館與海龜館最寄り。", tag: "B 隊／自駕", type: "source", mapcodes: [{ label: "海洋博公園 P7 北ゲート駐車場", code: "553 075 592*44"}]},
{ group: "b", time: "10:10-10:55", title: "B 隊：海牛館＋海龜館（45 分鐘）", detail: "海牛約 20 分、海龜約 25 分；兩館 8:30–17:30、觀覽無料，相鄰。地階觀覽室室內；海龜水上區戶外，雨大略過。提醒：P7 與兩館間為戶外步行，來回步行會吃掉部分 45 分鐘，雨大或推車慢就縮短參觀，不延誤 11:00 出發。", tag: "B 隊", type: "source"},
{ group: "b", time: "10:55-11:00", title: "B 隊：走到停車場、上車", detail: "11:00 出發去 Birthday 名護店。", tag: "B 隊", type: "source"},
{ group: "b", time: "11:00出發-12:45", title: "B 隊：Birthday 名護店", detail: "11:00 自 P7 出發前往，12:45 離開。しまむら集團童裝店（Pocket Plaza 名護內）；10:00–20:00；電話 0980-50-9267。時間被壓縮時最低保留約 40 分鐘。", tag: "B 隊", type: "source"},
{ group: "b", time: "13:00-13:50", title: "B 隊午餐：藏壽司 沖縄名護店", detail: "The Forest Mall Nago；11:00–23:00；一盤 ¥115 起；停車 254 台。已訂位共 5 人：預約編號 261（3 人）＋262（追加 2 人），入場時段皆 13:00–13:10；到店在受付機選「予約あり」以編號分別報到（兩筆為分開桌席）。A 隊同店會合。備案：AEON 名護。", tag: "B 隊", type: "conditional"},
{ group: "b", time: "14:00-15:00", title: "B 隊：名護鳳梨園", detail: "B 隊 5 人：大人都有樂享周遊券，用一格兌換入園（鳳梨號含在入園內），3 歲免費；10:00–18:00（最後入園 17:30）；大人 ¥1,500／4–15 歲 ¥800／3 歲免費；停車免費（約 200 台）。鳳梨車＋園區散步＋賣店；延誤時可 14:50 提前離開（先壓鳳梨園，13:00 午餐與 15:50 離開公園不動）。下午提醒：12–18 時預報仍有雨，雨明顯轉小才進；推車可帶入、乘物仍運行（強風可能停），乘車抱小孩、精簡花園段。下雨仍大／強雨／停駛就跳過，拉長星巴克室內休息。", tag: "B 隊", type: "source"},
{ group: "b", time: "15:10", title: "B 隊出發前往 21 世紀之森公園", detail: "鳳梨園 → 公園車程約 10 分鐘，約 15:20 抵達星巴克喝咖啡休息。", tag: "B 隊", type: "source"},
{ group: "b", time: "15:20", title: "B 隊：星巴克咖啡（21 世紀之森公園 Akemio Terrace 店）", detail: "名護市宮里 2-2 海の棟 2；07:30–21:00；0980-43-0762。室內喝咖啡休息，不玩遊樂器具；15:50 出發往美國村。同園區國道 58 沿い森の棟（與星巴克海の棟不同棟）YUM GELATO あけみおてらす店 11:00–18:00；12/18–20 開幕活動義式冰淇淋與飲料特價，每日先到 100 名送花束禮物，12/20 最後一天。雨天只擇一棟，不跑兩棟；15:20 抵達贈品可能已送完，順路才看，不延誤 15:50 出發。", tag: "休息", type: "source"},
{ group: "b", time: "15:50", title: "B 隊前往美國村（最晚離開公園）", detail: "15:50 為硬出發線：公園週末下午出場往國道 58 有壅塞紀錄。車程約 50 分鐘，預估 16:40 抵達美國村。", tag: "自駕", type: "source"},
{ group: "b", time: "17:00", title: "B 隊：美國村 American Village 逛街", detail: "依現場人流與停車狀況調整。推車走主要通路，北風時縮短海側。", tag: "景點", type: "source"},
{ group: "b", time: "17:30", title: "B 隊：海邊日落＋12 月聖誕點燈", detail: "美國村點燈 2026/11/20–2027/03/15，每日 17:00–24:00。北谷每週六 20:00 花火，Day3（週日）看不到。", tag: "景點", type: "source"},
{ group: "b", time: "18:30", title: "B 隊：美國村晚餐＋自由逛街", detail: "Bollywood Dreams 首選（僅列參考、未預定）；Esparza's、The Calif Kitchen 備援。", tag: "晚餐", type: "conditional"},
{ group: "common", time: "20:30", title: "兩隊在 La'gent Hotel Okinawa Chatan 集合", detail: "兩隊晚間行程後在飯店集合（最後點名）；已訂 3 間房、8 位，現場支付。", tag: "集合／住宿", type: "source"}
],
route: {
source: "地圖與路段僅 B 隊 5 人：本部 → 熱帶夢幻中心 → 海牛館・海龜館（P7）→ Birthday → 藏壽司 → 鳳梨園 → 21 世紀之森公園 → 美國村 → La'gent。A 隊時間、車程與 MAPCODE 見 A 隊時間軸。兩隊 20:30 在 La'gent 集合。",
hideOverviewNavigation: true,
hideTotals: true,
stops: [
{ id: "ala", label: "阿拉馬海納", query: "Ala MAHAINA CONDO HOTEL 沖縄", lat: 26.6826085, lng: 127.8834902, mapcode: "553 046 398*80"},
{ id: "tropical-dream", label: "熱帶夢幻中心（P8）", query: "熱帯ドリームセンター 海洋博公園", lat: 26.68621, lng: 127.87627, mapcode: "553 075 320*07"},
{ id: "manatee-turtle", label: "海牛館・海龜館（P7）", query: "マナティー館 ウミガメ館 海洋博公園", lat: 26.6943689, lng: 127.8780380, mapcode: "553 075 592*44"},
{ id: "birthday-nago", label: "Birthday 名護店", query: "バースデイ 名護店 沖縄県名護市字名護4558-8", lat: 26.608614, lng: 127.990882, mapcode: "206 689 484*84"},
{ id: "kurazushi-nago", label: "藏壽司 沖縄名護店", query: "くら寿司 沖縄名護店 沖縄県名護市字名護4513", lat: 26.6085204, lng: 127.9881130, mapcode: "206 688 504*54"},
{ id: "pineapple-park", label: "名護鳳梨園", query: "ナゴパイナップルパーク 沖縄県名護市為又1195", lat: 26.6165743, lng: 127.9708520, mapcode: "206 716 467*85"},
{ id: "aeon-nago", label: "AEON Nago（午餐備案）", query: "イオン名護店 沖縄県名護市字名護見取川原4472", lat: 26.6099151, lng: 127.9846748, mapcode: "206 688 641*74"},
{ id: "starbucks-akemio", label: "21 世紀之森公園（Akemio Terrace）", query: "スターバックス コーヒー 名護21世紀の森公園あけみおてらす店", lat: 26.59172, lng: 127.969703, mapcode: "206 626 601*02"},
{ id: "american-village", label: "美國村", query: "American Village Okinawa", lat: 26.3165214, lng: 127.7573637, mapcode: "33 526 453*66"},
{ id: "lagent", label: "La'gent Hotel Okinawa Chatan", query: "La'gent Hotel Okinawa Chatan", lat: 26.3210666, lng: 127.7552524, mapcode: "33 555 055*16"}
],
legs: [
{ id: "B1", name: "B 組：阿拉馬海納 → 熱帶夢幻中心", from: "阿拉馬海納", to: "熱帶夢幻中心（P8）", stopIds: ["ala", "tropical-dream"], distanceKm: null, minutes: null, roads: "本部町內", note: "09:00 抵熱帶夢幻中心，P8 停車。"},
{ id: "B1b", name: "B 組：熱帶夢幻中心 P8 → P7 海牛館・海龜館", from: "熱帶夢幻中心（P8）", to: "海牛館・海龜館（P7）", stopIds: ["tropical-dream", "manatee-turtle"], distanceKm: null, minutes: "10", roads: "海洋博公園周邊", note: "10:00–10:10 開車換停車場 P8 → P7。"},
{ id: "B2", name: "B 組：P7 → Birthday 名護店", from: "海牛館・海龜館（P7）", to: "Birthday 名護店", stopIds: ["manatee-turtle", "birthday-nago"], distanceKm: null, minutes: null, roads: "縣道114 → 449號", note: "11:00 出發，12:45 離開 Birthday。"},
{ id: "B3", name: "B 組：Birthday → 藏壽司", from: "Birthday 名護店", to: "藏壽司 沖縄名護店", stopIds: ["birthday-nago", "kurazushi-nago"], distanceKm: null, minutes: null, roads: "名護市區短程", note: "12:45 出發，13:00 午餐（已訂位：261 號 3 人＋262 號 2 人）。"},
{ id: "B4", name: "B 組：藏壽司 → 名護鳳梨園", from: "藏壽司 沖縄名護店", to: "名護鳳梨園", stopIds: ["kurazushi-nago", "pineapple-park"], distanceKm: null, minutes: null, roads: "名護市區 → 為又", note: "13:50 出發，14:00 抵鳳梨園。"},
{ id: "B5", name: "B 組：名護鳳梨園 → 21 世紀之森公園", from: "名護鳳梨園", to: "21 世紀之森公園", stopIds: ["pineapple-park", "starbucks-akemio"], distanceKm: null, minutes: "10", roads: "國道58 往南", note: "15:10 出發，約 15:20 抵公園。"},
{ id: "B6", name: "B 組：21 世紀之森公園 → 美國村", from: "21 世紀之森公園", to: "美國村", stopIds: ["starbucks-akemio", "american-village"], distanceKm: null, minutes: "50", roads: "58 → E58 沖繩自動車道 → 縣道85／國道23號", note: "15:50 硬出發線，預估 16:40 抵達。"},
{ id: "B7", name: "B 組：美國村 → La'gent Hotel", from: "美國村", to: "La'gent Hotel Okinawa Chatan", stopIds: ["american-village", "lagent"], distanceKm: null, minutes: null, roads: "北谷市區短程", note: "20:30 兩隊在飯店集合。"}
]
},
},
{
id: "day4",
label: "Day 4",
date: "2026-12-21",
dateLabel: "12/21 Mon",
title: "兩隊平行行程：海景早餐、晴雨二選一與 PARCO CITY",
intro: "往南移動日。兩隊先同場海景早餐（全員同一筆訂位）；A 隊 3 人：A&W 牧港店 → 晴雨二選一整段行程（16:00 結束）→ 16:30 前到 HOTEL ANTEROOM。B 隊 5 人：A&W 牧港店 → 港川外人住宅 → PARCO CITY 逛街補貨與午餐 → 波上宮 → 15:50 到 HOTEL ANTEROOM。A 隊沒下雨時在港川與 B 隊同區會合，達摩寺＋首里城 A 隊離家出走，行程走完後直接回飯店、17:00 飯店會合。車留飯店，17:00 兩隊集合前往國際通。",
mode: "mixed",
transportLabel: "白天自駕；晚間步行",
lodgingKey: "anteroom",
weather: { label: "那霸市區／前島", lat: 26.2255762, lng: 127.6792215},
scheduleGroups: [
{ id: "a", label: "A 隊", title: "3 人｜海景早餐・A&W・晴雨二選一", summary: "海景早餐 THE CALIF KITCHEN OKINAWA → A&W 牧港店 → 晴雨二選一（16:00 結束）→ 16:30 前 HOTEL ANTEROOM NAHA"},
{ id: "b", label: "B 隊", title: "5 人｜海景早餐・港川・PARCO CITY・波上宮", summary: "La'gent 退房 → 海景早餐 → A&W 牧港店 → 港川外人住宅 → PARCO CITY → 波上宮 → HOTEL ANTEROOM NAHA"},
{ id: "common", label: "共同", title: "17:00 國際通（兩隊）", summary: ""}
],
schedule: [
{ group: "a", time: "08:30-09:30", title: "A 隊：海景早餐 THE CALIF KITCHEN OKINAWA", detail: "與 B 隊同場早餐（全員同一筆訂位，訂位細節見 B 隊）；停留 1 小時。", tag: "A 隊／早餐", type: "source", travelBefore: "🚗 08:20 上車・08:30 前抵達", mapcodes: [{ label: "THE CALIF KITCHEN OKINAWA", code: "33 525 412*80"}]},
{ group: "a", time: "10:00-10:20", title: "A 隊：A&W 牧港店 プレイランド", detail: "外帶薯條、咖啡；停留 20 分鐘。", tag: "A 隊／外帶", type: "source", travelBefore: "🚗 09:30 離開・車程約 30 分", mapcodes: [{ label: "A&W 牧港店 プレイランド", code: "33 342 468*11"}]},
{ group: "a", time: "10:20-16:00", title: "A 隊：晴雨二選一", detail: "依當時天氣擇一整段行程；皆在 16:00 結束。", tag: "A 隊／晴雨二選一", type: "conditional", travelBefore: "🚗 10:20 離開 A&W 牧港店", branches: [
{ kind: "sun", label: "沒下雨", stops: [
{ place: "港川外人住宅 港川ステイツサイドタウン", detail: "與 B 隊同區會合", travel: "🚗 車程約 10 分", mapcodes: [{ label: "港川外人住宅 港川ステイツサイドタウン", code: "33 340 029*04"}]},
{ place: "達摩寺 西来院 (達磨寺)", detail: "A 隊離家出走", travel: "🚗 車程約 25 分", mapcodes: [{ label: "達摩寺 西来院 (達磨寺)", code: "33 161 598*53"}]},
{ place: "首里城", detail: "A 隊離家出走", travel: "🚗 車程約 25 分", mapcodes: [{ label: "首里城", code: "33 161 546*11"}]},
{ place: "Ryukyu Shikinain 琉球識名院", travel: "🚗 車程約 25 分", mapcodes: [{ label: "Ryukyu Shikinain 琉球識名院", code: "33 131 091*41"}]}
]},
{ kind: "rain", label: "有下雨", stops: [
{ place: "漫畫倉庫 浦添店 マンガ倉庫", travel: "🚗 車程約 10 分", mapcodes: [{ label: "漫畫倉庫 浦添店 マンガ倉庫", code: "33 310 860*57"}]},
{ place: "PARCO CITY サンエー 浦添西海岸パルコシティ", travel: "🚗 車程約 15 分", mapcodes: [{ label: "PARCO CITY サンエー 浦添西海岸パルコシティ", code: "33 308 868*53"}]},
{ place: "波上宮 停車場 アップルパーク若狭１丁目第１", travel: "🚗 車程約 20 分", mapcodes: [{ label: "波上宮 停車場 アップルパーク若狭１丁目第１", code: "33 155 688*60"}]}
]}
]},
{ group: "a", time: "16:30 前", title: "A 隊：抵達 HOTEL ANTEROOM NAHA ホテル アンテルーム 那覇", detail: "晴雨行程 16:00 結束，16:30 前抵達飯店。沒下雨時中途不接回 PARCO CITY／波上宮，行程走完後直接回飯店，17:00 飯店會合（接 17:00 共同段前往國際通）。", tag: "A 隊／住宿", type: "source", mapcodes: [{ label: "HOTEL ANTEROOM NAHA ホテル アンテルーム 那覇", code: "33 186 532*83"}]},
{ group: "b", time: "08:30 前", title: "B 隊：La'gent 退房", detail: "行李上車；停車費一併結清（約 550 円／晚）。", tag: "集合／退房", type: "source"},
{ group: "b", time: "08:30-09:30", title: "B 隊：海景早餐 THE CALIF KITCHEN OKINAWA", detail: "北谷町美浜 9-21，Depot Island Seaside 大樓 3F；08:00–22:00、早餐至 11:00；人均約 ¥1,500。已訂位（Google Maps 連結訂位）：6 大 2 小，08:30 入座；09:30 離開。", tag: "早餐", type: "source"},
{ group: "b", time: "09:55-10:15", title: "B 隊：A&W 牧港店", detail: "浦添市牧港 4-9-1；06:00–翌 02:00，停車 100 台。短停外帶薯條、咖啡。", tag: "外帶", type: "source"},
{ group: "b", time: "10:25-11:05", title: "B 隊：港川外人住宅", detail: "文青路線：外人住宅街區散步拍照。余白と、甘さ。10:00 開；oHacorté 10:30 開，可買燒菓子（水果塔與內用 11:30 起，不等）。多數店 11:00 後才開。下雨直接跳過、提前進 PARCO CITY；小雨想看一人陪小孩留車上、其餘 15 分鐘。", tag: "散步／拍照", type: "source"},
{ group: "b", time: "11:15-14:45", title: "B 隊：PARCO CITY", detail: "サンエー浦添西海岸 PARCO CITY（浦添市西洲 3-1-1）；10:00–22:00，免費停車約 4,000 台。逛街補貨，含午餐。選立體停車場不淋雨。11:15 抵達先分流配眼鏡（OWNDAYS 2F 為主），其他人逛街／看午餐。買鞋見附錄「買鞋建議」。", tag: "購物／午餐", type: "source", infoPanel: {
buttonLabel: "配眼鏡資訊",
title: "OWNDAYS 配眼鏡（為主）",
link: { label: "OWNDAYS PARCO CITY 官網", url: "https://www.owndays.com/jp/ja/shops/726" },
sections: [
{ heading: "門市與時間", lines: ["OWNDAYS PARCO CITY 2F；10:00–22:00；共通電話 0120-900-298；官方海外轉送適用門市。", "選框＋驗光＋確認預留 60–90 分鐘；驗光約 10–20 分鐘。", "帶舊眼鏡＋度數單照片；店內免費驗光、不需處方。"]},
{ heading: "鏡片與取件", lines: ["標準鏡片有庫存時，結帳後最快約 20 分鐘取件。", "多焦／染色／偏光 7–10 日、調光 3–10 日、超極薄約 16 日；趕不上就寄轉運。"]},
{ heading: "轉運", lines: ["已有配合轉運廠商；眼鏡不退稅沒關係。", "付款前確認三件事：度數有無庫存、確切完成日、能否寄提供的日本國內轉運地址。", "國內宅配近鄰 ¥550（運費店內確認）；地址含郵遞區號與轉運會員編號，姓名用轉運帳號登記名。", "宅配傳票號碼拍照留存。"]},
{ heading: "售後", lines: ["台灣 OWNDAYS 可免費調整（帶保證卡＋收據）。"]}
],
note: "備選：JINS 3F，10:00–22:00；只考慮當日親自取件，不預設可寄轉運。"
}},
{ group: "b", time: "15:10-15:40", title: "B 隊：波上宮", detail: "經典橋上景點拍照、參拜、買御守；境內 24 小時免費開放，授與所約 09:00–16:30，免費停車約 20 格。推車：先看上方停車位，有位只做拜殿＋授与所（預備短距離抱小孩／抬車）；只能停下方就跳過或大人一輪快拜，不雨中推車上參道。", tag: "拍照／參拜", type: "source"},
{ group: "b", time: "15:50", title: "B 隊：抵達 HOTEL ANTEROOM NAHA", detail: "16:00 入住；已訂 3 間房。停車 52 格、1,500 円／晚，先到先得；先處理行李再確認車位。", tag: "住宿／停車", type: "source"},
{ group: "b", time: "16:00-17:00", title: "B 隊：入住、整理行李、休息", detail: "車留飯店；Day 5 早上到 OTS 還車。", tag: "休息", type: "source"},
{ group: "common", time: "17:00", title: "兩隊集合前往國際通", detail: "好吃、好玩；前島步行至國際通約 15–20 分，今晚不開車。", tag: "步行／逛街", type: "source"},
{ group: "common", time: "18:00", title: "晚餐自由吃", detail: "素食者 Tamatebako（純素、★4.7，小店一人經營，不接受訂位，現場候位）；葷食者可選一蘭 那覇国際通り店（牧志 1-2-24 B1F，24 小時，豚骨拉麵、無桌席）。", tag: "晚餐", type: "conditional"},
{ group: "common", time: "20:00", title: "繼續逛國際通", detail: "依全家體力與回程交通調整。", tag: "逛街", type: "source"},
{ group: "common", time: "21:00", title: "步行回 HOTEL ANTEROOM 休息", detail: "今天不還車；整理 Day 5 07:30 退房與還車文件。回程備案：美榮橋駅步行約 12 分（末班車 23:30），或叫計程車（約 ¥1,000、5 分）。", tag: "住宿", type: "source"}
],
route: {
source: "地圖與路段僅 B 隊 5 人：北谷（Calif Kitchen）→ A&W 牧港店 → 港川外人住宅 → PARCO CITY → 波上宮 → HOTEL ANTEROOM；17:00 兩隊集合步行前往國際通，今晚不還車。A 隊時間、車程與 MAPCODE 見 A 隊時間軸。",
hideTotals: true,
routeType: "mixed",
navigationMode: "driving",
overviewStops: ["lagent", "calif-kitchen", "aw-makiminato", "minatogawa", "parco-city", "naminoue", "anteroom"],
overviewNavigationLabel: "開啟 B 隊自駕路線",
stops: [
{ id: "lagent", label: "La'gent Hotel Chatan", query: "La'gent Hotel Okinawa Chatan", lat: 26.3210666, lng: 127.7552524, mapcode: "33 555 055*16"},
{ id: "calif-kitchen", label: "THE CALIF KITCHEN OKINAWA", query: "The Calif Kitchen Okinawa", lat: 26.3157311, lng: 127.7538160, mapcode: "33 525 445*75"},
{ id: "aw-makiminato", label: "A&W 牧港店", query: "A&W 牧港店 沖縄県浦添市牧港4-9-1", lat: 26.266711, lng: 127.728361, mapcode: "33 342 468*11"},
{ id: "minatogawa", label: "港川外人住宅", query: "港川ステイツサイドタウン 沖縄県浦添市港川", lat: 26.2624960, lng: 127.7153399, mapcode: "33 341 031*00"},
{ id: "parco-city", label: "PARCO CITY", query: "サンエー浦添西海岸 PARCO CITY 沖縄県浦添市西洲3-1-1", lat: 26.261989, lng: 127.698020, mapcode: "33 308 868*53"},
{ id: "naminoue", label: "波上宮", query: "波上宮 沖縄", lat: 26.2205598, lng: 127.6711359, mapcode: "33 155 893*88"},
{ id: "anteroom", label: "HOTEL ANTEROOM NAHA", query: "HOTEL ANTEROOM NAHA, 沖縄県那覇市前島3丁目27番地11", lat: 26.2255762, lng: 127.6792215, mapcode: "33 186 532*83"},
{ id: "kokusai", label: "國際通", query: "国際通り 那覇市", lat: 26.2161948, lng: 127.6879299, mapcode: "33 157 413*30"}
],
legs: [
{ id: "L1", name: "La'gent → Calif Kitchen", from: "La'gent Hotel Chatan", to: "THE CALIF KITCHEN OKINAWA", stopIds: ["lagent", "calif-kitchen"], distanceKm: null, minutes: "約 5", roads: "美國村內短程", note: "08:30 前退房；早餐訂位 08:30 入座。"},
{ id: "L2", name: "Calif Kitchen → A&W 牧港店", from: "THE CALIF KITCHEN OKINAWA", to: "A&W 牧港店", stopIds: ["calif-kitchen", "aw-makiminato"], distanceKm: null, minutes: "約 25", roads: "國道58號南下，依當日導航", note: "09:30 離開，09:55 抵達；短停外帶。"},
{ id: "L3", name: "A&W 牧港店 → 港川", from: "A&W 牧港店", to: "港川外人住宅", stopIds: ["aw-makiminato", "minatogawa"], distanceKm: null, minutes: "約 10", roads: "浦添市區短程", note: "10:15 出發，10:25 抵達。"},
{ id: "L4", name: "港川 → PARCO CITY", from: "港川外人住宅", to: "PARCO CITY", stopIds: ["minatogawa", "parco-city"], distanceKm: null, minutes: "約 10", roads: "依當日導航", note: "11:05 出發，11:15 抵達。"},
{ id: "L5", name: "PARCO CITY → 波上宮", from: "PARCO CITY", to: "波上宮", stopIds: ["parco-city", "naminoue"], distanceKm: null, minutes: "約 25", roads: "依當日導航", note: "14:45 離開，15:10 抵達。"},
{ id: "L6", name: "波上宮 → HOTEL ANTEROOM", from: "波上宮", to: "HOTEL ANTEROOM NAHA", stopIds: ["naminoue", "anteroom"], distanceKm: null, minutes: "約 10", roads: "那霸市區道路", note: "15:40 離開，15:50 抵達；16:00 入住。"},
{ id: "L7", name: "HOTEL ANTEROOM → 國際通", from: "HOTEL ANTEROOM NAHA", to: "國際通", stopIds: ["anteroom", "kokusai"], distanceKm: null, minutes: "15-20", roads: "步行；非自駕", navigation: false, mapLine: false, mode: "walking", openLabel: "步行段（不開啟導航）", note: "17:00 出發；車留飯店，往美栄橋／國際通方向步行。"}
]
},
},{
id: "day5",
label: "Day 5",
date: "2026-12-22",
dateLabel: "12/22 Tue",
title: "還車、iias／DMM、機場",
intro: "退房後直達 OTS 豐崎還車（波上宮已在 Day4 參拜過，不繞路）；還車後步行至 iias／DMM，下午依航班分流。",
mode: "mixed",
transportLabel: "上午自駕至還車；還車後步行／計程車",
lodgingKey: "home",
weather: { label: "那霸市區／前島／機場", lat: 26.2255762, lng: 127.6792215},
schedule: [
{ time: "07:00", title: "早餐自理", detail: "整理行李與退房文件。", tag: "集合", type: "source"},
{ time: "07:30", title: "退房、行李上車，飯店出發", detail: "行李直接上車；不繞波上宮，直開 OTS。", tag: "退房", type: "source"},
{ time: "07:30-08:00", title: "自駕前往 OTS 豐崎", detail: "車程約 30 分；08:00 OTS 一開門就報到。", tag: "自駕", type: "conditional"},
{ time: "08:00-09:00", title: "OTS 豐崎還車", detail: "加油、驗車、還車；兩台車皆須辦理（OTS1504557／OTS1501685）。營業 08:00–19:00。", tag: "還車", type: "source"},
{ time: "09:00-09:20", title: "步行前往 iias、寄放行李", detail: "OTS 與 iias 相鄰，步行約 1–3 分。", tag: "步行", type: "source"},
{ time: "09:30-12:30", title: "A 隊 iias 購物中心／B 隊 DMM 水族館", detail: "iias 店舖 10:00–21:00；DMM 9:00–19:00，位於 iias 內；DMM 入場用樂享周遊券第 1 格兌換（3 歲免費）。自備推車可入 DMM；iias 借車限 24 個月以下，3 歲自備。", tag: "A/B 分組", type: "source"},
{ time: "12:30", title: "午餐（iias 內餐廳）", detail: "Crazy Spice 首選；Tacorice Cafe きじむなぁ 備案；1F AEON 超市（イオンスタイル豊崎，9:00–22:00）熟食也可選；還車後不再移車。", tag: "午餐", type: "conditional"},
{ time: "13:30", title: "iias 採購、自由逛、西松屋", detail: "之後 A、B 隊分開前往機場。買鞋見附錄「買鞋建議」。", tag: "A/B 分流", type: "source"},
{ time: "14:30", title: "前往那霸機場", detail: "改叫一般計程車；各家庭分開叫車（3／2／3 人），現場排班或用 APP（GO／DiDi／Uber）。", tag: "A 隊／機場", type: "conditional"},
{ time: "14:50", title: "抵達那霸機場", detail: "距 16:50 起飛約 2 小時緩衝；退稅步驟與位置圖見本日「那霸機場退稅位置圖」條目。", tag: "A 隊", type: "source"},
{ time: "16:50-17:35", title: "MM929 回程航班", detail: "樂桃 MM929：那霸 16:50 起飛 → 桃園 17:35 抵達。A 隊回程比 B 隊早約 3.5 小時；A 隊 13:00 後分流、14:30 往機場。", tag: "A 隊／航班", type: "source"},
{ time: "16:00-16:30", title: "iias 提前晚餐（建議）", detail: "先在 iias 吃完晚餐再去機場。", tag: "B 組", type: "conditional"},
{ time: "16:30", title: "前往那霸機場", detail: "比照 A 隊分開叫一般計程車。", tag: "B 隊／機場", type: "conditional"},
{ time: "17:00", title: "抵達那霸機場", detail: "距 20:10 起飛約 3 小時，可在機場用晚餐、免稅購物。", tag: "B 隊", type: "source"},
{ time: "機場內", title: "那霸機場退稅位置圖", detail: "A、B 兩隊都適用：託運前免稅品全帶身邊，先到 3F 做海關確認（想領現金直接走 KIOSK；VJW 綠色完成同效），紅色／Not Completed 帶全部免稅品去海關檢查。出境後 2F 紅色 ① 現金機 06:45–21:30（僅支援 6 家退稅公司；Global Blue／PIE VAT 不能在機台領現金：PIE VAT 須購買當日店內／櫃檯申請、海關確認後在 App 提領，Global Blue 掃收據 QR 用線上 My Purchases 加退款方式）。完整流程見附錄「機場退稅」。", tag: "機場／退稅", type: "note", image: { src: "./images/naha-tax-refund.jpg", caption: "那霸機場退稅位置圖：3F 海關確認 KIOSK 與 2F 出境後候機區自助退稅機（紅色 ①）" }},
{ time: "20:10-20:55", title: "BR185 回程航班", detail: "長榮 BR185：那霸 T1 20:10 起飛 → 桃園 T2 20:55 抵達。B 隊 16:30 出發、17:00 到機場。", tag: "B 隊／航班", type: "source"}
],
route: {
source: "v16：HOTEL ANTEROOM → OTS → iias（不繞波上宮）；還車後 OTS→iias 步行",
routeType: "mixed",
navigationMode: "driving",
overviewStops: ["anteroom", "ots-return", "iias"],
overviewNavigationLabel: "開啟上午自駕路線",
stops: [
{ id: "anteroom", label: "HOTEL ANTEROOM NAHA", query: "HOTEL ANTEROOM NAHA, 沖縄県那覇市前島3丁目27番地11", lat: 26.2255762, lng: 127.6792215, mapcode: "33 186 532*83"},
{ id: "ots-return", label: "OTS 豐崎還車", query: "OTSレンタカー 豊崎営業所 沖縄", lat: 26.1588693, lng: 127.6544462, mapcode: "232 543 532*73"},
{ id: "iias", label: "iias／DMM 豐崎", query: "iias 沖縄豊崎", lat: 26.1574666, lng: 127.6505955, mapcode: "232 543 369*85"},
{ id: "airport", label: "那霸機場國內線航廈", query: "那覇空港 国内線旅客ターミナル", lat: 26.2062776, lng: 127.6508031, mapcode: "33 123 249*76"}
],
legs: [
{ id: "L1", name: "HOTEL ANTEROOM → OTS 豐崎", from: "HOTEL ANTEROOM NAHA", to: "OTS 豐崎還車", stopIds: ["anteroom", "ots-return"], distanceKm: null, minutes: "約 30", roads: "依當日導航；市區道路", openLabel: "開啟 Google Maps 路線參考", note: "07:30 退房出發，不繞波上宮；加油、驗車、還車。"},
{ id: "L2", name: "OTS → iias／DMM", from: "OTS 豐崎還車", to: "iias／DMM 豐崎", stopIds: ["ots-return", "iias"], distanceKm: null, minutes: "1-3", roads: "步行；OTS 與 iias 相鄰", navigation: false, mapLine: false, mode: "walking", openLabel: "步行段（不開啟導航）", note: "還車後步行；先寄放行李再進商場。"},
{ id: "L3", name: "iias／DMM → 那霸機場", from: "iias／DMM 豐崎", to: "那霸機場", stopIds: ["iias", "airport"], distanceKm: null, minutes: null, roads: "計程車／公共交通；依 A/B 航班分流", navigation: true, mapLine: true, mode: "transit", openLabel: "開啟 Google Maps 路線參考", note: "依 A/B 航班搭計程車或公共交通；虛線僅表示移動方向。"}
]
},
}
]
};
