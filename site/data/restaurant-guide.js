window.RESTAURANT_GUIDE = {
  meta: {
            dietaryRules: [
      {
        id: "no-meat-fish",
        title: "無肉、無魚、無柴魚高湯",
        hint: "台灣素食團體通用說法",
        japanese: ["私たちは台湾の素食です。", "肉、魚、魚介類、鰹だしを食べません。", "卵・乳製品・五辛は大丈夫です。"]
      },
      {
        id: "scallion-garlic-ok",
        title: "五辛素",
        hint: "可吃蔥、蒜、洋蔥、韭菜",
        japanese: ["ネギ、ニンニク、玉ねぎ、ニラは食べられます。"]
      },
      {
        id: "allium-free",
        title: "五辛不吃",
        hint: "請連同四種辛香料一起去除",
        japanese: ["ネギ、ニンニク、玉ねぎ、ニラも抜いてください。"]
      },
      {
        id: "vegan",
        title: "Vegan",
        hint: "不使用動物性食材",
        japanese: ["動物性の食材を使わないヴィーガン料理をお願いします。"]
      }
    ]
  },
  days: {
    day0: {
      meals: [
        {
          id: "day0-dinner",
          label: "晚餐",
          time: "21:40–",
          location: "那霸機場／旭橋・那覇西",
          fit: "抵達日晚餐",
          strategy: "A 隊約 21:40 才到那覇西，附近餐廳多已打烊；在那霸機場 2F 先買便當／飯糰，或到飯店旁 Lawson 解決。",
          options: [
            {
              rank: "①首選",
              name: "那霸機場國內線 2F 餐飲／便當",
              dietary: "葷素皆有",
              address: "那霸機場國內線航廈 2F",
              hours: "依各店鋪，約至 20:30–21:00",
              highlights: ["出境前先買齊", "選擇多"],
              detail: "抵達後先在機場 2F 解決或外帶，再前往飯店。",
              caution: "各店打烊時間不一，先買再出關。",
              query: "那霸機場 國內線 2F 餐廳"
            },
            {
              rank: "②備選",
              name: "飯店旁 Lawson／旭橋周邊超商",
              dietary: "葷素皆有",
              address: "那覇市西（飯店旁約 1 分）",
              hours: "24 小時",
              highlights: ["飯糰／便當", "最近"],
              detail: "飯店步行可達範圍的超商，宵夜與隔日早餐可一併採買。",
              caution: "素食可買飯糰、豆乳、沙拉，注意高湯成分。",
              query: "ローソン 那覇市西 沖縄"
            }
          ]
        }
      ]
    },
    day1: {
      meals: [
        {
          id: "day1-lunch",
          label: "午餐",
          time: "12:00–13:30",
          location: "瀨長島 Umikaji Terrace",
          fit: "時段適配",
          strategy: "SEE THE SEA ＞ A Happy Pancake ＞ POSILLIPO；A Happy Pancake 不接受訂位，現場排隊。",
          options: [
            {
              rank: "①首選",
              name: "SEE THE SEA",
              rating: "★4.6",
              dietary: "Plant-Based／Vegan",
              address: "沖縄県豊見城市瀬長174-6 ウミカジテラス #41",
              phone: "098-996-4640",
              hours: "週五 11:00–21:00 涵蓋午餐",
              highlights: ["植物性タコライス", "紅芋タコス", "免預約"],
              detail: "島上唯一明確 plant-based／gluten-free 的餐廳。",
              caution: "假日可能候位，建議 12:00 準時抵達；8 人團體座位現場詢問店員。",
              instagram: "https://www.instagram.com/seetheseaokinawa/",
              query: "SEE THE SEA 瀨長島"
            },
            {
              rank: "②",
              name: "A Happy Pancake",
              rating: "★4.2",
              dietary: "蛋奶素",
              address: "沖縄県豊見城市瀬長174-6 #32",
              phone: "098-851-0009",
              hours: "週五 11:00–21:00（鹹鬆餅僅供應至 14:30）",
              highlights: ["水果舒芙蕾厚鬆餅", "親子友善"],
              detail: "鬆餅為蛋奶素；親子友善、幼兒接受度高。",
              caution: "全店不接受訂位（含室內），只能現場排隊；熱門時段久候，建議早到；8 人建議分桌。",
              website: "http://magia.tokyo/",
              query: "A Happy Pancake 瀨長島"
            },
            {
              rank: "③",
              name: "POSILLIPO",
              rating: "★4.3",
              dietary: "南義料理",
              address: "瀨長174-5（Umikaji Terrace 旁獨立店面）",
              phone: "098-851-1101",
              hours: "11:30–22:00（通し営業）",
              highlights: ["瑪格麗特披薩", "番茄義大利麵", "海景氣氛"],
              detail: "瑪格麗特披薩、番茄義大利麵等無肉選項；海景氣氛好。",
              caution: "價位偏高；目前未預定，點餐時確認醬汁無魚介高湯。",
              website: "https://www.huge.co.jp/restaurant/posillipo/posillipo",
              query: "POSILLIPO cucina meridionale 瀨長島"
            }
          ]
        },
        {
          id: "day1-dinner",
          label: "晚餐",
          time: "19:30–21:00",
          location: "本部町 Hanasaki Marche 周邊",
          fit: "PDF v16 時段適配",
          strategy: "以海邦丸、world kitchen 兩間為主（皆 Hanasaki Marche 內、步行可達）。皆未預定。",
          options: [
            {
              rank: "①首選",
              name: "海人料理 海邦丸",
              rating: "★4.7",
              dietary: "海鮮餐廳；需客製",
              address: "本部町山川1421-1（Hanasaki Marche 館內，住宿隔壁、步行可達）",
              phone: "0980-48-3343",
              hours: "午餐 11:00–15:00（L.O. 14:30）／晚餐 17:30–21:00（L.O.）",
              highlights: ["本區評分最高", "住宿隔壁步行可達"],
              detail: "Hanasaki Marche 館內，住宿隔壁、步行可達，本區評分最高。",
              caution: "晚餐不接受訂位，現場排隊請提早到；午餐部分時段可電話預約（0980-48-3343）。素食靠客製，點餐時說明需求。",
              instagram: "https://www.instagram.com/kaihoumaru3343/",
              query: "海人料理 海邦丸 本部町"
            },
            {
              rank: "②主方案",
              name: "world kitchen",
              dietary: "海外料理・無官方素食標示",
              address: "本部町山川1421-5（オキナワ ハナサキマルシェ內，飯店步行可達）",
              hours: "11:00–20:30（L.O.）",
              highlights: ["飯店步行可達", "漢堡・Kebab・咖哩・Tacos"],
              detail: "海外料理：漢堡、Kebab、薯條、印度咖哩、Tacos 等；與海邦丸同館，可分桌各取所需。",
              caution: "無官方素食標示，咖哩可能含洋蔥、蒜及動物性高湯，不能當台灣素保證選項；19:30 到店可行，勿拖過 20:30 L.O.。未預定。",
              query: "world kitchen ハナサキマルシェ 本部町"
            }
          ]
        }
      ]
    },
    day2: {
      meals: [
        {
          id: "day2-lunch",
          label: "午餐",
          time: "13:40–15:00",
          location: "本部町・古宇利島・今帰仁",
          fit: "離館後承接",
          strategy: "L LOTA ＞ Earthful Burger（離島後車程約 10 分，僅土日營業）；蒜蝦兩家僅副標示供葷食者順路可選，不動主行程。",
          options: [
            {
              rank: "①首選",
              name: "Restaurant L LOTA",
              rating: "★4.7",
              dietary: "創作料理・野菜料理",
              address: "今帰仁村古宇利466-1（One Suite Hotel & Resort 內）",
              phone: "0980-51-5031",
              hours: "午餐 12:00–15:00（L.O. 14:30），週四定休；12/19（六）正常營業",
              highlights: ["有機蔬菜", "全席海景", "兒童椅"],
              detail: "古宇利地產有機蔬菜，廚師可配合調整；全席海景、有兒童椅。午餐約 ¥3,000–3,999／人。",
              caution: "目前僅列參考、未預定；13:40 抵達，距 L.O. 14:30 約 50 分。",
              instagram: "https://www.instagram.com/onesuite_llota_kouri",
              query: "Restaurant L LOTA 古宇利島"
            },
            {
              rank: "②",
              name: "Earthful Burger",
              rating: "新店",
              dietary: "100%植物性漢堡",
              address: "今帰仁村謝名449-3（複合設施 Under The Cherry Moon 內；距古宇利島車程約 10 分鐘）",
              hours: "土・日 11:00–16:00 涵蓋午餐",
              highlights: ["100%植物性全素漢堡", "長壽沖繩概念店"],
              detail: "100%植物性全素漢堡（おから蒟蒻肉餅）；單價約 ¥1,600–1,960／個。",
              caution: "不在古宇利島上，離島後需再開約 10 分鐘；僅土日營業（Day2 週六適用，平日不開）；僅 15 席，目前未預定。",
              instagram: "http://www.instagram.com/earthfulcafe",
              query: "Earthful Burger 今帰仁村"
            },
            {
              rank: "副標示",
              name: "Crazy Garlic Shrimp 8",
              rating: "★4.9",
              dietary: "蒜蝦・葷食（含五辛）",
              address: "本部町谷茶29-70（水納島渡船場對面）",
              phone: "090-5220-2021",
              hours: "8:00–16:00，不定休",
              highlights: ["餐車外帶", "美麗海南下順路", "停車約10台"],
              detail: "渡久地港旁餐車，外帶為主、全6席；美麗海開車約10分，往古宇利島幾乎不繞路。",
              caution: "僅13:00準時離館才停10–15分；延誤或排隊直接跳過，不壓縮L LOTA。非素食選項；不定休，當天以官方公告為準。",
              query: "Crazy Garlic Shrimp 8 本部町谷茶29-70"
            },
            {
              rank: "副標示",
              name: "KOURI SHRIMP",
              rating: "★4.8",
              dietary: "蒜蝦・葷食（含五辛）",
              address: "今帰仁村古宇利314",
              phone: "0980-56-1242",
              hours: "11:00–16:00（內用至15:00，之後僅外帶），不定休",
              highlights: ["距L LOTA約200公尺", "官方App行動點餐"],
              detail: "古宇利島蒜蝦名店；座位不接受預約，App當日11:00起受理行動點餐並選取餐時間。",
              caution: "常排隊，不現場排隊，以免撞15:05海洋塔；非素食選項；不定休，當天以官方公告為準。官網不能直接點餐，行動點餐須先下載官方App（11:00起受理）。",
              website: "https://lovesokinawa.co.jp/",
              links: [{label:"iOS App",url:"https://apps.apple.com/jp/app/kouri-shrimp-%E3%82%B3%E3%82%A6%E3%83%AA%E3%82%B7%E3%83%A5%E3%83%AA%E3%83%B3%E3%83%97/id1669443441"},{label:"Android App",url:"https://play.google.com/store/apps/details?id=com.newuplink.chain.tac906564"}],
              query: "KOURI SHRIMP 古宇利314"
            }
          ]
        },
        {
          id: "day2-dinner",
          label: "晚餐",
          time: "18:00",
          location: "本部町（阿拉馬海納附近）",
          fit: "參考主方案",
          strategy: "超市採買晚餐為主（サンエーV21もとぶ食品館首選、かねひで備選）；TO-PU、涮涮鍋僅列參考。皆未預定。",
          options: [
            {
              rank: "①主方案・超市",
              name: "サンエーV21もとぶ食品館",
              dietary: "超市便當・熟食（葷素自選）",
              address: "本部町谷茶29-62",
              phone: "0980-47-7600",
              hours: "9:00–23:00",
              highlights: ["便當熟食充實", "距飯店車程約8分", "平面停車場"],
              detail: "古宇利回程經本部町南段順路採買，回飯店用餐；素食者挑飯糰、沙拉、豆腐等，成分現場看標示。",
              caution: "超市熟食常含鰹だし或五辛，嚴格素食先看成分標示。",
              query: "サンエーV21もとぶ食品館"
            },
            {
              rank: "②超市備選",
              name: "タウンプラザかねひで もとぶ美ら海市場",
              dietary: "超市便當・熟食（葷素自選）",
              address: "本部町大浜876-13",
              phone: "0980-47-2481",
              hours: "7:00–23:00",
              highlights: ["在地熟食", "距飯店車程約8–10分", "有停車場"],
              detail: "便當、麵包與在地熟食；サンエー不順路或想換口味時用。",
              caution: "嚴格素食先看成分標示。",
              query: "タウンプラザかねひで もとぶ美ら海市場"
            },
            {
              rank: "③參考",
              name: "沖縄料理と島どうふ TO-PU",
              rating: "★4.6",
              dietary: "ベジタリアンメニューあり",
              address: "本部町浜元233",
              phone: "050-1039-1527",
              hours: "水–日 11:00–15:00、17:00–21:00（晚餐 L.O. 20:00），週二定休；12/19（六）正常營業",
              highlights: ["島豆腐專門店", "親子友善（兒童椅）", "半個室可接 8 人"],
              detail: "島豆腐專門店；42 席＋半個室可接 8 人，親子友善（兒童椅）。",
              caution: "沖縄そば湯頭通常含鰹だし，點餐時確認湯頭，改點島豆腐定食或素食品項；僅收現金；目前僅列參考、未預定。",
              instagram: "https://www.instagram.com/topu.okinawa/",
              query: "沖縄料理と島どうふ TO-PU 本部町"
            },
            {
              rank: "④參考",
              name: "沖縄しゃぶしゃぶ もとぶ美ら海店",
              rating: "",
              dietary: "葷素共桌",
              address: "本部町浜元335-1 ワンダーランド北棟 2-A",
              phone: "050-1725-9775",
              hours: "11:00–22:00（L.O. 21:00），完全予約制",
              highlights: ["昆布湯底涮蔬菜", "方便幼兒分食"],
              detail: "葷素共桌：素食者用昆布湯底涮蔬菜、豆腐、菇類，方便幼兒分食。",
              caution: "完全予約制（TableCheck）、套餐制每人一份，不能直接到店；未預約不可當備案。",
              instagram: "https://www.instagram.com/okishabu_motobu/",
              query: "沖縄しゃぶしゃぶ もとぶ美ら海店"
            }
          ]
        }
      ]
    },
    day3: {
      meals: [
        {
          id: "day3-a-lunch",
          label: "A隊午餐",
          time: "12:50–13:55",
          location: "名護市區（The Forest Mall Nago）",
          fit: "A隊名護午餐",
          strategy: "藏壽司 沖縄名護店（くら寿司），停留 1 小時；已訂位 3 人、編號 263、13:00；與 B 隊同店會合。",
          options: [
            {
              rank: "①主案",
              name: "藏壽司 沖縄名護店（くら寿司）",
              rating: "",
              dietary: "迴轉壽司",
              address: "名護市字名護4513（The Forest Mall Nago）",
              hours: "11:00–23:00",
              highlights: ["一盤 ¥115 起", "停車 254 台", "199 席"],
              detail: "A 隊午餐；電話 0980-43-5207。",
              caution: "已訂位 3 人，預約編號 263，13:00；到店在受付機選「予約あり」以編號報到。",
              query: "くら寿司 沖縄名護店"
            }
          ]
        },
        {
          id: "day3-b-lunch",
          label: "B隊午餐",
          time: "13:00–13:50",
          location: "名護市區（The Forest Mall Nago）",
          fit: "B隊名護午餐",
          strategy: "藏壽司 沖縄名護店主案（已訂位：261 號 3 人＋262 號 2 人）；A 隊同店會合。備案 AEON 名護。",
          options: [
            {
              rank: "①主案",
              name: "藏壽司 沖縄名護店（くら寿司）",
              rating: "",
              dietary: "迴轉壽司",
              address: "名護市字名護4513（The Forest Mall Nago）",
              hours: "11:00–23:00",
              highlights: ["一盤 ¥115 起", "停車 254 台", "199 席"],
              detail: "B 隊定版午餐；電話 0980-43-5207。",
              caution: "已訂位共 5 人：261 號 3 人＋262 號 2 人（皆桌席），12/20 入場時段 13:00–13:10；到店在受付機選「予約あり」以編號分別報到。",
              query: "くら寿司 沖縄名護店"
            },
            {
              rank: "②備案",
              name: "AEON 名護店",
              rating: "",
              dietary: "美食街／超市熟食",
              address: "名護市字名護見取川原4472",
              hours: "依館內公告",
              highlights: ["彈性大", "可順便採買"],
              detail: "藏壽司無法入座時的備案。",
              caution: "",
              query: "イオン名護店 沖縄県名護市"
            }
          ]
        },
        {
          id: "day3-dinner",
          label: "B隊晚餐",
          time: "18:30",
          location: "美國村（北谷町美浜）",
          fit: "B隊 5 人，美國村內順路",
          strategy: "B隊 5 人：Bollywood Dreams ＞ Esparza's ＞ The Calif Kitchen；三家僅列參考、未預定。A 隊 18:20 抵達美國村後與 B 隊會合；20:30 兩隊在 La'gent 集合（最後點名）。",
          options: [
            {
              rank: "①首選",
              name: "Bollywood Dreams",
              rating: "★4.4",
              dietary: "Vegan 菜色明確",
              address: "北谷町美浜9-1 デポアイランド A館 2F",
              phone: "098-926-0977",
              hours: "週日晚餐 17:00–21:30（L.O. 21:00，週四公休）",
              highlights: ["扁豆咖哩 dal", "vegan／gluten-free 菜色"],
              detail: "官網明示 vegan 菜色（扁豆咖哩 dal 等）；印度料理無魚高湯問題。",
              caution: "目前未預定；12 月旺季＋週日晚餐，現場候位可能久候。",
              website: "http://www.bollywood-dreams.jp/",
              query: "Bollywood Dreams 美浜 北谷町"
            },
            {
              rank: "②",
              name: "Esparza's Tacos & Coffee",
              rating: "★4.4",
              dietary: "約半數素食",
              address: "北谷町美浜3-1-10 1F",
              phone: "098-926-1888",
              hours: "週日 08:00–20:30",
              highlights: ["純素起司塔可", "豆腐 chorizo", "免費蔬菜湯＋salsa 自助吧"],
              detail: "約半數菜單為素食；附免費蔬菜湯＋salsa 自助吧；親子友善。",
              caution: "目前未預定；距 Depot Island 核心區步行稍遠；週日 20:30 打烊，20:30 飯店集合須提前離店。",
              instagram: "https://www.instagram.com/esparzastacosandcoffee/",
              query: "Esparza's Tacos & Coffee 北谷町"
            },
            {
              rank: "③",
              name: "The Calif Kitchen Okinawa",
              rating: "★4.5",
              dietary: "健康輕食",
              address: "北谷町美浜9-21 デポアイランド シーサイドビル 3F",
              phone: "098-926-1010",
              hours: "週日 08:00–22:00",
              highlights: ["海景第一排", "遊戲區、授乳室"],
              detail: "海景第一排；親子設施完善（遊戲區、授乳室）。健康輕食蛋奶素可應付。",
              caution: "無明確素食菜單，點餐時出示日文溝通句確認食材；目前未預定，座位限時 90 分。",
              website: "http://thecalifkitchen.okinawa/",
              query: "The Calif Kitchen Okinawa"
            }
          ]
        }
      ]
    },
    day4: {
      meals: [
        {
          id: "day4-breakfast",
          label: "早餐",
          time: "08:30–09:30",
          location: "北谷美國村（Depot Island Seaside 大樓 3F）",
          fit: "海景早餐",
          strategy: "兩隊同場：THE CALIF KITCHEN OKINAWA 海景早餐；全員同一筆訂位（Google Maps 連結訂位）。",
          options: [
            {
              rank: "①首選",
              name: "THE CALIF KITCHEN OKINAWA",
              rating: "★4.5",
              dietary: "健康輕食（蛋奶素可應付）",
              address: "北谷町美浜9-21 デポアイランド シーサイドビル 3F",
              phone: "098-926-1010",
              hours: "每日 08:00–22:00（早餐至 11:00）",
              highlights: ["海景第一排", "室內沙發座", "遊戲區、授乳室"],
              detail: "海景第一排；親子設施完善（遊戲區、授乳室）。人均約 ¥1,500。無明確素食菜單，點餐時出示日文溝通句確認食材。",
              caution: "已訂位：6 大 2 小，08:30 入座；09:30 離開前往 A&W 牧港店。",
              website: "http://thecalifkitchen.okinawa/",
              query: "The Calif Kitchen Okinawa"
            }
          ]
        },
        {
          id: "day4-snack",
          label: "B 隊外帶",
          time: "09:55–10:15",
          location: "A&W 牧港店",
          fit: "早餐後先短停，再去港川",
          strategy: "短停外帶薯條、咖啡，不排正餐。",
          options: [
            {
              rank: "主方案",
              name: "A&W 牧港店",
              rating: "★4.3",
              dietary: "美式速食／外帶",
              address: "浦添市牧港4-9-1",
              phone: "098-876-6081",
              hours: "06:00–翌 02:00",
              highlights: ["薯條", "咖啡", "停車 100 台"],
              detail: "早餐後短停外帶，再前往港川外人住宅。",
              caution: "只停 20 分鐘；素食者點餐前確認油炸與調味成分。",
              website: "https://www.awok.co.jp/shopsearch/makiminato/",
              query: "A&W 牧港店 浦添市牧港4-9-1"
            }
          ]
        },
        {
          id: "day4-lunch",
          label: "B 隊午餐",
          time: "11:15–14:45 逛街時段內",
          location: "PARCO CITY 館內",
          fit: "逛街補貨含午餐",
          strategy: "Soup Stock Tokyo ＞ ピッツェリア マリノ ＞ THE PLATINUM；皆未預定。嚴格避五辛者先看當週菜單或向店家確認，三家都不保證有可吃主餐。",
          options: [
            {
              rank: "①首選",
              name: "Soup Stock Tokyo（1F Orange Zone）",
              rating: "",
              dietary: "官方素食標示（可能含五辛）",
              address: "浦添市西洲3-1-1 PARCO CITY 1F",
              hours: "10:00–22:00（L.O. 21:30）",
              highlights: ["ベジタリアン標示", "兒童餐", "兒童椅"],
              detail: "館內唯一查到官方素食標示者；選有「ベジタリアン」標記的湯或咖哩，標示不含肉、魚介、蛋奶。",
              caution: "可能含洋蔥等五辛；週菜單會變，12/21 當週再確認。未預定。",
              website: "https://www.soup-stock-tokyo.com/store/detail/?id=1610",
              query: "Soup Stock Tokyo 沖縄 浦添パルコシティ店"
            },
            {
              rank: "②備案",
              name: "ピッツェリア マリノ（3F Blue Zone）",
              rating: "",
              dietary: "義式；無官方素食標示",
              address: "浦添市西洲3-1-1 PARCO CITY 3F",
              hours: "11:00–22:00（L.O. 21:00）",
              highlights: ["80 席", "兒童菜單", "嬰兒車可入店"],
              detail: "B 隊與幼兒較好安排的披薩、義大利麵備案。",
              caution: "先問能否無肉、無魚介與高湯；避五辛另確認蒜和洋蔥。未預定。",
              website: "https://www.parcocity.jp/floorguide/detail/?scd=000072",
              query: "ピッツェリア マリノ PARCO CITY"
            },
            {
              rank: "③備案",
              name: "THE PLATINUM 沖縄（3F）",
              rating: "",
              dietary: "自助餐；無官方素食標示",
              address: "浦添市西洲3-1-1 PARCO CITY 3F",
              hours: "週一 11:00–22:00（L.O. 21:30）",
              highlights: ["120 席", "沙拉吧", "3 歲以下免費"],
              detail: "平日午餐大人 ¥2,198／小學生 ¥1,098／小學生未滿 ¥658／3 歲以下免費，飲料吧另計。",
              caution: "入場前先請店員確認沙拉、熟食、披薩與義麵的高湯和五辛，不能只看外觀挑菜。未預定。",
              website: "https://shop.create-restaurants.co.jp/cr1476/",
              query: "THE PLATINUM 沖縄 PARCO CITY"
            }
          ]
        },
        {
          id: "day4-dinner",
          label: "晚餐",
          time: "18:00",
          location: "國際通（步行自 HOTEL ANTEROOM NAHA 前島前往）",
          fit: "國際通（步行可達）",
          strategy: "自由吃：素食者 Tamatebako（純素）；葷食者可選國際通一蘭拉麵（24小時）。皆未預定。",
          options: [
            {
              rank: "①首選",
              name: "Tamatebako（玉手箱）",
              rating: "★4.7",
              dietary: "純素餐廳",
              address: "那覇市牧志3-10-7",
              phone: "098-943-2567",
              hours: "18:00–21:30（L.O. 21:00）；定休日未公布，現場確認",
              highlights: ["laksa", "花生豆腐", "海葡萄"],
              detail: "國際通周邊評分最高的純素餐廳；台灣五辛素安心。",
              caution: "18:00 開店、不接受訂位；店面小一人經營，建議開店前後抵達候位；有幼兒可坐但空間較擠。",
              website: "https://www.tamatebako-okinawa.com/",
              query: "Tamatebako 那覇市牧志"
            },
            {
              rank: "②",
              name: "Borrachos",
              rating: "★4.3",
              dietary: "墨西哥；葷素共食",
              address: "那覇市牧志1-3-31 太平アパート 1F",
              phone: "098-943-4488",
              hours: "週一 17:00–翌 2:00 涵蓋晚餐",
              highlights: ["蔬菜塔可", "豆泥捲餅可客製", "26 席可接團體"],
              detail: "墨西哥料理素食選項多；26 席可接團體；22:00 前禁菸，幼兒同行無虞。",
              caution: "僅列參考、未預定；8 人現場候位可能久等。",
              website: "https://borrachos-okinawa.com/",
              query: "Borrachos 那覇市牧志"
            },
            {
              rank: "③需先確認",
              name: "くにんだ",
              rating: "★4.41",
              dietary: "琉球料理；素食需確認",
              address: "那覇市松尾1-2-7 真喜屋ビル 1F（國際通縣廳入口步行 1 分）",
              phone: "050-5592-8588",
              hours: "11:00–15:00／17:00–22:00（L.O. 21:00）",
              highlights: ["8 人包廂", "兒童菜單、嬰兒車可入店"],
              detail: "高評價新派琉球料理；有 8 人包廂，兒童最友善。",
              caution: "僅列參考、未預定；晚餐單一套餐制、¥8,000–9,999／人，素食對應需先向店家確認。",
              website: "https://kuninda.jp/",
              query: "くにんだ 那覇市松尾"
            },
            {
              rank: "自由吃・葷食",
              name: "天然とんこつラーメン 一蘭 那覇国際通り店",
              dietary: "豚骨拉麵・葷食",
              address: "那霸市牧志1-2-24 琉球セントラルビル B1F",
              phone: "050-1808-9468",
              hours: "24小時（官方保留臨時調整）",
              highlights: ["國際通上", "73個味集中櫃檯席"],
              detail: "天然豚骨湯一蘭；無桌席，適合葷食者自由吃，不適合全團圍桌。",
              caution: "不是素食選項；未預定，現場候位。",
              query: "一蘭 那覇国際通り店"
            }
          ]
        }
      ]
    },
    day5: {
      meals: [
        {
          id: "day5-lunch",
          label: "午餐",
          time: "12:30",
          location: "iias 沖繩豐崎購物中心",
          fit: "還車後同一商場",
          strategy: "Crazy Spice ＞ Tacorice Cafe きじむなぁ ＞ 1F AEON 超市熟食；還車後不再移車。",
          options: [
            {
              rank: "①首選",
              name: "Crazy Spice（館內 1F 美食街）",
              rating: "★4.3",
              dietary: "印度咖哩",
              address: "豊見城市豊崎3-35，イーアス沖縄豊崎 1F 美食街",
              hours: "每日 10:00–21:00",
              highlights: ["豆類咖哩", "蔬菜咖哩", "8 人找位無壓力"],
              detail: "豆類咖哩、蔬菜咖哩、烤餅素食友善；美食街形式 8 人找位無壓力。",
              caution: "點餐時用日文溝通語確認咖哩不含肉、魚介、鰹だし。",
              website: "https://www.crazy-spice.com/",
              query: "Crazy Spice イーアス沖縄豊崎"
            },
            {
              rank: "②",
              name: "Tacorice Cafe きじむなぁ（館內 1F）",
              rating: "同品牌他店 4.4–4.7",
              dietary: "塔可飯（素食選項）",
              address: "豊見城市豊崎3-35，イーアス沖縄豊崎 1F",
              phone: "098-987-0858",
              hours: "每日 10:00–21:00",
              highlights: ["豆塔可飯", "歐姆蛋塔可飯（蛋素）"],
              detail: "菜單標註 vegetarian 選項（豆塔可飯）；歐姆蛋塔可飯為蛋素。",
              caution: "不需訂位；主動用日文溝通語確認是否含五辛與魚高湯。",
              website: "https://www.omutaco.com/",
              query: "タコライスカフェ きじむなぁ イーアス沖縄豊崎"
            },
            {
              rank: "③超市",
              name: "イオンスタイル豊崎（iias 1F AEON 超市）",
              dietary: "超市便當・熟食（葷素自選）",
              address: "豐見城市豊崎3-35 iias沖縄豊崎 1F",
              phone: "098-996-1315",
              hours: "超市 9:00–22:00；Food Service 10:00–22:00（L.O. 21:00）",
              highlights: ["便當熟食", "沖繩天婦羅", "店內餐飲"],
              detail: "便當、熟食、三明治與 Food Service；用餐區現場確認。",
              caution: "嚴格素食先看成分標示。",
              query: "イオンスタイル豊崎"
            }
          ]
        },
        {
          id: "day5-dinner",
          label: "B組晚餐",
          time: "建議 16:00–16:30 於 iias 提前用餐",
          location: "iias → 那霸機場",
          fit: "B組提前用餐",
          strategy: "B 組在 iias 先吃完整晚餐再去機場。",
          options: [
            {
              rank: "①iias",
              name: "Crazy Spice iias 店（同午餐）",
              rating: "★4.3",
              dietary: "印度咖哩",
              address: "豊見城市豊崎3-35 イーアス沖縄豊崎 1F",
              hours: "營業至 21:00，16:00 完全涵蓋",
              highlights: ["吃完再去機場", "免移車"],
              detail: "營業至 21:00，16:00 完全涵蓋；吃完再去機場。",
              caution: "點餐時用日文溝通語確認咖哩不含肉、魚介、鰹だし。",
              website: "https://www.crazy-spice.com/",
              query: "Crazy Spice イーアス沖縄豊崎"
            },
            {
              rank: "②iias",
              name: "Tacorice Cafe きじむなぁ iias 店",
              rating: "同品牌他店 4.4–4.7",
              dietary: "塔可飯",
              address: "豊見城市豊崎3-35 イーアス沖縄豊崎 1F",
              hours: "營業至 21:00",
              highlights: ["換口味備案"],
              detail: "中午吃咖哩的話，傍晚改吃歐姆蛋塔可飯／豆塔可飯換口味。",
              website: "https://www.omutaco.com/",
              query: "タコライスカフェ きじむなぁ イーアス沖縄豊崎"
            },
            {
              rank: "③機場備案",
              name: "HELIOS Naha Airport Brewery",
              rating: "—",
              dietary: "Pizza；非素食專門",
              address: "鏡水150，那霸機場際內連結航廈 4F",
              hours: "11:00–20:00（最後點餐 19:00）",
              highlights: ["瑪格麗特／四種起司披薩（奶素）", "精釀啤酒"],
              detail: "瑪格麗特／四種起司披薩為明確奶素選項；精釀啤酒＋披薩適合非素食團員同樂。",
              caution: "予約不可，8 人直接前往，尖峰可能需等位；用日文溝通語確認披薩醬料不含肉類。",
              website: "https://helios-airport-brewery.com/",
              instagram: "https://www.instagram.com/helios_naha_airportbrewery/",
              query: "HELIOS 那覇空港 ブルワリー"
            }
          ]
        }
      ]
    }
  }
};
