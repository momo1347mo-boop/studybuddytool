export type WebQuestion = {
  id: string;
  number: number;
  chapter: "law" | "command" | "ops" | "supervision";
  type: string;
  stem: string;
  options: [string, string][];
  answer: "A" | "B" | "C" | "D";
  explanation: string;
  reference: string;
  source: string;
  alsoFrom: string[];
};

export const questionBank: readonly WebQuestion[] = [
  {
    "id": "question-1",
    "number": 1,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《刑事訴訟程序條例》，無令拘捕的核心法定條件為？",
    "options": [
      [
        "A",
        "警員主觀覺得可疑即可拘捕"
      ],
      [
        "B",
        "有合理懷疑某人干犯或即將干犯可逮捕罪行"
      ],
      [
        "C",
        "單純市民投訴即可拘捕"
      ],
      [
        "D",
        "目擊爭吵即可無令拘捕"
      ]
    ],
    "answer": "B",
    "explanation": "參考PM拘捕章、《刑事訴訟程序條例》：無令拘捕必須具備客觀合理懷疑，針對可逮捕罪行。",
    "reference": "PM拘捕章、《刑事訴訟程序條例》",
    "source": "原有本地題庫・原第1題",
    "alsoFrom": []
  },
  {
    "id": "question-2",
    "number": 2,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下哪項屬於香港法例定義的可逮捕罪行？",
    "options": [
      [
        "A",
        "亂拋垃圾定額罰款"
      ],
      [
        "B",
        "普通襲擊（最高監禁3年）"
      ],
      [
        "C",
        "違例泊"
      ],
      [
        "D",
        "隨街吸煙"
      ]
    ],
    "answer": "B",
    "explanation": "PM刑事分類：最高監禁12個月或以上為可逮捕罪行，普通襲擊符合。",
    "reference": "PM刑事分類",
    "source": "原有本地題庫・原第2題",
    "alsoFrom": []
  },
  {
    "id": "question-3",
    "number": 3,
    "chapter": "law",
    "type": "單選題",
    "stem": "合法拘捕當下，警務人員必須執行哪項法定動作？",
    "options": [
      [
        "A",
        "只事後解釋拘捕理由"
      ],
      [
        "B",
        "當場清晰告知被捕人拘捕原因"
      ],
      [
        "C",
        "無需告知任何理由"
      ],
      [
        "D",
        "錄完口供再解釋"
      ]
    ],
    "answer": "B",
    "explanation": "《刑事訴訟程序條例》：拘捕時必須即時向當事人說明拘捕理由。",
    "reference": "《刑事訴訟程序條例》",
    "source": "原有本地題庫・原第3題",
    "alsoFrom": []
  },
  {
    "id": "question-4",
    "number": 4,
    "chapter": "law",
    "type": "單選題",
    "stem": "未獲搜查令，一般情況下不可進入私人住宅，以下哪項屬法定無令入屋例外？",
    "options": [
      [
        "A",
        "只為詢問普通市民"
      ],
      [
        "B",
        "即時拯救生命或防止嚴重身體傷害"
      ],
      [
        "C",
        "懷疑屋內有人欠債"
      ],
      [
        "D",
        "懷疑有人深夜噪音滋擾"
      ]
    ],
    "answer": "B",
    "explanation": "PGO44章、《刑事訴訟程序條例》：拯救生命屬無令進入住宅合法例外。",
    "reference": "PGO44章、《刑事訴訟程序條例》",
    "source": "原有本地題庫・原第4題",
    "alsoFrom": []
  },
  {
    "id": "question-5",
    "number": 5,
    "chapter": "law",
    "type": "單選題",
    "stem": "拘捕後合法人身搜查權限，描述正確？",
    "options": [
      [
        "A",
        "街上隨便脫衣搜任何路人"
      ],
      [
        "B",
        "合法拘捕後可搜身尋找武器、證物，顧及私隱尊嚴"
      ],
      [
        "C",
        "未拘捕亦可隨意搜市民"
      ],
      [
        "D",
        "搜身無需任何記錄"
      ]
    ],
    "answer": "B",
    "explanation": "PM搜查人身章：合法拘捕後可進行合理搜身，須同性人員、有記錄、保障尊嚴。",
    "reference": "PM搜查人身章",
    "source": "原有本地題庫・原第5題",
    "alsoFrom": []
  },
  {
    "id": "question-6",
    "number": 6,
    "chapter": "law",
    "type": "單選題",
    "stem": "《公安條例》主要規管範圍不包括？",
    "options": [
      [
        "A",
        "公眾集會、遊行"
      ],
      [
        "B",
        "公眾地方騷亂"
      ],
      [
        "C",
        "街頭普通民事債務糾紛"
      ],
      [
        "D",
        "未經批准聚集"
      ]
    ],
    "answer": "C",
    "explanation": "《公安條例》針對公眾集結、騷亂，不處理私人債務糾紛。",
    "reference": "《公安條例》",
    "source": "原有本地題庫・原第6題",
    "alsoFrom": []
  },
  {
    "id": "question-7",
    "number": 7,
    "chapter": "law",
    "type": "單選題",
    "stem": "截停及盤查的法定先決條件？",
    "options": [
      [
        "A",
        "單純衣裝打扮不喜歡"
      ],
      [
        "B",
        "有客觀合理懷疑涉及犯罪/藏違禁品"
      ],
      [
        "C",
        "路人走路速度慢"
      ],
      [
        "D",
        "單獨夜間行走"
      ]
    ],
    "answer": "B",
    "explanation": "FPM3-02：截停盤查必須有合理懷疑，不可憑外貌隨意截查。",
    "reference": "FPM3-02",
    "source": "原有本地題庫・原第7題",
    "alsoFrom": []
  },
  {
    "id": "question-8",
    "number": 8,
    "chapter": "law",
    "type": "單選題",
    "stem": "使用武力的核心法律原則（相稱性原則）？",
    "options": [
      [
        "A",
        "對方反抗即可盡量使用最大武力"
      ],
      [
        "B",
        "只使用達成合法目的最低合理武力"
      ],
      [
        "C",
        "只要懷疑罪犯可隨便揮棍"
      ],
      [
        "D",
        "使用武力不用事後寫報告"
      ]
    ],
    "answer": "B",
    "explanation": "PGO29章、《警隊條例》：武力必須合理、最低程度，事後須呈報。",
    "reference": "PGO29章、《警隊條例》",
    "source": "原有本地題庫・原第8題",
    "alsoFrom": []
  },
  {
    "id": "question-9",
    "number": 9,
    "chapter": "law",
    "type": "單選題",
    "stem": "下列證據法庭極大機會不予接納？",
    "options": [
      [
        "A",
        "合法搜查取得兇器"
      ],
      [
        "B",
        "威嚇、利誘下取得招認口供"
      ],
      [
        "C",
        "閉路電視完整錄影"
      ],
      [
        "D",
        "獨立目擊證人供詞"
      ]
    ],
    "answer": "B",
    "explanation": "《證據條例》：非自願、透過不當手段取得口供通常被法庭排除。",
    "reference": "《證據條例》",
    "source": "原有本地題庫・原第9題",
    "alsoFrom": []
  },
  {
    "id": "question-10",
    "number": 10,
    "chapter": "law",
    "type": "單選題",
    "stem": "可逮捕罪行與非可逮捕罪行最大分野？",
    "options": [
      [
        "A",
        "罰款金額高低"
      ],
      [
        "B",
        "最高法定監禁年期是否達12個月"
      ],
      [
        "C",
        "是否發生在公眾地方"
      ],
      [
        "D",
        "是否有人受傷"
      ]
    ],
    "answer": "B",
    "explanation": "PM刑事分類標準：12個月監禁為分界線。",
    "reference": "PM刑事分類標準",
    "source": "原有本地題庫・原第10題",
    "alsoFrom": []
  },
  {
    "id": "question-11",
    "number": 11,
    "chapter": "law",
    "type": "單選題",
    "stem": "警員合理懷疑車內藏毒品，無搜查令下能否搜查車？",
    "options": [
      [
        "A",
        "完全不能，必須等裁判官手令"
      ],
      [
        "B",
        "可依法無令搜查車輛"
      ],
      [
        "C",
        "只能等候車主同意"
      ],
      [
        "D",
        "只可肉眼觀察不能觸碰"
      ]
    ],
    "answer": "B",
    "explanation": "《危險藥物條例》、PGO44章：合理懷涉毒品可無令搜查車輛。",
    "reference": "《危險藥物條例》、PGO44章",
    "source": "原有本地題庫・原第11題",
    "alsoFrom": []
  },
  {
    "id": "question-12",
    "number": 12,
    "chapter": "law",
    "type": "單選題",
    "stem": "扣留未經起訴人士的一般法定時限上限？",
    "options": [
      [
        "A",
        "24小時"
      ],
      [
        "B",
        "48小時"
      ],
      [
        "C",
        "72小時"
      ],
      [
        "D",
        "7天"
      ]
    ],
    "answer": "B",
    "explanation": "FPM4-03：未經裁判官批准延長，扣留上限48小時，到期必須釋放或落案。",
    "reference": "FPM4-03",
    "source": "原有本地題庫・原第12題",
    "alsoFrom": []
  },
  {
    "id": "question-13",
    "number": 13,
    "chapter": "law",
    "type": "單選題",
    "stem": "被捕人士享緘默權，警務人員錯誤做法？",
    "options": [
      [
        "A",
        "拘捕後盤問前讀出標準警誡"
      ],
      [
        "B",
        "告知不說話不會自動視為有罪"
      ],
      [
        "C",
        "因當事人緘默而恐嚇會加重刑罰"
      ],
      [
        "D",
        "完整記錄當事人拒絕作答情況"
      ]
    ],
    "answer": "C",
    "explanation": "PM盤問指引：不可因行使緘默權作出威嚇。",
    "reference": "PM盤問指引",
    "source": "原有本地題庫・原第13題",
    "alsoFrom": []
  },
  {
    "id": "question-14",
    "number": 14,
    "chapter": "law",
    "type": "單選題",
    "stem": "脫衣徹底搜查，正確執行場景？",
    "options": [
      [
        "A",
        "公眾行人路隨即脫衣搜查"
      ],
      [
        "B",
        "獨立私隱房間、同性人員、有見證"
      ],
      [
        "C",
        "街邊警車旁開篷搜查"
      ],
      [
        "D",
        "多人圍觀下執行"
      ]
    ],
    "answer": "B",
    "explanation": "PGO44章：徹底脫搜不可於公眾地方進行，保障私隱。",
    "reference": "PGO44章",
    "source": "原有本地題庫・原第14題",
    "alsoFrom": []
  },
  {
    "id": "question-15",
    "number": 15,
    "chapter": "law",
    "type": "單選題",
    "stem": "傳聞證據一般法庭不接納，原因是？",
    "options": [
      [
        "A",
        "證人講話一定是謊言"
      ],
      [
        "B",
        "無法交叉盤問原始說話人，真偽難核實"
      ],
      [
        "C",
        "文字記錄不清晰"
      ],
      [
        "D",
        "沒有拍攝錄影"
      ]
    ],
    "answer": "B",
    "explanation": "《證據條例》證據基本概念：傳聞缺乏交叉盤問基礎，原則不獲接納。",
    "reference": "《證據條例》證據基本概念",
    "source": "原有本地題庫・原第15題",
    "alsoFrom": []
  },
  {
    "id": "question-16",
    "number": 16,
    "chapter": "law",
    "type": "單選題",
    "stem": "《危險藥物條例》賦予警員哪項權力？",
    "options": [
      [
        "A",
        "隨意入民居搜查毒品"
      ],
      [
        "B",
        "合理懷疑藏毒可截停、搜身、搜查車"
      ],
      [
        "C",
        "懷疑吸煙人士可無令拘捕"
      ],
      [
        "D",
        "普通路人可隨便盤問藥物史"
      ]
    ],
    "answer": "B",
    "explanation": "《危險藥物條例》法定執法權限。",
    "reference": "《危險藥物條例》",
    "source": "原有本地題庫・原第16題",
    "alsoFrom": []
  },
  {
    "id": "question-17",
    "number": 17,
    "chapter": "law",
    "type": "單選題",
    "stem": "搜查令有效期與適用範圍正確描述？",
    "options": [
      [
        "A",
        "永久有效，可搜附近所有大廈"
      ],
      [
        "B",
        "指明地址、物品，設有時限"
      ],
      [
        "C",
        "口頭通知等同搜查令"
      ],
      [
        "D",
        "可隨時擴大搜查單位"
      ]
    ],
    "answer": "B",
    "explanation": "PGO44章：搜查令列明地址、物品、有效期限，不可隨意擴展範圍。",
    "reference": "PGO44章",
    "source": "原有本地題庫・原第17題",
    "alsoFrom": []
  },
  {
    "id": "question-18",
    "number": 18,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下哪類人士不可以強迫作控方證人？",
    "options": [
      [
        "A",
        "施虐者配偶，無家庭暴力相關控罪"
      ],
      [
        "B",
        "涉及襲擊配偶案件的配偶"
      ],
      [
        "C",
        "未成年受害兒童"
      ],
      [
        "D",
        "目擊市民"
      ]
    ],
    "answer": "A",
    "explanation": "《刑事訴訟程序條例》：普通刑事案件配偶無強制作證責任。",
    "reference": "《刑事訴訟程序條例》",
    "source": "原有本地題庫・原第18題",
    "alsoFrom": []
  },
  {
    "id": "question-19",
    "number": 19,
    "chapter": "law",
    "type": "單選題",
    "stem": "高速追截車輛，哪個情況必須即時終止追截？",
    "options": [
      [
        "A",
        "被追車只犯輕微違例，追截風險更高"
      ],
      [
        "B",
        "目標車輕微超速"
      ],
      [
        "C",
        "路面車少、視線清晰"
      ],
      [
        "D",
        "目標車載少量貨物"
      ]
    ],
    "answer": "A",
    "explanation": "PGO29-12：追截風險大於罪行風險，必須停止。",
    "reference": "PGO29-12",
    "source": "原有本地題庫・原第19題",
    "alsoFrom": []
  },
  {
    "id": "question-20",
    "number": 20,
    "chapter": "law",
    "type": "單選題",
    "stem": "槍械合法使用唯一法定情況？",
    "options": [
      [
        "A",
        "懷疑路人偷東西即拔槍"
      ],
      [
        "B",
        "保護任何人免受生命/嚴重身體威脅"
      ],
      [
        "C",
        "單純防止疑犯逃走"
      ],
      [
        "D",
        "群眾吵鬧示威驅散"
      ]
    ],
    "answer": "B",
    "explanation": "PGO29-03：槍械只用於生命受威脅場景。",
    "reference": "PGO29-03",
    "source": "原有本地題庫・原第20題",
    "alsoFrom": []
  },
  {
    "id": "question-21",
    "number": 21,
    "chapter": "law",
    "type": "單選題",
    "stem": "證物鏈（Chain of Evidence）核心作用？",
    "options": [
      [
        "A",
        "方便內部存檔分類"
      ],
      [
        "B",
        "證物由撿獲至呈堂無替換、污染，獲法庭接納"
      ],
      [
        "C",
        "純粹行政文書"
      ],
      [
        "D",
        "統一證物編碼"
      ]
    ],
    "answer": "B",
    "explanation": "PM證物處理章：完整保管鏈是證據可接納關鍵。",
    "reference": "PM證物處理章",
    "source": "原有本地題庫・原第21題",
    "alsoFrom": []
  },
  {
    "id": "question-22",
    "number": 22,
    "chapter": "law",
    "type": "單選題",
    "stem": "市民拒絕自願提供指模，警員正確？",
    "options": [
      [
        "A",
        "強行扣押索取指模"
      ],
      [
        "B",
        "具備法定理由、獲授權官員批准才可強制提取"
      ],
      [
        "C",
        "大聲責罵市民"
      ],
      [
        "D",
        "記錄市民不合作直接拘捕"
      ]
    ],
    "answer": "B",
    "explanation": "《刑事訴訟程序條例》：非自願生物樣本須符合法定條件及高級人員授權。",
    "reference": "《刑事訴訟程序條例》",
    "source": "原有本地題庫・原第22題",
    "alsoFrom": []
  },
  {
    "id": "question-23",
    "number": 23,
    "chapter": "law",
    "type": "單選題",
    "stem": "自願搜查處所，有效同意條件不包括？",
    "options": [
      [
        "A",
        "完全自願無威脅"
      ],
      [
        "B",
        "清楚明白搜查範圍"
      ],
      [
        "C",
        "警員暗示不配合會拘捕"
      ],
      [
        "D",
        "事後書面記錄同意情況"
      ]
    ],
    "answer": "C",
    "explanation": "PGO44章：任何脅迫、暗示下的同意無法律效力。",
    "reference": "PGO44章",
    "source": "原有本地題庫・原第23題",
    "alsoFrom": []
  },
  {
    "id": "question-24",
    "number": 24,
    "chapter": "law",
    "type": "單選題",
    "stem": "道路截查車輛法定理由？",
    "options": [
      [
        "A",
        "隨機抽樣無任何懷疑"
      ],
      [
        "B",
        "有合理理由懷疑涉交通/刑事罪行"
      ],
      [
        "C",
        "看不順眼車主"
      ],
      [
        "D",
        "車輛外觀舊"
      ]
    ],
    "answer": "B",
    "explanation": "《道路交通條例》：截查須有客觀合理理由。",
    "reference": "《道路交通條例》",
    "source": "原有本地題庫・原第24題",
    "alsoFrom": []
  },
  {
    "id": "question-25",
    "number": 25,
    "chapter": "law",
    "type": "單選題",
    "stem": "未成年（16歲以下）錄取口供法定要求？",
    "options": [
      [
        "A",
        "無需任何成年人在場"
      ],
      [
        "B",
        "盡量有家長/合適成人在場見證"
      ],
      [
        "C",
        "單獨與警員會面即可"
      ],
      [
        "D",
        "口供無需解釋簡單用語"
      ]
    ],
    "answer": "B",
    "explanation": "PM少年證據程序：未成年錄取口供須有合適成人陪同。",
    "reference": "PM少年證據程序",
    "source": "原有本地題庫・原第25題",
    "alsoFrom": []
  },
  {
    "id": "question-26",
    "number": 26,
    "chapter": "law",
    "type": "單選題",
    "stem": "「表面證據」定義正確？",
    "options": [
      [
        "A",
        "百分百確定疑犯有罪"
      ],
      [
        "B",
        "證據充足，若被告無合理解釋法庭可裁罪"
      ],
      [
        "C",
        "只有單一目擊者即屬表面證"
      ],
      [
        "D",
        "僅憑贓物即定有罪"
      ]
    ],
    "answer": "B",
    "explanation": "檢控標準概念，PM刑事章。",
    "reference": "PM刑事章",
    "source": "原有本地題庫・原第26題",
    "alsoFrom": []
  },
  {
    "id": "question-27",
    "number": 27,
    "chapter": "law",
    "type": "單選題",
    "stem": "警員目睹有人當場搶劫，可執行？",
    "options": [
      [
        "A",
        "必須先申請搜查令"
      ],
      [
        "B",
        "即時無令拘捕"
      ],
      [
        "C",
        "只能記下資料稍後跟蹤"
      ],
      [
        "D",
        "只可口頭警告不可扣留"
      ]
    ],
    "answer": "B",
    "explanation": "《刑事訴訟程序條例》：當場干犯可逮捕罪行可行使無令拘捕。",
    "reference": "《刑事訴訟程序條例》",
    "source": "原有本地題庫・原第27題",
    "alsoFrom": []
  },
  {
    "id": "question-28",
    "number": 28,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下哪項屬間接環境證據？",
    "options": [
      [
        "A",
        "目擊者親眼目睹作案"
      ],
      [
        "B",
        "現場疑犯指紋"
      ],
      [
        "C",
        "完整閉路電視作案片段"
      ],
      [
        "D",
        "受害人親身指認"
      ]
    ],
    "answer": "B",
    "explanation": "指紋無法直接證明犯案，屬環境間接證據。",
    "reference": "證據基本概念",
    "source": "原有本地題庫・原第28題",
    "alsoFrom": []
  },
  {
    "id": "question-29",
    "number": 29,
    "chapter": "law",
    "type": "單選題",
    "stem": "扣留室內，被捕人士要求飲用水，警務人員應如何處理？",
    "options": [
      [
        "A",
        "一律拒絕提供"
      ],
      [
        "B",
        "在合理情況下供應並記錄相關安排"
      ],
      [
        "C",
        "必須錄完口供才提供"
      ],
      [
        "D",
        "需要收費才可提供"
      ]
    ],
    "answer": "B",
    "explanation": "FPM4-03扣留人士福利守則：被扣留人士合理生理需求應予滿足，並記錄處理過程。",
    "reference": "FPM4-03",
    "source": "原有本地題庫・原第29題",
    "alsoFrom": []
  },
  {
    "id": "question-30",
    "number": 30,
    "chapter": "law",
    "type": "單選題",
    "stem": "處理認人辨認，哪個做法違反公平原則？",
    "options": [
      [
        "A",
        "多名外貌相近人士一同排隊"
      ],
      [
        "B",
        "暗示第3位是疑犯"
      ],
      [
        "C",
        "不向證人展示事前疑犯照片"
      ],
      [
        "D",
        "全程錄影記錄"
      ]
    ],
    "answer": "B",
    "explanation": "PGO43章：引導、暗示會導致認人證據作廢。",
    "reference": "PGO43章",
    "source": "原有本地題庫・原第30題",
    "alsoFrom": []
  },
  {
    "id": "question-31",
    "number": 31,
    "chapter": "law",
    "type": "單選題",
    "stem": "《防止賄賂條例》核心規管警務人員事項？",
    "options": [
      [
        "A",
        "只規限下班私人生意"
      ],
      [
        "B",
        "任何未獲批准利益、禮物不可收受"
      ],
      [
        "C",
        "公開紀念品全部可收下"
      ],
      [
        "D",
        "市民小食無限制"
      ]
    ],
    "answer": "B",
    "explanation": "PO51利益申報章：任何利益須批准方可接受。",
    "reference": "PO51利益申報章",
    "source": "原有本地題庫・原第31題",
    "alsoFrom": []
  },
  {
    "id": "question-32",
    "number": 32,
    "chapter": "law",
    "type": "單選題",
    "stem": "無令拘捕後48小時屆滿，無足夠證據如何處理？",
    "options": [
      [
        "A",
        "繼續無限期扣留"
      ],
      [
        "B",
        "釋放當事人"
      ],
      [
        "C",
        "直接落案控輕微罪名"
      ],
      [
        "D",
        "轉移其他警署延長扣留"
      ]
    ],
    "answer": "B",
    "explanation": "法定強制要求，無證據必須釋放。",
    "reference": "FPM4-03",
    "source": "原有本地題庫・原第32題",
    "alsoFrom": []
  },
  {
    "id": "question-33",
    "number": 33,
    "chapter": "law",
    "type": "單選題",
    "stem": "懷疑屋內有人即將被襲擊，SG無搜查令可？",
    "options": [
      [
        "A",
        "不可進入，等裁判官手令"
      ],
      [
        "B",
        "無令入屋拯救生命"
      ],
      [
        "C",
        "只在門外勸說"
      ],
      [
        "D",
        "致電屋主詢問同意"
      ]
    ],
    "answer": "B",
    "explanation": "法定緊急拯救例外。",
    "reference": "PGO44章、《刑事訴訟程序條例》",
    "source": "原有本地題庫・原第33題",
    "alsoFrom": []
  },
  {
    "id": "question-34",
    "number": 34,
    "chapter": "law",
    "type": "單選題",
    "stem": "口供內有市民不明白專業警務用語，警員必須？",
    "options": [
      [
        "A",
        "直接繼續錄不用解釋"
      ],
      [
        "B",
        "以淺白語解釋至完全明白"
      ],
      [
        "C",
        "叫市民自行查字典"
      ],
      [
        "D",
        "跳過該條問題"
      ]
    ],
    "answer": "B",
    "explanation": "PM口供錄取標準，保障口供自願及清晰。",
    "reference": "PM口供錄取標準",
    "source": "原有本地題庫・原第34題",
    "alsoFrom": []
  },
  {
    "id": "question-35",
    "number": 35,
    "chapter": "law",
    "type": "單選題",
    "stem": "手銬等約束工具合法使用理由？",
    "options": [
      [
        "A",
        "作為懲罰工具"
      ],
      [
        "B",
        "防止逃跑、暴力傷人"
      ],
      [
        "C",
        "只要拘捕必上手銬"
      ],
      [
        "D",
        "押解普通市民作預防"
      ]
    ],
    "answer": "B",
    "explanation": "FPM29章：約束工具只用於安全風險管控，不可懲罰。",
    "reference": "FPM29章",
    "source": "原有本地題庫・原第35題",
    "alsoFrom": []
  },
  {
    "id": "question-36",
    "number": 36,
    "chapter": "law",
    "type": "單選題",
    "stem": "《道路交通條例》下非可逮捕違例一般處理？",
    "options": [
      [
        "A",
        "即時無令拘捕"
      ],
      [
        "B",
        "發定額罰款傳票"
      ],
      [
        "C",
        "直接扣押車輛"
      ],
      [
        "D",
        "帶回警署盤問"
      ]
    ],
    "answer": "B",
    "explanation": "泊車、輕微超速等定額罰款不適用拘捕。",
    "reference": "《道路交通條例》",
    "source": "原有本地題庫・原第36題",
    "alsoFrom": []
  },
  {
    "id": "question-37",
    "number": 37,
    "chapter": "law",
    "type": "單選題",
    "stem": "匿名電話無任何客觀佐證，能否作為無令拘捕合理懷疑基礎？",
    "options": [
      [
        "A",
        "足夠直接拘捕"
      ],
      [
        "B",
        "單純匿名消息不足夠，需補充客觀線索"
      ],
      [
        "C",
        "只要有人打電話便可"
      ],
      [
        "D",
        "匿名比目擊證人優先"
      ]
    ],
    "answer": "B",
    "explanation": "合理懷疑必須有客觀事實支撐，單一匿名舉報不足。",
    "reference": "合理懷疑原則",
    "source": "原有本地題庫・原第37題",
    "alsoFrom": []
  },
  {
    "id": "question-38",
    "number": 38,
    "chapter": "law",
    "type": "單選題",
    "stem": "檢獲毒品秤量法定標準？",
    "options": [
      [
        "A",
        "拆開包裝只算藥物淨重"
      ],
      [
        "B",
        "連同原有包裝一併秤量"
      ],
      [
        "C",
        "估計重量無需磅秤"
      ],
      [
        "D",
        "只憑目測估算"
      ]
    ],
    "answer": "B",
    "explanation": "PGO32章：毒品重量包含原有包裝，法庭標準。",
    "reference": "PGO32章",
    "source": "原有本地題庫・原第38題",
    "alsoFrom": []
  },
  {
    "id": "question-39",
    "number": 39,
    "chapter": "law",
    "type": "單選題",
    "stem": "被捕人士要求接見律師，警務人員正確？",
    "options": [
      [
        "A",
        "完成所有口供才安排"
      ],
      [
        "B",
        "合理範圍內安排會面並記錄"
      ],
      [
        "C",
        "完全拒絕任何律師會面"
      ],
      [
        "D",
        "只允電話溝不通面"
      ]
    ],
    "answer": "B",
    "explanation": "FPM4-03：被扣留人士有權尋求法律代表。",
    "reference": "FPM4-03",
    "source": "原有本地題庫・原第39題",
    "alsoFrom": []
  },
  {
    "id": "question-40",
    "number": 40,
    "chapter": "law",
    "type": "單選題",
    "stem": "群眾騷亂場景，槍械合法使用條件？",
    "options": [
      [
        "A",
        "為驅散人群隨便開槍"
      ],
      [
        "B",
        "有人生命受即時威脅才可使用"
      ],
      [
        "C",
        "只要多人聚集即可拔槍"
      ],
      [
        "D",
        "對丟雜物人士射擊"
      ]
    ],
    "answer": "B",
    "explanation": "PGO29武力使用章。",
    "reference": "PGO29武力使用章",
    "source": "原有本地題庫・原第40題",
    "alsoFrom": []
  },
  {
    "id": "question-41",
    "number": 41,
    "chapter": "law",
    "type": "單選題",
    "stem": "市民自願提供書面陳述，警員不可？",
    "options": [
      [
        "A",
        "協助解釋用字"
      ],
      [
        "B",
        "替市民修改內容美化"
      ],
      [
        "C",
        "確認他明白每一句"
      ],
      [
        "D",
        "讓市民自行簽署確認"
      ]
    ],
    "answer": "B",
    "explanation": "自願陳述內容必須完全屬當事人表述，不可代改。",
    "reference": "自願陳述程序",
    "source": "原有本地題庫・原第41題",
    "alsoFrom": []
  },
  {
    "id": "question-42",
    "number": 42,
    "chapter": "law",
    "type": "單選題",
    "stem": "搜查令執行完畢正本、副本處理？",
    "options": [
      [
        "A",
        "正本丟棄，副本留單位"
      ],
      [
        "B",
        "副本交處所負責，正本交回裁判官"
      ],
      [
        "C",
        "兩份都存放案內"
      ],
      [
        "D",
        "兩份隨意處理"
      ]
    ],
    "answer": "B",
    "explanation": "PGO44搜查令程序。",
    "reference": "PGO44搜查令程序",
    "source": "原有本地題庫・原第42題",
    "alsoFrom": [
      "原有本地題庫・原第174題"
    ]
  },
  {
    "id": "question-43",
    "number": 43,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下哪項物品不可隨意沒收？",
    "options": [
      [
        "A",
        "非法槍械"
      ],
      [
        "B",
        "市民合法家用菜刀無犯罪關連"
      ],
      [
        "C",
        "懷疑偽鈔"
      ],
      [
        "D",
        "袋內海洛英"
      ]
    ],
    "answer": "B",
    "explanation": "無犯罪證據的合法日常物品不可扣押。",
    "reference": "證物扣押原則",
    "source": "原有本地題庫・原第43題",
    "alsoFrom": []
  },
  {
    "id": "question-44",
    "number": 44,
    "chapter": "law",
    "type": "單選題",
    "stem": "證物運送途中損毀，法定處理第一步？",
    "options": [
      [
        "A",
        "隱瞞不向上報"
      ],
      [
        "B",
        "即時向上級書面匯報完整事件"
      ],
      [
        "C",
        "自行尋找替代品"
      ],
      [
        "D",
        "銷毀損壞證物"
      ]
    ],
    "answer": "B",
    "explanation": "PM證物保管：任何損毀必須即時呈報記錄。",
    "reference": "PM證物保管",
    "source": "原有本地題庫・原第44題",
    "alsoFrom": []
  },
  {
    "id": "question-45",
    "number": 45,
    "chapter": "law",
    "type": "單選題",
    "stem": "少年SP警誡適用前提不包括？",
    "options": [
      [
        "A",
        "少年認罪"
      ],
      [
        "B",
        "證據充足"
      ],
      [
        "C",
        "牽涉嚴重暴力殺人案"
      ],
      [
        "D",
        "家長同意"
      ]
    ],
    "answer": "C",
    "explanation": "PG34章嚴重暴力重罪不適用SP警誡。",
    "reference": "PG34章",
    "source": "原有本地題庫・原第45題",
    "alsoFrom": []
  },
  {
    "id": "question-46",
    "number": 46,
    "chapter": "law",
    "type": "單選題",
    "stem": "公眾地方合理懷疑藏攻擊性武器，警員權力？",
    "options": [
      [
        "A",
        "不可截查"
      ],
      [
        "B",
        "可截停、搜身、符合條件拘捕"
      ],
      [
        "C",
        "只能遠距觀察"
      ],
      [
        "D",
        "需搜查令才可搜身"
      ]
    ],
    "answer": "B",
    "explanation": "《攻擊性武器條例》法定權限。",
    "reference": "《攻擊性武器條例》",
    "source": "原有本地題庫・原第46題",
    "alsoFrom": []
  },
  {
    "id": "question-47",
    "number": 47,
    "chapter": "law",
    "type": "單選題",
    "stem": "處理傳票（Summons）描述正確？",
    "options": [
      [
        "A",
        "傳票等同拘捕令"
      ],
      [
        "B",
        "僅命令市民到法庭應訊，一般不涉及拘捕"
      ],
      [
        "C",
        "收到傳票必須上手銬"
      ],
      [
        "D",
        "傳票由SG簽發"
      ]
    ],
    "answer": "B",
    "explanation": "《刑事訴訟程序條例》傳票定義。",
    "reference": "《刑事訴訟程序條例》傳票定義",
    "source": "原有本地題庫・原第47題",
    "alsoFrom": []
  },
  {
    "id": "question-48",
    "number": 48,
    "chapter": "law",
    "type": "單選題",
    "stem": "有關證人保護，證人害怕報復拒作供，警員不可？",
    "options": [
      [
        "A",
        "恐嚇強迫出庭"
      ],
      [
        "B",
        "解釋法律責任"
      ],
      [
        "C",
        "啟動證人保護機制"
      ],
      [
        "D",
        "完整記錄證人立場"
      ]
    ],
    "answer": "A",
    "explanation": "強迫證人屬違法，可啟動保護程序。",
    "reference": "證人保護程序",
    "source": "原有本地題庫・原第48題",
    "alsoFrom": []
  },
  {
    "id": "question-49",
    "number": 49,
    "chapter": "law",
    "type": "單選題",
    "stem": "同一搜查令只授權A單位，警員能否搜查隔離B單位？",
    "options": [
      [
        "A",
        "可以一併搜查"
      ],
      [
        "B",
        "絕對不可超出列明地址"
      ],
      [
        "C",
        "只要懷疑便可擴展"
      ],
      [
        "D",
        "得到屋主口頭同意即可"
      ]
    ],
    "answer": "B",
    "explanation": "搜查令範圍具法定約束力，不可自行擴展。",
    "reference": "PGO44章",
    "source": "原有本地題庫・原第49題",
    "alsoFrom": []
  },
  {
    "id": "question-50",
    "number": 50,
    "chapter": "law",
    "type": "單選題",
    "stem": "執行武力後書面報告要求？",
    "options": [
      [
        "A",
        "只有有人受傷才寫"
      ],
      [
        "B",
        "任何武力使用均須完整呈報"
      ],
      [
        "C",
        "輕微推撞不用記"
      ],
      [
        "D",
        "只口頭匯報不用文件"
      ]
    ],
    "answer": "B",
    "explanation": "PGO29強制書面報告規定。",
    "reference": "PGO29強制書面報告規定",
    "source": "原有本地題庫・原第50題",
    "alsoFrom": []
  },
  {
    "id": "question-51",
    "number": 51,
    "chapter": "law",
    "type": "單選題",
    "stem": "《警隊條例》訂定核心內容？",
    "options": [
      [
        "A",
        "只處理交通違例"
      ],
      [
        "B",
        "警務人員權力、紀律、架構"
      ],
      [
        "C",
        "規管市民遊行"
      ],
      [
        "D",
        "毒品分類標準"
      ]
    ],
    "answer": "B",
    "explanation": "《警隊條例》為警務人員根本法例。",
    "reference": "《警隊條例》",
    "source": "原有本地題庫・原第51題",
    "alsoFrom": []
  },
  {
    "id": "question-52",
    "number": 52,
    "chapter": "law",
    "type": "單選題",
    "stem": "懷疑內腔藏毒人士，授權醫生檢查最低職級？",
    "options": [
      [
        "A",
        "SG"
      ],
      [
        "B",
        "IP或以上"
      ],
      [
        "C",
        "SS"
      ],
      [
        "D",
        "普通PC"
      ]
    ],
    "answer": "B",
    "explanation": "FPM32章：體腔檢查須IP授權。",
    "reference": "FPM32章",
    "source": "原有本地題庫・原第52題",
    "alsoFrom": []
  },
  {
    "id": "question-53",
    "number": 53,
    "chapter": "law",
    "type": "單選題",
    "stem": "盤問未拘捕路人，市民有權？",
    "options": [
      [
        "A",
        "強制跟回警署協助調查"
      ],
      [
        "B",
        "隨時終止盤問離開"
      ],
      [
        "C",
        "必須回答所有問題"
      ],
      [
        "D",
        "強行搜身配合"
      ]
    ],
    "answer": "B",
    "explanation": "未拘捕人士無協助調查強制責任。",
    "reference": "盤問程序",
    "source": "原有本地題庫・原第53題",
    "alsoFrom": []
  },
  {
    "id": "question-54",
    "number": 54,
    "chapter": "law",
    "type": "單選題",
    "stem": "閉路電視片段作證先決條件？",
    "options": [
      [
        "A",
        "片段隨意剪接後使用"
      ],
      [
        "B",
        "完整無篡改、保管鏈清晰"
      ],
      [
        "C",
        "只需要拍到人影即可"
      ],
      [
        "D",
        "無需記錄來源"
      ]
    ],
    "answer": "B",
    "explanation": "證物鏈適用於錄影證據。",
    "reference": "證物鏈及錄影證據程序",
    "source": "原有本地題庫・原第54題",
    "alsoFrom": []
  },
  {
    "id": "question-55",
    "number": 55,
    "chapter": "law",
    "type": "單選題",
    "stem": "市民聲稱被警員毆打並出示傷勢，第一步？",
    "options": [
      [
        "A",
        "直接否定市民說法"
      ],
      [
        "B",
        "安排醫療檢驗並記錄"
      ],
      [
        "C",
        "即時質疑市民動機"
      ],
      [
        "D",
        "拖延數小時再處理"
      ]
    ],
    "answer": "B",
    "explanation": "FPM4扣留投訴程序。",
    "reference": "FPM4扣留投訴程序",
    "source": "原有本地題庫・原第55題",
    "alsoFrom": []
  },
  {
    "id": "question-56",
    "number": 56,
    "chapter": "law",
    "type": "單選題",
    "stem": "外國遊客失竊，無本地證人，警員能否拒絕接報？",
    "options": [
      [
        "A",
        "無證據直接拒絕"
      ],
      [
        "B",
        "仍須正式開案記錄並展開調查"
      ],
      [
        "C",
        "只勸遊客自行找賊"
      ],
      [
        "D",
        "指引遊回國報警"
      ]
    ],
    "answer": "B",
    "explanation": "PGO30拾獲/失物：任何失竊必須受理。",
    "reference": "PGO30拾獲/失物",
    "source": "原有本地題庫・原第56題",
    "alsoFrom": []
  },
  {
    "id": "question-57",
    "number": 57,
    "chapter": "law",
    "type": "單選題",
    "stem": "可無令拘捕的即時追截場景？",
    "options": [
      [
        "A",
        "疑犯剛搶劫後逃跑"
      ],
      [
        "B",
        "數小時前發生偷竊無蹤跡"
      ],
      [
        "C",
        "單純懷疑未見作案"
      ],
      [
        "D",
        "網上傳聞涉詐騙"
      ]
    ],
    "answer": "A",
    "explanation": "當場作案後即時追截屬合法無令拘捕場景。",
    "reference": "《刑事訴訟程序條例》",
    "source": "原有本地題庫・原第57題",
    "alsoFrom": []
  },
  {
    "id": "question-58",
    "number": 58,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下哪項口供有極高機會被法庭排除？",
    "options": [
      [
        "A",
        "自願、無威脅完整錄取"
      ],
      [
        "B",
        "警員不斷利誘認罪換減刑"
      ],
      [
        "C",
        "錄取前讀出警誡"
      ],
      [
        "D",
        "有合適成人陪同少年"
      ]
    ],
    "answer": "B",
    "explanation": "利誘下陳述不具可接納性。",
    "reference": "證據及口供可接納性",
    "source": "原有本地題庫・原第58題",
    "alsoFrom": []
  },
  {
    "id": "question-59",
    "number": 59,
    "chapter": "law",
    "type": "單選題",
    "stem": "《道路交通條例》下可逮捕交通罪行？",
    "options": [
      [
        "A",
        "輕微違泊"
      ],
      [
        "B",
        "酒後駕駛"
      ],
      [
        "C",
        "未帶行車證"
      ],
      [
        "D",
        "車輛輕微損壞"
      ]
    ],
    "answer": "B",
    "explanation": "酒駕屬可逮捕嚴重交通罪行。",
    "reference": "《道路交通條例》",
    "source": "原有本地題庫・原第59題",
    "alsoFrom": []
  },
  {
    "id": "question-60",
    "number": 60,
    "chapter": "law",
    "type": "單選題",
    "stem": "搜查時意外發現與別的可逮捕罪行相關證物，處理？",
    "options": [
      [
        "A",
        "視而不見"
      ],
      [
        "B",
        "依法扣押並記錄"
      ],
      [
        "C",
        "隨手丟棄"
      ],
      [
        "D",
        "交還屋主不作記錄"
      ]
    ],
    "answer": "B",
    "explanation": "PGO44：搜查令範圍外的重罪證物可合法扣押。",
    "reference": "PGO44章",
    "source": "原有本地題庫・原第60題",
    "alsoFrom": []
  },
  {
    "id": "question-61",
    "number": 61,
    "chapter": "law",
    "type": "單選題",
    "stem": "被捕人士聲稱需要長期藥物，警務人員？",
    "options": [
      [
        "A",
        "置之不理"
      ],
      [
        "B",
        "安排醫生評估，按時供藥"
      ],
      [
        "C",
        "等落案才處理"
      ],
      [
        "D",
        "只供清水不給藥"
      ]
    ],
    "answer": "B",
    "explanation": "FPM4扣留人士福利。",
    "reference": "FPM4扣留人士福利",
    "source": "原有本地題庫・原第61題",
    "alsoFrom": []
  },
  {
    "id": "question-62",
    "number": 62,
    "chapter": "law",
    "type": "單選題",
    "stem": "公眾遊行未獲通知，SG正確第一步？",
    "options": [
      [
        "A",
        "即時大規模拘捕"
      ],
      [
        "B",
        "評風險、溝通、依《公安條例》處理"
      ],
      [
        "C",
        "直接驅散所有人"
      ],
      [
        "D",
        "放任遊行不理"
      ]
    ],
    "answer": "B",
    "explanation": "PGO37公眾活動風險管控。",
    "reference": "PGO37公眾活動風險管控",
    "source": "原有本地題庫・原第62題",
    "alsoFrom": []
  },
  {
    "id": "question-63",
    "number": 63,
    "chapter": "law",
    "type": "單選題",
    "stem": "證人傳票發出後無合理理由不出庭後果？",
    "options": [
      [
        "A",
        "無任何後果"
      ],
      [
        "B",
        "構藐視法庭"
      ],
      [
        "C",
        "僅口頭勸告"
      ],
      [
        "D",
        "自動作證人不利供詞"
      ]
    ],
    "answer": "B",
    "explanation": "《證據條例》法庭傳票規則。",
    "reference": "《證據條例》法庭傳票規則",
    "source": "原有本地題庫・原第63題",
    "alsoFrom": []
  },
  {
    "id": "question-64",
    "number": 64,
    "chapter": "law",
    "type": "單選題",
    "stem": "徒手控制疑人屬武力，事後是否需要報告？",
    "options": [
      [
        "A",
        "不用，徒手不算武力"
      ],
      [
        "B",
        "任何形式武力均須填寫武力報告"
      ],
      [
        "C",
        "只有使用警棍才要"
      ],
      [
        "D",
        "只有槍械才需要"
      ]
    ],
    "answer": "B",
    "explanation": "PGO29定義：任何約束、控制動作均屬武力。",
    "reference": "PGO29定義",
    "source": "原有本地題庫・原第64題",
    "alsoFrom": []
  },
  {
    "id": "question-65",
    "number": 65,
    "chapter": "law",
    "type": "單選題",
    "stem": "懷疑販毒數量達氯胺酮2克，處理？",
    "options": [
      [
        "A",
        "只作吸食處理"
      ],
      [
        "B",
        "轉刑事單位以販毒調查"
      ],
      [
        "C",
        "口頭警告釋放"
      ],
      [
        "D",
        "無需錄口供"
      ]
    ],
    "answer": "B",
    "explanation": "FPM32毒品分級：2克K仔界定販毒線。",
    "reference": "FPM32毒品分級",
    "source": "原有本地題庫・原第65題",
    "alsoFrom": []
  },
  {
    "id": "question-66",
    "number": 66,
    "chapter": "law",
    "type": "單選題",
    "stem": "處理街頭醉酒人士，無即時危險，法定處理？",
    "options": [
      [
        "A",
        "直接無令拘捕"
      ],
      [
        "B",
        "勸離或安排安全送返"
      ],
      [
        "C",
        "隨意丟路邊"
      ],
      [
        "D",
        "強制帶回警署扣留酒醒"
      ]
    ],
    "answer": "B",
    "explanation": "《簡易程序治罪條例》處理醉酒指引。",
    "reference": "《簡易程序治罪條例》",
    "source": "原有本地題庫・原第66題",
    "alsoFrom": []
  },
  {
    "id": "question-67",
    "number": 67,
    "chapter": "law",
    "type": "單選題",
    "stem": "兩名市民民事金錢糾紛，警務人員？",
    "options": [
      [
        "A",
        "直接裁決誰輸誰贏"
      ],
      [
        "B",
        "記錄報案，指引循民事途徑解決"
      ],
      [
        "C",
        "扣押金錢等候調解"
      ],
      [
        "D",
        "拘捕欠錢一方"
      ]
    ],
    "answer": "B",
    "explanation": "警務人員無民事審判權。",
    "reference": "民事糾紛處理原則",
    "source": "原有本地題庫・原第67題",
    "alsoFrom": []
  },
  {
    "id": "question-68",
    "number": 68,
    "chapter": "law",
    "type": "單選題",
    "stem": "檢獲現金證物，正確流程？",
    "options": [
      [
        "A",
        "粗略估算金額"
      ],
      [
        "B",
        "當場兩名人員共同點算簽署"
      ],
      [
        "C",
        "不用密封直接存放"
      ],
      [
        "D",
        "交由市民代管"
      ]
    ],
    "answer": "B",
    "explanation": "PGO30貴重財物處理，必須雙人點算封袋。",
    "reference": "PGO30貴重財物處理",
    "source": "原有本地題庫・原第68題",
    "alsoFrom": []
  },
  {
    "id": "question-69",
    "number": 69,
    "chapter": "law",
    "type": "單選題",
    "stem": "「合理懷疑」不包含以下哪項？",
    "options": [
      [
        "A",
        "可靠報案人客觀事實"
      ],
      [
        "B",
        "警員個人種族/衣裝偏見"
      ],
      [
        "C",
        "目擊作案過程"
      ],
      [
        "D",
        "線人提供可核實線索"
      ]
    ],
    "answer": "B",
    "explanation": "合理懷疑不可基於外貌、種族歧視。",
    "reference": "合理懷疑原則",
    "source": "原有本地題庫・原第69題",
    "alsoFrom": []
  },
  {
    "id": "question-70",
    "number": 70,
    "chapter": "law",
    "type": "單選題",
    "stem": "少年無須負刑責最低年齡？",
    "options": [
      [
        "A",
        "10歲"
      ],
      [
        "B",
        "14歲"
      ],
      [
        "C",
        "16歲"
      ],
      [
        "D",
        "18"
      ]
    ],
    "answer": "A",
    "explanation": "《少年犯條例》：未滿10歲無刑事責任。",
    "reference": "《少年犯條例》",
    "source": "原有本地題庫・原第70題",
    "alsoFrom": []
  },
  {
    "id": "question-71",
    "number": 71,
    "chapter": "law",
    "type": "單選題",
    "stem": "搜車完畢後，證物保管鏈第一步？",
    "options": [
      [
        "A",
        "隨意放警車尾箱"
      ],
      [
        "B",
        "即時標籤、封袋、雙人記錄"
      ],
      [
        "C",
        "交司機自行保管"
      ],
      [
        "D",
        "不用登記直接帶回單位"
      ]
    ],
    "answer": "B",
    "explanation": "PM證物基礎程序。",
    "reference": "PM證物基礎程序",
    "source": "原有本地題庫・原第71題",
    "alsoFrom": []
  },
  {
    "id": "question-72",
    "number": 72,
    "chapter": "law",
    "type": "單選題",
    "stem": "市民攜帶合法收藏古董刀在街上，無傷人意圖，警員？",
    "options": [
      [
        "A",
        "即時拘捕"
      ],
      [
        "B",
        "合理盤查，無犯罪證據放行"
      ],
      [
        "C",
        "沒收刀直接銷毀"
      ],
      [
        "D",
        "帶回警署扣留七天"
      ]
    ],
    "answer": "B",
    "explanation": "無犯罪意圖的合法物品不可扣押拘捕。",
    "reference": "攻擊性武器及合理懷疑原則",
    "source": "原有本地題庫・原第72題",
    "alsoFrom": []
  },
  {
    "id": "question-73",
    "number": 73,
    "chapter": "law",
    "type": "單選題",
    "stem": "使用胡椒噴劑後，強制跟進步驟？",
    "options": [
      [
        "A",
        "無需任何處理"
      ],
      [
        "B",
        "協助清洗、持續觀察、書面武力報告"
      ],
      [
        "C",
        "噴完即離開"
      ],
      [
        "D",
        "只口頭記錄不用寫報告"
      ]
    ],
    "answer": "B",
    "explanation": "PGO29胡椒噴劑規則。",
    "reference": "PGO29胡椒噴劑規則",
    "source": "原有本地題庫・原第73題",
    "alsoFrom": []
  },
  {
    "id": "question-74",
    "number": 74,
    "chapter": "law",
    "type": "單選題",
    "stem": "有關領事館處所，無令進入權限？",
    "options": [
      [
        "A",
        "隨時可入內調查"
      ],
      [
        "B",
        "只有拯救生命等極緊急情況並知會禮賓處"
      ],
      [
        "C",
        "只要有人報案便可入內"
      ],
      [
        "D",
        "得到市民同意進入"
      ]
    ],
    "answer": "B",
    "explanation": "《領事關係條例》限制警務入館權。",
    "reference": "《領事關係條例》",
    "source": "原有本地題庫・原第74題",
    "alsoFrom": []
  },
  {
    "id": "question-75",
    "number": 75,
    "chapter": "law",
    "type": "單選題",
    "stem": "非可逮捕罪行，已確認疑犯身份，標準處理？",
    "options": [
      [
        "A",
        "無令拘捕帶回"
      ],
      [
        "B",
        "發法庭傳票跟進"
      ],
      [
        "C",
        "隨意扣留12小時"
      ],
      [
        "D",
        "口頭警告了事"
      ]
    ],
    "answer": "B",
    "explanation": "非可逮捕罪行優先傳票，避免拘捕。",
    "reference": "《刑事訴訟程序條例》",
    "source": "原有本地題庫・原第75題",
    "alsoFrom": []
  },
  {
    "id": "question-76",
    "number": 76,
    "chapter": "law",
    "type": "單選題",
    "stem": "錄取口供時翻譯人員資格要求？",
    "options": [
      [
        "A",
        "隨便路人充當"
      ],
      [
        "B",
        "合資格法定傳譯員"
      ],
      [
        "C",
        "疑犯親友翻譯"
      ],
      [
        "D",
        "單位文職人員自願幫忙"
      ]
    ],
    "answer": "B",
    "explanation": "FPM21口供翻譯規範。",
    "reference": "FPM21口供翻譯規範",
    "source": "原有本地題庫・原第76題",
    "alsoFrom": []
  },
  {
    "id": "question-77",
    "number": 77,
    "chapter": "law",
    "type": "單選題",
    "stem": "群眾圍堵警務人員，SG首要法律風險管控？",
    "options": [
      [
        "A",
        "主動挑釁衝突"
      ],
      [
        "B",
        "維持克制、評估風險、申請增援"
      ],
      [
        "C",
        "隨便拘捕圍觀者"
      ],
      [
        "D",
        "丟棄裝備撤退"
      ]
    ],
    "answer": "B",
    "explanation": "PGO37公眾秩序武力相稱原則。",
    "reference": "PGO37公眾秩序武力相稱原則",
    "source": "原有本地題庫・原第77題",
    "alsoFrom": []
  },
  {
    "id": "question-78",
    "number": 78,
    "chapter": "law",
    "type": "單選題",
    "stem": "懷疑處所藏危險品，SG不可？",
    "options": [
      [
        "A",
        "隨便破門入內"
      ],
      [
        "B",
        "封鎖疏散通知專業組"
      ],
      [
        "C",
        "遠距離監察"
      ],
      [
        "D",
        "向上級匯報"
      ]
    ],
    "answer": "A",
    "explanation": "危險品須專業人員處理，不可自行入內。",
    "reference": "危險品處理程序",
    "source": "原有本地題庫・原第78題",
    "alsoFrom": []
  },
  {
    "id": "question-79",
    "number": 79,
    "chapter": "law",
    "type": "單選題",
    "stem": "失蹤人士屬高危類別不包括？",
    "options": [
      [
        "A",
        "16歲以下小童"
      ],
      [
        "B",
        "自殺傾向人士"
      ],
      [
        "C",
        "短期外出正常成年人"
      ],
      [
        "D",
        "精神病患"
      ]
    ],
    "answer": "C",
    "explanation": "普通成年人不列入高危失蹤個案。",
    "reference": "失蹤人士處理程序",
    "source": "原有本地題庫・原第79題",
    "alsoFrom": []
  },
  {
    "id": "question-80",
    "number": 80,
    "chapter": "law",
    "type": "單選題",
    "stem": "認人程序中，證人不能提前看疑犯照片原因？",
    "options": [
      [
        "A",
        "避免預先產生印象干擾辨認"
      ],
      [
        "B",
        "節省調查時間"
      ],
      [
        "C",
        "保護疑犯私隱"
      ],
      [
        "D",
        "節省打印資源"
      ]
    ],
    "answer": "A",
    "explanation": "PGO43公平認人法定要求。",
    "reference": "PGO43公平認人法定要求",
    "source": "原有本地題庫・原第80題",
    "alsoFrom": []
  },
  {
    "id": "question-81",
    "number": 81,
    "chapter": "law",
    "type": "單選題",
    "stem": "《危險藥物條例》下，可合法搜查地點不包括？",
    "options": [
      [
        "A",
        "公眾街道"
      ],
      [
        "B",
        "停泊車輛"
      ],
      [
        "C",
        "私人住宅無搜查令（無緊急拯救）"
      ],
      [
        "D",
        "公眾商鋪"
      ]
    ],
    "answer": "C",
    "explanation": "無緊急例外下私宅須搜查令。",
    "reference": "《危險藥物條例》",
    "source": "原有本地題庫・原第81題",
    "alsoFrom": []
  },
  {
    "id": "question-82",
    "number": 82,
    "chapter": "law",
    "type": "單選題",
    "stem": "被拘捕人提出要見醫生，哪個理由不能延遲醫療評估？",
    "options": [
      [
        "A",
        "輕微頭暈、哮喘等慢性不適"
      ],
      [
        "B",
        "等錄完完整口供"
      ],
      [
        "C",
        "懷疑藉口拖延"
      ],
      [
        "D",
        "等IP到場再處理"
      ]
    ],
    "answer": "A",
    "explanation": "任何身體不適須即時安排醫護。",
    "reference": "FPM4扣留人士福利",
    "source": "原有本地題庫・原第82題",
    "alsoFrom": []
  },
  {
    "id": "question-83",
    "number": 83,
    "chapter": "law",
    "type": "單選題",
    "stem": "下列哪項屬強制拘捕後警誡必備字句？",
    "options": [
      [
        "A",
        "你所說一切可作呈堂證供"
      ],
      [
        "B",
        "不說話代表你有罪"
      ],
      [
        "C",
        "警方一定會控告你"
      ],
      [
        "D",
        "你必須完整交代案情"
      ]
    ],
    "answer": "A",
    "explanation": "標準Caution警誡核心內容。",
    "reference": "標準Caution警誡",
    "source": "原有本地題庫・原第83題",
    "alsoFrom": []
  },
  {
    "id": "question-84",
    "number": 84,
    "chapter": "law",
    "type": "單選題",
    "stem": "處理電梯意外無人受傷，警務人員？",
    "options": [
      [
        "A",
        "無需到場"
      ],
      [
        "B",
        "仍須到場記錄並通知機電署"
      ],
      [
        "C",
        "只電話登記不用到現場"
      ],
      [
        "D",
        "交物業自行處理"
      ]
    ],
    "answer": "B",
    "explanation": "FPM25電梯意外程序。",
    "reference": "FPM25電梯意外程序",
    "source": "原有本地題庫・原第84題",
    "alsoFrom": []
  },
  {
    "id": "question-85",
    "number": 85,
    "chapter": "law",
    "type": "單選題",
    "stem": "線人提供匿名消息，僅憑該消息能否無令入屋搜查？",
    "options": [
      [
        "A",
        "可以直接進入"
      ],
      [
        "B",
        "單獨匿名消息不足，須補充客觀證據"
      ],
      [
        "C",
        "只要線人長期可靠便可"
      ],
      [
        "D",
        "只要懷疑毒品便可"
      ]
    ],
    "answer": "B",
    "explanation": "匿名線報缺乏客觀佐證不構成入屋合理懷疑。",
    "reference": "PGO44章、合理懷疑原則",
    "source": "原有本地題庫・原第85題",
    "alsoFrom": []
  },
  {
    "id": "question-86",
    "number": 86,
    "chapter": "law",
    "type": "單選題",
    "stem": "警員在街上撿獲懷疑贓物，處理？",
    "options": [
      [
        "A",
        "自行帶回家保管"
      ],
      [
        "B",
        "雙人點算封袋做證物鏈"
      ],
      [
        "C",
        "丟垃圾桶減少麻煩"
      ],
      [
        "D",
        "交附近店舖代管"
      ]
    ],
    "answer": "B",
    "explanation": "所有可疑財物一律按證物處理。",
    "reference": "PM證物處理章",
    "source": "原有本地題庫・原第86題",
    "alsoFrom": []
  },
  {
    "id": "question-87",
    "number": 87,
    "chapter": "law",
    "type": "單選題",
    "stem": "《公安條例》規管未經批准遊行，SG處理目標？",
    "options": [
      [
        "A",
        "完全驅散零容忍"
      ],
      [
        "B",
        "維持秩序、保障公私安全、依法執法"
      ],
      [
        "C",
        "隨便拘捕領隊"
      ],
      [
        "D",
        "封鎖整條道路禁止通行"
      ]
    ],
    "answer": "B",
    "explanation": "公眾活動平衡執法原則。",
    "reference": "《公安條例》、PGO37",
    "source": "原有本地題庫・原第87題",
    "alsoFrom": []
  },
  {
    "id": "question-88",
    "number": 88,
    "chapter": "law",
    "type": "單選題",
    "stem": "手銬鏈帶（連體鎖）授權最低職級？",
    "options": [
      [
        "A",
        "SG或以上"
      ],
      [
        "B",
        "普通PC"
      ],
      [
        "C",
        "值日文職"
      ],
      [
        "D",
        "見習IP"
      ]
    ],
    "answer": "A",
    "explanation": "FPM29重型約束工具須SG授權。",
    "reference": "FPM29重型約束工具",
    "source": "原有本地題庫・原第88題",
    "alsoFrom": []
  },
  {
    "id": "question-89",
    "number": 89,
    "chapter": "law",
    "type": "單選題",
    "stem": "少年認罪且案情輕微，適合處理方式？",
    "options": [
      [
        "A",
        "直接交付法庭"
      ],
      [
        "B",
        "SP警誡（符合資格）"
      ],
      [
        "C",
        "即時監禁"
      ],
      [
        "D",
        "罰款了事"
      ]
    ],
    "answer": "B",
    "explanation": "PG34少年分流機制。",
    "reference": "PG34少年分流機制",
    "source": "原有本地題庫・原第89題",
    "alsoFrom": []
  },
  {
    "id": "question-90",
    "number": 90,
    "chapter": "law",
    "type": "單選題",
    "stem": "證物袋開封後需取樣，正確操作？",
    "options": [
      [
        "A",
        "直接撕開原有封口"
      ],
      [
        "B",
        "沿指定虛線剪開，取樣後新袋重封"
      ],
      [
        "C",
        "不用見證人獨自開封"
      ],
      [
        "D",
        "隨意剪任何位置"
      ]
    ],
    "answer": "B",
    "explanation": "PGO30防干擾封袋標準操作。",
    "reference": "PGO30防干擾封袋標準操作",
    "source": "原有本地題庫・原第90題",
    "alsoFrom": []
  },
  {
    "id": "question-91",
    "number": 91,
    "chapter": "law",
    "type": "單選題",
    "stem": "私人車內搜出懷疑攻擊性武器，警員權限？",
    "options": [
      [
        "A",
        "無搜查令不可碰"
      ],
      [
        "B",
        "合理懷疑可無令搜查車內物品"
      ],
      [
        "C",
        "必須等車主同意"
      ],
      [
        "D",
        "只能拍照記錄"
      ]
    ],
    "answer": "B",
    "explanation": "《攻擊性武器條例》車輛搜查權。",
    "reference": "《攻擊性武器條例》",
    "source": "原有本地題庫・原第91題",
    "alsoFrom": []
  },
  {
    "id": "question-92",
    "number": 92,
    "chapter": "law",
    "type": "單選題",
    "stem": "市民作證後害怕被報復，警務人員不可？",
    "options": [
      [
        "A",
        "威脅強迫出庭"
      ],
      [
        "B",
        "解釋法律責任"
      ],
      [
        "C",
        "啟動證人保護"
      ],
      [
        "D",
        "完整記錄憂慮"
      ]
    ],
    "answer": "A",
    "explanation": "恐嚇證人違反證據相關法例。",
    "reference": "證人保護程序",
    "source": "原有本地題庫・原第92題",
    "alsoFrom": []
  },
  {
    "id": "question-93",
    "number": 93,
    "chapter": "law",
    "type": "單選題",
    "stem": "扣留室閉路電視錄影法定要求？",
    "options": [
      [
        "A",
        "可隨時關閉"
      ],
      [
        "B",
        "持續運行，無授權不可停機"
      ],
      [
        "C",
        "只打架時開啟"
      ],
      [
        "D",
        "每日下班刪除錄像"
      ]
    ],
    "answer": "B",
    "explanation": "FPM4羈留室保安規定。",
    "reference": "FPM4羈留室保安規定",
    "source": "原有本地題庫・原第93題",
    "alsoFrom": []
  },
  {
    "id": "question-94",
    "number": 94,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下哪項陳述法庭極大機會接納？",
    "options": [
      [
        "A",
        "合法流程完整自願口供"
      ],
      [
        "B",
        "脅迫下認罪"
      ],
      [
        "C",
        "引導式錄取供詞"
      ],
      [
        "D",
        "未讀警誡直接錄取"
      ]
    ],
    "answer": "A",
    "explanation": "合法自願證據具可接納性。",
    "reference": "證據及口供可接納性",
    "source": "原有本地題庫・原第94題",
    "alsoFrom": []
  },
  {
    "id": "question-95",
    "number": 95,
    "chapter": "law",
    "type": "單選題",
    "stem": "懷疑有人在單位內貪污，SG第一步？",
    "options": [
      [
        "A",
        "自行盤問涉事人員"
      ],
      [
        "B",
        "循ICAC及內部渠道舉報"
      ],
      [
        "C",
        "私下警告了事"
      ],
      [
        "D",
        "隱瞞不匯報"
      ]
    ],
    "answer": "B",
    "explanation": "《防止賄賂條例》舉報程序。",
    "reference": "《防止賄賂條例》舉報程序",
    "source": "原有本地題庫・原第95題",
    "alsoFrom": []
  },
  {
    "id": "question-96",
    "number": 96,
    "chapter": "law",
    "type": "單選題",
    "stem": "處理懷疑虐兒現場，首要法定優先？",
    "options": [
      [
        "A",
        "錄取施虐人口供"
      ],
      [
        "B",
        "保障兒童人身安全"
      ],
      [
        "C",
        "搜尋證物"
      ],
      [
        "D",
        "通知傳媒"
      ]
    ],
    "answer": "B",
    "explanation": "《保護兒童及少年條例》生命安全優先。",
    "reference": "《保護兒童及少年條例》",
    "source": "原有本地題庫・原第96題",
    "alsoFrom": []
  },
  {
    "id": "question-97",
    "number": 97,
    "chapter": "law",
    "type": "單選題",
    "stem": "道路交通「可逮捕罪行」不包括？",
    "options": [
      [
        "A",
        "酒後駕駛"
      ],
      [
        "B",
        "危險駕駛"
      ],
      [
        "C",
        "輕微違泊"
      ],
      [
        "D",
        "無牌駕駛"
      ]
    ],
    "answer": "C",
    "explanation": "違泊屬定額罰款非可逮捕。",
    "reference": "《道路交通條例》",
    "source": "原有本地題庫・原第97題",
    "alsoFrom": []
  },
  {
    "id": "question-98",
    "number": 98,
    "chapter": "law",
    "type": "單選題",
    "stem": "搜查令有效期過後仍執行搜查，取得證物會有什麼後果？",
    "options": [
      [
        "A",
        "證物完全有效可用"
      ],
      [
        "B",
        "法庭極大機會將該批證物排除"
      ],
      [
        "C",
        "只需要口頭提醒警員即可"
      ],
      [
        "D",
        "補簽日期就能繼續使用"
      ]
    ],
    "answer": "B",
    "explanation": "PGO第44章、《刑事訴訟程序條例》：過期搜查令無法律效力，透過無效手令取得的證據很大機會不獲法庭接納。",
    "reference": "PGO第44章、《刑事訴訟程序條例》",
    "source": "原有本地題庫・原第98題",
    "alsoFrom": []
  },
  {
    "id": "question-99",
    "number": 99,
    "chapter": "law",
    "type": "單選題",
    "stem": "被捕人士主動要求書面親自撰寫陳述，警務人員應如何處理？",
    "options": [
      [
        "A",
        "直接禁止對方自行寫作"
      ],
      [
        "B",
        "在監察下容許撰寫，完成後簽署確認"
      ],
      [
        "C",
        "警員代筆修改內容"
      ],
      [
        "D",
        "只准錄取口頭口供不接受書面"
      ]
    ],
    "answer": "B",
    "explanation": "PM口供處理章節：當事人有權自行書面陳述，過程需監督並簽署作實。",
    "reference": "PM口供處理章節",
    "source": "原有本地題庫・原第99題",
    "alsoFrom": []
  },
  {
    "id": "question-100",
    "number": 100,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下關於合理武力的描述哪一項屬錯誤？",
    "options": [
      [
        "A",
        "武力必須與面對威脅程度相稱"
      ],
      [
        "B",
        "可預先使用武力作預防措施"
      ],
      [
        "C",
        "使用後須提交武力報告"
      ],
      [
        "D",
        "達到控制目標後立即停止使用"
      ]
    ],
    "answer": "B",
    "explanation": "PGO第29章武力使用守則：不可在未有即時威脅下先行使用武力，武力只可作即時防禦控制用途。",
    "reference": "PGO第29章武力使用守則",
    "source": "原有本地題庫・原第100題",
    "alsoFrom": []
  },
  {
    "id": "question-101",
    "number": 101,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員想在休班從事受薪外間工作，需要哪個職級書面批准？",
    "options": [
      [
        "A",
        "小隊指揮官"
      ],
      [
        "B",
        "警區指揮官"
      ],
      [
        "C",
        "SS"
      ],
      [
        "D",
        "IP"
      ]
    ],
    "answer": "B",
    "explanation": "受薪外間工作須警區指揮官書面批准。",
    "reference": "PGO 06-26、FPM 03-06",
    "source": "原有本地題庫・原第101題",
    "alsoFrom": []
  },
  {
    "id": "question-102",
    "number": 102,
    "chapter": "command",
    "type": "單選題",
    "stem": "以下哪項紀律行動是SG合法權限？",
    "options": [
      [
        "A",
        "發書面警告"
      ],
      [
        "B",
        "口頭勸誡"
      ],
      [
        "C",
        "作出罰款處分"
      ],
      [
        "D",
        "執行降級處分"
      ]
    ],
    "answer": "B",
    "explanation": "SG只可執行口頭勸誡，書面警告、罰款、降級權限屬IP及以上。",
    "reference": "FPM 5-02",
    "source": "原有本地題庫・原第102題",
    "alsoFrom": []
  },
  {
    "id": "question-103",
    "number": 103,
    "chapter": "command",
    "type": "單選題",
    "stem": "市民當面向SG作出針對警員的口頭投訴，SG首要正確程序？",
    "options": [
      [
        "A",
        "自行找雙方調解"
      ],
      [
        "B",
        "完整記錄後按程序轉介投訴警察科"
      ],
      [
        "C",
        "勸說市民放棄投訴"
      ],
      [
        "D",
        "要求市民自行寫信投訴"
      ]
    ],
    "answer": "B",
    "explanation": "前線主管不得自行調查投訴個案，必須轉介投訴警察科處理。",
    "reference": "FPM 11-01",
    "source": "原有本地題庫・原第103題",
    "alsoFrom": []
  },
  {
    "id": "question-104",
    "number": 104,
    "chapter": "command",
    "type": "單選題",
    "stem": "警務人員處理案件時牽涉親友，正確處理方式？",
    "options": [
      [
        "A",
        "繼續獨立處理該個案"
      ],
      [
        "B",
        "即時向上級匯報利益衝突並申請避嫌"
      ],
      [
        "C",
        "隱瞞親屬關係"
      ],
      [
        "D",
        "私下協助親友減輕指控"
      ]
    ],
    "answer": "B",
    "explanation": "涉案親友構成利益衝突，須上報避嫌。",
    "reference": "PGO Chapter 5利益申報",
    "source": "原有本地題庫・原第104題",
    "alsoFrom": []
  },
  {
    "id": "question-105",
    "number": 105,
    "chapter": "command",
    "type": "單選題",
    "stem": "軍裝人員制服外露飾物規限為？",
    "options": [
      [
        "A",
        "一隻手錶、兩枚戒指"
      ],
      [
        "B",
        "一隻手錶、一枚戒指"
      ],
      [
        "C",
        "無任何數量限制"
      ],
      [
        "D",
        "經SP批准可隨意佩戴"
      ]
    ],
    "answer": "A",
    "explanation": "制服外只可佩戴一錶一戒指。",
    "reference": "PGO 15-01(c)",
    "source": "原有本地題庫・原第105題",
    "alsoFrom": []
  },
  {
    "id": "question-106",
    "number": 106,
    "chapter": "command",
    "type": "單選題",
    "stem": "當值下屬持續私用手機處理私人訊息，未有影響崗位運作，SG首步處理？",
    "options": [
      [
        "A",
        "視若無睹不予干涉"
      ],
      [
        "B",
        "當場提醒守則，持續觀察"
      ],
      [
        "C",
        "即時啟動紀律程序"
      ],
      [
        "D",
        "沒收手機永久扣押"
      ]
    ],
    "answer": "B",
    "explanation": "輕微違規先輔導提醒，屢犯再升級處理。",
    "reference": "PGO 06-01當值操守",
    "source": "原有本地題庫・原第106題",
    "alsoFrom": []
  },
  {
    "id": "question-107",
    "number": 107,
    "chapter": "command",
    "type": "單選題",
    "stem": "未經批准向傳媒披露機密案件細節屬於？",
    "options": [
      [
        "A",
        "普通行政疏忽"
      ],
      [
        "B",
        "違反保密紀律，可追究紀律責任"
      ],
      [
        "C",
        "小事僅口頭提醒"
      ],
      [
        "D",
        "無任何處分後果"
      ]
    ],
    "answer": "B",
    "explanation": "擅自洩露警務機密構成紀律過失。",
    "reference": "PGO Chapter 19資訊保安",
    "source": "原有本地題庫・原第107題",
    "alsoFrom": []
  },
  {
    "id": "question-108",
    "number": 108,
    "chapter": "command",
    "type": "單選題",
    "stem": "單位裝備遺失，下屬上報後SG首要？",
    "options": [
      [
        "A",
        "隱瞞事件自行購置補償"
      ],
      [
        "B",
        "即時向上級書面呈報並啟動調查"
      ],
      [
        "C",
        "只口頭責備涉事人員"
      ],
      [
        "D",
        "暫借同事裝備不作記錄"
      ]
    ],
    "answer": "B",
    "explanation": "裝備遺失必須按時限呈報調查，不得隱瞞。",
    "reference": "PGO Chapter 8資產裝備管理",
    "source": "原有本地題庫・原第108題",
    "alsoFrom": []
  },
  {
    "id": "question-109",
    "number": 109,
    "chapter": "command",
    "type": "單選題",
    "stem": "警務人員休班期間作出有損警隊聲譽行為，會否受紀律約束？",
    "options": [
      [
        "A",
        "休班完全不受紀律規管"
      ],
      [
        "B",
        "不論當休班均須遵守品格操守"
      ],
      [
        "C",
        "僅會口頭勸告"
      ],
      [
        "D",
        "無任何跟進程序"
      ]
    ],
    "answer": "B",
    "explanation": "紀律及聲譽要求適用於全部執勤及非執勤時間。",
    "reference": "PGO 06-01行為操守",
    "source": "原有本地題庫・原第109題",
    "alsoFrom": []
  },
  {
    "id": "question-110",
    "number": 110,
    "chapter": "command",
    "type": "單選題",
    "stem": "兩名下屬因工作分配互相投訴產生矛盾，SG第一步？",
    "options": [
      [
        "A",
        "直接偏袒資深人員"
      ],
      [
        "B",
        "分開單獨會見雙方客觀了解"
      ],
      [
        "C",
        "公開在隊會質問兩人"
      ],
      [
        "D",
        "直接調走其中一方"
      ]
    ],
    "answer": "B",
    "explanation": "先分開聆聽雙方陳述再調解。",
    "reference": "PGO Chapter 4團隊衝突處理",
    "source": "原有本地題庫・原第110題",
    "alsoFrom": []
  },
  {
    "id": "question-111",
    "number": 111,
    "chapter": "command",
    "type": "單選題",
    "stem": "撰寫人員工作表現評核，SG不應？",
    "options": [
      [
        "A",
        "客觀記錄優點與不足"
      ],
      [
        "B",
        "只寫正面表現隱藏缺失"
      ],
      [
        "C",
        "與下屬面談給予改善回饋"
      ],
      [
        "D",
        "訂立後續改善目標"
      ]
    ],
    "answer": "B",
    "explanation": "評核報告須全面客觀，不能隱瞞工作表現缺點。",
    "reference": "PGO Chapter 4表現管理",
    "source": "原有本地題庫・原第111題",
    "alsoFrom": []
  },
  {
    "id": "question-112",
    "number": 112,
    "chapter": "command",
    "type": "單選題",
    "stem": "商人宴請警務人員吃飯建立人脈，SG正確取態？",
    "options": [
      [
        "A",
        "欣然接受赴約"
      ],
      [
        "B",
        "避免參加容易產生利益衝突的酬酢"
      ],
      [
        "C",
        "吃完再補申報"
      ],
      [
        "D",
        "只出席不收禮物即可"
      ]
    ],
    "answer": "B",
    "explanation": "商業酬酢容易產生嫌疑應避開。",
    "reference": "PGO Chapter 5防止利益衝突",
    "source": "原有本地題庫・原第112題",
    "alsoFrom": []
  },
  {
    "id": "question-113",
    "number": 113,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員想替市民申請護照作保證人，最低批准職級為？",
    "options": [
      [
        "A",
        "主要單位指揮官"
      ],
      [
        "B",
        "單位指揮官"
      ],
      [
        "C",
        "小隊指揮官"
      ],
      [
        "D",
        "SG"
      ]
    ],
    "answer": "A",
    "explanation": "擔任護照申請保證人須主要單位指揮官批准。",
    "reference": "PGO 06-01(10)",
    "source": "原有本地題庫・原第113題",
    "alsoFrom": []
  },
  {
    "id": "question-114",
    "number": 114,
    "chapter": "command",
    "type": "單選題",
    "stem": "軍裝初級人員無IP批准，當值可攜帶現金上限？",
    "options": [
      [
        "A",
        "500元"
      ],
      [
        "B",
        "1000元"
      ],
      [
        "C",
        "1500元"
      ],
      [
        "D",
        "2000元"
      ]
    ],
    "answer": "A",
    "explanation": "無上級批准攜款上限500港元。",
    "reference": "PGO 06-01(30)",
    "source": "原有本地題庫・原第114題",
    "alsoFrom": []
  },
  {
    "id": "question-115",
    "number": 115,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬屢次延遲提交各類案件報告，經多次口頭提醒仍無改善，SG跟進步驟？",
    "options": [
      [
        "A",
        "只繼續口頭提醒不作記錄"
      ],
      [
        "B",
        "書面記錄情況並向IP匯報"
      ],
      [
        "C",
        "直接作出正式紀律處分"
      ],
      [
        "D",
        "忽略問題不作跟進"
      ]
    ],
    "answer": "B",
    "explanation": "持續失誤需書面存檔並升級上報。",
    "reference": "PGO Chapter 7文件管理",
    "source": "原有本地題庫・原第115題",
    "alsoFrom": []
  },
  {
    "id": "question-116",
    "number": 116,
    "chapter": "command",
    "type": "單選題",
    "stem": "內部團隊會議中下屬提出與SG相反的合理意見，SG應？",
    "options": [
      [
        "A",
        "直接打斷禁止發言"
      ],
      [
        "B",
        "認真聆聽討論，解釋最終決定"
      ],
      [
        "C",
        "即時記錄該人員違規"
      ],
      [
        "D",
        "完全忽視不同意見"
      ]
    ],
    "answer": "B",
    "explanation": "容許理性發表意見，決策後解釋理據。",
    "reference": "PGO Chapter 4內部溝通",
    "source": "原有本地題庫・原第116題",
    "alsoFrom": []
  },
  {
    "id": "question-117",
    "number": 117,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬因財務負債情緒受影響，SG不可以？",
    "options": [
      [
        "A",
        "私下約見了解情況"
      ],
      [
        "B",
        "金錢借貸給下屬應急"
      ],
      [
        "C",
        "轉介EAP員工支援服務"
      ],
      [
        "D",
        "向上級反映崗位風險"
      ]
    ],
    "answer": "B",
    "explanation": "主管禁止與下屬產生私人金錢借貸關係。",
    "reference": "PGO 06-01",
    "source": "原有本地題庫・原第117題",
    "alsoFrom": []
  },
  {
    "id": "question-118",
    "number": 118,
    "chapter": "command",
    "type": "單選題",
    "stem": "單位內流傳無證據謠言指某同事失德，SG正確做法？",
    "options": [
      [
        "A",
        "廣發謠言核實情況"
      ],
      [
        "B",
        "不傳播流言，有合理懷疑才循正式渠道調查"
      ],
      [
        "C",
        "直接當面質問涉事人員"
      ],
      [
        "D",
        "將謠言在隊會公開討論"
      ]
    ],
    "answer": "B",
    "explanation": "不可憑未經證實流言處理人員。",
    "reference": "PO人事管理",
    "source": "原有本地題庫・原第118題",
    "alsoFrom": []
  },
  {
    "id": "question-119",
    "number": 119,
    "chapter": "command",
    "type": "單選題",
    "stem": "跨部門聯合行動期間，其他單位人員不服協調，SG權限？",
    "options": [
      [
        "A",
        "直接對其他單位人員作出勸誡"
      ],
      [
        "B",
        "通知其所屬主管處理，不越權管轄"
      ],
      [
        "C",
        "公開指責對方"
      ],
      [
        "D",
        "自行調走該人員"
      ]
    ],
    "answer": "B",
    "explanation": "SG僅可督導直屬下屬，外人交由其主管處理。",
    "reference": "FPM 3-09跨部門行動",
    "source": "原有本地題庫・原第119題",
    "alsoFrom": []
  },
  {
    "id": "question-120",
    "number": 120,
    "chapter": "command",
    "type": "單選題",
    "stem": "任何人員執勤受傷、裝備損毀等事故，處理規則？",
    "options": [
      [
        "A",
        "只有重傷事故才需要呈報"
      ],
      [
        "B",
        "不論輕重均須按程序書面呈報"
      ],
      [
        "C",
        "下班後統一補寫"
      ],
      [
        "D",
        "僅口頭向上級簡述"
      ]
    ],
    "answer": "B",
    "explanation": "所有規列明事故不論輕重均須呈報。",
    "reference": "PGO Chapter 7事故呈報",
    "source": "原有本地題庫・原第120題",
    "alsoFrom": []
  },
  {
    "id": "question-121",
    "number": 121,
    "chapter": "command",
    "type": "單選題",
    "stem": "執勤市民送貴重禮物感謝警員，正確處理方式？",
    "options": [
      [
        "A",
        "自行收下存放單位"
      ],
      [
        "B",
        "禮物必須拒絕，無法推則上級處理"
      ],
      [
        "C",
        "分發給單位所有同事"
      ],
      [
        "D",
        "擺放報案室公用"
      ]
    ],
    "answer": "B",
    "explanation": "任何有價禮物原則上拒絕，無法推須上報。",
    "reference": "PGO Chapter 5收受利益",
    "source": "原有本地題庫・原第121題",
    "alsoFrom": []
  },
  {
    "id": "question-122",
    "number": 122,
    "chapter": "command",
    "type": "單選題",
    "stem": "警務人員參加無酬義務服務，是否需要申報？",
    "options": [
      [
        "A",
        "完全不用申報"
      ],
      [
        "B",
        "視服務性質判斷是否需要事先申請"
      ],
      [
        "C",
        "只有收費工作才申報"
      ],
      [
        "D",
        "退休後才需要申報"
      ]
    ],
    "answer": "B",
    "explanation": "義務工作若有潛在利益衝突亦須申請。",
    "reference": "PGO 06-26",
    "source": "原有本地題庫・原第122題",
    "alsoFrom": []
  },
  {
    "id": "question-123",
    "number": 123,
    "chapter": "command",
    "type": "單選題",
    "stem": "當值首個及最後一小時，人員進食茶點休息規則？",
    "options": [
      [
        "A",
        "可隨時休息進食"
      ],
      [
        "B",
        "無小隊指揮官批准不可休息"
      ],
      [
        "C",
        "巡邏車人員不受限制"
      ],
      [
        "D",
        "報案室可隨意進食"
      ]
    ],
    "answer": "B",
    "explanation": "當值首尾一小時休息須小隊指揮官批准。",
    "reference": "PGO 06-02(3)",
    "source": "原有本地題庫・原第123題",
    "alsoFrom": []
  },
  {
    "id": "question-124",
    "number": 124,
    "chapter": "command",
    "type": "單選題",
    "stem": "警務人員私人車內不可擺放於當眼位置的物品是？",
    "options": [
      [
        "A",
        "警察裝備、警務相關證件"
      ],
      [
        "B",
        "普通超市收據"
      ],
      [
        "C",
        "運動會員證"
      ],
      [
        "D",
        "家用鎖匙"
      ]
    ],
    "answer": "A",
    "explanation": "私車不可外露任何警務相關物品。",
    "reference": "PGO 06-03",
    "source": "原有本地題庫・原第124題",
    "alsoFrom": []
  },
  {
    "id": "question-125",
    "number": 125,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員打算以私人身分出庭為他人品格作證，最低批准職級？",
    "options": [
      [
        "A",
        "主要單位指揮官"
      ],
      [
        "B",
        "小隊指揮官"
      ],
      [
        "C",
        "值日SG"
      ],
      [
        "D",
        "文職主管"
      ]
    ],
    "answer": "A",
    "explanation": "私人身分品格作證須主要單位指揮官批准。",
    "reference": "PGO 06-25(3)",
    "source": "原有本地題庫・原第125題",
    "alsoFrom": []
  },
  {
    "id": "question-126",
    "number": 126,
    "chapter": "command",
    "type": "單選題",
    "stem": "未經授權複印案件檔案，批准最低職級？",
    "options": [
      [
        "A",
        "SP或以上"
      ],
      [
        "B",
        "IP"
      ],
      [
        "C",
        "SG"
      ],
      [
        "D",
        "小隊指揮官"
      ]
    ],
    "answer": "A",
    "explanation": "複印警務檔案須SP級或以上批准。",
    "reference": "PGO 12-10(8)",
    "source": "原有本地題庫・原第126題",
    "alsoFrom": []
  },
  {
    "id": "question-127",
    "number": 127,
    "chapter": "command",
    "type": "單選題",
    "stem": "載有市民個人資料文件，休班帶離辦公室的批准要求？",
    "options": [
      [
        "A",
        "直屬上司口頭批准即可"
      ],
      [
        "B",
        "直屬IP或以上書面批准"
      ],
      [
        "C",
        "值日SG口頭批准"
      ],
      [
        "D",
        "完全不需要批准"
      ]
    ],
    "answer": "B",
    "explanation": "個人資料文件非執勤攜出須IP書面批准。",
    "reference": "PGO 12-16",
    "source": "原有本地題庫・原第127題",
    "alsoFrom": []
  },
  {
    "id": "question-128",
    "number": 128,
    "chapter": "command",
    "type": "單選題",
    "stem": "官方記事簿出現空白頁無內容，處理規則？",
    "options": [
      [
        "A",
        "直接留白不用處理"
      ],
      [
        "B",
        "劃橫線並書寫解釋留白原因"
      ],
      [
        "C",
        "直接撕去空白頁"
      ],
      [
        "D",
        "事後補寫虛構內容"
      ]
    ],
    "answer": "B",
    "explanation": "簿冊空白處須劃線備註。",
    "reference": "PGO Chapter 53簿冊規範",
    "source": "原有本地題庫・原第128題",
    "alsoFrom": []
  },
  {
    "id": "question-129",
    "number": 129,
    "chapter": "command",
    "type": "單選題",
    "stem": "制服初級警務人員需要向哪個職級人員敬禮？",
    "options": [
      [
        "A",
        "IP及以上職級"
      ],
      [
        "B",
        "只SP級"
      ],
      [
        "C",
        "只CSP級"
      ],
      [
        "D",
        "所有SG"
      ]
    ],
    "answer": "A",
    "explanation": "軍裝PC須向IP及更高職級敬禮。",
    "reference": "PGO Chapter 59禮儀守則",
    "source": "原有本地題庫・原第129題",
    "alsoFrom": []
  },
  {
    "id": "question-130",
    "number": 130,
    "chapter": "command",
    "type": "單選題",
    "stem": "營房晚上11時至早上8點守則不包括？",
    "options": [
      [
        "A",
        "禁止製造噪音、飲酒"
      ],
      [
        "B",
        "可隨意開私人派對"
      ],
      [
        "C",
        "保持安靜"
      ],
      [
        "D",
        "不可大聲播放音樂"
      ]
    ],
    "answer": "A",
    "explanation": "深夜時段禁噪音及飲酒。原始資料的 correctAnswer 為 A，但題目問「不包括」且選項 B 與題意相衝，待題庫審核。",
    "reference": "PGO 06-61宿舍規例",
    "source": "原有本地題庫・原第130題",
    "alsoFrom": []
  },
  {
    "id": "question-131",
    "number": 131,
    "chapter": "command",
    "type": "單選題",
    "stem": "單位發現懷疑貪污跡象，SG錯誤做法？",
    "options": [
      [
        "A",
        "循ICAC及內部渠道舉報"
      ],
      [
        "B",
        "私下盤問懷疑人員收集證據"
      ],
      [
        "C",
        "完整記錄線索"
      ],
      [
        "D",
        "即時上報IP"
      ]
    ],
    "answer": "B",
    "explanation": "貪污調查權屬廉署，主管不可自行偵查。",
    "reference": "PO反貪指引",
    "source": "原有本地題庫・原第131題",
    "alsoFrom": []
  },
  {
    "id": "question-132",
    "number": 132,
    "chapter": "command",
    "type": "單選題",
    "stem": "行動完畢事後檢討Debrief主要目的？",
    "options": [
      [
        "A",
        "單純追究犯錯人員責罵"
      ],
      [
        "B",
        "總結經驗找出改善空間"
      ],
      [
        "C",
        "只表揚出色人員"
      ],
      [
        "D",
        "用作傳媒宣傳素材"
      ]
    ],
    "answer": "B",
    "explanation": "檢討核心為改善日後行動，而非單純處分。",
    "reference": "FPM 1-02行動檢討",
    "source": "原有本地題庫・原第132題",
    "alsoFrom": []
  },
  {
    "id": "question-133",
    "number": 133,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬首次輕微執勤過失，無市民投訴無損失，優先處理手段？",
    "options": [
      [
        "A",
        "口頭輔導改善"
      ],
      [
        "B",
        "直接發書面警告"
      ],
      [
        "C",
        "即時調離外勤崗位"
      ],
      [
        "D",
        "公開當眾訓斥"
      ]
    ],
    "answer": "A",
    "explanation": "輕微初犯以口頭輔導為優先。",
    "reference": "FPM 5-01非正式督導",
    "source": "原有本地題庫・原第133題",
    "alsoFrom": []
  },
  {
    "id": "question-134",
    "number": 134,
    "chapter": "command",
    "type": "單選題",
    "stem": "SG分配輪班崗位合乎公平原則的做法？",
    "options": [
      [
        "A",
        "長期把通宵崗派同一人"
      ],
      [
        "B",
        "各隊員輪流分擔厭惡崗位"
      ],
      [
        "C",
        "按個人交情分配輕鬆崗位"
      ],
      [
        "D",
        "新警員全部安排夜班"
      ]
    ],
    "answer": "B",
    "explanation": "辛苦崗位須輪調避免歧視。",
    "reference": "PGO Chapter 4人力管理",
    "source": "原有本地題庫・原第134題",
    "alsoFrom": []
  },
  {
    "id": "question-135",
    "number": 135,
    "chapter": "command",
    "type": "單選題",
    "stem": "上級發出明顯違法指令，警務人員正確取態？",
    "options": [
      [
        "A",
        "無條件完全執行"
      ],
      [
        "B",
        "拒絕執行並向上級澄清疑問"
      ],
      [
        "C",
        "拖延執行不作回應"
      ],
      [
        "D",
        "轉交下屬代為執行"
      ]
    ],
    "answer": "B",
    "explanation": "僅須服從合法指令，明顯違法可拒絕並上報。",
    "reference": "PGO 06-01服從命令",
    "source": "原有本地題庫・原第135題",
    "alsoFrom": []
  },
  {
    "id": "question-136",
    "number": 136,
    "chapter": "command",
    "type": "單選題",
    "stem": "機密警務資料透過互聯網傳送規則？",
    "options": [
      [
        "A",
        "加密附件可隨意發送"
      ],
      [
        "B",
        "未加密情況下絕不可經網絡傳"
      ],
      [
        "C",
        "普通限閱文件可發微信"
      ],
      [
        "D",
        "發給同事不用加密"
      ]
    ],
    "answer": "B",
    "explanation": "機密資料禁止無加密網上傳輸。",
    "reference": "PGO Chapter 19網絡保安",
    "source": "原有本地題庫・原第136題",
    "alsoFrom": []
  },
  {
    "id": "question-137",
    "number": 137,
    "chapter": "command",
    "type": "單選題",
    "stem": "SG收到匿名內部投訴指下屬失職，第一步？",
    "options": [
      [
        "A",
        "直接當場質問涉事警員"
      ],
      [
        "B",
        "評估是否有客觀合理懷疑再循程序處理"
      ],
      [
        "C",
        "在隊會公開該投訴內容"
      ],
      [
        "D",
        "直接忽略不作記錄"
      ]
    ],
    "answer": "B",
    "explanation": "不可單憑匿名指控質問人員。",
    "reference": "PGO Chapter 9投訴處理",
    "source": "原有本地題庫・原第137題",
    "alsoFrom": []
  },
  {
    "id": "question-138",
    "number": 138,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬工作表現長期持續倒退，多次輔導無改善，SG？",
    "options": [
      [
        "A",
        "不作任何文字記錄"
      ],
      [
        "B",
        "書面記錄觀察事實上報IP"
      ],
      [
        "C",
        "直接作出降級建議"
      ],
      [
        "D",
        "單純調去文職崗位"
      ]
    ],
    "answer": "B",
    "explanation": "長期表現差需存檔升級匯報。",
    "reference": "PGO Chapter 4人員管理",
    "source": "原有本地題庫・原第138題",
    "alsoFrom": []
  },
  {
    "id": "question-139",
    "number": 139,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員休班參與損害警隊形象活動，紀律後果？",
    "options": [
      [
        "A",
        "休班不受規管"
      ],
      [
        "B",
        "可啟動相關紀律調查"
      ],
      [
        "C",
        "僅口頭勸告"
      ],
      [
        "D",
        "退休後再追究責任"
      ]
    ],
    "answer": "B",
    "explanation": "不論當休班，損害聲譽均屬紀律事宜。",
    "reference": "PGO品格操守",
    "source": "原有本地題庫・原第139題",
    "alsoFrom": []
  },
  {
    "id": "question-140",
    "number": 140,
    "chapter": "command",
    "type": "單選題",
    "stem": "傳媒到場查詢案件細節，前線SG正確回應？",
    "options": [
      [
        "A",
        "隨意發表個人案情判斷"
      ],
      [
        "B",
        "引導傳媒聯絡新聞及傳媒科"
      ],
      [
        "C",
        "披露證人資料"
      ],
      [
        "D",
        "猜測疑犯動機"
      ]
    ],
    "answer": "B",
    "explanation": "前線主管不具發言權，統一轉介專科。",
    "reference": "FPM 3-11傳媒處理",
    "source": "原有本地題庫・原第140題",
    "alsoFrom": []
  },
  {
    "id": "question-141",
    "number": 141,
    "chapter": "command",
    "type": "單選題",
    "stem": "以下哪項不屬於職場性騷擾？",
    "options": [
      [
        "A",
        "刻意肢體觸碰"
      ],
      [
        "B",
        "經常講淫穢笑話"
      ],
      [
        "C",
        "正常公事溝通"
      ],
      [
        "D",
        "以升職換取性服務"
      ]
    ],
    "answer": "C",
    "explanation": "正常工作對話不構成騷擾。",
    "reference": "PGO Chapter 22反性騷擾指引",
    "source": "原有本地題庫・原第141題",
    "alsoFrom": []
  },
  {
    "id": "question-142",
    "number": 142,
    "chapter": "command",
    "type": "單選題",
    "stem": "人員申請病假，單位指揮官可要求？",
    "options": [
      [
        "A",
        "只接受公立醫生證明"
      ],
      [
        "B",
        "私家醫生證明亦具備效力"
      ],
      [
        "C",
        "口頭說生病即可"
      ],
      [
        "D",
        "完全不需要醫生紙"
      ]
    ],
    "answer": "B",
    "explanation": "公立、註冊私家醫生證明均獲認可。",
    "reference": "FPM 09病假管理",
    "source": "原有本地題庫・原第142題",
    "alsoFrom": []
  },
  {
    "id": "question-143",
    "number": 143,
    "chapter": "command",
    "type": "單選題",
    "stem": "暑熱紅色警告生效，訓練安排正確？",
    "options": [
      [
        "A",
        "維持長時間戶外體能訓練"
      ],
      [
        "B",
        "減少或取消劇烈持久訓練"
      ],
      [
        "C",
        "無需提供飲用水"
      ],
      [
        "D",
        "訓練行程不作任何調整"
      ]
    ],
    "answer": "B",
    "explanation": "高溫警告避免長時間體能操練。",
    "reference": "FPM 09職業安全",
    "source": "原有本地題庫・原第143題",
    "alsoFrom": []
  },
  {
    "id": "question-144",
    "number": 144,
    "chapter": "command",
    "type": "單選題",
    "stem": "傳媒證人出庭的膳食津貼批准最低職級？",
    "options": [
      [
        "A",
        "SG或以上"
      ],
      [
        "B",
        "普通PC"
      ],
      [
        "C",
        "文職人員"
      ],
      [
        "D",
        "見習IP"
      ]
    ],
    "answer": "A",
    "explanation": "證人津貼須SG級批准。",
    "reference": "FPM 11福利開支",
    "source": "原有本地題庫・原第144題",
    "alsoFrom": []
  },
  {
    "id": "question-145",
    "number": 145,
    "chapter": "command",
    "type": "單選題",
    "stem": "羈留人士提出特殊宗教膳食要求，批准權限為？",
    "options": [
      [
        "A",
        "當值SG自行批准"
      ],
      [
        "B",
        "必須獲IP批准"
      ],
      [
        "C",
        "完全拒絕提供"
      ],
      [
        "D",
        "僅可提供標準餐食"
      ]
    ],
    "answer": "A",
    "explanation": "值日SG可批准合理宗教餐飲。",
    "reference": "FPM 4-03羈留福利",
    "source": "原有本地題庫・原第145題",
    "alsoFrom": []
  },
  {
    "id": "question-146",
    "number": 146,
    "chapter": "command",
    "type": "單選題",
    "stem": "故意塗改、刪除官方記事簿屬於？",
    "options": [
      [
        "A",
        "輕微行政疏忽"
      ],
      [
        "B",
        "嚴重紀律過失"
      ],
      [
        "C",
        "僅口頭提醒"
      ],
      [
        "D",
        "無任何跟進"
      ]
    ],
    "answer": "B",
    "explanation": "記事簿為法定文件，刻意篡改屬嚴重違紀。",
    "reference": "PGO Chapter 53",
    "source": "原有本地題庫・原第146題",
    "alsoFrom": []
  },
  {
    "id": "question-147",
    "number": 147,
    "chapter": "command",
    "type": "單選題",
    "stem": "單位資產定期點查，SG責任是？",
    "options": [
      [
        "A",
        "僅文職負責點算"
      ],
      [
        "B",
        "擔任督導監管崗位"
      ],
      [
        "C",
        "每年點查一次即可"
      ],
      [
        "D",
        "裝備丟失無需上報"
      ]
    ],
    "answer": "B",
    "explanation": "SG為單位資產督導主管。",
    "reference": "PGO Chapter 8",
    "source": "原有本地題庫・原第147題",
    "alsoFrom": []
  },
  {
    "id": "question-148",
    "number": 148,
    "chapter": "command",
    "type": "單選題",
    "stem": "兩名下屬長期對立影響團隊運作，SG首要？",
    "options": [
      [
        "A",
        "偏袒資深老警員"
      ],
      [
        "B",
        "分開會見雙方客觀調解"
      ],
      [
        "C",
        "直接同時調走兩人"
      ],
      [
        "D",
        "放任矛盾持續"
      ]
    ],
    "answer": "B",
    "explanation": "中立調解為優先。",
    "reference": "PGO Chapter 4團隊管理",
    "source": "原有本地題庫・原第148題",
    "alsoFrom": []
  },
  {
    "id": "question-149",
    "number": 149,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬武器裝備強制複訓不合格，SG處理？",
    "options": [
      [
        "A",
        "安排補訓跟進"
      ],
      [
        "B",
        "即時紀律處分"
      ],
      [
        "C",
        "永久禁止外勤"
      ],
      [
        "D",
        "忽略等待下一期"
      ]
    ],
    "answer": "A",
    "explanation": "複訓不合格須安排補修。",
    "reference": "PGO Chapter 12訓練管理",
    "source": "原有本地題庫・原第149題",
    "alsoFrom": []
  },
  {
    "id": "question-150",
    "number": 150,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬之間發生內部投訴，SG不可？",
    "options": [
      [
        "A",
        "按完整紀律程序上報"
      ],
      [
        "B",
        "自行作出紀律裁決"
      ],
      [
        "C",
        "完整記錄投訴內容"
      ],
      [
        "D",
        "分開聽取雙方陳述"
      ]
    ],
    "answer": "B",
    "explanation": "紀律裁決權限屬IP及以上，SG無權判處處分。",
    "reference": "FPM 5-02",
    "source": "原有本地題庫・原第150題",
    "alsoFrom": []
  },
  {
    "id": "question-151",
    "number": 151,
    "chapter": "ops",
    "type": "單選題",
    "stem": "罪案現場SG到場第一優先工作？",
    "options": [
      [
        "A",
        "立刻追捕疑犯"
      ],
      [
        "B",
        "保護及封鎖現場保全證物"
      ],
      [
        "C",
        "即時錄取口供"
      ],
      [
        "D",
        "撰寫初步報告"
      ]
    ],
    "answer": "B",
    "explanation": "現場保全證物為所有行動首要。",
    "reference": "PM罪案處理章節",
    "source": "原有本地題庫・原第151題",
    "alsoFrom": []
  },
  {
    "id": "question-152",
    "number": 152,
    "chapter": "ops",
    "type": "單選題",
    "stem": "被捕人士提出身體不適求醫，SG正確處理？",
    "options": [
      [
        "A",
        "錄完口供再安排"
      ],
      [
        "B",
        "即時安排醫療評估並記錄"
      ],
      [
        "C",
        "視為藉口不理會"
      ],
      [
        "D",
        "等候IP到場再處理"
      ]
    ],
    "answer": "B",
    "explanation": "任何醫療訴求須即時處理。",
    "reference": "FPM 4-03羈留人士福利",
    "source": "原有本地題庫・原第152題",
    "alsoFrom": []
  },
  {
    "id": "question-153",
    "number": 153,
    "chapter": "ops",
    "type": "單選題",
    "stem": "證物由一名人員轉交另一名，證物鏈要求？",
    "options": [
      [
        "A",
        "僅口頭交代即可"
      ],
      [
        "B",
        "雙方簽署移交記錄"
      ],
      [
        "C",
        "無需任何登記"
      ],
      [
        "D",
        "交由圍觀市民暫存"
      ]
    ],
    "answer": "B",
    "explanation": "每次轉移必須簽署確認維持鏈完整。",
    "reference": "PM證物保管",
    "source": "原有本地題庫・原第153題",
    "alsoFrom": []
  },
  {
    "id": "question-154",
    "number": 154,
    "chapter": "ops",
    "type": "單選題",
    "stem": "公眾集會局勢升溫，現場SG首要？",
    "options": [
      [
        "A",
        "即時大規模拘捕所有人"
      ],
      [
        "B",
        "評估風險遵從總指揮指令維持秩序"
      ],
      [
        "C",
        "直接驅散群眾"
      ],
      [
        "D",
        "全體警員撤退"
      ]
    ],
    "answer": "B",
    "explanation": "不可自行大規模拘捕，服從總行動指揮。",
    "reference": "FPM 3-07公眾活動",
    "source": "原有本地題庫・原第154題",
    "alsoFrom": []
  },
  {
    "id": "question-155",
    "number": 155,
    "chapter": "ops",
    "type": "單選題",
    "stem": "街頭撿獲市民失物，標準第一步？",
    "options": [
      [
        "A",
        "自行帶回家保管"
      ],
      [
        "B",
        "登記詳細資料密封存放"
      ],
      [
        "C",
        "無人認領直接丟棄"
      ],
      [
        "D",
        "交附近店舖代管"
      ]
    ],
    "answer": "B",
    "explanation": "所有撿獲財物必須登記封存。",
    "reference": "FPM 4-06財物處理",
    "source": "原有本地題庫・原第155題",
    "alsoFrom": []
  },
  {
    "id": "question-156",
    "number": 156,
    "chapter": "ops",
    "type": "單選題",
    "stem": "多傷者意外現場分流原則？",
    "options": [
      [
        "A",
        "先處理距離最近人士"
      ],
      [
        "B",
        "按傷勢嚴重程度優先救治"
      ],
      [
        "C",
        "先處理報案人"
      ],
      [
        "D",
        "優先處理財物損失"
      ]
    ],
    "answer": "B",
    "explanation": "救護分流以傷勢輕重為標準。",
    "reference": "FPM 3-09災難行動",
    "source": "原有本地題庫・原第156題",
    "alsoFrom": []
  },
  {
    "id": "question-157",
    "number": 157,
    "chapter": "ops",
    "type": "單選題",
    "stem": "SG覆核下屬街頭盤查記錄重點？",
    "options": [
      [
        "A",
        "字跡是否美觀"
      ],
      [
        "B",
        "是否事後即時完整記錄"
      ],
      [
        "C",
        "數日後補寫亦可"
      ],
      [
        "D",
        "無需記錄細節"
      ]
    ],
    "answer": "A",
    "explanation": "盤查必須當下記錄不可延遲。",
    "reference": "FPM 3-02截查程序",
    "source": "原有本地題庫・原第157題",
    "alsoFrom": []
  },
  {
    "id": "question-158",
    "number": 158,
    "chapter": "ops",
    "type": "單選題",
    "stem": "口供錄製完畢，強制確認步驟？",
    "options": [
      [
        "A",
        "警員自行簽名"
      ],
      [
        "B",
        "由被錄取人閱讀內容再簽署"
      ],
      [
        "C",
        "無需簽名"
      ],
      [
        "D",
        "僅口頭確認"
      ]
    ],
    "answer": "B",
    "explanation": "當事人核實內容後簽署方為有效口供。",
    "reference": "PM口供規範",
    "source": "原有本地題庫・原第158題",
    "alsoFrom": []
  },
  {
    "id": "question-159",
    "number": 159,
    "chapter": "ops",
    "type": "單選題",
    "stem": "被捕人士要求通知親友，警務人員？",
    "options": [
      [
        "A",
        "一律拒絕"
      ],
      [
        "B",
        "合理情況下安排並記錄"
      ],
      [
        "C",
        "必須落案才可通知"
      ],
      [
        "D",
        "只可聯絡律師"
      ]
    ],
    "answer": "B",
    "explanation": "羈留人有權通知親友並留存記錄。",
    "reference": "FPM 4-03",
    "source": "原有本地題庫・原第159題",
    "alsoFrom": []
  },
  {
    "id": "question-160",
    "number": 160,
    "chapter": "ops",
    "type": "單選題",
    "stem": "大批傳媒抵達罪案現場，SG處理？",
    "options": [
      [
        "A",
        "隨意發表案情猜測"
      ],
      [
        "B",
        "劃定採訪區域轉介新聞及傳媒科"
      ],
      [
        "C",
        "驅逐所有記者"
      ],
      [
        "D",
        "披露證人姓名"
      ]
    ],
    "answer": "B",
    "explanation": "前線不對外披露案件細節。",
    "reference": "FPM 3-11傳媒管理",
    "source": "原有本地題庫・原第160題",
    "alsoFrom": []
  },
  {
    "id": "question-161",
    "number": 161,
    "chapter": "ops",
    "type": "單選題",
    "stem": "現場檢獲毒品，正確即時操作？",
    "options": [
      [
        "A",
        "拆開包裝觀察樣本"
      ],
      [
        "B",
        "即時密封貼標籤建立證物鏈"
      ],
      [
        "C",
        "隨意放置警車車廂"
      ],
      [
        "D",
        "交由下屬隨身攜帶"
      ]
    ],
    "answer": "B",
    "explanation": "毒品須即時封存防污染。",
    "reference": "PM毒品證物處理",
    "source": "原有本地題庫・原第161題",
    "alsoFrom": []
  },
  {
    "id": "question-162",
    "number": 162,
    "chapter": "ops",
    "type": "單選題",
    "stem": "交通致命意外到場首要次序？",
    "options": [
      [
        "A",
        "抄錄車輛資料"
      ],
      [
        "B",
        "搶救傷者並封鎖現場保護證物"
      ],
      [
        "C",
        "優先錄取司機口供"
      ],
      [
        "D",
        "先疏導交通"
      ]
    ],
    "answer": "B",
    "explanation": "生命永遠排在調查之前。",
    "reference": "FPM 3-08交通重案",
    "source": "原有本地題庫・原第162題",
    "alsoFrom": []
  },
  {
    "id": "question-163",
    "number": 163,
    "chapter": "ops",
    "type": "單選題",
    "stem": "SG知悉案件報告遺失，第一步？",
    "options": [
      [
        "A",
        "隱瞞自行重寫"
      ],
      [
        "B",
        "即時向上級IP匯報並啟動調查"
      ],
      [
        "C",
        "只責備撰寫警員"
      ],
      [
        "D",
        "憑記憶補充內容"
      ]
    ],
    "answer": "B",
    "explanation": "重要文件遺失必須即時上報。",
    "reference": "PGO Chapter7文件管理",
    "source": "原有本地題庫・原第163題",
    "alsoFrom": []
  },
  {
    "id": "question-164",
    "number": 164,
    "chapter": "ops",
    "type": "單選題",
    "stem": "現場發現懷疑爆炸品/危險品，SG？",
    "options": [
      [
        "A",
        "上前拆開檢查"
      ],
      [
        "B",
        "封鎖疏散並通知專業組"
      ],
      [
        "C",
        "派下屬上前查看"
      ],
      [
        "D",
        "繼續處理其他個案"
      ]
    ],
    "answer": "B",
    "explanation": "前線人員不可接觸可疑危險品。",
    "reference": "FPM 3-05危險品行動",
    "source": "原有本地題庫・原第164題",
    "alsoFrom": []
  },
  {
    "id": "question-165",
    "number": 165,
    "chapter": "ops",
    "type": "單選題",
    "stem": "開立失蹤人士個案，SG審核資料重點？",
    "options": [
      [
        "A",
        "只記姓名即可"
      ],
      [
        "B",
        "完整記特徵、最後出沒地"
      ],
      [
        "C",
        "資料不全仍可開案"
      ],
      [
        "D",
        "無需登記聯絡方式"
      ]
    ],
    "answer": "A",
    "explanation": "開案前須收集完整基礎資料。原始資料的 correctAnswer 為 A，但選項 B 及解釋與此答案存在矛盾，待題庫審核。",
    "reference": "PM失蹤個案",
    "source": "原有本地題庫・原第165題",
    "alsoFrom": []
  },
  {
    "id": "question-166",
    "number": 166,
    "chapter": "ops",
    "type": "單選題",
    "stem": "發生襲警事件現場優先次序？",
    "options": [
      [
        "A",
        "先盤問疑犯"
      ],
      [
        "B",
        "救治受傷警員並控制現場保全證據"
      ],
      [
        "C",
        "追問警員事發細節"
      ],
      [
        "D",
        "拘捕所有圍觀人士"
      ]
    ],
    "answer": "B",
    "explanation": "受傷人員醫療優先。",
    "reference": "FPM 3-03襲警處理",
    "source": "原有本地題庫・原第166題",
    "alsoFrom": []
  },
  {
    "id": "question-167",
    "number": 167,
    "chapter": "ops",
    "type": "單選題",
    "stem": "罪案現場封鎖線出入規則？",
    "options": [
      [
        "A",
        "任何人自由進出"
      ],
      [
        "B",
        "僅授權人員可進入並登記"
      ],
      [
        "C",
        "記者隨意通行"
      ],
      [
        "D",
        "受害人親友無限制"
      ]
    ],
    "answer": "B",
    "explanation": "封鎖區出入須授權及登記。",
    "reference": "PM現場管控",
    "source": "原有本地題庫・原第167題",
    "alsoFrom": []
  },
  {
    "id": "question-168",
    "number": 168,
    "chapter": "ops",
    "type": "單選題",
    "stem": "企圖自殺人士現場，SG錯誤操作？",
    "options": [
      [
        "A",
        "嘗試溝通安撫"
      ],
      [
        "B",
        "未評風險強行拉扯"
      ],
      [
        "C",
        "通知談判專家"
      ],
      [
        "D",
        "封鎖下方路面"
      ]
    ],
    "answer": "B",
    "explanation": "強行拉扯會增加墮樓風險。",
    "reference": "FPM 3-04危機人物",
    "source": "原有本地題庫・原第168題",
    "alsoFrom": []
  },
  {
    "id": "question-169",
    "number": 169,
    "chapter": "ops",
    "type": "單選題",
    "stem": "街頭醉酒人士有暴力傾向，合法處理？",
    "options": [
      [
        "A",
        "直接無令扣留酒醒"
      ],
      [
        "B",
        "放任在街上遊蕩"
      ],
      [
        "C",
        "交由市民看管"
      ],
      [
        "D",
        "僅口頭勸喻"
      ]
    ],
    "answer": "A",
    "explanation": "具暴力風險醉酒者可帶署酒醒。",
    "reference": "《簡易程序治罪條例》",
    "source": "原有本地題庫・原第169題",
    "alsoFrom": []
  },
  {
    "id": "question-170",
    "number": 170,
    "chapter": "ops",
    "type": "單選題",
    "stem": "證人拒絕提供口供，警務人員不可？",
    "options": [
      [
        "A",
        "解釋法定責任"
      ],
      [
        "B",
        "恐嚇控告證人"
      ],
      [
        "C",
        "完整記錄拒絕事實"
      ],
      [
        "D",
        "循檢控部跟進"
      ]
    ],
    "answer": "B",
    "explanation": "不可威脅證人強制作供。",
    "reference": "《證據條例》",
    "source": "原有本地題庫・原第170題",
    "alsoFrom": []
  },
  {
    "id": "question-171",
    "number": 171,
    "chapter": "ops",
    "type": "單選題",
    "stem": "下雨會損毀現場證物，SG應？",
    "options": [
      [
        "A",
        "不作任何保護"
      ],
      [
        "B",
        "採取覆蓋等保護措施並記錄"
      ],
      [
        "C",
        "拆除封鎖線"
      ],
      [
        "D",
        "叫市民協助搬移證物"
      ]
    ],
    "answer": "B",
    "explanation": "環境損壞風險下須保護證物並備案。",
    "reference": "PM罪案現場",
    "source": "原有本地題庫・原第171題",
    "alsoFrom": []
  },
  {
    "id": "question-172",
    "number": 172,
    "chapter": "ops",
    "type": "單選題",
    "stem": "道路臨時路障設置位置規範？",
    "options": [
      [
        "A",
        "彎道內側隨意擺放"
      ],
      [
        "B",
        "最少距離彎位60米"
      ],
      [
        "C",
        "隧道中間設置"
      ],
      [
        "D",
        "無長度要求"
      ]
    ],
    "answer": "B",
    "explanation": "彎道前最少60米設置保障能見度。",
    "reference": "PGO 41道路路障",
    "source": "原有本地題庫・原第172題",
    "alsoFrom": []
  },
  {
    "id": "question-173",
    "number": 173,
    "chapter": "ops",
    "type": "單選題",
    "stem": "認人辨認程序哪項違反公平原則？",
    "options": [
      [
        "A",
        "多名近似外貌人士一組"
      ],
      [
        "B",
        "暗示證人目標人物"
      ],
      [
        "C",
        "全程錄影記錄"
      ],
      [
        "D",
        "獨立安靜房間"
      ]
    ],
    "answer": "B",
    "explanation": "暗示、引導會令認人證據作廢。",
    "reference": "PGO 43認人指引",
    "source": "原有本地題庫・原第173題",
    "alsoFrom": []
  },
  {
    "id": "question-175",
    "number": 174,
    "chapter": "ops",
    "type": "單選題",
    "stem": "家庭暴力報案到場首要動作？",
    "options": [
      [
        "A",
        "直接判定誰對誰錯"
      ],
      [
        "B",
        "分隔雙方保障人身安全"
      ],
      [
        "C",
        "即時拘捕男方"
      ],
      [
        "D",
        "只聽取報案人單面陳述"
      ]
    ],
    "answer": "B",
    "explanation": "分隔衝突雙方為第一優先。",
    "reference": "FPM 3-04家暴處理",
    "source": "原有本地題庫・原第175題",
    "alsoFrom": []
  },
  {
    "id": "question-176",
    "number": 175,
    "chapter": "ops",
    "type": "單選題",
    "stem": "懷疑虐兒現場SG首要？",
    "options": [
      [
        "A",
        "優先錄取施虐人口供"
      ],
      [
        "B",
        "保障兒童人身安全"
      ],
      [
        "C",
        "先收集財物證物"
      ],
      [
        "D",
        "通知傳媒採訪"
      ]
    ],
    "answer": "B",
    "explanation": "兒童安全最高優先級。",
    "reference": "《保護兒童及少年條例》",
    "source": "原有本地題庫・原第176題",
    "alsoFrom": []
  },
  {
    "id": "question-177",
    "number": 176,
    "chapter": "ops",
    "type": "單選題",
    "stem": "扣留室內被拘留人士持續大吵躁動，處理？",
    "options": [
      [
        "A",
        "直接使用武力壓制"
      ],
      [
        "B",
        "先安撫評估風險必要時增援"
      ],
      [
        "C",
        "置之不理等待平靜"
      ],
      [
        "D",
        "隔離無人看管"
      ]
    ],
    "answer": "B",
    "explanation": "優先安撫而非即時武力。",
    "reference": "FPM 4-03羈留室管理",
    "source": "原有本地題庫・原第177題",
    "alsoFrom": []
  },
  {
    "id": "question-178",
    "number": 177,
    "chapter": "ops",
    "type": "單選題",
    "stem": "市民前來認領失物必做步驟？",
    "options": [
      [
        "A",
        "無需核實身份直接交還"
      ],
      [
        "B",
        "核實身份並簽署認領記錄"
      ],
      [
        "C",
        "口頭確認即可"
      ],
      [
        "D",
        "任由市民自行取物"
      ]
    ],
    "answer": "B",
    "explanation": "身份核實及簽收為強制程序。",
    "reference": "FPM 4-06財物認領",
    "source": "原有本地題庫・原第178題",
    "alsoFrom": []
  },
  {
    "id": "question-179",
    "number": 178,
    "chapter": "ops",
    "type": "單選題",
    "stem": "錄口供時當事人不懂廣東話及英文，SG？",
    "options": [
      [
        "A",
        "直接繼續錄取"
      ],
      [
        "B",
        "安排合資格法定傳譯員"
      ],
      [
        "C",
        "隨便找路人翻譯"
      ],
      [
        "D",
        "叫親友協助"
      ]
    ],
    "answer": "B",
    "explanation": "語言不通須專業傳譯員在場。",
    "reference": "PM口供程序",
    "source": "原有本地題庫・原第179題",
    "alsoFrom": []
  },
  {
    "id": "question-180",
    "number": 179,
    "chapter": "ops",
    "type": "單選題",
    "stem": "多傷者工業意外，SG協調單位不包括？",
    "options": [
      [
        "A",
        "消防、救護"
      ],
      [
        "B",
        "勞工處"
      ],
      [
        "C",
        "新聞傳媒"
      ],
      [
        "D",
        "工地負責人"
      ]
    ],
    "answer": "C",
    "explanation": "傳媒不屬救援協調單位。",
    "reference": "FPM 3-09災難協調",
    "source": "原有本地題庫・原第180題",
    "alsoFrom": []
  },
  {
    "id": "question-181",
    "number": 180,
    "chapter": "ops",
    "type": "單選題",
    "stem": "撰寫行動報告禁止內容？",
    "options": [
      [
        "A",
        "客觀時間線"
      ],
      [
        "B",
        "未經核實主觀猜測"
      ],
      [
        "C",
        "人員分工記錄"
      ],
      [
        "D",
        "處理決定及理據"
      ]
    ],
    "answer": "B",
    "explanation": "報告只能記錄已發生客觀事實，不能加猜測。",
    "reference": "PGO Chapter7",
    "source": "原有本地題庫・原第181題",
    "alsoFrom": []
  },
  {
    "id": "question-182",
    "number": 181,
    "chapter": "ops",
    "type": "單選題",
    "stem": "檢獲血液、食物等易變質證物，處理？",
    "options": [
      [
        "A",
        "露天擺放"
      ],
      [
        "B",
        "盡快密封送交法證"
      ],
      [
        "C",
        "存放普通文件櫃"
      ],
      [
        "D",
        "交由下屬帶回家"
      ]
    ],
    "answer": "B",
    "explanation": "易腐證物須加急送交化驗。",
    "reference": "PM證物分類",
    "source": "原有本地題庫・原第182題",
    "alsoFrom": []
  },
  {
    "id": "question-183",
    "number": 182,
    "chapter": "ops",
    "type": "單選題",
    "stem": "道路路障現場主管最低職級？",
    "options": [
      [
        "A",
        "SG或以上"
      ],
      [
        "B",
        "普通PC"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "見習IP"
      ]
    ],
    "answer": "A",
    "explanation": "路障必須由SG擔任主管。",
    "reference": "PGO 41路障行動",
    "source": "原有本地題庫・原第183題",
    "alsoFrom": []
  },
  {
    "id": "question-184",
    "number": 183,
    "chapter": "ops",
    "type": "單選題",
    "stem": "處理失車報告，SG必須查詢系統不包括？",
    "options": [
      [
        "A",
        "各區拖車記錄"
      ],
      [
        "B",
        "棄置車輛登記"
      ],
      [
        "C",
        "私家車行電話清單"
      ],
      [
        "D",
        "失車特徵"
      ]
    ],
    "answer": "C",
    "explanation": "無需查私家車行資料。",
    "reference": "FPM 46失車調查",
    "source": "原有本地題庫・原第184題",
    "alsoFrom": []
  },
  {
    "id": "question-185",
    "number": 184,
    "chapter": "ops",
    "type": "單選題",
    "stem": "保釋人士未依時到警署報到，標準處理時限？",
    "options": [
      [
        "A",
        "21日內列入通緝名單"
      ],
      [
        "B",
        "等一個月再處理"
      ],
      [
        "C",
        "無需跟進"
      ],
      [
        "D",
        "僅電話提醒"
      ]
    ],
    "answer": "A",
    "explanation": "失約21天內啟動通緝。",
    "reference": "PGO 47保釋程序",
    "source": "原有本地題庫・原第185題",
    "alsoFrom": []
  },
  {
    "id": "question-186",
    "number": 185,
    "chapter": "ops",
    "type": "單選題",
    "stem": "火警現場容許進入人員？",
    "options": [
      [
        "A",
        "隨意圍觀市民"
      ],
      [
        "B",
        "消防、救護及授權執法人員"
      ],
      [
        "C",
        "記者"
      ],
      [
        "D",
        "死者親友"
      ]
    ],
    "answer": "B",
    "explanation": "非授權人士禁止進入。",
    "reference": "PGO 25火場封鎖",
    "source": "原有本地題庫・原第186題",
    "alsoFrom": []
  },
  {
    "id": "question-187",
    "number": 186,
    "chapter": "ops",
    "type": "單選題",
    "stem": "火場內需要搬移證物，批准最低職級？",
    "options": [
      [
        "A",
        "案件主管"
      ],
      [
        "B",
        "值日SG"
      ],
      [
        "C",
        "小隊指揮官"
      ],
      [
        "D",
        "文職人員"
      ]
    ],
    "answer": "A",
    "explanation": "火場證物搬移須案件主管批准。",
    "reference": "PGO 25",
    "source": "原有本地題庫・原第187題",
    "alsoFrom": []
  },
  {
    "id": "question-188",
    "number": 187,
    "chapter": "ops",
    "type": "單選題",
    "stem": "收到匿名家暴報案，SG？",
    "options": [
      [
        "A",
        "直接忽略不開案"
      ],
      [
        "B",
        "到場調查完整記錄"
      ],
      [
        "C",
        "叫市民自行解決"
      ],
      [
        "D",
        "僅電話登記不上門"
      ]
    ],
    "answer": "B",
    "explanation": "任何家暴報案必須到場處理。",
    "reference": "FPM 3-04",
    "source": "原有本地題庫・原第188題",
    "alsoFrom": []
  },
  {
    "id": "question-189",
    "number": 188,
    "chapter": "ops",
    "type": "單選題",
    "stem": "高風險行動完畢，SG必做？",
    "options": [
      [
        "A",
        "直接收隊下班"
      ],
      [
        "B",
        "覆核全部程序及相關文件"
      ],
      [
        "C",
        "只口頭總結"
      ],
      [
        "D",
        "無需審核報告"
      ]
    ],
    "answer": "B",
    "explanation": "高風險個案完畢須全面審核程序。",
    "reference": "FPM 3-01行動事後覆核",
    "source": "原有本地題庫・原第189題",
    "alsoFrom": []
  },
  {
    "id": "question-190",
    "number": 189,
    "chapter": "ops",
    "type": "單選題",
    "stem": "多單位聯合現場，SG核心職責？",
    "options": [
      [
        "A",
        "獨自處理不與其他單位溝通"
      ],
      [
        "B",
        "協調各單位分工定時匯報"
      ],
      [
        "C",
        "只管理自己單位人員"
      ],
      [
        "D",
        "將工作全部推給其他隊"
      ]
    ],
    "answer": "B",
    "explanation": "多單位現場須協調分工及定時匯報。",
    "reference": "FPM 3-09跨單位協調",
    "source": "原有本地題庫・原第190題",
    "alsoFrom": []
  },
  {
    "id": "question-191",
    "number": 190,
    "chapter": "ops",
    "type": "單選題",
    "stem": "現場檢獲大量現金證物，標準流程？",
    "options": [
      [
        "A",
        "粗略估算金額"
      ],
      [
        "B",
        "兩名人員在場共同點算封袋簽署"
      ],
      [
        "C",
        "不用密封存放"
      ],
      [
        "D",
        "交由司機保管"
      ]
    ],
    "answer": "B",
    "explanation": "現金必須雙人點算封存。",
    "reference": "PGO 30貴重財物",
    "source": "原有本地題庫・原第191題",
    "alsoFrom": []
  },
  {
    "id": "question-192",
    "number": 191,
    "chapter": "ops",
    "type": "單選題",
    "stem": "未成年兒童作證人，錄取口供重點？",
    "options": [
      [
        "A",
        "與成年人完全相同"
      ],
      [
        "B",
        "減少驚嚇安排合適成人陪同"
      ],
      [
        "C",
        "長時間單獨盤問"
      ],
      [
        "D",
        "使用引導式問題"
      ]
    ],
    "answer": "B",
    "explanation": "保護兒童心理，安排監護人陪同。",
    "reference": "PM少年證據",
    "source": "原有本地題庫・原第192題",
    "alsoFrom": []
  },
  {
    "id": "question-193",
    "number": 192,
    "chapter": "ops",
    "type": "單選題",
    "stem": "高速追截車輛出現大量行人，SG應？",
    "options": [
      [
        "A",
        "持續加速追截"
      ],
      [
        "B",
        "即時終止追截"
      ],
      [
        "C",
        "轉小路繼續"
      ],
      [
        "D",
        "停車口頭警告"
      ]
    ],
    "answer": "B",
    "explanation": "公眾安全風險高須停止。",
    "reference": "PGO 29追截守則",
    "source": "原有本地題庫・原第193題",
    "alsoFrom": []
  },
  {
    "id": "question-194",
    "number": 193,
    "chapter": "ops",
    "type": "單選題",
    "stem": "情緒激動市民前來投訴，SG正確態度？",
    "options": [
      [
        "A",
        "與市民爭執駁斥"
      ],
      [
        "B",
        "保持克制完整記錄投訴"
      ],
      [
        "C",
        "即時控告阻礙警務"
      ],
      [
        "D",
        "直接拒絕接收投訴"
      ]
    ],
    "answer": "B",
    "explanation": "先安撫再完整存檔。",
    "reference": "PGO Chapter10投訴接待",
    "source": "原有本地題庫・原第194題",
    "alsoFrom": []
  },
  {
    "id": "question-195",
    "number": 194,
    "chapter": "ops",
    "type": "單選題",
    "stem": "搜查令範圍內意外搜出其他重罪證物，處理？",
    "options": [
      [
        "A",
        "視而不見"
      ],
      [
        "B",
        "依法扣押並完整登記"
      ],
      [
        "C",
        "隨手丟棄"
      ],
      [
        "D",
        "交還屋主不作記錄"
      ]
    ],
    "answer": "B",
    "explanation": "可依法扣押並建立證物鏈。",
    "reference": "PGO 44搜查衍生證物",
    "source": "原有本地題庫・原第195題",
    "alsoFrom": []
  },
  {
    "id": "question-196",
    "number": 195,
    "chapter": "ops",
    "type": "單選題",
    "stem": "撿獲密封錢包，需要打開核實物主，批准職級？",
    "options": [
      [
        "A",
        "當值SG"
      ],
      [
        "B",
        "普通PC"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "市民本人"
      ]
    ],
    "answer": "A",
    "explanation": "密封財物開封須值日SG批准。",
    "reference": "PGO 30容器開封",
    "source": "原有本地題庫・原第196題",
    "alsoFrom": []
  },
  {
    "id": "question-197",
    "number": 196,
    "chapter": "ops",
    "type": "單選題",
    "stem": "外地遊客失竊報案，警務人員？",
    "options": [
      [
        "A",
        "以無本地證據拒接報案"
      ],
      [
        "B",
        "開立完整失竊檔並展開調查"
      ],
      [
        "C",
        "勸遊客回國報警"
      ],
      [
        "D",
        "只登記電話不作跟進"
      ]
    ],
    "answer": "B",
    "explanation": "所有失竊報案必須受理。",
    "reference": "PGO 30",
    "source": "原有本地題庫・原第197題",
    "alsoFrom": []
  },
  {
    "id": "question-198",
    "number": 197,
    "chapter": "ops",
    "type": "單選題",
    "stem": "掃賭行動帶隊最低職級？",
    "options": [
      [
        "A",
        "SG或以上"
      ],
      [
        "B",
        "普通PC"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "見習IP"
      ]
    ],
    "answer": "A",
    "explanation": "掃賭行動須SG帶隊指揮。",
    "reference": "FPM 33掃賭",
    "source": "原有本地題庫・原第198題",
    "alsoFrom": []
  },
  {
    "id": "question-199",
    "number": 198,
    "chapter": "ops",
    "type": "單選題",
    "stem": "電梯意外無人員受傷，警務人員是否需要到場？",
    "options": [
      [
        "A",
        "無需到場"
      ],
      [
        "B",
        "仍須到場記錄並通知機電署"
      ],
      [
        "C",
        "僅電話登記"
      ],
      [
        "D",
        "交由物業處理"
      ]
    ],
    "answer": "B",
    "explanation": "電梯意外必須到場備案。",
    "reference": "FPM 25設備意外",
    "source": "原有本地題庫・原第199題",
    "alsoFrom": []
  },
  {
    "id": "question-200",
    "number": 199,
    "chapter": "ops",
    "type": "單選題",
    "stem": "企圖自殺現場，以下屬錯誤處理？",
    "options": [
      [
        "A",
        "嘗試安撫溝通"
      ],
      [
        "B",
        "未評估風險強行拉扯"
      ],
      [
        "C",
        "召談判專家"
      ],
      [
        "D",
        "封鎖地面道路"
      ]
    ],
    "answer": "B",
    "explanation": "強行衝上前會增加墮樓風險。",
    "reference": "FPM 3-04",
    "source": "原有本地題庫・原第200題",
    "alsoFrom": []
  },
  {
    "id": "question-201",
    "number": 200,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "同時發生兩宗求助：一宗涉及生命危險，一宗只損失財物，調配優先？",
    "options": [
      [
        "A",
        "先處理財物損失"
      ],
      [
        "B",
        "優先調派人手處理生命危險個案"
      ],
      [
        "C",
        "隨機揀選一宗"
      ],
      [
        "D",
        "兩宗同時擱置"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-01風險評估：生命安全永遠高於財產。",
    "reference": "FPM 3-01風險評估",
    "source": "原有本地題庫・原第201題",
    "alsoFrom": []
  },
  {
    "id": "question-202",
    "number": 201,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬提交案件報告事實前後矛盾，SG處理？",
    "options": [
      [
        "A",
        "自行修改掩蓋矛盾"
      ],
      [
        "B",
        "退回撰寫人核實事實重新提交"
      ],
      [
        "C",
        "直接簽署上交"
      ],
      [
        "D",
        "僅口頭提醒不作修改"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter7：主管不可修改下屬報告內容。",
    "reference": "PGO Chapter7",
    "source": "原有本地題庫・原第202題",
    "alsoFrom": []
  },
  {
    "id": "question-203",
    "number": 202,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "路障設置天氣惡劣（大雨大霧），SG酌情權？",
    "options": [
      [
        "A",
        "無權取消路障"
      ],
      [
        "B",
        "可評估安全暫停路障運作"
      ],
      [
        "C",
        "只能縮減人手"
      ],
      [
        "D",
        "僅可延長運作時間"
      ]
    ],
    "answer": "B",
    "explanation": "PGO 41路障安全：惡劣天氣主管可暫停路障保障安全。",
    "reference": "PGO 41路障安全",
    "source": "原有本地題庫・原第203題",
    "alsoFrom": []
  },
  {
    "id": "question-204",
    "number": 203,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "街頭完成合法盤查，無任何可疑線索，市民要求離開？",
    "options": [
      [
        "A",
        "繼續扣留盤問"
      ],
      [
        "B",
        "即時容許市民離開"
      ],
      [
        "C",
        "抄身分證才放行"
      ],
      [
        "D",
        "強制簽警告紙"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-02：合理懷疑消失不可繼續扣留。",
    "reference": "FPM 3-02",
    "source": "原有本地題庫・原第204題",
    "alsoFrom": []
  },
  {
    "id": "question-205",
    "number": 204,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "行動前簡報（Briefing）不包含哪項內容？",
    "options": [
      [
        "A",
        "任務目標與潛在風險"
      ],
      [
        "B",
        "當晚聚餐安排"
      ],
      [
        "C",
        "崗位分配"
      ],
      [
        "D",
        "緊急增援渠道"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-01：簡報只討論行動相關事宜，不談私人聚餐。",
    "reference": "FPM 3-01",
    "source": "原有本地題庫・原第205題",
    "alsoFrom": []
  },
  {
    "id": "question-206",
    "number": 205,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "扣押車輛後車主想取回車內私人物品，SG？",
    "options": [
      [
        "A",
        "完全不允許取出"
      ],
      [
        "B",
        "核實身份並監督提取登記"
      ],
      [
        "C",
        "直接打開車任由取走"
      ],
      [
        "D",
        "無需任何登記"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 4-06扣押車輛財物：取私人物品須監督記錄。",
    "reference": "FPM 4-06扣押車輛財物",
    "source": "原有本地題庫・原第206題",
    "alsoFrom": []
  },
  {
    "id": "question-207",
    "number": 206,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "大批群眾包圍執勤人員情緒激動，SG首要？",
    "options": [
      [
        "A",
        "主動上前挑釁衝突"
      ],
      [
        "B",
        "維持克制評估風險申請增援"
      ],
      [
        "C",
        "即時拘捕所有圍觀者"
      ],
      [
        "D",
        "丟棄裝備撤退"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-07公眾秩序：克制為首要原則。",
    "reference": "FPM 3-07公眾秩序",
    "source": "原有本地題庫・原第207題",
    "alsoFrom": []
  },
  {
    "id": "question-208",
    "number": 207,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "處理完家暴個案後，SG安排跟進探訪目的？",
    "options": [
      [
        "A",
        "單純錄取更多口供"
      ],
      [
        "B",
        "確保受害人後續人身安全"
      ],
      [
        "C",
        "拘捕潛在施虐者"
      ],
      [
        "D",
        "收集更多證人資料"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-04家暴跟進：核心保障受害人不再受傷。",
    "reference": "FPM 3-04家暴跟進",
    "source": "原有本地題庫・原第208題",
    "alsoFrom": []
  },
  {
    "id": "question-209",
    "number": 208,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "毒品證物秤量標準是否包含原有包裝？",
    "options": [
      [
        "A",
        "只計藥物淨重"
      ],
      [
        "B",
        "連同包裝一併秤估"
      ],
      [
        "C",
        "目測估算重量"
      ],
      [
        "D",
        "拆封分開再秤"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 32毒品處理：法庭認可重量包含原始包裝。",
    "reference": "FPM 32毒品處理",
    "source": "原有本地題庫・原第209題",
    "alsoFrom": []
  },
  {
    "id": "question-210",
    "number": 209,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "認人辨認程序禁止操作？",
    "options": [
      [
        "A",
        "安排多名相似人士一組"
      ],
      [
        "B",
        "暗示證人鎖定目標"
      ],
      [
        "C",
        "全程錄影"
      ],
      [
        "D",
        "安靜獨立房間"
      ]
    ],
    "answer": "B",
    "explanation": "PGO 43：任何暗示會導致認人證據無效。",
    "reference": "PGO 43",
    "source": "原有本地題庫・原第210題",
    "alsoFrom": []
  },
  {
    "id": "question-211",
    "number": 210,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "失蹤外籍傭工，SG開案必查系統？",
    "options": [
      [
        "A",
        "普通車輛登記"
      ],
      [
        "B",
        "人事登記系統核居留資料"
      ],
      [
        "C",
        "無需查任何系統"
      ],
      [
        "D",
        "僅記電話"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 35外傭個案：必須核實入境居留紀錄。",
    "reference": "FPM 35外傭個案",
    "source": "原有本地題庫・原第211題",
    "alsoFrom": []
  },
  {
    "id": "question-212",
    "number": 211,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "自殺案件資料披露規則？",
    "options": [
      [
        "A",
        "隨意向傳媒公開細節"
      ],
      [
        "B",
        "只向相關調查部門提供"
      ],
      [
        "C",
        "死者親友可隨意查閱"
      ],
      [
        "D",
        "街坊可前來查詢"
      ]
    ],
    "answer": "B",
    "explanation": "PGO 38自殺私隱保護：自殺資料受嚴格保密。",
    "reference": "PGO 38自殺私隱保護",
    "source": "原有本地題庫・原第212題",
    "alsoFrom": []
  },
  {
    "id": "question-213",
    "number": 212,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "突發事件無線電通訊中斷，SG應？",
    "options": [
      [
        "A",
        "原地等待通訊恢復"
      ],
      [
        "B",
        "改用替代通訊渠道維持管控"
      ],
      [
        "C",
        "直接解散隊伍收隊"
      ],
      [
        "D",
        "只等待IP到場"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-01應急指揮：通訊故障須啟用替代聯絡方式。",
    "reference": "FPM 3-01應急指揮",
    "source": "原有本地題庫・原第213題",
    "alsoFrom": []
  },
  {
    "id": "question-214",
    "number": 213,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "道路路障距離彎道最少標準直路長度？",
    "options": [
      [
        "A",
        "30米"
      ],
      [
        "B",
        "60米"
      ],
      [
        "C",
        "10米"
      ],
      [
        "D",
        "5米"
      ]
    ],
    "answer": "B",
    "explanation": "PGO 41道路安全規範：60米確保駕駛人遠距看見路障。",
    "reference": "PGO 41道路安全規範",
    "source": "原有本地題庫・原第214題",
    "alsoFrom": []
  },
  {
    "id": "question-215",
    "number": 214,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "市民前來認領大量現金證物，必備流程？",
    "options": [
      [
        "A",
        "粗略點算直接交還"
      ],
      [
        "B",
        "雙人在場點算、簽收登記"
      ],
      [
        "C",
        "無需密封存放"
      ],
      [
        "D",
        "交由隨便一名下屬處理"
      ]
    ],
    "answer": "B",
    "explanation": "PGO 30貴重財物認領：雙人見證簽收強制要求。",
    "reference": "PGO 30貴重財物認領",
    "source": "原有本地題庫・原第215題",
    "alsoFrom": []
  },
  {
    "id": "question-216",
    "number": 215,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "大批記者抵達災難現場，SG標準處理？",
    "options": [
      [
        "A",
        "接受獨家專訪"
      ],
      [
        "B",
        "劃定採訪區轉介新聞及傳媒科"
      ],
      [
        "C",
        "披露死者資料"
      ],
      [
        "D",
        "猜測意外成因"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-11：前線無案件發言權。",
    "reference": "FPM 3-11",
    "source": "原有本地題庫・原第216題",
    "alsoFrom": []
  },
  {
    "id": "question-217",
    "number": 216,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "街頭撿獲密封錢包，開封核實物主批准職級？",
    "options": [
      [
        "A",
        "當值SG"
      ],
      [
        "B",
        "普通PC"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "物主本人"
      ]
    ],
    "answer": "A",
    "explanation": "PGO 30密封容器：打開密封財物須值日SG批准。",
    "reference": "PGO 30密封容器",
    "source": "原有本地題庫・原第217題",
    "alsoFrom": []
  },
  {
    "id": "question-218",
    "number": 217,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "高速追截判斷停止追截的考慮因素不包括？",
    "options": [
      [
        "A",
        "路面行人眾多"
      ],
      [
        "B",
        "車輛失控風險"
      ],
      [
        "C",
        "疑犯只犯輕微盜竊"
      ],
      [
        "D",
        "警員下班時間"
      ]
    ],
    "answer": "D",
    "explanation": "PGO 29：停止追截只看安全與罪行風險，與下班無關。",
    "reference": "PGO 29",
    "source": "原有本地題庫・原第218題",
    "alsoFrom": []
  },
  {
    "id": "question-219",
    "number": 218,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "扣留室內被捕人士出現自殘傷痕，SG？",
    "options": [
      [
        "A",
        "視作偽裝不理會"
      ],
      [
        "B",
        "安排醫療檢驗並加強監察"
      ],
      [
        "C",
        "單獨隔離無人看管"
      ],
      [
        "D",
        "不作任何文字記錄"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 4-03羈留安全：自殘痕跡必須醫療評估並備案。",
    "reference": "FPM 4-03羈留安全",
    "source": "原有本地題庫・原第219題",
    "alsoFrom": []
  },
  {
    "id": "question-220",
    "number": 219,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "市民只口頭投訴不願填寫書面表格，SG？",
    "options": [
      [
        "A",
        "無需記錄"
      ],
      [
        "B",
        "完整書面記錄投訴全部內容"
      ],
      [
        "C",
        "勸市民放棄投訴"
      ],
      [
        "D",
        "直接轉交被投訴人員"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter9：口頭投訴同樣需要完整存檔。",
    "reference": "PGO Chapter9",
    "source": "原有本地題庫・原第220題",
    "alsoFrom": []
  },
  {
    "id": "question-221",
    "number": 220,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "搜查令過期執行搜查，證物法律效力？",
    "options": [
      [
        "A",
        "完全有效"
      ],
      [
        "B",
        "極大機會被法庭排除"
      ],
      [
        "C",
        "僅內部可用"
      ],
      [
        "D",
        "補寫日期即可生效"
      ]
    ],
    "answer": "B",
    "explanation": "《刑事訴訟程序條例》：過期手令無法律效力。",
    "reference": "《刑事訴訟程序條例》",
    "source": "原有本地題庫・原第221題",
    "alsoFrom": []
  },
  {
    "id": "question-222",
    "number": 221,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "處理虐老個案界定長者年齡？",
    "options": [
      [
        "A",
        "60歲"
      ],
      [
        "B",
        "65歲"
      ],
      [
        "C",
        "70歲"
      ],
      [
        "D",
        "55"
      ]
    ],
    "answer": "B",
    "explanation": "PGO 37虐老處理：65歲或以上界定長者。",
    "reference": "PGO 37虐老處理",
    "source": "原有本地題庫・原第222題",
    "alsoFrom": []
  },
  {
    "id": "question-223",
    "number": 222,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "街頭發現未成年流浪乞丐，拘捕後首要？",
    "options": [
      [
        "A",
        "直接釋放回家"
      ],
      [
        "B",
        "聯絡監護人並轉介社署"
      ],
      [
        "C",
        "無需任何記錄"
      ],
      [
        "D",
        "口頭警告放行"
      ]
    ],
    "answer": "B",
    "explanation": "《保護兒童及少年條例》：未成年流浪須安排福利支援。",
    "reference": "《保護兒童及少年條例》",
    "source": "原有本地題庫・原第223題",
    "alsoFrom": []
  },
  {
    "id": "question-224",
    "number": 223,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "工業意外多人受傷，協調相關單位不包括？",
    "options": [
      [
        "A",
        "消防、救護"
      ],
      [
        "B",
        "勞工處"
      ],
      [
        "C",
        "傳媒公司"
      ],
      [
        "D",
        "工地負責人"
      ]
    ],
    "answer": "C",
    "explanation": "FPM 3-09：傳媒不屬救援協調單位。",
    "reference": "FPM 3-09",
    "source": "原有本地題庫・原第224題",
    "alsoFrom": []
  },
  {
    "id": "question-225",
    "number": 224,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "證物運送途中意外損毀，SG第一步處理？",
    "options": [
      [
        "A",
        "隱瞞事件自行補做"
      ],
      [
        "B",
        "即時向上級書面匯報事件"
      ],
      [
        "C",
        "丟棄殘餘證物"
      ],
      [
        "D",
        "自行尋找替代品"
      ]
    ],
    "answer": "B",
    "explanation": "PM證物保管：證物損毀強制上報調查。",
    "reference": "PM證物保管",
    "source": "原有本地題庫・原第225題",
    "alsoFrom": []
  },
  {
    "id": "question-226",
    "number": 225,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "同一時間收到家暴、失車、企跳三宗求助，SG優先處理？",
    "options": [
      [
        "A",
        "失車個案"
      ],
      [
        "B",
        "企圖自殺（生命危險）"
      ],
      [
        "C",
        "家暴個案"
      ],
      [
        "D",
        "隨機選擇"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-04生命安全優先。",
    "reference": "FPM 3-04",
    "source": "原有本地題庫・原第226題",
    "alsoFrom": []
  },
  {
    "id": "question-227",
    "number": 226,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬報告只記錄對己方有利事實，忽略對疑犯有利線索，SG？",
    "options": [
      [
        "A",
        "直接簽署上交"
      ],
      [
        "B",
        "退回補充全部客觀事實"
      ],
      [
        "C",
        "自行刪減內容"
      ],
      [
        "D",
        "僅口頭提醒不改文件"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter7案件報告必須中立全面。",
    "reference": "PGO Chapter7",
    "source": "原有本地題庫・原第227題",
    "alsoFrom": []
  },
  {
    "id": "question-228",
    "number": 227,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "大型公眾活動出現小規模衝突，SG錯誤操作？",
    "options": [
      [
        "A",
        "維持克制評估增援"
      ],
      [
        "B",
        "即時大規模拘捕群眾"
      ],
      [
        "C",
        "聽從總指揮調配"
      ],
      [
        "D",
        "劃分安全區域"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-07：不可未經批准大規模拘捕。",
    "reference": "FPM 3-07",
    "source": "原有本地題庫・原第228題",
    "alsoFrom": []
  },
  {
    "id": "question-229",
    "number": 228,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "槍械訓練期間可槍械指向人員的合法場景？",
    "options": [
      [
        "A",
        "日常街頭巡邏"
      ],
      [
        "B",
        "教官監督下使用訓練空彈"
      ],
      [
        "C",
        "普通路邊盤查"
      ],
      [
        "D",
        "隨便示範給市民"
      ]
    ],
    "answer": "B",
    "explanation": "PGO 16槍械安全：僅受監督訓練可用槍指向人。",
    "reference": "PGO 16槍械安全",
    "source": "原有本地題庫・原第229題",
    "alsoFrom": []
  },
  {
    "id": "question-230",
    "number": 229,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "道路路障最低人手配置（含主管）？",
    "options": [
      [
        "A",
        "SG+最少兩名警員"
      ],
      [
        "B",
        "單獨一名警員"
      ],
      [
        "C",
        "兩PC無主管"
      ],
      [
        "D",
        "文職加一名警員"
      ]
    ],
    "answer": "A",
    "explanation": "PGO 41路障運作：最少一名主管加兩名前線人員。",
    "reference": "PGO 41路障運作",
    "source": "原有本地題庫・原第230題",
    "alsoFrom": [
      "原有本地題庫・原第430題"
    ]
  },
  {
    "id": "question-231",
    "number": 230,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "被捕人士要求會見律師，警務人員限制？",
    "options": [
      [
        "A",
        "錄完所有口供才安排"
      ],
      [
        "B",
        "合理範圍內安排會面並記錄"
      ],
      [
        "C",
        "完全拒絕"
      ],
      [
        "D",
        "只准電話溝不通面"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 4-03：羈留人有權接見法律代表。",
    "reference": "FPM 4-03",
    "source": "原有本地題庫・原第231題",
    "alsoFrom": []
  },
  {
    "id": "question-232",
    "number": 231,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "懷疑體腔藏毒，批准醫生檢查最低職級？",
    "options": [
      [
        "A",
        "SG"
      ],
      [
        "B",
        "IP或以上"
      ],
      [
        "C",
        "值日SG"
      ],
      [
        "D",
        "小隊指揮官"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 32毒品處理：體腔檢查須IP授權。",
    "reference": "FPM 32毒品處理",
    "source": "原有本地題庫・原第232題",
    "alsoFrom": []
  },
  {
    "id": "question-233",
    "number": 232,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "市民自願同意搜查住宅，無效同意條件？",
    "options": [
      [
        "A",
        "完全自願知情"
      ],
      [
        "B",
        "清晰明白搜查範圍"
      ],
      [
        "C",
        "警員暗示不配合會拘捕"
      ],
      [
        "D",
        "事後書面記錄"
      ]
    ],
    "answer": "C",
    "explanation": "PGO 44：威脅之下的同意無法律效力。",
    "reference": "PGO 44",
    "source": "原有本地題庫・原第233題",
    "alsoFrom": []
  },
  {
    "id": "question-234",
    "number": 233,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "處理無身分屍體，開案記錄無需包含？",
    "options": [
      [
        "A",
        "衣著特徵"
      ],
      [
        "B",
        "指紋採集"
      ],
      [
        "C",
        "死者生前工作單位"
      ],
      [
        "D",
        "外貌拍照"
      ]
    ],
    "answer": "C",
    "explanation": "未知身分無法確認工作單位，無需記錄。",
    "reference": "未知身分無法確認工作單位，無需記錄。",
    "source": "原有本地題庫・原第234題",
    "alsoFrom": []
  },
  {
    "id": "question-235",
    "number": 234,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "街頭檢獲懷疑偽鈔，標準處理？",
    "options": [
      [
        "A",
        "隨意放置警車"
      ],
      [
        "B",
        "密封標籤建立完整證物鏈"
      ],
      [
        "C",
        "交由市民辨認"
      ],
      [
        "D",
        "存放茶水間"
      ]
    ],
    "answer": "B",
    "explanation": "PM金融證物：偽鈔須密封保管防篡改。",
    "reference": "PM金融證物",
    "source": "原有本地題庫・原第235題",
    "alsoFrom": []
  },
  {
    "id": "question-236",
    "number": 235,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "市民報案內容不屬警務管轄範圍，SG？",
    "options": [
      [
        "A",
        "直接驅趕市民"
      ],
      [
        "B",
        "完整記錄並轉介相關部門"
      ],
      [
        "C",
        "無需登記任何資料"
      ],
      [
        "D",
        "叫市民自行上網查詢"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter9：任何報案必須存檔轉介。",
    "reference": "PGO Chapter9",
    "source": "原有本地題庫・原第236題",
    "alsoFrom": []
  },
  {
    "id": "question-237",
    "number": 236,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "夜更長時間下屬士氣低落疲勞，SG處理？",
    "options": [
      [
        "A",
        "增加繁重外勤崗位"
      ],
      [
        "B",
        "調配輕量工作並轉介EAP"
      ],
      [
        "C",
        "責備人員抗壓力差"
      ],
      [
        "D",
        "視作紀律問題"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter4人員福祉：優先調配崗位及內部支援。",
    "reference": "PGO Chapter4人員福祉",
    "source": "原有本地題庫・原第237題",
    "alsoFrom": []
  },
  {
    "id": "question-238",
    "number": 237,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "失車查詢系統不包括？",
    "options": [
      [
        "A",
        "各區拖車紀錄"
      ],
      [
        "B",
        "棄置車登記"
      ],
      [
        "C",
        "私家車行聯絡電話"
      ],
      [
        "D",
        "車輛特徵"
      ]
    ],
    "answer": "C",
    "explanation": "FPM 46：無需查私家車行。",
    "reference": "FPM 46",
    "source": "原有本地題庫・原第238題",
    "alsoFrom": []
  },
  {
    "id": "question-239",
    "number": 238,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "線人預先告知示威有挑釁計劃，SG？",
    "options": [
      [
        "A",
        "馬上拘捕線人"
      ],
      [
        "B",
        "加強監察服從總行動指揮"
      ],
      [
        "C",
        "直接封鎖道路"
      ],
      [
        "D",
        "解散示威隊伍"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-07大型行動須聽總指揮。",
    "reference": "FPM 3-07大型行動",
    "source": "原有本地題庫・原第239題",
    "alsoFrom": []
  },
  {
    "id": "question-240",
    "number": 239,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "認人辨認一組人員數量標準？",
    "options": [
      [
        "A",
        "2-3人"
      ],
      [
        "B",
        "外貌相近最少4至5人"
      ],
      [
        "C",
        "單獨一人認證"
      ],
      [
        "D",
        "無數量限制"
      ]
    ],
    "answer": "B",
    "explanation": "PGO 43公平認人：多人對比減少暗示風險。",
    "reference": "PGO 43公平認人",
    "source": "原有本地題庫・原第240題",
    "alsoFrom": []
  },
  {
    "id": "question-241",
    "number": 240,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "扣留室閉路電視規則？",
    "options": [
      [
        "A",
        "可隨時關閉機器"
      ],
      [
        "B",
        "無授權不可隨意停機"
      ],
      [
        "C",
        "僅打架才開啟"
      ],
      [
        "D",
        "每日下班刪除錄像"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 4-03：羈留室錄影須持續運行。",
    "reference": "FPM 4-03",
    "source": "原有本地題庫・原第241題",
    "alsoFrom": []
  },
  {
    "id": "question-242",
    "number": 241,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "氯胺酮多少克界定販毒調查線？",
    "options": [
      [
        "A",
        "1克"
      ],
      [
        "B",
        "2克"
      ],
      [
        "C",
        "5克"
      ],
      [
        "D",
        "10克"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 32毒品分類：2克K仔作為販毒分界。",
    "reference": "FPM 32毒品分類",
    "source": "原有本地題庫・原第242題",
    "alsoFrom": []
  },
  {
    "id": "question-243",
    "number": 242,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "火場待移動證物批准人員？",
    "options": [
      [
        "A",
        "案件主管"
      ],
      [
        "B",
        "值日SG"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "消防員"
      ]
    ],
    "answer": "A",
    "explanation": "PGO 25火場財物移動授權。",
    "reference": "PGO 25火場財物移動授權",
    "source": "原有本地題庫・原第243題",
    "alsoFrom": []
  },
  {
    "id": "question-244",
    "number": 243,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "未成年市民被毆打要求驗傷，拍照取證規則？",
    "options": [
      [
        "A",
        "無需監護人同意"
      ],
      [
        "B",
        "須徵監護人同意並陪同"
      ],
      [
        "C",
        "直接拍照"
      ],
      [
        "D",
        "口頭同意即可"
      ]
    ],
    "answer": "B",
    "explanation": "《保護兒童條例》：未成年取證須監護人批准。",
    "reference": "《保護兒童條例》",
    "source": "原有本地題庫・原第244題",
    "alsoFrom": []
  },
  {
    "id": "question-245",
    "number": 244,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "高速追截必須停止的情況不包括？",
    "options": [
      [
        "A",
        "路面行人密集"
      ],
      [
        "B",
        "車速失控有撞牆風險"
      ],
      [
        "C",
        "疑犯只犯輕微偷竊"
      ],
      [
        "D",
        "雨天路面濕滑"
      ]
    ],
    "answer": "C",
    "explanation": "輕微盜竊風險低於追截危險，須終止。",
    "reference": "輕微盜竊風險低於追截危險，須終止。",
    "source": "原有本地題庫・原第245題",
    "alsoFrom": []
  },
  {
    "id": "question-246",
    "number": 245,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "警車使用警號/藍燈合法場景？",
    "options": [
      [
        "A",
        "塞車方便超車"
      ],
      [
        "B",
        "緊急任務前往現場受阻"
      ],
      [
        "C",
        "下班返回警署"
      ],
      [
        "D",
        "普通日常巡邏"
      ]
    ],
    "answer": "B",
    "explanation": "PGO 18警車規章：警號僅限緊急行動。",
    "reference": "PGO 18警車規章",
    "source": "原有本地題庫・原第246題",
    "alsoFrom": []
  },
  {
    "id": "question-247",
    "number": 246,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "檢獲肉類、血液等易腐證物，處理？",
    "options": [
      [
        "A",
        "露天擺放"
      ],
      [
        "B",
        "盡快密封送交法證部"
      ],
      [
        "C",
        "存放普通文件櫃"
      ],
      [
        "D",
        "交由下屬帶回家"
      ]
    ],
    "answer": "B",
    "explanation": "PM易變質證物加急處理。",
    "reference": "PM易變質證物",
    "source": "原有本地題庫・原第247題",
    "alsoFrom": []
  },
  {
    "id": "question-248",
    "number": 247,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "家庭暴力強制令法定最長有效期？",
    "options": [
      [
        "A",
        "6個月"
      ],
      [
        "B",
        "12個月"
      ],
      [
        "C",
        "24個月"
      ],
      [
        "D",
        "3個月"
      ]
    ],
    "answer": "B",
    "explanation": "《家庭及同居暴力條例》標準期限。",
    "reference": "《家庭及同居暴力條例》",
    "source": "原有本地題庫・原第248題",
    "alsoFrom": []
  },
  {
    "id": "question-249",
    "number": 248,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "被拘留人士需長期處方藥，SG處理？",
    "options": [
      [
        "A",
        "一律拒絕供藥"
      ],
      [
        "B",
        "值日官批准按時供藥"
      ],
      [
        "C",
        "等候IP到場"
      ],
      [
        "D",
        "只供清水不作其他"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 4-03羈留醫療福利。",
    "reference": "FPM 4-03羈留醫療福利",
    "source": "原有本地題庫・原第249題",
    "alsoFrom": []
  },
  {
    "id": "question-250",
    "number": 249,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "掃賭行動錄音設備最低授權職級？",
    "options": [
      [
        "A",
        "SG帶隊"
      ],
      [
        "B",
        "普通PC"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "見習IP"
      ]
    ],
    "answer": "A",
    "explanation": "FPM 33：掃賭錄音須SG批准。",
    "reference": "FPM 33",
    "source": "原有本地題庫・原第250題",
    "alsoFrom": []
  },
  {
    "id": "question-251",
    "number": 250,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG分配通宵崗合乎公平做法？",
    "options": [
      [
        "A",
        "長期固定同一人"
      ],
      [
        "B",
        "各隊員輪流安排通宵崗位"
      ],
      [
        "C",
        "新警員全包夜班"
      ],
      [
        "D",
        "資深警員只做日班"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter4人力公平輪調。",
    "reference": "PGO Chapter4人力公平輪調",
    "source": "原有本地題庫・原第251題",
    "alsoFrom": []
  },
  {
    "id": "question-252",
    "number": 251,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬提交風險評估明顯低估潛在危險，SG？",
    "options": [
      [
        "A",
        "自行修改風險等級"
      ],
      [
        "B",
        "退回重新評估補充理據"
      ],
      [
        "C",
        "直接簽署批准"
      ],
      [
        "D",
        "僅口頭提醒不改文件"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-01風險評估：主管不能自行修改下屬評估。",
    "reference": "FPM 3-01風險評估",
    "source": "原有本地題庫・原第252題",
    "alsoFrom": []
  },
  {
    "id": "question-253",
    "number": 252,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "行動前簡報缺少哪一項屬嚴重疏漏？",
    "options": [
      [
        "A",
        "員工午餐安排"
      ],
      [
        "B",
        "潛在風險及安全守則"
      ],
      [
        "C",
        "傳媒應對方案"
      ],
      [
        "D",
        "事後聚餐計劃"
      ]
    ],
    "answer": "B",
    "explanation": "簡報核心為任務風險與安全指引。",
    "reference": "簡報核心為任務風險與安全指引。",
    "source": "原有本地題庫・原第253題",
    "alsoFrom": []
  },
  {
    "id": "question-254",
    "number": 253,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "單位出現貪污懷疑，SG錯誤做法？",
    "options": [
      [
        "A",
        "循ICAC渠道舉報"
      ],
      [
        "B",
        "私下盤問涉事人員收集證據"
      ],
      [
        "C",
        "完整記錄線索"
      ],
      [
        "D",
        "上報IP"
      ]
    ],
    "answer": "B",
    "explanation": "廉署獨有調查權，主管不可自行盤查。",
    "reference": "廉署獨有調查權，主管不可自行盤查。",
    "source": "原有本地題庫・原第254題",
    "alsoFrom": []
  },
  {
    "id": "question-255",
    "number": 254,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "搜查令執行完畢副本處理？",
    "options": [
      [
        "A",
        "直接丟棄"
      ],
      [
        "B",
        "留予處所負責人保管"
      ],
      [
        "C",
        "存放單位內部檔"
      ],
      [
        "D",
        "隨身攜帶警車"
      ]
    ],
    "answer": "B",
    "explanation": "PGO 44搜查程序：副本交予屋主留存。",
    "reference": "PGO 44搜查程序",
    "source": "原有本地題庫・原第255題",
    "alsoFrom": []
  },
  {
    "id": "question-256",
    "number": 255,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "兩名下屬互相指責工作衝突，SG第一步？",
    "options": [
      [
        "A",
        "直接判定資深人員正確"
      ],
      [
        "B",
        "分開單獨會見收集事實"
      ],
      [
        "C",
        "公開隊會質問雙方"
      ],
      [
        "D",
        "直接調走兩人"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter4客觀調解衝突。",
    "reference": "PGO Chapter4客觀調解衝突",
    "source": "原有本地題庫・原第256題",
    "alsoFrom": []
  },
  {
    "id": "question-257",
    "number": 256,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "警車非緊急情況超速，後果？",
    "options": [
      [
        "A",
        "無任何處分"
      ],
      [
        "B",
        "須書面解釋超速原因"
      ],
      [
        "C",
        "僅口頭提醒"
      ],
      [
        "D",
        "下次再超速才處理"
      ]
    ],
    "answer": "B",
    "explanation": "PGO 18警車駕駛紀律。",
    "reference": "PGO 18警車駕駛紀律",
    "source": "原有本地題庫・原第257題",
    "alsoFrom": []
  },
  {
    "id": "question-258",
    "number": 257,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "認領五千元以上現金，見證最低職級？",
    "options": [
      [
        "A",
        "SG或以上"
      ],
      [
        "B",
        "普通PC"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "值日文職"
      ]
    ],
    "answer": "A",
    "explanation": "PGO 30貴重財物認領：高額現金須SG在場見證簽收。",
    "reference": "PGO 30貴重財物認領",
    "source": "原有本地題庫・原第258題",
    "alsoFrom": []
  },
  {
    "id": "question-259",
    "number": 258,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "10歲以下少年犯案，警方處理核心？",
    "options": [
      [
        "A",
        "直接交付法庭審理"
      ],
      [
        "B",
        "轉介社署保護支援"
      ],
      [
        "C",
        "即時扣留調查"
      ],
      [
        "D",
        "罰款了事"
      ]
    ],
    "answer": "B",
    "explanation": "《少年犯條例》未滿10歲無刑責，優先福利。",
    "reference": "《少年犯條例》",
    "source": "原有本地題庫・原第259題",
    "alsoFrom": []
  },
  {
    "id": "question-260",
    "number": 259,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "證人害怕報復不願出庭，警務人員不可？",
    "options": [
      [
        "A",
        "解釋法定出庭責任"
      ],
      [
        "B",
        "威脅控告藐視法庭"
      ],
      [
        "C",
        "完整記錄證人憂慮"
      ],
      [
        "D",
        "啟動證人保護機制"
      ]
    ],
    "answer": "B",
    "explanation": "不可恐嚇證人，可走保護程序。",
    "reference": "不可恐嚇證人，可走保護程序。",
    "source": "原有本地題庫・原第260題",
    "alsoFrom": []
  },
  {
    "id": "question-261",
    "number": 260,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG發現下屬槍套、裝備殘舊骯髒，即時處理？",
    "options": [
      [
        "A",
        "直接作出紀律處分"
      ],
      [
        "B",
        "當場提醒即時保養，後續抽查"
      ],
      [
        "C",
        "沒收裝備永久扣押"
      ],
      [
        "D",
        "視若無睹"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter8裝備管理：輕微保養問題先輔導。",
    "reference": "PGO Chapter8裝備管理",
    "source": "原有本地題庫・原第261題",
    "alsoFrom": []
  },
  {
    "id": "question-262",
    "number": 261,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "大型行動人手資源不足，SG？",
    "options": [
      [
        "A",
        "硬撐不向上級反映"
      ],
      [
        "B",
        "評估風險向上級申請增援"
      ],
      [
        "C",
        "自行削減崗位數"
      ],
      [
        "D",
        "叫市民自行解決"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-01資源申報：人手不足必須上報。",
    "reference": "FPM 3-01資源申報",
    "source": "原有本地題庫・原第262題",
    "alsoFrom": []
  },
  {
    "id": "question-263",
    "number": 262,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "錄口供時當事人看不懂警務專業用詞，SG？",
    "options": [
      [
        "A",
        "直接繼續錄取"
      ],
      [
        "B",
        "用淺白文字解釋清楚"
      ],
      [
        "C",
        "叫當事人自行查字典"
      ],
      [
        "D",
        "跳過相關問題"
      ]
    ],
    "answer": "B",
    "explanation": "PM口供規範：確保當事人完全理解內容。",
    "reference": "PM口供規範",
    "source": "原有本地題庫・原第263題",
    "alsoFrom": []
  },
  {
    "id": "question-264",
    "number": 263,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "路障夜間照明故障，SG處理？",
    "options": [
      [
        "A",
        "照常開放路障"
      ],
      [
        "B",
        "暫停運作安排維修"
      ],
      [
        "C",
        "縮短半小時運作"
      ],
      [
        "D",
        "減少人手硬撐"
      ]
    ],
    "answer": "B",
    "explanation": "PGO 41安全優先，照明故障須暫停。",
    "reference": "PGO 41",
    "source": "原有本地題庫・原第264題",
    "alsoFrom": []
  },
  {
    "id": "question-265",
    "number": 264,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "現場檢獲懷疑槍械，證物操作？",
    "options": [
      [
        "A",
        "徒手直接拿起"
      ],
      [
        "B",
        "戴上手套密封標籤建立證物鏈"
      ],
      [
        "C",
        "隨意放置警車尾箱"
      ],
      [
        "D",
        "交由下屬單獨保管"
      ]
    ],
    "answer": "B",
    "explanation": "PGO 16槍械證物防污染標準。",
    "reference": "PGO 16槍械證物防污染標準",
    "source": "原有本地題庫・原第265題",
    "alsoFrom": []
  },
  {
    "id": "question-266",
    "number": 265,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屢次延遲提交案件報告，SG跟進？",
    "options": [
      [
        "A",
        "只口頭提醒"
      ],
      [
        "B",
        "書面記錄事實並上報IP"
      ],
      [
        "C",
        "直接作出降級建議"
      ],
      [
        "D",
        "忽略不跟進"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter7屢犯失誤須升級匯報。",
    "reference": "PGO Chapter7",
    "source": "原有本地題庫・原第266題",
    "alsoFrom": []
  },
  {
    "id": "question-267",
    "number": 266,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "線人預知遊行有挑釁份子，SG？",
    "options": [
      [
        "A",
        "即時拘捕線人"
      ],
      [
        "B",
        "加強監察遵從總指揮指令"
      ],
      [
        "C",
        "直接封鎖全條道路"
      ],
      [
        "D",
        "解散遊行隊伍"
      ]
    ],
    "answer": "B",
    "explanation": "大型公眾行動服從統一指揮架構。",
    "reference": "大型公眾行動服從統一指揮架構。",
    "source": "原有本地題庫・原第267題",
    "alsoFrom": []
  },
  {
    "id": "question-268",
    "number": 267,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "被拘留人士要求通知子女，警務人員？",
    "options": [
      [
        "A",
        "一律拒絕"
      ],
      [
        "B",
        "合理情況安排並完整記錄"
      ],
      [
        "C",
        "落案後才可聯絡"
      ],
      [
        "D",
        "只准聯絡律師"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 4-03親友通訊包含子女。",
    "reference": "FPM 4-03親友通訊",
    "source": "原有本地題庫・原第268題",
    "alsoFrom": []
  },
  {
    "id": "question-269",
    "number": 268,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "內部會議下屬提出與SG不同的改善建議，SG？",
    "options": [
      [
        "A",
        "直接駁回不准討論"
      ],
      [
        "B",
        "客觀評估可行則採納，否則解釋理據"
      ],
      [
        "C",
        "即時記違規"
      ],
      [
        "D",
        "完全忽略"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter4鼓勵理性建設意見。",
    "reference": "PGO Chapter4",
    "source": "原有本地題庫・原第269題",
    "alsoFrom": []
  },
  {
    "id": "question-270",
    "number": 269,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "失蹤人士開案標準表格？",
    "options": [
      [
        "A",
        "Pol.63B失蹤人士報告"
      ],
      [
        "B",
        "僅電話登記"
      ],
      [
        "C",
        "無需專用表格"
      ],
      [
        "D",
        "隨意記事簿書寫"
      ]
    ],
    "answer": "A",
    "explanation": "PGO 35開案強制表格。",
    "reference": "PGO 35",
    "source": "原有本地題庫・原第270題",
    "alsoFrom": []
  },
  {
    "id": "question-271",
    "number": 270,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "搜查令只列明A單位，能否搜查相鄰B單位？",
    "options": [
      [
        "A",
        "可以一併搜查"
      ],
      [
        "B",
        "絕不可超出搜查地址範圍"
      ],
      [
        "C",
        "屋主同意即可"
      ],
      [
        "D",
        "有懷疑就能擴大"
      ]
    ],
    "answer": "B",
    "explanation": "搜查令地址具法定約束力，不可越界。",
    "reference": "搜查令地址具法定約束力，不可越界。",
    "source": "原有本地題庫・原第271題",
    "alsoFrom": []
  },
  {
    "id": "question-272",
    "number": 271,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "行動完畢事後檢討Debrief不應？",
    "options": [
      [
        "A",
        "總結成功與不足"
      ],
      [
        "B",
        "單純公開羞辱犯錯人員"
      ],
      [
        "C",
        "討論改善方案"
      ],
      [
        "D",
        "梳理風險缺失"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 1-02檢討目的為改善而非處分。",
    "reference": "FPM 1-02",
    "source": "原有本地題庫・原第272題",
    "alsoFrom": []
  },
  {
    "id": "question-273",
    "number": 272,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "街頭合理懷疑車內藏毒，無搜查令權限？",
    "options": [
      [
        "A",
        "完全不能碰車"
      ],
      [
        "B",
        "可依法無令搜查車輛"
      ],
      [
        "C",
        "只能肉眼觀察"
      ],
      [
        "D",
        "須等裁判官手令"
      ]
    ],
    "answer": "B",
    "explanation": "《危險藥物條例》賦予車輛搜查權。",
    "reference": "《危險藥物條例》",
    "source": "原有本地題庫・原第273題",
    "alsoFrom": []
  },
  {
    "id": "question-274",
    "number": 273,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "被拘留人士持續胸痛不適，SG？",
    "options": [
      [
        "A",
        "等候錄完口供再處理"
      ],
      [
        "B",
        "即時安排醫療檢驗"
      ],
      [
        "C",
        "視為藉口不理會"
      ],
      [
        "D",
        "等候IP到場"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 4-03身體不適優先醫護。",
    "reference": "FPM 4-03",
    "source": "原有本地題庫・原第274題",
    "alsoFrom": []
  },
  {
    "id": "question-275",
    "number": 274,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "證物袋需要取樣開封標準操作？",
    "options": [
      [
        "A",
        "直接撕開原有封口"
      ],
      [
        "B",
        "沿虛線剪開、取樣後重新密封並見證人"
      ],
      [
        "C",
        "無需見證人獨自開封"
      ],
      [
        "D",
        "隨意任何位置剪開"
      ]
    ],
    "answer": "B",
    "explanation": "PM證物保管：開封須規範操作維持鏈完整。",
    "reference": "PM證物保管",
    "source": "原有本地題庫・原第275題",
    "alsoFrom": []
  },
  {
    "id": "question-276",
    "number": 275,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG分配長期高風險崗位，錯誤做法？",
    "options": [
      [
        "A",
        "輪流調配人員"
      ],
      [
        "B",
        "長期固定同一批人員負責高風險崗位"
      ],
      [
        "C",
        "按經驗分配"
      ],
      [
        "D",
        "平衡工作負荷"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter4不可長期集中高風險工作予少數人。",
    "reference": "PGO Chapter4",
    "source": "原有本地題庫・原第276題",
    "alsoFrom": []
  },
  {
    "id": "question-277",
    "number": 276,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬完成高風險行動，SG事後必做？",
    "options": [
      [
        "A",
        "直接收隊下班"
      ],
      [
        "B",
        "覆核全部行動程序與文書"
      ],
      [
        "C",
        "只口頭讚賞"
      ],
      [
        "D",
        "無需審核報告"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-01高風險行動事後覆核。",
    "reference": "FPM 3-01",
    "source": "原有本地題庫・原第277題",
    "alsoFrom": []
  },
  {
    "id": "question-278",
    "number": 277,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "兩宗突發求助：一宗企跳、一宗金錢糾紛，優先？",
    "options": [
      [
        "A",
        "金錢糾紛"
      ],
      [
        "B",
        "企圖自殺生命危險"
      ],
      [
        "C",
        "同時處理"
      ],
      [
        "D",
        "兩宗延後"
      ]
    ],
    "answer": "B",
    "explanation": "生命安全永遠第一優先。",
    "reference": "生命安全永遠第一優先。",
    "source": "原有本地題庫・原第278題",
    "alsoFrom": []
  },
  {
    "id": "question-279",
    "number": 278,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG審核下屬風險評估，重點不包括？",
    "options": [
      [
        "A",
        "潛在危險識別"
      ],
      [
        "B",
        "對應緩解措施"
      ],
      [
        "C",
        "撰寫文字美醜"
      ],
      [
        "D",
        "應急人手安排"
      ]
    ],
    "answer": "C",
    "explanation": "FPM 3-01風險評估看內容不看文筆。",
    "reference": "FPM 3-01",
    "source": "原有本地題庫・原第279題",
    "alsoFrom": []
  },
  {
    "id": "question-280",
    "number": 279,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "市民自願提供陳述，警務人員不可？",
    "options": [
      [
        "A",
        "解釋專業詞彙"
      ],
      [
        "B",
        "修改美化市民原始陳述"
      ],
      [
        "C",
        "確認市民明白每句內容"
      ],
      [
        "D",
        "讓市民親自簽署"
      ]
    ],
    "answer": "B",
    "explanation": "PM口供：不得修改當事人原始表述。",
    "reference": "PM口供",
    "source": "原有本地題庫・原第280題",
    "alsoFrom": []
  },
  {
    "id": "question-281",
    "number": 280,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "跨分區聯合行動，SG權限正確？",
    "options": [
      [
        "A",
        "指揮其他單位人員"
      ],
      [
        "B",
        "只協調溝通不越權指揮"
      ],
      [
        "C",
        "只處理自己單位個案"
      ],
      [
        "D",
        "把責任推給其他分隊"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-09不可越權指揮外部人員。",
    "reference": "FPM 3-09",
    "source": "原有本地題庫・原第281題",
    "alsoFrom": []
  },
  {
    "id": "question-282",
    "number": 281,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG發現下屬屢次遲到，多次口頭輔導無改善，下一步？",
    "options": [
      [
        "A",
        "不作任何書面記錄"
      ],
      [
        "B",
        "書面記錄觀察並向IP匯報"
      ],
      [
        "C",
        "直接作出降級"
      ],
      [
        "D",
        "調往夜班懲罰"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter4持續表現問題須升級。",
    "reference": "PGO Chapter4",
    "source": "原有本地題庫・原第282題",
    "alsoFrom": []
  },
  {
    "id": "question-283",
    "number": 282,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "行動簡報時下屬指出潛在安全漏洞，SG？",
    "options": [
      [
        "A",
        "訓斥多事"
      ],
      [
        "B",
        "認真評估調整行動計劃"
      ],
      [
        "C",
        "忽略問題繼續簡報"
      ],
      [
        "D",
        "撤換該下屬崗位"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-01須接納安全建議調整計劃。",
    "reference": "FPM 3-01",
    "source": "原有本地題庫・原第283題",
    "alsoFrom": []
  },
  {
    "id": "question-284",
    "number": 283,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "單位裝備大批到期複訓，SG安排？",
    "options": [
      [
        "A",
        "任由下屬自行安排"
      ],
      [
        "B",
        "統一規劃訓練跟進出席"
      ],
      [
        "C",
        "無需登記訓練記錄"
      ],
      [
        "D",
        "僅臨時通知即可"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter12主管須統籌強制訓練。",
    "reference": "PGO Chapter12",
    "source": "原有本地題庫・原第284題",
    "alsoFrom": []
  },
  {
    "id": "question-285",
    "number": 284,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬向SG申請參加額外訓練課程但影響崗位人手，SG？",
    "options": [
      [
        "A",
        "直接拒絕不解釋"
      ],
      [
        "B",
        "平衡運作與人員發展再上呈"
      ],
      [
        "C",
        "一律批准"
      ],
      [
        "D",
        "叫下屬直接找IP"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter12平衡單位運作與人員發展。",
    "reference": "PGO Chapter12",
    "source": "原有本地題庫・原第285題",
    "alsoFrom": []
  },
  {
    "id": "question-286",
    "number": 285,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "執勤中兩名下屬分工衝突互相推諉，SG現場？",
    "options": [
      [
        "A",
        "當眾公開責罵"
      ],
      [
        "B",
        "即時重新清晰分配崗位"
      ],
      [
        "C",
        "任由互相推諉"
      ],
      [
        "D",
        "調走兩人"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-01現場即時調配分工解決衝突。",
    "reference": "FPM 3-01",
    "source": "原有本地題庫・原第286題",
    "alsoFrom": []
  },
  {
    "id": "question-287",
    "number": 286,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG收到市民書面表揚某下屬，處理？",
    "options": [
      [
        "A",
        "隱瞞不告知下屬"
      ],
      [
        "B",
        "轉達讚賞並適時向上級反映"
      ],
      [
        "C",
        "將表揚信自己收存"
      ],
      [
        "D",
        "僅存檔不作回應"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter4人員激勵：表揚須轉達當事人。",
    "reference": "PGO Chapter4人員激勵",
    "source": "原有本地題庫・原第287題",
    "alsoFrom": []
  },
  {
    "id": "question-288",
    "number": 287,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬執勤犯輕微程序錯誤無市民投訴，SG？",
    "options": [
      [
        "A",
        "即時紀律處分"
      ],
      [
        "B",
        "私下輔導解釋正確程序"
      ],
      [
        "C",
        "公開訓斥"
      ],
      [
        "D",
        "忽略不處理"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 5-01輕微初犯優先口頭輔導。",
    "reference": "FPM 5-01",
    "source": "原有本地題庫・原第288題",
    "alsoFrom": []
  },
  {
    "id": "question-289",
    "number": 288,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "突發事件IP尚未到場，SG作現場最高級別？",
    "options": [
      [
        "A",
        "原地等待不作任何決定"
      ],
      [
        "B",
        "在權限內履行主管職責事後匯報"
      ],
      [
        "C",
        "叫所有市民等候IP"
      ],
      [
        "D",
        "將全部責任推給下屬"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 1-01上級未到場須獨立合理決策。",
    "reference": "FPM 1-01",
    "source": "原有本地題庫・原第289題",
    "alsoFrom": []
  },
  {
    "id": "question-290",
    "number": 289,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG發出清晰工作指令後，確認步驟？",
    "options": [
      [
        "A",
        "講完即散會"
      ],
      [
        "B",
        "要求下屬回覆確認明白指令"
      ],
      [
        "C",
        "無需確認"
      ],
      [
        "D",
        "下屬不明白也無所謂"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 1-02下屬須確認理解任務指令。",
    "reference": "FPM 1-02",
    "source": "原有本地題庫・原第290題",
    "alsoFrom": []
  },
  {
    "id": "question-291",
    "number": 290,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "長時間外勤行動，SG安排輪休目的？",
    "options": [
      [
        "A",
        "方便人員處理私事"
      ],
      [
        "B",
        "減低疲勞避免判斷失誤"
      ],
      [
        "C",
        "縮短工作時數"
      ],
      [
        "D",
        "減少警務產出"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-01疲勞會提升執勤風險，輪休保障判斷。",
    "reference": "FPM 3-01",
    "source": "原有本地題庫・原第291題",
    "alsoFrom": []
  },
  {
    "id": "question-292",
    "number": 291,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬過度依賴SG，任何小事都請示，SG？",
    "options": [
      [
        "A",
        "全部代為決定"
      ],
      [
        "B",
        "引導學習獨立風險評估"
      ],
      [
        "C",
        "責備打擾自己"
      ],
      [
        "D",
        "調離該下屬"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter4培養下屬獨立判斷能力。",
    "reference": "PGO Chapter4",
    "source": "原有本地題庫・原第292題",
    "alsoFrom": []
  },
  {
    "id": "question-293",
    "number": 292,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG審核所有案件簿冊，發現大量空白頁，處理？",
    "options": [
      [
        "A",
        "直接忽略"
      ],
      [
        "B",
        "要求解釋空白並劃線標註"
      ],
      [
        "C",
        "自行補寫內容"
      ],
      [
        "D",
        "撕掉空白頁"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter53簿冊空白必須備註。",
    "reference": "PGO Chapter53",
    "source": "原有本地題庫・原第293題",
    "alsoFrom": []
  },
  {
    "id": "question-294",
    "number": 293,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬私人有精神壓力影響執勤，SG不可？",
    "options": [
      [
        "A",
        "私下傾談了解"
      ],
      [
        "B",
        "公開在隊會講述該人員狀況"
      ],
      [
        "C",
        "轉介EAP"
      ],
      [
        "D",
        "調配輕量崗位"
      ]
    ],
    "answer": "B",
    "explanation": "人員情緒屬私隱不可公開披露。",
    "reference": "人員情緒屬私隱不可公開披露。",
    "source": "原有本地題庫・原第294題",
    "alsoFrom": []
  },
  {
    "id": "question-295",
    "number": 294,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "行動計劃因突發現場情況完全不適用，SG？",
    "options": [
      [
        "A",
        "硬執行原定計劃"
      ],
      [
        "B",
        "評風險靈活調整並上報"
      ],
      [
        "C",
        "直接放棄任務"
      ],
      [
        "D",
        "交由下屬自行處理"
      ]
    ],
    "answer": "B",
    "explanation": "FPM 3-01現場計劃彈性調整機制。",
    "reference": "FPM 3-01",
    "source": "原有本地題庫・原第295題",
    "alsoFrom": []
  },
  {
    "id": "question-296",
    "number": 295,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG作為主管整體核心職責不包括？",
    "options": [
      [
        "A",
        "依法公平執勤"
      ],
      [
        "B",
        "保障人員安全"
      ],
      [
        "C",
        "只追求破案數字犧牲程序"
      ],
      [
        "D",
        "維持警隊專業聲譽"
      ]
    ],
    "answer": "C",
    "explanation": "PSQE核心概念：不可只重數字忽略法定程序。",
    "reference": "PSQE核心概念",
    "source": "原有本地題庫・原第296題",
    "alsoFrom": []
  },
  {
    "id": "question-297",
    "number": 296,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "兩名下屬資歷相差極大，分配同一高風險崗位，SG？",
    "options": [
      [
        "A",
        "只安排資深人員獨立負責"
      ],
      [
        "B",
        "安排資深人員帶領新警員互相支援"
      ],
      [
        "C",
        "只派新警員"
      ],
      [
        "D",
        "兩人分開獨立崗位"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter4高風險崗須新舊搭配。",
    "reference": "PGO Chapter4",
    "source": "原有本地題庫・原第297題",
    "alsoFrom": []
  },
  {
    "id": "question-298",
    "number": 297,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG收到下屬反映裝備故障，首步？",
    "options": [
      [
        "A",
        "繼續使用故障裝備"
      ],
      [
        "B",
        "停用並安排維修登記"
      ],
      [
        "C",
        "丟棄故障裝備"
      ],
      [
        "D",
        "叫下屬自行維修"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter8故障裝備即時停用維修。",
    "reference": "PGO Chapter8",
    "source": "原有本地題庫・原第298題",
    "alsoFrom": []
  },
  {
    "id": "question-299",
    "number": 298,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "單位內部多人同時請病假人手不足，SG？",
    "options": [
      [
        "A",
        "強迫患病人員當值"
      ],
      [
        "B",
        "評估風險向上級申請增援"
      ],
      [
        "C",
        "隨意減少巡邏崗位"
      ],
      [
        "D",
        "責怪請病假人員"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter4不可強迫病員執勤，須上報調配。",
    "reference": "PGO Chapter4",
    "source": "原有本地題庫・原第299題",
    "alsoFrom": []
  },
  {
    "id": "question-300",
    "number": 299,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG撰寫下屬工作表現評核，錯誤做法？",
    "options": [
      [
        "A",
        "客觀記優缺點"
      ],
      [
        "B",
        "只寫正面成就隱藏不足"
      ],
      [
        "C",
        "與下屬面談回饋"
      ],
      [
        "D",
        "訂立改善目標"
      ]
    ],
    "answer": "B",
    "explanation": "PGO Chapter4評核須全面客觀，不能隱藏缺失。",
    "reference": "PGO Chapter4",
    "source": "原有本地題庫・原第300題",
    "alsoFrom": []
  },
  {
    "id": "question-301",
    "number": 300,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《道路交通條例》，駕駛人未攜有效的駕駛執照，屬哪一類違例？",
    "options": [
      [
        "A",
        "可逮捕罪行"
      ],
      [
        "B",
        "非可逮捕定額罰款違例"
      ],
      [
        "C",
        "必然無令拘捕罪行"
      ],
      [
        "D",
        "只可扣押車輛的重罪"
      ]
    ],
    "answer": "B",
    "explanation": "參《道路交通條例》第39條，未帶駕駛執照為定額罰款非可逮捕罪行，不可隨意拘捕。",
    "reference": "《道路交通條例》第39條，未帶駕駛執照為定額罰款非可逮捕罪行，不可隨意拘捕。",
    "source": "原有本地題庫・原第301題",
    "alsoFrom": []
  },
  {
    "id": "question-302",
    "number": 301,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下哪一種物品不屬於《危險藥物條例》管制類別？",
    "options": [
      [
        "A",
        "海洛英"
      ],
      [
        "B",
        "氯胺酮"
      ],
      [
        "C",
        "普通草本薄荷茶"
      ],
      [
        "D",
        "可卡因"
      ]
    ],
    "answer": "C",
    "explanation": "《危險藥物條例》附表列明受管制藥物，普通薄荷茶不受規管。",
    "reference": "《危險藥物條例》附表列明受管制藥物，普通薄荷茶不受規管。",
    "source": "原有本地題庫・原第302題",
    "alsoFrom": []
  },
  {
    "id": "question-303",
    "number": 302,
    "chapter": "law",
    "type": "單選題",
    "stem": "裁判官簽發的搜查令有效時限最長為？",
    "options": [
      [
        "A",
        "7日"
      ],
      [
        "B",
        "14日"
      ],
      [
        "C",
        "30日"
      ],
      [
        "D",
        "60日"
      ]
    ],
    "answer": "B",
    "explanation": "PGO第44章：搜查令有效期最多14天，逾期自動失效。",
    "reference": "PGO第44章",
    "source": "原有本地題庫・原第303題",
    "alsoFrom": []
  },
  {
    "id": "question-304",
    "number": 303,
    "chapter": "law",
    "type": "單選題",
    "stem": "警員在街上目擊他人干犯非可逮捕罪行，當場能否無令拘捕？",
    "options": [
      [
        "A",
        "可以直接拘捕"
      ],
      [
        "B",
        "一般不可，法例列明例外情形才可行"
      ],
      [
        "C",
        "只要有人目擊就可拘捕"
      ],
      [
        "D",
        "市民要求拘捕才可動手"
      ]
    ],
    "answer": "B",
    "explanation": "《刑事訴訟程序條例》：非可逮捕罪行原則禁止無令拘捕，僅法定特殊情況除外。",
    "reference": "《刑事訴訟程序條例》",
    "source": "原有本地題庫・原第304題",
    "alsoFrom": []
  },
  {
    "id": "question-305",
    "number": 304,
    "chapter": "law",
    "type": "單選題",
    "stem": "「傳聞證據」可獲法庭接納的法定例外不包括？",
    "options": [
      [
        "A",
        "死者生前有關自身情況的陳述"
      ],
      [
        "B",
        "即時激動表述"
      ],
      [
        "C",
        "路人閒聊八卦內容"
      ],
      [
        "D",
        "醫療紀錄專家文件"
      ]
    ],
    "answer": "C",
    "explanation": "《證據條例》傳聞例外條款，隨意閒聊無證據效力。",
    "reference": "《證據條例》傳聞例外條款，隨意閒聊無證據效力。",
    "source": "原有本地題庫・原第305題",
    "alsoFrom": []
  },
  {
    "id": "question-306",
    "number": 305,
    "chapter": "law",
    "type": "單選題",
    "stem": "警務人員使用伸縮警棍，使用完畢強制文件是？",
    "options": [
      [
        "A",
        "武器使用報告"
      ],
      [
        "B",
        "普通巡邏簿"
      ],
      [
        "C",
        "口頭備忘即可"
      ],
      [
        "D",
        "無需任何記錄"
      ]
    ],
    "answer": "A",
    "explanation": "PGO第29章：任何防暴武器使用後必須填寫武力/武器使用報告。",
    "reference": "PGO第29章",
    "source": "原有本地題庫・原第306題",
    "alsoFrom": []
  },
  {
    "id": "question-307",
    "number": 306,
    "chapter": "law",
    "type": "單選題",
    "stem": "16歲少年獨自在街上被截查，無監護人在場，警員錄取口頭陳述時應？",
    "options": [
      [
        "A",
        "直接獨自錄取"
      ],
      [
        "B",
        "盡量聯絡監護人到場見證"
      ],
      [
        "C",
        "強迫少年跟回警署"
      ],
      [
        "D",
        "禁止少年講任何說話"
      ]
    ],
    "answer": "B",
    "explanation": "PM少年證據程序：16歲以下人士取證優先通知監護人在旁。",
    "reference": "PM少年證據程序",
    "source": "原有本地題庫・原第307題",
    "alsoFrom": []
  },
  {
    "id": "question-308",
    "number": 307,
    "chapter": "law",
    "type": "單選題",
    "stem": "有關自願提供指模，以下哪個情況同意無效？",
    "options": [
      [
        "A",
        "屋主自願配合調查"
      ],
      [
        "B",
        "警員暗示不提供便會拘捕"
      ],
      [
        "C",
        "清晰告知用途後答應"
      ],
      [
        "D",
        "書面簽署同意書"
      ]
    ],
    "answer": "B",
    "explanation": "PGO44章：脅迫、暗示威脅下的自願取樣不具法律效力。",
    "reference": "PGO44章",
    "source": "原有本地題庫・原第308題",
    "alsoFrom": []
  },
  {
    "id": "question-309",
    "number": 308,
    "chapter": "law",
    "type": "單選題",
    "stem": "《公安條例》規管未經通知遊行，所指通知時限為遊行前最少？",
    "options": [
      [
        "A",
        "24小時"
      ],
      [
        "B",
        "72小時"
      ],
      [
        "C",
        "7日"
      ],
      [
        "D",
        "14日"
      ]
    ],
    "answer": "B",
    "explanation": "《公安條例》第13A條，公眾遊行須最少72小時前通知警務處。",
    "reference": "《公安條例》第13A條，公眾遊行須最少72小時前通知警務處。",
    "source": "原有本地題庫・原第309題",
    "alsoFrom": []
  },
  {
    "id": "question-310",
    "number": 309,
    "chapter": "law",
    "type": "單選題",
    "stem": "警員懷疑某人藏有仿製槍械，合法搜身權基礎是？",
    "options": [
      [
        "A",
        "單純衣著可疑"
      ],
      [
        "B",
        "合理懷疑藏仿槍作犯罪用途"
      ],
      [
        "C",
        "路人一句閒話"
      ],
      [
        "D",
        "夜間獨自行走"
      ]
    ],
    "answer": "B",
    "explanation": "《攻擊性武器及仿製槍械條例》：合理懷疑方可截搜查身。",
    "reference": "《攻擊性武器及仿製槍械條例》",
    "source": "原有本地題庫・原第310題",
    "alsoFrom": []
  },
  {
    "id": "question-311",
    "number": 310,
    "chapter": "law",
    "type": "單選題",
    "stem": "扣留期間，被捕人士要求使用洗手間，值日SG正確做法？",
    "options": [
      [
        "A",
        "一律拒絕"
      ],
      [
        "B",
        "合理安排並記錄時間"
      ],
      [
        "C",
        "錄完口供才容許"
      ],
      [
        "D",
        "收取行政費用才開放"
      ]
    ],
    "answer": "B",
    "explanation": "FPM4-03羈留人士基本生理權利，合理需求須配合並記錄。",
    "reference": "FPM4-03羈留人士基本生理權利，合理需求須配合並記錄。",
    "source": "原有本地題庫・原第311題",
    "alsoFrom": []
  },
  {
    "id": "question-312",
    "number": 311,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下哪項證據屬直接證據？",
    "options": [
      [
        "A",
        "現場兇器"
      ],
      [
        "B",
        "閉路電視完整拍攝作案過程"
      ],
      [
        "C",
        "疑犯留在現場指紋"
      ],
      [
        "D",
        "現場血跡"
      ]
    ],
    "answer": "B",
    "explanation": "PM證據分類：完整作案片段可直接證明犯罪行為，屬直接證據。",
    "reference": "PM證據分類",
    "source": "原有本地題庫・原第312題",
    "alsoFrom": []
  },
  {
    "id": "question-313",
    "number": 312,
    "chapter": "law",
    "type": "單選題",
    "stem": "無令入屋追截剛犯盜竊的疑犯，事後必須？",
    "options": [
      [
        "A",
        "不用記錄"
      ],
      [
        "B",
        "書面記錄入屋理由及經過"
      ],
      [
        "C",
        "僅口頭向上提"
      ],
      [
        "D",
        "自行刪除相關記錄"
      ]
    ],
    "answer": "B",
    "explanation": "PGO44章無令進入處所規則，事後須書面備案。",
    "reference": "PGO44章無令進入處所規則，事後須書面備案。",
    "source": "原有本地題庫・原第313題",
    "alsoFrom": []
  },
  {
    "id": "question-314",
    "number": 313,
    "chapter": "law",
    "type": "單選題",
    "stem": "SP警誡的適用年齡上限為？",
    "options": [
      [
        "A",
        "14歲"
      ],
      [
        "B",
        "17歲"
      ],
      [
        "C",
        "20歲"
      ],
      [
        "D",
        "21歲"
      ]
    ],
    "answer": "B",
    "explanation": "《少年犯條例》：SP警誡只適用未滿18歲少年。",
    "reference": "《少年犯條例》",
    "source": "原有本地題庫・原第314題",
    "alsoFrom": []
  },
  {
    "id": "question-315",
    "number": 314,
    "chapter": "law",
    "type": "單選題",
    "stem": "使用胡椒噴霧後，對方皮膚需要？",
    "options": [
      [
        "A",
        "隨便擦拭"
      ],
      [
        "B",
        "提供清水徹底沖洗"
      ],
      [
        "C",
        "用酒精塗抹"
      ],
      [
        "D",
        "等待自行消退"
      ]
    ],
    "answer": "B",
    "explanation": "PGO29胡椒噴劑操作指引，事主須清水清洗眼部皮膚。",
    "reference": "PGO29胡椒噴劑操作指引，事主須清水清洗眼部皮膚。",
    "source": "原有本地題庫・原第315題",
    "alsoFrom": []
  },
  {
    "id": "question-316",
    "number": 315,
    "chapter": "law",
    "type": "單選題",
    "stem": "市民以書面形式放棄追究輕微傷人案，警方能否直接銷案？",
    "options": [
      [
        "A",
        "可以即時銷案"
      ],
      [
        "B",
        "普通襲擊屬公訴罪，不可單靠受害人撤銷"
      ],
      [
        "C",
        "簽字後24小時銷案"
      ],
      [
        "D",
        "收取和解金便結案"
      ]
    ],
    "answer": "B",
    "explanation": "普通襲擊為可逮捕公訴罪行，受害人無權單方面撤銷檢控。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第316題",
    "alsoFrom": []
  },
  {
    "id": "question-317",
    "number": 316,
    "chapter": "law",
    "type": "單選題",
    "stem": "搜查令上只列明單位A，走廊公共區域能否一併搜查？",
    "options": [
      [
        "A",
        "完全不能"
      ],
      [
        "B",
        "與A單位連接公共走廊可一併搜查"
      ],
      [
        "C",
        "需額外申請手令"
      ],
      [
        "D",
        "取得屋主口頭同意才可"
      ]
    ],
    "answer": "B",
    "explanation": "PGO44：搜查令涵蓋同一單位附屬公共走廊範圍。",
    "reference": "PGO44",
    "source": "原有本地題庫・原第317題",
    "alsoFrom": []
  },
  {
    "id": "question-318",
    "number": 317,
    "chapter": "law",
    "type": "單選題",
    "stem": "有關追截車輛，目標車犯輕微違泊，路面大量行人，警員應？",
    "options": [
      [
        "A",
        "持續高速追截"
      ],
      [
        "B",
        "即時終止追截"
      ],
      [
        "C",
        "加速超車攔截"
      ],
      [
        "D",
        "轉小路跟蹤"
      ]
    ],
    "answer": "B",
    "explanation": "PGO29追截守則，公眾安全風險高於輕微違例須停止。",
    "reference": "PGO29追截守則，公眾安全風險高於輕微違例須停止。",
    "source": "原有本地題庫・原第318題",
    "alsoFrom": []
  },
  {
    "id": "question-319",
    "number": 318,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下哪項不屬於羈留室24小時錄影強制規定？",
    "options": [
      [
        "A",
        "錄影持續運行"
      ],
      [
        "B",
        "無授權不得關閉"
      ],
      [
        "C",
        "每日下班刪除片段"
      ],
      [
        "D",
        "錄影資料妥善存檔"
      ]
    ],
    "answer": "C",
    "explanation": "FPM4-03：羈留室錄影不可隨意刪除，須存檔備查。",
    "reference": "FPM4-03",
    "source": "原有本地題庫・原第319題",
    "alsoFrom": []
  },
  {
    "id": "question-320",
    "number": 319,
    "chapter": "law",
    "type": "單選題",
    "stem": "懷疑屋內有人企圖自殺，SG無搜查令可？",
    "options": [
      [
        "A",
        "不能入屋"
      ],
      [
        "B",
        "無令進入拯救生命"
      ],
      [
        "C",
        "必須等候裁判官手令"
      ],
      [
        "D",
        "致電區議員批准"
      ]
    ],
    "answer": "B",
    "explanation": "法定無令入屋拯救生命例外，《刑事訴訟程序條例》。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第320題",
    "alsoFrom": []
  },
  {
    "id": "question-321",
    "number": 320,
    "chapter": "law",
    "type": "單選題",
    "stem": "證人收到法庭傳票無合理理由缺席，法律後果是？",
    "options": [
      [
        "A",
        "無任何處分"
      ],
      [
        "B",
        "構成藐視法庭"
      ],
      [
        "C",
        "僅口頭警告"
      ],
      [
        "D",
        "傳票自動失效"
      ]
    ],
    "answer": "B",
    "explanation": "《證據條例》，不依傳票出庭可被控藐視法庭。",
    "reference": "《證據條例》，不依傳票出庭可被控藐視法庭。",
    "source": "原有本地題庫・原第321題",
    "alsoFrom": []
  },
  {
    "id": "question-322",
    "number": 321,
    "chapter": "law",
    "type": "單選題",
    "stem": "警員在街上撿獲偽造身分證，證物處理第一步？",
    "options": [
      [
        "A",
        "放進自己銀包"
      ],
      [
        "B",
        "即時獨立密封標籤"
      ],
      [
        "C",
        "丟入垃圾桶"
      ],
      [
        "D",
        "交由路人保管"
      ]
    ],
    "answer": "B",
    "explanation": "PM證物保管，偽證屬重要證物須即時封存。",
    "reference": "PM證物保管，偽證屬重要證物須即時封存。",
    "source": "原有本地題庫・原第322題",
    "alsoFrom": []
  },
  {
    "id": "question-323",
    "number": 322,
    "chapter": "law",
    "type": "單選題",
    "stem": "未滿10歲兒童干犯任何行為，法律責任是？",
    "options": [
      [
        "A",
        "須負刑責"
      ],
      [
        "B",
        "完全無刑事責任"
      ],
      [
        "C",
        "輕微罪行不用罰"
      ],
      [
        "D",
        "只需要罰款"
      ]
    ],
    "answer": "B",
    "explanation": "《少年犯條例》最低刑事責任年齡為10歲。",
    "reference": "《少年犯條例》最低刑事責任年齡為10歲。",
    "source": "原有本地題庫・原第323題",
    "alsoFrom": []
  },
  {
    "id": "question-324",
    "number": 323,
    "chapter": "law",
    "type": "單選題",
    "stem": "口頭警告（Caution Out）不適合的場景？",
    "options": [
      [
        "A",
        "輕微偷竊認罪"
      ],
      [
        "B",
        "涉案金額極大的盜竊"
      ],
      [
        "C",
        "首次輕微店鋪盜竊"
      ],
      [
        "D",
        "無受害人損失輕微違規"
      ]
    ],
    "answer": "B",
    "explanation": "PM口頭警告指引，重大財物盜竊不適用口頭警告。",
    "reference": "PM口頭警告指引，重大財物盜竊不適用口頭警告。",
    "source": "原有本地題庫・原第324題",
    "alsoFrom": []
  },
  {
    "id": "question-325",
    "number": 324,
    "chapter": "law",
    "type": "單選題",
    "stem": "合法拘捕時，警員不必向當事人讀出完整警誡的情況？",
    "options": [
      [
        "A",
        "即時追捕期間"
      ],
      [
        "B",
        "帶回警署前"
      ],
      [
        "C",
        "準備盤問前"
      ],
      [
        "D",
        "錄取口供前"
      ]
    ],
    "answer": "A",
    "explanation": "PGO43：即時追截時可延後完整緘默權警誡。",
    "reference": "PGO43",
    "source": "原有本地題庫・原第325題",
    "alsoFrom": []
  },
  {
    "id": "question-326",
    "number": 325,
    "chapter": "law",
    "type": "單選題",
    "stem": "《簡易程序治罪條例》主要規管？",
    "options": [
      [
        "A",
        "嚴重傷人"
      ],
      [
        "B",
        "街頭醉酒、滋擾公眾"
      ],
      [
        "C",
        "販毒"
      ],
      [
        "D",
        "搶劫"
      ]
    ],
    "answer": "B",
    "explanation": "《簡易程序治罪條例》處理輕微公眾滋擾、醉酒等。",
    "reference": "《簡易程序治罪條例》處理輕微公眾滋擾、醉酒等。",
    "source": "原有本地題庫・原第326題",
    "alsoFrom": []
  },
  {
    "id": "question-327",
    "number": 326,
    "chapter": "law",
    "type": "單選題",
    "stem": "檢獲現金作證物，兩名警員點算完後必須？",
    "options": [
      [
        "A",
        "各自記憶金額"
      ],
      [
        "B",
        "共同簽署點算記錄"
      ],
      [
        "C",
        "不用任何文件"
      ],
      [
        "D",
        "隨意存放櫃桶"
      ]
    ],
    "answer": "B",
    "explanation": "PGO30貴重財物保管，雙人簽署確認金額。",
    "reference": "PGO30貴重財物保管，雙人簽署確認金額。",
    "source": "原有本地題庫・原第327題",
    "alsoFrom": []
  },
  {
    "id": "question-328",
    "number": 327,
    "chapter": "law",
    "type": "單選題",
    "stem": "自願搜查住宅，當事人中途撤回同意，警員應？",
    "options": [
      [
        "A",
        "繼續搜完"
      ],
      [
        "B",
        "立即停止搜查"
      ],
      [
        "C",
        "威脅拘捕"
      ],
      [
        "D",
        "加快速度完成"
      ]
    ],
    "answer": "B",
    "explanation": "PGO44：自願同意可隨時撤回，搜查須馬上中止。",
    "reference": "PGO44",
    "source": "原有本地題庫・原第328題",
    "alsoFrom": []
  },
  {
    "id": "question-329",
    "number": 328,
    "chapter": "law",
    "type": "單選題",
    "stem": "體腔檢查懷疑藏毒，最低授權官職為？",
    "options": [
      [
        "A",
        "SG"
      ],
      [
        "B",
        "IP"
      ],
      [
        "C",
        "SP"
      ],
      [
        "D",
        "CIP"
      ]
    ],
    "answer": "B",
    "explanation": "FPM32體腔檢查須IP或以上授權。",
    "reference": "FPM32體腔檢查須IP或以上授權。",
    "source": "原有本地題庫・原第329題",
    "alsoFrom": []
  },
  {
    "id": "question-330",
    "number": 329,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下哪項屬於公訴罪行？",
    "options": [
      [
        "A",
        "亂拋垃圾"
      ],
      [
        "B",
        "普通襲擊"
      ],
      [
        "C",
        "違例泊車"
      ],
      [
        "D",
        "隨街吸煙"
      ]
    ],
    "answer": "B",
    "explanation": "普通襲擊最高監禁3年，屬公訴可逮捕罪行。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第330題",
    "alsoFrom": []
  },
  {
    "id": "question-331",
    "number": 330,
    "chapter": "law",
    "type": "單選題",
    "stem": "槍械展示只可用於？",
    "options": [
      [
        "A",
        "日常巡邏嚇阻路人"
      ],
      [
        "B",
        "面對即時生命威脅"
      ],
      [
        "C",
        "處理噪音投訴"
      ],
      [
        "D",
        "交通抄牌"
      ]
    ],
    "answer": "B",
    "explanation": "PGO29槍械使用規範，僅生命受威脅才可展示/使用。",
    "reference": "PGO29槍械使用規範，僅生命受威脅才可展示/使用。",
    "source": "原有本地題庫・原第331題",
    "alsoFrom": []
  },
  {
    "id": "question-332",
    "number": 331,
    "chapter": "law",
    "type": "單選題",
    "stem": "匿名電話舉報販毒，無任何客觀線索，警員？",
    "options": [
      [
        "A",
        "直接入屋搜查"
      ],
      [
        "B",
        "先核實客觀證據再行動"
      ],
      [
        "C",
        "即時無令拘捕"
      ],
      [
        "D",
        "相信電話內容衝擊單位"
      ]
    ],
    "answer": "B",
    "explanation": "單純匿名消息不構成合理懷疑，須補充線索。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第332題",
    "alsoFrom": []
  },
  {
    "id": "question-333",
    "number": 332,
    "chapter": "law",
    "type": "單選題",
    "stem": "認人程序中，證人主動指出目標，警員應？",
    "options": [
      [
        "A",
        "記錄客觀指認"
      ],
      [
        "B",
        "引導確認"
      ],
      [
        "C",
        "暗示選對人"
      ],
      [
        "D",
        "提前透露疑犯樣貌"
      ]
    ],
    "answer": "A",
    "explanation": "PGO43認人規則，只客觀記錄證人自主指認，不可引導。",
    "reference": "PGO43認人規則，只客觀記錄證人自主指認，不可引導。",
    "source": "原有本地題庫・原第333題",
    "alsoFrom": []
  },
  {
    "id": "question-334",
    "number": 333,
    "chapter": "law",
    "type": "單選題",
    "stem": "被捕人士聲稱心臟病發，SG正確優先次序？",
    "options": [
      [
        "A",
        "先錄口供"
      ],
      [
        "B",
        "立即安排救護人員"
      ],
      [
        "C",
        "等待IP到場"
      ],
      [
        "D",
        "自行判斷真假"
      ]
    ],
    "answer": "B",
    "explanation": "FPM4-03羈留醫療優先，任何急病須即時救護。",
    "reference": "FPM4-03羈留醫療優先，任何急病須即時救護。",
    "source": "原有本地題庫・原第334題",
    "alsoFrom": []
  },
  {
    "id": "question-335",
    "number": 334,
    "chapter": "law",
    "type": "單選題",
    "stem": "搜查令到期前一日仍未執行，該手令？",
    "options": [
      [
        "A",
        "仍然有效7天"
      ],
      [
        "B",
        "到期即失效"
      ],
      [
        "C",
        "可延長3日"
      ],
      [
        "D",
        "口頭續期即可"
      ]
    ],
    "answer": "B",
    "explanation": "搜查令設固定有效期，到期自動廢止。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第335題",
    "alsoFrom": []
  },
  {
    "id": "question-336",
    "number": 335,
    "chapter": "law",
    "type": "單選題",
    "stem": "《保護兒童及少年條例》核心目的不包括？",
    "options": [
      [
        "A",
        "保障兒童安全"
      ],
      [
        "B",
        "打擊虐兒"
      ],
      [
        "C",
        "少年犯罪刑罰加重"
      ],
      [
        "D",
        "安排福利支援"
      ]
    ],
    "answer": "C",
    "explanation": "條例重點保護而非加重刑罰。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第336題",
    "alsoFrom": []
  },
  {
    "id": "question-337",
    "number": 336,
    "chapter": "law",
    "type": "單選題",
    "stem": "道路截查車輛，警員無權隨意？",
    "options": [
      [
        "A",
        "檢查行車證"
      ],
      [
        "B",
        "打開車尾箱無合理懷疑"
      ],
      [
        "C",
        "查司機身分"
      ],
      [
        "D",
        "檢查車輛損毀"
      ]
    ],
    "answer": "B",
    "explanation": "無合理懷疑不可隨意搜查車尾箱。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第337題",
    "alsoFrom": []
  },
  {
    "id": "question-338",
    "number": 337,
    "chapter": "law",
    "type": "單選題",
    "stem": "以利誘方式換取疑犯認罪，該口供法庭？",
    "options": [
      [
        "A",
        "必然接納"
      ],
      [
        "B",
        "很大機會予以排除"
      ],
      [
        "C",
        "只作參考"
      ],
      [
        "D",
        "有一半機會接納"
      ]
    ],
    "answer": "B",
    "explanation": "《證據條例》，利誘取得口供缺乏自願性，多數不獲接納。",
    "reference": "《證據條例》，利誘取得口供缺乏自願性，多數不獲接納。",
    "source": "原有本地題庫・原第338題",
    "alsoFrom": []
  },
  {
    "id": "question-339",
    "number": 338,
    "chapter": "law",
    "type": "單選題",
    "stem": "被傳召作控方證人，證人收合理交通津貼，批准職級？",
    "options": [
      [
        "A",
        "SG"
      ],
      [
        "B",
        "普通警員"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "見習IP"
      ]
    ],
    "answer": "A",
    "explanation": "FPM11福利開支，證人津貼須SG批准。",
    "reference": "FPM11福利開支，證人津貼須SG批准。",
    "source": "原有本地題庫・原第339題",
    "alsoFrom": []
  },
  {
    "id": "question-340",
    "number": 339,
    "chapter": "law",
    "type": "單選題",
    "stem": "懷疑危險品包裹，SG不可？",
    "options": [
      [
        "A",
        "封鎖範圍"
      ],
      [
        "B",
        "通知爆炸品處理課"
      ],
      [
        "C",
        "自行拆開檢查"
      ],
      [
        "D",
        "疏散附近路人"
      ]
    ],
    "answer": "C",
    "explanation": "危險品專業人員處理，前線禁止拆解。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第340題",
    "alsoFrom": []
  },
  {
    "id": "question-341",
    "number": 340,
    "chapter": "law",
    "type": "單選題",
    "stem": "有關手銬使用，正確法律理由是？",
    "options": [
      [
        "A",
        "作懲罰工具"
      ],
      [
        "B",
        "防止逃跑及暴力"
      ],
      [
        "C",
        "只要拘捕必使用"
      ],
      [
        "D",
        "押解行人必全套約束"
      ]
    ],
    "answer": "B",
    "explanation": "FPM4-02約束工具僅用於安全風險防範。",
    "reference": "FPM4-02約束工具僅用於安全風險防範。",
    "source": "原有本地題庫・原第341題",
    "alsoFrom": []
  },
  {
    "id": "question-342",
    "number": 341,
    "chapter": "law",
    "type": "單選題",
    "stem": "失蹤人士個案，24小時未尋回不需要？",
    "options": [
      [
        "A",
        "更新跟進記錄"
      ],
      [
        "B",
        "直接結案"
      ],
      [
        "C",
        "調查周邊閉路電視"
      ],
      [
        "D",
        "聯絡親友"
      ]
    ],
    "answer": "B",
    "explanation": "失蹤個案不可24小時隨意結案，須持續跟進。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第342題",
    "alsoFrom": []
  },
  {
    "id": "question-343",
    "number": 342,
    "chapter": "law",
    "type": "單選題",
    "stem": "市民自願交出手機供警方查閱，中途反悔，警員應？",
    "options": [
      [
        "A",
        "扣留手機"
      ],
      [
        "B",
        "立即停止檢查"
      ],
      [
        "C",
        "拷貝完資料再歸還"
      ],
      [
        "D",
        "威脅控告阻礙警務"
      ]
    ],
    "answer": "B",
    "explanation": "自願取證同意可隨時撤回，馬上終止操作。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第343題",
    "alsoFrom": []
  },
  {
    "id": "question-344",
    "number": 343,
    "chapter": "law",
    "type": "單選題",
    "stem": "《防止賄賂條例》適用於警務人員時間？",
    "options": [
      [
        "A",
        "僅當值"
      ],
      [
        "B",
        "當值及休班"
      ],
      [
        "C",
        "只辦公時間"
      ],
      [
        "D",
        "處理案件期間"
      ]
    ],
    "answer": "B",
    "explanation": "不論當休班，收受利益均受條例規管。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第344題",
    "alsoFrom": []
  },
  {
    "id": "question-345",
    "number": 344,
    "chapter": "law",
    "type": "單選題",
    "stem": "群眾騷亂現場，警員使用警棍目標是？",
    "options": [
      [
        "A",
        "重創滋事者"
      ],
      [
        "B",
        "控制防禦，避免致命傷害"
      ],
      [
        "C",
        "隨意揮打"
      ],
      [
        "D",
        "驅散後繼續毆打"
      ]
    ],
    "answer": "B",
    "explanation": "武力相稱原則，僅作防禦控制。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第345題",
    "alsoFrom": []
  },
  {
    "id": "question-346",
    "number": 345,
    "chapter": "law",
    "type": "單選題",
    "stem": "檢獲液體類易變證物，處理方法？",
    "options": [
      [
        "A",
        "露天擺放"
      ],
      [
        "B",
        "密封冷藏盡快送法證"
      ],
      [
        "C",
        "隨意放文件櫃"
      ],
      [
        "D",
        "交由下屬保管"
      ]
    ],
    "answer": "B",
    "explanation": "易腐證物須密封低溫保存加急化驗。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第346題",
    "alsoFrom": []
  },
  {
    "id": "question-347",
    "number": 346,
    "chapter": "law",
    "type": "單選題",
    "stem": "無令拘捕後48小時屆滿，無足夠證據，SG必須？",
    "options": [
      [
        "A",
        "繼續扣留24小時"
      ],
      [
        "B",
        "即時釋放"
      ],
      [
        "C",
        "等待下一日"
      ],
      [
        "D",
        "轉移其他警署"
      ]
    ],
    "answer": "B",
    "explanation": "法定48小時扣留上限，無證據須釋放。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第347題",
    "alsoFrom": []
  },
  {
    "id": "question-348",
    "number": 347,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下哪項屬內腔藏毒典型徵兆？",
    "options": [
      [
        "A",
        "正常進食持續腹痛"
      ],
      [
        "B",
        "無任何身體不適"
      ],
      [
        "C",
        "大量運動無痛楚"
      ],
      [
        "D",
        "睡眠正常"
      ]
    ],
    "answer": "A",
    "explanation": "體腔藏毒易引致持續腹痛不適。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第348題",
    "alsoFrom": []
  },
  {
    "id": "question-349",
    "number": 348,
    "chapter": "law",
    "type": "單選題",
    "stem": "公眾地方遊行未通知警務處，SG第一步？",
    "options": [
      [
        "A",
        "即時拘捕全部人士"
      ],
      [
        "B",
        "評風險溝通勸喻"
      ],
      [
        "C",
        "直接驅散"
      ],
      [
        "D",
        "封鎖全區道路"
      ]
    ],
    "answer": "B",
    "explanation": "《公安條例》優先溝通而非即時拘捕驅散。",
    "reference": "《公安條例》優先溝通而非即時拘捕驅散。",
    "source": "原有本地題庫・原第349題",
    "alsoFrom": []
  },
  {
    "id": "question-350",
    "number": 349,
    "chapter": "law",
    "type": "單選題",
    "stem": "法庭傳票與拘捕令最大分別？",
    "options": [
      [
        "A",
        "傳票不用強制帶走"
      ],
      [
        "B",
        "傳票可上手銬"
      ],
      [
        "C",
        "拘捕令通知出庭"
      ],
      [
        "D",
        "兩者完全一樣"
      ]
    ],
    "answer": "A",
    "explanation": "傳票僅通知應訊，一般不使用拘捕權。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第350題",
    "alsoFrom": []
  },
  {
    "id": "question-351",
    "number": 350,
    "chapter": "command",
    "type": "單選題",
    "stem": "警務人員申請外間義務工作，何時需要上級批准？",
    "options": [
      [
        "A",
        "任何義務活動"
      ],
      [
        "B",
        "有潛在利益衝突"
      ],
      [
        "C",
        "純粹義務無接觸市民"
      ],
      [
        "D",
        "私人家庭義務"
      ]
    ],
    "answer": "B",
    "explanation": "PGO06外間工作，有利益嫌疑義務工作須申報批准。",
    "reference": "PGO06外間工作，有利益嫌疑義務工作須申報批准。",
    "source": "原有本地題庫・原第351題",
    "alsoFrom": []
  },
  {
    "id": "question-352",
    "number": 351,
    "chapter": "command",
    "type": "單選題",
    "stem": "SG可作出的內部非正式處理手段為？",
    "options": [
      [
        "A",
        "口頭勸誡"
      ],
      [
        "B",
        "書面警告"
      ],
      [
        "C",
        "罰款"
      ],
      [
        "D",
        "降級"
      ]
    ],
    "answer": "A",
    "explanation": "FPM5-02，僅口頭勸誡屬SG權限。",
    "reference": "FPM5-02，僅口頭勸誡屬SG權限。",
    "source": "原有本地題庫・原第352題",
    "alsoFrom": []
  },
  {
    "id": "question-353",
    "number": 352,
    "chapter": "command",
    "type": "單選題",
    "stem": "市民透過電話作出正式口頭投訴，SG正確流程？",
    "options": [
      [
        "A",
        "不用記錄"
      ],
      [
        "B",
        "完整書面記錄後轉投訴警察科"
      ],
      [
        "C",
        "勸放棄投訴"
      ],
      [
        "D",
        "直接質涉事警員"
      ]
    ],
    "answer": "B",
    "explanation": "FPM11口頭投訴同樣須完整存檔轉介。",
    "reference": "FPM11口頭投訴同樣須完整存檔轉介。",
    "source": "原有本地題庫・原第353題",
    "alsoFrom": []
  },
  {
    "id": "question-354",
    "number": 353,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員親戚涉案調查，正確處理是？",
    "options": [
      [
        "A",
        "獨立調查全程不申報"
      ],
      [
        "B",
        "即時向上級申報利益衝突並避嫌"
      ],
      [
        "C",
        "隱瞞親屬關係"
      ],
      [
        "D",
        "私下減輕指控"
      ]
    ],
    "answer": "B",
    "explanation": "PGO5利益申報，親屬涉案須避嫌上報。",
    "reference": "PGO5利益申報，親屬涉案須避嫌上報。",
    "source": "原有本地題庫・原第354題",
    "alsoFrom": []
  },
  {
    "id": "question-355",
    "number": 354,
    "chapter": "command",
    "type": "單選題",
    "stem": "軍裝制服當值可佩戴飾品規範？",
    "options": [
      [
        "A",
        "一錶一戒指"
      ],
      [
        "B",
        "多枚戒指+手鏈"
      ],
      [
        "C",
        "耳環及頸鏈"
      ],
      [
        "D",
        "任何首飾均可"
      ]
    ],
    "answer": "A",
    "explanation": "PGO15服飾規章，限一隻手錶一枚戒指。",
    "reference": "PGO15服飾規章，限一隻手錶一枚戒指。",
    "source": "原有本地題庫・原第355題",
    "alsoFrom": []
  },
  {
    "id": "question-356",
    "number": 355,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬當值持續刷社交軟件處理私事，首次輕微，SG首步？",
    "options": [
      [
        "A",
        "直接紀律處分"
      ],
      [
        "B",
        "當場提醒守則並觀察"
      ],
      [
        "C",
        "沒收手機永久扣押"
      ],
      [
        "D",
        "公開訓斥"
      ]
    ],
    "answer": "B",
    "explanation": "輕微初犯優先口頭輔導提醒。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第356題",
    "alsoFrom": []
  },
  {
    "id": "question-357",
    "number": 356,
    "chapter": "command",
    "type": "單選題",
    "stem": "未經授權將案件截圖發私人群組，屬於？",
    "options": [
      [
        "A",
        "普通疏忽"
      ],
      [
        "B",
        "違反保密紀律"
      ],
      [
        "C",
        "僅口頭提醒"
      ],
      [
        "D",
        "無任何後果"
      ]
    ],
    "answer": "B",
    "explanation": "PGO19資訊保安，洩露機密構成紀律過失。",
    "reference": "PGO19資訊保安，洩露機密構成紀律過失。",
    "source": "原有本地題庫・原第357題",
    "alsoFrom": []
  },
  {
    "id": "question-358",
    "number": 357,
    "chapter": "command",
    "type": "單選題",
    "stem": "單位制式防暴頭盔遺失，值日SG第一時間？",
    "options": [
      [
        "A",
        "自行網購補償"
      ],
      [
        "B",
        "書面向IP呈報並調查"
      ],
      [
        "C",
        "隱瞞不說"
      ],
      [
        "D",
        "借同事頭盔長期使用"
      ]
    ],
    "answer": "B",
    "explanation": "PGO8裝備遺失強制上報調查。",
    "reference": "PGO8裝備遺失強制上報調查。",
    "source": "原有本地題庫・原第358題",
    "alsoFrom": []
  },
  {
    "id": "question-359",
    "number": 358,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員休班在街上醉酒鬧事，會否追究紀律？",
    "options": [
      [
        "A",
        "休班無關"
      ],
      [
        "B",
        "同樣觸犯品格操守紀律"
      ],
      [
        "C",
        "只口頭勸"
      ],
      [
        "D",
        "退休後再處理"
      ]
    ],
    "answer": "B",
    "explanation": "紀律規管不分當值休班。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第359題",
    "alsoFrom": []
  },
  {
    "id": "question-360",
    "number": 359,
    "chapter": "command",
    "type": "單選題",
    "stem": "兩名下屬因輪班安排互相爭執，SG首要動作？",
    "options": [
      [
        "A",
        "直接偏袒資深警員"
      ],
      [
        "B",
        "分開單獨約見聽取意見"
      ],
      [
        "C",
        "隊會公開質問"
      ],
      [
        "D",
        "直接調走其中一人"
      ]
    ],
    "answer": "B",
    "explanation": "團隊衝突中立分開調解。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第360題",
    "alsoFrom": []
  },
  {
    "id": "question-361",
    "number": 360,
    "chapter": "command",
    "type": "單選題",
    "stem": "人員工作表現評核報告，SG不應？",
    "options": [
      [
        "A",
        "記優點與不足"
      ],
      [
        "B",
        "只寫正面成績隱藏缺失"
      ],
      [
        "C",
        "與下屬面談回饋"
      ],
      [
        "D",
        "訂改善目標"
      ]
    ],
    "answer": "B",
    "explanation": "評核必須全面客觀，不可隱藏不足。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第361題",
    "alsoFrom": []
  },
  {
    "id": "question-362",
    "number": 361,
    "chapter": "command",
    "type": "單選題",
    "stem": "地產商人邀請SG晚宴交換協助，SG應？",
    "options": [
      [
        "A",
        "欣然赴約"
      ],
      [
        "B",
        "拒絕酬酢避免利益嫌疑"
      ],
      [
        "C",
        "吃完再補申報"
      ],
      [
        "D",
        "只出席不收禮物"
      ]
    ],
    "answer": "B",
    "explanation": "PGO5防止利益衝突，商業酬酢須避開。",
    "reference": "PGO5防止利益衝突，商業酬酢須避開。",
    "source": "原有本地題庫・原第362題",
    "alsoFrom": []
  },
  {
    "id": "question-363",
    "number": 362,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員想替朋友作護照擔保，批准最低職級？",
    "options": [
      [
        "A",
        "主要單位指揮官"
      ],
      [
        "B",
        "SG"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "見習IP"
      ]
    ],
    "answer": "A",
    "explanation": "PGO06護照擔保須主要單位指揮官批准。",
    "reference": "PGO06護照擔保須主要單位指揮官批准。",
    "source": "原有本地題庫・原第363題",
    "alsoFrom": []
  },
  {
    "id": "question-364",
    "number": 363,
    "chapter": "command",
    "type": "單選題",
    "stem": "無IP書面批准，軍裝人員當值攜現金上限？",
    "options": [
      [
        "A",
        "500港元"
      ],
      [
        "B",
        "1000港元"
      ],
      [
        "C",
        "1500港元"
      ],
      [
        "D",
        "2000港元"
      ]
    ],
    "answer": "A",
    "explanation": "PGO06攜款規限500元。",
    "reference": "PGO06攜款規限500元。",
    "source": "原有本地題庫・原第364題",
    "alsoFrom": []
  },
  {
    "id": "question-365",
    "number": 364,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬連續三周遲交案件記事簿，屢勸不改，SG處理？",
    "options": [
      [
        "A",
        "只口頭提醒"
      ],
      [
        "B",
        "書面記錄並向IP匯報"
      ],
      [
        "C",
        "直接降級"
      ],
      [
        "D",
        "忽視問題"
      ]
    ],
    "answer": "B",
    "explanation": "持續失誤須書面存檔升級上報。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第365題",
    "alsoFrom": []
  },
  {
    "id": "question-366",
    "number": 365,
    "chapter": "command",
    "type": "單選題",
    "stem": "單位週會下屬提出不同改善方案，SG正確態度？",
    "options": [
      [
        "A",
        "打斷不准發言"
      ],
      [
        "B",
        "聆聽討論解釋決定"
      ],
      [
        "C",
        "即記違規"
      ],
      [
        "D",
        "完全忽略"
      ]
    ],
    "answer": "B",
    "explanation": "鼓勵理性建設性意見。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第366題",
    "alsoFrom": []
  },
  {
    "id": "question-367",
    "number": 366,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬欠下高利貸情緒崩潰，SG禁止做法？",
    "options": [
      [
        "A",
        "私下傾聽"
      ],
      [
        "B",
        "借錢給下屬周轉"
      ],
      [
        "C",
        "轉介EAP支援"
      ],
      [
        "D",
        "調輕量崗位"
      ]
    ],
    "answer": "B",
    "explanation": "主管禁止與下屬產生私人金錢借貸。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第367題",
    "alsoFrom": []
  },
  {
    "id": "question-368",
    "number": 367,
    "chapter": "command",
    "type": "單選題",
    "stem": "單位流傳無證據謠言指某警員收賄，SG？",
    "options": [
      [
        "A",
        "廣發謠言核實"
      ],
      [
        "B",
        "不傳流言，有懷疑循正式渠道"
      ],
      [
        "C",
        "直接質問涉事人"
      ],
      [
        "D",
        "隊會公開討論"
      ]
    ],
    "answer": "B",
    "explanation": "不可憑無證流言處理人員。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第368題",
    "alsoFrom": []
  },
  {
    "id": "question-369",
    "number": 368,
    "chapter": "command",
    "type": "單選題",
    "stem": "跨區聯合掃毒行動，其他區警員不服協調，SG？",
    "options": [
      [
        "A",
        "直接訓斥外區人員"
      ],
      [
        "B",
        "通知其所屬主管處理"
      ],
      [
        "C",
        "自行調走對方"
      ],
      [
        "D",
        "不理會繼續行動"
      ]
    ],
    "answer": "B",
    "explanation": "僅可督導直屬下屬，外人交由其主管。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第369題",
    "alsoFrom": []
  },
  {
    "id": "question-370",
    "number": 369,
    "chapter": "command",
    "type": "單選題",
    "stem": "執勤受傷、裝備損毀不論輕重，規則是？",
    "options": [
      [
        "A",
        "重傷才呈報"
      ],
      [
        "B",
        "全部按程序書面呈報"
      ],
      [
        "C",
        "下班隨口講即可"
      ],
      [
        "D",
        "無需任何文件"
      ]
    ],
    "answer": "B",
    "explanation": "PGO7事故呈報強制規定，不分輕重。",
    "reference": "PGO7事故呈報強制規定，不分輕重。",
    "source": "原有本地題庫・原第370題",
    "alsoFrom": []
  },
  {
    "id": "question-371",
    "number": 370,
    "chapter": "command",
    "type": "單選題",
    "stem": "市集攤主送水果答謝執勤，警員正確處理？",
    "options": [
      [
        "A",
        "收下分同事"
      ],
      [
        "B",
        "禮物堅決拒絕，無法推則上報"
      ],
      [
        "C",
        "擺報案室公用"
      ],
      [
        "D",
        "自行帶回家"
      ]
    ],
    "answer": "B",
    "explanation": "任何有價禮物原則上拒絕。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第371題",
    "alsoFrom": []
  },
  {
    "id": "question-372",
    "number": 371,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員參加義務足球教練工作，有家長為其送禮，是否需要申報？",
    "options": [
      [
        "A",
        "完全不用"
      ],
      [
        "B",
        "有潛在利益衝突須事前申報"
      ],
      [
        "C",
        "只有收錢才申報"
      ],
      [
        "D",
        "退休才申"
      ]
    ],
    "answer": "B",
    "explanation": "無酬工作有利益嫌疑亦要申報。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第372題",
    "alsoFrom": []
  },
  {
    "id": "question-373",
    "number": 372,
    "chapter": "command",
    "type": "單選題",
    "stem": "當值首小時及最後一小時，未經批准不可？",
    "options": [
      [
        "A",
        "處理緊急求助"
      ],
      [
        "B",
        "進食休息"
      ],
      [
        "C",
        "接市民電話"
      ],
      [
        "D",
        "整理裝備"
      ]
    ],
    "answer": "B",
    "explanation": "PGO06休息規限，首尾一小時休息須批准。",
    "reference": "PGO06休息規限，首尾一小時休息須批准。",
    "source": "原有本地題庫・原第373題",
    "alsoFrom": []
  },
  {
    "id": "question-374",
    "number": 373,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員私家車車窗貼警隊標貼，屬？",
    "options": [
      [
        "A",
        "允許"
      ],
      [
        "B",
        "違反私車保密規則"
      ],
      [
        "C",
        "僅休班可貼"
      ],
      [
        "D",
        "放假無所謂"
      ]
    ],
    "answer": "B",
    "explanation": "私車不可外露警務相關標識。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第374題",
    "alsoFrom": []
  },
  {
    "id": "question-375",
    "number": 374,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員以私人身分出庭作品格證人，批准職級？",
    "options": [
      [
        "A",
        "主要單位指揮官"
      ],
      [
        "B",
        "SG"
      ],
      [
        "C",
        "值日官"
      ],
      [
        "D",
        "文職"
      ]
    ],
    "answer": "A",
    "explanation": "PGO25出庭作證須主要單位指揮官批准。",
    "reference": "PGO25出庭作證須主要單位指揮官批准。",
    "source": "原有本地題庫・原第375題",
    "alsoFrom": []
  },
  {
    "id": "question-376",
    "number": 375,
    "chapter": "command",
    "type": "單選題",
    "stem": "隨意拍照複印機密案件檔，最低批准官階？",
    "options": [
      [
        "A",
        "SP或以上"
      ],
      [
        "B",
        "IP"
      ],
      [
        "C",
        "SG"
      ],
      [
        "D",
        "小隊指揮官"
      ]
    ],
    "answer": "A",
    "explanation": "機密檔複印須SP級授權。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第376題",
    "alsoFrom": []
  },
  {
    "id": "question-377",
    "number": 376,
    "chapter": "command",
    "type": "單選題",
    "stem": "載有市民個人資料文件休班帶走，須哪一級書面批准？",
    "options": [
      [
        "A",
        "值日SG"
      ],
      [
        "B",
        "直屬IP"
      ],
      [
        "C",
        "口頭同意即可"
      ],
      [
        "D",
        "無需批准"
      ]
    ],
    "answer": "B",
    "explanation": "PGO16個人資料保安規則。",
    "reference": "PGO16個人資料保安規則。",
    "source": "原有本地題庫・原第377題",
    "alsoFrom": []
  },
  {
    "id": "question-378",
    "number": 377,
    "chapter": "command",
    "type": "單選題",
    "stem": "官方記事簿出現空白頁，處理標準？",
    "options": [
      [
        "A",
        "直接留白"
      ],
      [
        "B",
        "劃橫線並備註留白原因"
      ],
      [
        "C",
        "撕去空白頁"
      ],
      [
        "D",
        "後期填虛構內容"
      ]
    ],
    "answer": "B",
    "explanation": "簿冊空白處必須劃線解釋。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第378題",
    "alsoFrom": []
  },
  {
    "id": "question-379",
    "number": 378,
    "chapter": "command",
    "type": "單選題",
    "stem": "軍裝PC需要向哪類官員主動敬禮？",
    "options": [
      [
        "A",
        "IP及以上"
      ],
      [
        "B",
        "只SP"
      ],
      [
        "C",
        "CSP專屬"
      ],
      [
        "D",
        "所有SG"
      ]
    ],
    "answer": "A",
    "explanation": "PGO59禮儀，PC向IP、SP等上級敬禮。",
    "reference": "PGO59禮儀，PC向IP、SP等上級敬禮。",
    "source": "原有本地題庫・原第379題",
    "alsoFrom": []
  },
  {
    "id": "question-380",
    "number": 379,
    "chapter": "command",
    "type": "單選題",
    "stem": "宿舍23:00至08:00禁止行為不包括？",
    "options": [
      [
        "A",
        "飲酒"
      ],
      [
        "B",
        "製造噪音"
      ],
      [
        "C",
        "正常安靜看書"
      ],
      [
        "D",
        "深夜聚賭"
      ]
    ],
    "answer": "C",
    "explanation": "宿舍規則僅禁止噪音飲酒聚賭。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第380題",
    "alsoFrom": []
  },
  {
    "id": "question-381",
    "number": 380,
    "chapter": "command",
    "type": "單選題",
    "stem": "單位內發現懷疑同事收受賄款，SG錯誤動作？",
    "options": [
      [
        "A",
        "循ICAC渠道舉報"
      ],
      [
        "B",
        "私下盤問收集證據"
      ],
      [
        "C",
        "完整記錄線索"
      ],
      [
        "D",
        "上報IP"
      ]
    ],
    "answer": "B",
    "explanation": "貪污調查屬廉署權限，主管不可自偵。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第381題",
    "alsoFrom": []
  },
  {
    "id": "question-382",
    "number": 381,
    "chapter": "command",
    "type": "單選題",
    "stem": "行動後檢討Debrief核心目標？",
    "options": [
      [
        "A",
        "單純追究責罵"
      ],
      [
        "B",
        "總結經驗改善日後操作"
      ],
      [
        "C",
        "只表揚優秀"
      ],
      [
        "D",
        "向傳媒宣傳"
      ]
    ],
    "answer": "B",
    "explanation": "檢討重點改善而非處分人員。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第382題",
    "alsoFrom": []
  },
  {
    "id": "question-383",
    "number": 382,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬首次輕微忘記攜無線電，無不良後果，優先手段？",
    "options": [
      [
        "A",
        "口頭輔導"
      ],
      [
        "B",
        "發書面警告"
      ],
      [
        "C",
        "調離外勤"
      ],
      [
        "D",
        "公開羞辱"
      ]
    ],
    "answer": "A",
    "explanation": "初犯輕微過失以非正式輔導優先。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第383題",
    "alsoFrom": []
  },
  {
    "id": "question-384",
    "number": 383,
    "chapter": "command",
    "type": "單選題",
    "stem": "輪班分配合乎公平的做法？",
    "options": [
      [
        "A",
        "通宵崗長期固定一人"
      ],
      [
        "B",
        "各隊員輪流分擔厭惡崗位"
      ],
      [
        "C",
        "按交情分輕鬆班"
      ],
      [
        "D",
        "新警員全包夜班"
      ]
    ],
    "answer": "B",
    "explanation": "辛苦崗位輪調避免歧視。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第384題",
    "alsoFrom": []
  },
  {
    "id": "question-385",
    "number": 384,
    "chapter": "command",
    "type": "單選題",
    "stem": "上級指令明顯違法，警務人員應？",
    "options": [
      [
        "A",
        "無條件執行"
      ],
      [
        "B",
        "拒絕執行並向上澄清"
      ],
      [
        "C",
        "拖延敷衍"
      ],
      [
        "D",
        "轉交下屬代做"
      ]
    ],
    "answer": "B",
    "explanation": "只服從合法指令，明顯違法可拒絕並匯報。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第385題",
    "alsoFrom": []
  },
  {
    "id": "question-386",
    "number": 385,
    "chapter": "command",
    "type": "單選題",
    "stem": "內部機密檔透微信發送，屬？",
    "options": [
      [
        "A",
        "容許"
      ],
      [
        "B",
        "違反網絡保密守則"
      ],
      [
        "C",
        "普通內部溝通"
      ],
      [
        "D",
        "限閱文件可發"
      ]
    ],
    "answer": "B",
    "explanation": "機密資料禁止未加密網上傳送。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第386題",
    "alsoFrom": []
  },
  {
    "id": "question-387",
    "number": 386,
    "chapter": "command",
    "type": "單選題",
    "stem": "收到匿名信指控下屬失職，SG第一步？",
    "options": [
      [
        "A",
        "當場質問涉事人"
      ],
      [
        "B",
        "評估是否有客觀線索再走程序"
      ],
      [
        "C",
        "隊會公開信件"
      ],
      [
        "D",
        "直接忽略"
      ]
    ],
    "answer": "B",
    "explanation": "不可單憑匿名指控質問人員。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第387題",
    "alsoFrom": []
  },
  {
    "id": "question-388",
    "number": 387,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬工作表現連續半年倒退，多次輔導無效，SG？",
    "options": [
      [
        "A",
        "不作文字記錄"
      ],
      [
        "B",
        "書面存檔上報IP"
      ],
      [
        "C",
        "直接建議降級"
      ],
      [
        "D",
        "調文職無跟進"
      ]
    ],
    "answer": "B",
    "explanation": "長期表現差須升級匯報跟進。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第388題",
    "alsoFrom": []
  },
  {
    "id": "question-389",
    "number": 388,
    "chapter": "command",
    "type": "單選題",
    "stem": "休班在酒吧醉酒大吵損警隊形象，紀律後果？",
    "options": [
      [
        "A",
        "休班不受管轄"
      ],
      [
        "B",
        "可啟紀律調查"
      ],
      [
        "C",
        "僅口頭勸"
      ],
      [
        "D",
        "退休再追究"
      ]
    ],
    "answer": "B",
    "explanation": "品格操守適用任何時間。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第389題",
    "alsoFrom": []
  },
  {
    "id": "question-390",
    "number": 389,
    "chapter": "command",
    "type": "單選題",
    "stem": "傳媒致電查單位內部調查細節，前線SG？",
    "options": [
      [
        "A",
        "隨意猜測回覆"
      ],
      [
        "B",
        "轉介新聞及傳媒科"
      ],
      [
        "C",
        "披露證人資料"
      ],
      [
        "D",
        "分析疑犯動機"
      ]
    ],
    "answer": "B",
    "explanation": "前線無案件發言權，統一轉專科。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第390題",
    "alsoFrom": []
  },
  {
    "id": "question-391",
    "number": 390,
    "chapter": "command",
    "type": "單選題",
    "stem": "以下行為不屬職場性騷擾？",
    "options": [
      [
        "A",
        "刻意肢體碰觸"
      ],
      [
        "B",
        "經常講淫穢笑話"
      ],
      [
        "C",
        "正常工作業務溝通"
      ],
      [
        "D",
        "以晉升換取性服務"
      ]
    ],
    "answer": "C",
    "explanation": "正常公事對話不構成性騷擾。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第391題",
    "alsoFrom": []
  },
  {
    "id": "question-392",
    "number": 391,
    "chapter": "command",
    "type": "單選題",
    "stem": "申請病假，單位指揮官可接納證明為？",
    "options": [
      [
        "A",
        "只公立醫生紙"
      ],
      [
        "B",
        "註冊私家醫生證明亦可"
      ],
      [
        "C",
        "口頭說生病"
      ],
      [
        "D",
        "無任何證明"
      ]
    ],
    "answer": "B",
    "explanation": "公立及註冊私家醫生紙均認可。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第392題",
    "alsoFrom": []
  },
  {
    "id": "question-393",
    "number": 392,
    "chapter": "command",
    "type": "單選題",
    "stem": "暑熱紅色警告，訓練安排正確？",
    "options": [
      [
        "A",
        "長時間戶外體能訓練"
      ],
      [
        "B",
        "減少劇烈體能操"
      ],
      [
        "C",
        "不提供飲水"
      ],
      [
        "D",
        "行程不調整"
      ]
    ],
    "answer": "B",
    "explanation": "高溫警告避免持久劇烈訓練。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第393題",
    "alsoFrom": []
  },
  {
    "id": "question-394",
    "number": 393,
    "chapter": "command",
    "type": "單選題",
    "stem": "證人出庭膳食津貼批准最低職級？",
    "options": [
      [
        "A",
        "SG"
      ],
      [
        "B",
        "普通PC"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "見習IP"
      ]
    ],
    "answer": "A",
    "explanation": "FPM11福利開支由SG批核。",
    "reference": "FPM11福利開支由SG批核。",
    "source": "原有本地題庫・原第394題",
    "alsoFrom": []
  },
  {
    "id": "question-395",
    "number": 394,
    "chapter": "command",
    "type": "單選題",
    "stem": "羈留人士特殊素食/宗教餐，批准人？",
    "options": [
      [
        "A",
        "當值SG"
      ],
      [
        "B",
        "IP"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "值日文職"
      ]
    ],
    "answer": "A",
    "explanation": "值日SG可批准合理宗教膳食。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第395題",
    "alsoFrom": []
  },
  {
    "id": "question-396",
    "number": 395,
    "chapter": "command",
    "type": "單選題",
    "stem": "刻意塗改記事簿原有記載，屬於？",
    "options": [
      [
        "A",
        "輕微疏忽"
      ],
      [
        "B",
        "嚴重紀律過失"
      ],
      [
        "C",
        "僅口頭提醒"
      ],
      [
        "D",
        "無跟進程序"
      ]
    ],
    "answer": "B",
    "explanation": "記事簿為法定文件，篡改屬嚴重違紀。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第396題",
    "alsoFrom": []
  },
  {
    "id": "question-397",
    "number": 396,
    "chapter": "command",
    "type": "單選題",
    "stem": "單位裝備每年定期點查，督導負責人是？",
    "options": [
      [
        "A",
        "文職人員"
      ],
      [
        "B",
        "SG"
      ],
      [
        "C",
        "各下屬自行"
      ],
      [
        "D",
        "IP獨自"
      ]
    ],
    "answer": "B",
    "explanation": "SG為單位資產督導主管。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第397題",
    "alsoFrom": []
  },
  {
    "id": "question-398",
    "number": 397,
    "chapter": "command",
    "type": "單選題",
    "stem": "兩名下屬長期對立影響出勤效率，SG首要？",
    "options": [
      [
        "A",
        "偏袒資深警員"
      ],
      [
        "B",
        "分開單獨會見中立調解"
      ],
      [
        "C",
        "直接調走兩人"
      ],
      [
        "D",
        "放任矛盾"
      ]
    ],
    "answer": "B",
    "explanation": "中立調解衝突為首要步驟。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第398題",
    "alsoFrom": []
  },
  {
    "id": "question-399",
    "number": 398,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬武器年度複訓不合格，SG處理？",
    "options": [
      [
        "A",
        "安排補訓跟進"
      ],
      [
        "B",
        "即時紀律處分"
      ],
      [
        "C",
        "永久禁止外勤"
      ],
      [
        "D",
        "忽略等下一期"
      ]
    ],
    "answer": "A",
    "explanation": "複訓不合格須安排補修訓練。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第399題",
    "alsoFrom": []
  },
  {
    "id": "question-400",
    "number": 399,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬互相作出內部投訴，SG無權？",
    "options": [
      [
        "A",
        "完整記錄投訴"
      ],
      [
        "B",
        "自行作出紀律裁決"
      ],
      [
        "C",
        "分開聽雙方陳述"
      ],
      [
        "D",
        "上報IP"
      ]
    ],
    "answer": "B",
    "explanation": "紀律裁決權限為IP及以上。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第400題",
    "alsoFrom": []
  },
  {
    "id": "question-401",
    "number": 400,
    "chapter": "ops",
    "type": "單選題",
    "stem": "處理墮樓危機現場，SG錯誤操作？",
    "options": [
      [
        "A",
        "安撫溝通"
      ],
      [
        "B",
        "未評風險強行衝前"
      ],
      [
        "C",
        "封鎖地面"
      ],
      [
        "D",
        "通知談判專家"
      ]
    ],
    "answer": "B",
    "explanation": "強行拉扯會增加墮樓風險。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第401題",
    "alsoFrom": []
  },
  {
    "id": "question-402",
    "number": 401,
    "chapter": "ops",
    "type": "單選題",
    "stem": "同一時間發生火災及店鋪盜竊，優先處理？",
    "options": [
      [
        "A",
        "盜竊現場"
      ],
      [
        "B",
        "火災拯救生命"
      ],
      [
        "C",
        "同時處理"
      ],
      [
        "D",
        "隨機揀"
      ]
    ],
    "answer": "B",
    "explanation": "生命安全永遠高於財物損失。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第402題",
    "alsoFrom": []
  },
  {
    "id": "question-403",
    "number": 402,
    "chapter": "ops",
    "type": "單選題",
    "stem": "下屬提交風險評估嚴重低估危險，SG？",
    "options": [
      [
        "A",
        "自行調高風險等級"
      ],
      [
        "B",
        "退回重評補充理據"
      ],
      [
        "C",
        "直接簽署"
      ],
      [
        "D",
        "口頭提醒不改文件"
      ]
    ],
    "answer": "B",
    "explanation": "主管不可修改下屬風險評估。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第403題",
    "alsoFrom": []
  },
  {
    "id": "question-404",
    "number": 403,
    "chapter": "ops",
    "type": "單選題",
    "stem": "惡劣大霧天氣，道路路障應？",
    "options": [
      [
        "A",
        "如常運作"
      ],
      [
        "B",
        "暫停保障能見度"
      ],
      [
        "C",
        "縮減人手"
      ],
      [
        "D",
        "延長運作時間"
      ]
    ],
    "answer": "B",
    "explanation": "能見度不足須暫停路障避免意外。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第404題",
    "alsoFrom": []
  },
  {
    "id": "question-405",
    "number": 404,
    "chapter": "ops",
    "type": "單選題",
    "stem": "合法街頭盤查後無可疑線索，市民要求離開，SG？",
    "options": [
      [
        "A",
        "繼續扣留抄資料"
      ],
      [
        "B",
        "即時放行"
      ],
      [
        "C",
        "強簽警告紙"
      ],
      [
        "D",
        "跟回警署協查"
      ]
    ],
    "answer": "B",
    "explanation": "合理懷疑消失須容許市民離開。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第405題",
    "alsoFrom": []
  },
  {
    "id": "question-406",
    "number": 405,
    "chapter": "ops",
    "type": "單選題",
    "stem": "扣押私家車後車主取私人物品，SG須？",
    "options": [
      [
        "A",
        "完全不許取"
      ],
      [
        "B",
        "監督提取並登記"
      ],
      [
        "C",
        "直接開車門"
      ],
      [
        "D",
        "無需任何記錄"
      ]
    ],
    "answer": "B",
    "explanation": "提取車內私人物品須監督登記。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第406題",
    "alsoFrom": []
  },
  {
    "id": "question-407",
    "number": 406,
    "chapter": "ops",
    "type": "單選題",
    "stem": "大批群眾包圍警車情緒激動，SG首要？",
    "options": [
      [
        "A",
        "主動爭執"
      ],
      [
        "B",
        "克制評估申請增援"
      ],
      [
        "C",
        "即時拘捕數人"
      ],
      [
        "D",
        "丟裝撤退"
      ]
    ],
    "answer": "B",
    "explanation": "公眾衝突以克制、申援為優先。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第407題",
    "alsoFrom": []
  },
  {
    "id": "question-408",
    "number": 407,
    "chapter": "ops",
    "type": "單選題",
    "stem": "家暴跟進探訪主要目的？",
    "options": [
      [
        "A",
        "收集更多口供"
      ],
      [
        "B",
        "保障受害人不再受施虐"
      ],
      [
        "C",
        "拘捕施虐者"
      ],
      [
        "D",
        "找更多證人"
      ]
    ],
    "answer": "B",
    "explanation": "跟訪核心保障受害人安全。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第408題",
    "alsoFrom": []
  },
  {
    "id": "question-409",
    "number": 408,
    "chapter": "ops",
    "type": "單選題",
    "stem": "檢獲K仔毒品秤量標準包含？",
    "options": [
      [
        "A",
        "只藥物粉末"
      ],
      [
        "B",
        "連原有包裝一併計"
      ],
      [
        "C",
        "拆袋分開稱"
      ],
      [
        "D",
        "估計重量"
      ]
    ],
    "answer": "B",
    "explanation": "法庭認可毒品重量包含原始包裝。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第409題",
    "alsoFrom": []
  },
  {
    "id": "question-410",
    "number": 409,
    "chapter": "ops",
    "type": "單選題",
    "stem": "認人程序內禁止操作是？",
    "options": [
      [
        "A",
        "多名近似人士一組"
      ],
      [
        "B",
        "暗示證辨認目標"
      ],
      [
        "C",
        "全程錄影"
      ],
      [
        "D",
        "安靜房間"
      ]
    ],
    "answer": "B",
    "explanation": "暗示引導會令認人證據作廢。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第410題",
    "alsoFrom": []
  },
  {
    "id": "question-411",
    "number": 410,
    "chapter": "ops",
    "type": "單選題",
    "stem": "外籍家傭失蹤開案必查系統？",
    "options": [
      [
        "A",
        "私家車登記"
      ],
      [
        "B",
        "人事入境登記系統"
      ],
      [
        "C",
        "商舖電話"
      ],
      [
        "D",
        "無需查詢"
      ]
    ],
    "answer": "B",
    "explanation": "外傭失蹤須核入境居留紀錄。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第411題",
    "alsoFrom": []
  },
  {
    "id": "question-412",
    "number": 411,
    "chapter": "ops",
    "type": "單選題",
    "stem": "自殺個案資料對外披露規則？",
    "options": [
      [
        "A",
        "隨意向街坊透露"
      ],
      [
        "B",
        "僅授權調查部門可取"
      ],
      [
        "C",
        "死者親友隨意查"
      ],
      [
        "D",
        "傳媒自由查閱"
      ]
    ],
    "answer": "B",
    "explanation": "自殺資料嚴格保密限制查閱。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第412題",
    "alsoFrom": []
  },
  {
    "id": "question-413",
    "number": 412,
    "chapter": "ops",
    "type": "單選題",
    "stem": "突發騷亂無線電中斷，SG？",
    "options": [
      [
        "A",
        "原地等候復原"
      ],
      [
        "B",
        "改用手機/傳訊維持管控"
      ],
      [
        "C",
        "解散收隊"
      ],
      [
        "D",
        "只等IP到場"
      ]
    ],
    "answer": "B",
    "explanation": "通訊中斷啟用替代渠道。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第413題",
    "alsoFrom": []
  },
  {
    "id": "question-414",
    "number": 413,
    "chapter": "ops",
    "type": "單選題",
    "stem": "道路路障距離彎道最低直路標準？",
    "options": [
      [
        "A",
        "30米"
      ],
      [
        "B",
        "60米"
      ],
      [
        "C",
        "10米"
      ],
      [
        "D",
        "5米"
      ]
    ],
    "answer": "B",
    "explanation": "60米確保駕駛遠距看見路障。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第414題",
    "alsoFrom": []
  },
  {
    "id": "question-415",
    "number": 414,
    "chapter": "ops",
    "type": "單選題",
    "stem": "市民認領大量現金，必備程序？",
    "options": [
      [
        "A",
        "粗略估算"
      ],
      [
        "B",
        "雙人在場點算簽收"
      ],
      [
        "C",
        "不用密封"
      ],
      [
        "D",
        "口頭確認"
      ]
    ],
    "answer": "B",
    "explanation": "高額現金認領須雙人見證簽收。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第415題",
    "alsoFrom": []
  },
  {
    "id": "question-416",
    "number": 415,
    "chapter": "ops",
    "type": "單選題",
    "stem": "多記者同時抵工業意外現場，SG？",
    "options": [
      [
        "A",
        "接受獨家訪問"
      ],
      [
        "B",
        "劃採訪區轉新聞科"
      ],
      [
        "C",
        "披露傷者資料"
      ],
      [
        "D",
        "猜意外成因"
      ]
    ],
    "answer": "B",
    "explanation": "前線不對傳媒披露案件細節。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第416題",
    "alsoFrom": []
  },
  {
    "id": "question-417",
    "number": 416,
    "chapter": "ops",
    "type": "單選題",
    "stem": "街頭撿上鎖密封錢包，打開核實物主批准人？",
    "options": [
      [
        "A",
        "值日SG"
      ],
      [
        "B",
        "普通PC"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "市民本人"
      ]
    ],
    "answer": "A",
    "explanation": "密封財物開封須值日SG批准。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第417題",
    "alsoFrom": []
  },
  {
    "id": "question-418",
    "number": 417,
    "chapter": "ops",
    "type": "單選題",
    "stem": "高速追截終止判斷不考慮？",
    "options": [
      [
        "A",
        "路面行人多"
      ],
      [
        "B",
        "車速失控風險"
      ],
      [
        "C",
        "疑犯輕微盜竊"
      ],
      [
        "D",
        "警員下班時間"
      ]
    ],
    "answer": "D",
    "explanation": "停止追截只看安全及罪行風險。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第418題",
    "alsoFrom": []
  },
  {
    "id": "question-419",
    "number": 418,
    "chapter": "ops",
    "type": "單選題",
    "stem": "扣留室人士手臂有新自殘傷痕，SG？",
    "options": [
      [
        "A",
        "視作偽裝"
      ],
      [
        "B",
        "安排醫療檢驗加監察"
      ],
      [
        "C",
        "單獨隔離無人看管"
      ],
      [
        "D",
        "不作記錄"
      ]
    ],
    "answer": "B",
    "explanation": "自殘痕跡必須醫療評估備案。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第419題",
    "alsoFrom": []
  },
  {
    "id": "question-420",
    "number": 419,
    "chapter": "ops",
    "type": "單選題",
    "stem": "市民只願意口頭投訴不寫表格，SG？",
    "options": [
      [
        "A",
        "不用記錄"
      ],
      [
        "B",
        "完整書面記錄所有投訴細節"
      ],
      [
        "C",
        "勸放棄"
      ],
      [
        "D",
        "直接交被投訴人"
      ]
    ],
    "answer": "B",
    "explanation": "口頭投訴同樣正式存檔。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第420題",
    "alsoFrom": []
  },
  {
    "id": "question-421",
    "number": 420,
    "chapter": "ops",
    "type": "單選題",
    "stem": "過期搜查令執行取證，證物法庭？",
    "options": [
      [
        "A",
        "完全有效"
      ],
      [
        "B",
        "極大機會排除"
      ],
      [
        "C",
        "補日期可用"
      ],
      [
        "D",
        "僅內部使用"
      ]
    ],
    "answer": "B",
    "explanation": "過期手令無法律效力，證據不獲接納。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第421題",
    "alsoFrom": []
  },
  {
    "id": "question-422",
    "number": 421,
    "chapter": "ops",
    "type": "單選題",
    "stem": "虐兒界定長者年齡標準？",
    "options": [
      [
        "A",
        "60歲"
      ],
      [
        "B",
        "65歲"
      ],
      [
        "C",
        "70歲"
      ],
      [
        "D",
        "55"
      ]
    ],
    "answer": "B",
    "explanation": "PGO37虐老個案以65歲為分界。",
    "reference": "PGO37虐老個案以65歲為分界。",
    "source": "原有本地題庫・原第422題",
    "alsoFrom": []
  },
  {
    "id": "question-423",
    "number": 422,
    "chapter": "ops",
    "type": "單選題",
    "stem": "街頭獨自未成年乞丐拘捕後首要？",
    "options": [
      [
        "A",
        "直接釋放"
      ],
      [
        "B",
        "聯絡監護人轉社署"
      ],
      [
        "C",
        "口頭警告"
      ],
      [
        "D",
        "無需記錄"
      ]
    ],
    "answer": "B",
    "explanation": "未成年流浪須安排福利支援。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第423題",
    "alsoFrom": []
  },
  {
    "id": "question-424",
    "number": 423,
    "chapter": "ops",
    "type": "單選題",
    "stem": "工廠意外協調單位不包括？",
    "options": [
      [
        "A",
        "消防勞工處"
      ],
      [
        "B",
        "救護"
      ],
      [
        "C",
        "新聞傳媒"
      ],
      [
        "D",
        "工廠負責人"
      ]
    ],
    "answer": "C",
    "explanation": "傳媒不屬救援協調單位。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第424題",
    "alsoFrom": []
  },
  {
    "id": "question-425",
    "number": 424,
    "chapter": "ops",
    "type": "單選題",
    "stem": "證物運送途中摔損，SG第一步？",
    "options": [
      [
        "A",
        "隱瞞"
      ],
      [
        "B",
        "即時書面向上匯報"
      ],
      [
        "C",
        "自行重做證物"
      ],
      [
        "D",
        "丟棄殘件"
      ]
    ],
    "answer": "B",
    "explanation": "證物損毀強制上報調查。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第425題",
    "alsoFrom": []
  },
  {
    "id": "question-426",
    "number": 425,
    "chapter": "ops",
    "type": "單選題",
    "stem": "同一時段家暴、企跳、失車求助，最高優先？",
    "options": [
      [
        "A",
        "失車"
      ],
      [
        "B",
        "企圖自殺"
      ],
      [
        "C",
        "家暴"
      ],
      [
        "D",
        "隨機"
      ]
    ],
    "answer": "B",
    "explanation": "生命危險個案永遠第一。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第426題",
    "alsoFrom": []
  },
  {
    "id": "question-427",
    "number": 426,
    "chapter": "ops",
    "type": "單選題",
    "stem": "下屬報告只寫有利警方內容隱藏疑犯理據，SG？",
    "options": [
      [
        "A",
        "直接上交"
      ],
      [
        "B",
        "退回補充全部客觀事實"
      ],
      [
        "C",
        "自行刪減"
      ],
      [
        "D",
        "口頭提醒不改文件"
      ]
    ],
    "answer": "B",
    "explanation": "案件報告須中立完整記錄。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第427題",
    "alsoFrom": []
  },
  {
    "id": "question-428",
    "number": 427,
    "chapter": "ops",
    "type": "單選題",
    "stem": "大型遊行突發零星衝突，SG錯誤？",
    "options": [
      [
        "A",
        "克制等候總指揮"
      ],
      [
        "B",
        "即時大規模拘捕群眾"
      ],
      [
        "C",
        "加派人手監察"
      ],
      [
        "D",
        "劃安全區"
      ]
    ],
    "answer": "B",
    "explanation": "未獲總指揮批准不可大規模拘捕。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第428題",
    "alsoFrom": []
  },
  {
    "id": "question-429",
    "number": 428,
    "chapter": "ops",
    "type": "單選題",
    "stem": "槍械訓練空彈可指向人員，日常巡邏不可？",
    "options": [
      [
        "A",
        "教官監督訓練"
      ],
      [
        "B",
        "街頭盤查"
      ],
      [
        "C",
        "靶場練習"
      ],
      [
        "D",
        "演習場"
      ]
    ],
    "answer": "A",
    "explanation": "僅受監督訓練可持槍指向人。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第429題",
    "alsoFrom": []
  },
  {
    "id": "question-431",
    "number": 429,
    "chapter": "ops",
    "type": "單選題",
    "stem": "被扣留人士想會見律師，SG不可？",
    "options": [
      [
        "A",
        "合理安排會面"
      ],
      [
        "B",
        "錄完口供才准"
      ],
      [
        "C",
        "完整記請求"
      ],
      [
        "D",
        "安排私隱房間"
      ]
    ],
    "answer": "B",
    "explanation": "羈留人會見律師不可延至錄口供後。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第431題",
    "alsoFrom": []
  },
  {
    "id": "question-432",
    "number": 430,
    "chapter": "ops",
    "type": "單選題",
    "stem": "懷疑體腔藏毒檢查授權最低職級？",
    "options": [
      [
        "A",
        "SG"
      ],
      [
        "B",
        "IP"
      ],
      [
        "C",
        "值日官"
      ],
      [
        "D",
        "小隊指揮官"
      ]
    ],
    "answer": "B",
    "explanation": "FPM32須IP授權體腔檢查。",
    "reference": "FPM32須IP授權體腔檢查。",
    "source": "原有本地題庫・原第432題",
    "alsoFrom": []
  },
  {
    "id": "question-433",
    "number": 431,
    "chapter": "ops",
    "type": "單選題",
    "stem": "自願搜查住宅無效同意情況？",
    "options": [
      [
        "A",
        "完全自願知情"
      ],
      [
        "B",
        "警員暗示不配合便拘捕"
      ],
      [
        "C",
        "清晰搜查範圍"
      ],
      [
        "D",
        "事後記錄"
      ]
    ],
    "answer": "B",
    "explanation": "威脅之下的同意無法律效力。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第433題",
    "alsoFrom": []
  },
  {
    "id": "question-434",
    "number": 432,
    "chapter": "ops",
    "type": "單選題",
    "stem": "無名屍體記錄不用收集？",
    "options": [
      [
        "A",
        "衣著特徵"
      ],
      [
        "B",
        "指紋"
      ],
      [
        "C",
        "生前工作單位"
      ],
      [
        "D",
        "外貌照片"
      ]
    ],
    "answer": "C",
    "explanation": "身分不明無法確認工作單位。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第434題",
    "alsoFrom": []
  },
  {
    "id": "question-435",
    "number": 433,
    "chapter": "ops",
    "type": "單選題",
    "stem": "街頭檢獲偽鈔處理方式？",
    "options": [
      [
        "A",
        "隨意放警車"
      ],
      [
        "B",
        "密封標籤建證物鏈"
      ],
      [
        "C",
        "交由市民辨認"
      ],
      [
        "D",
        "放茶水間"
      ]
    ],
    "answer": "B",
    "explanation": "金融偽鈔須嚴格封存保管。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第435題",
    "alsoFrom": []
  },
  {
    "id": "question-436",
    "number": 434,
    "chapter": "ops",
    "type": "單選題",
    "stem": "報案內容完全不屬警務管轄，SG？",
    "options": [
      [
        "A",
        "趕走市民"
      ],
      [
        "B",
        "完整記錄並轉介相關部門"
      ],
      [
        "C",
        "不登記"
      ],
      [
        "D",
        "叫市民上網查"
      ]
    ],
    "answer": "B",
    "explanation": "任何報案必須存檔轉介。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第436題",
    "alsoFrom": []
  },
  {
    "id": "question-437",
    "number": 435,
    "chapter": "ops",
    "type": "單選題",
    "stem": "夜更團隊長期士氣低落疲勞，SG？",
    "options": [
      [
        "A",
        "加繁重崗位"
      ],
      [
        "B",
        "調配輕量崗位轉介EAP"
      ],
      [
        "C",
        "責備抗壓差"
      ],
      [
        "D",
        "視紀律問題"
      ]
    ],
    "answer": "B",
    "explanation": "人員疲勞須調崗並啟內部支援。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第437題",
    "alsoFrom": []
  },
  {
    "id": "question-438",
    "number": 436,
    "chapter": "ops",
    "type": "單選題",
    "stem": "失車查詢系統不包含資料？",
    "options": [
      [
        "A",
        "拖車清單"
      ],
      [
        "B",
        "棄置車登記"
      ],
      [
        "C",
        "私家車行電話"
      ],
      [
        "D",
        "車輛顏色"
      ]
    ],
    "answer": "C",
    "explanation": "失車調查無需查私家車行。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第438題",
    "alsoFrom": []
  },
  {
    "id": "question-439",
    "number": 437,
    "chapter": "ops",
    "type": "單選題",
    "stem": "線人預告遊行有人挑釁，SG？",
    "options": [
      [
        "A",
        "拘捕線人"
      ],
      [
        "B",
        "加強監察服從總指揮"
      ],
      [
        "C",
        "封道路"
      ],
      [
        "D",
        "解散遊行"
      ]
    ],
    "answer": "B",
    "explanation": "大型活動須聽從總行動指揮。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第439題",
    "alsoFrom": []
  },
  {
    "id": "question-440",
    "number": 438,
    "chapter": "ops",
    "type": "單選題",
    "stem": "公平認人程序每組人數最少？",
    "options": [
      [
        "A",
        "2至3人"
      ],
      [
        "B",
        "4至5名外貌相近人士"
      ],
      [
        "C",
        "單人認證"
      ],
      [
        "D",
        "無限制"
      ]
    ],
    "answer": "B",
    "explanation": "多人對比減少暗示干擾。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第440題",
    "alsoFrom": []
  },
  {
    "id": "question-441",
    "number": 439,
    "chapter": "ops",
    "type": "單選題",
    "stem": "羈留室閉路電視法定規則？",
    "options": [
      [
        "A",
        "可隨意關機"
      ],
      [
        "B",
        "無授權不能停機"
      ],
      [
        "C",
        "打架才開"
      ],
      [
        "D",
        "下班刪錄像"
      ]
    ],
    "answer": "B",
    "explanation": "24小時持續錄影未獲批准不可關閉。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第441題",
    "alsoFrom": []
  },
  {
    "id": "question-442",
    "number": 440,
    "chapter": "ops",
    "type": "單選題",
    "stem": "氯胺酮界定販毒重量分界？",
    "options": [
      [
        "A",
        "1克"
      ],
      [
        "B",
        "2克"
      ],
      [
        "C",
        "5克"
      ],
      [
        "D",
        "10克"
      ]
    ],
    "answer": "B",
    "explanation": "FPM32標準2克作販毒調查門檻。",
    "reference": "FPM32標準2克作販毒調查門檻。",
    "source": "原有本地題庫・原第442題",
    "alsoFrom": []
  },
  {
    "id": "question-443",
    "number": 441,
    "chapter": "ops",
    "type": "單選題",
    "stem": "火場內證物搬移批准人員？",
    "options": [
      [
        "A",
        "案件主管"
      ],
      [
        "B",
        "值日SG"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "消防員"
      ]
    ],
    "answer": "A",
    "explanation": "火場證物移動須案件主管批准。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第443題",
    "alsoFrom": []
  },
  {
    "id": "question-444",
    "number": 442,
    "chapter": "ops",
    "type": "單選題",
    "stem": "未成年人士驗傷拍照，必須取得？",
    "options": [
      [
        "A",
        "不用任何人同意"
      ],
      [
        "B",
        "監護人同意"
      ],
      [
        "C",
        "口頭允許即可"
      ],
      [
        "D",
        "事後通知家長"
      ]
    ],
    "answer": "B",
    "explanation": "《保護兒童條例》未成年取證須監護人批准。",
    "reference": "《保護兒童條例》未成年取證須監護人批准。",
    "source": "原有本地題庫・原第444題",
    "alsoFrom": []
  },
  {
    "id": "question-445",
    "number": 443,
    "chapter": "ops",
    "type": "單選題",
    "stem": "高速追截應停止情況不包含？",
    "options": [
      [
        "A",
        "路面人潮多"
      ],
      [
        "B",
        "雨天路滑"
      ],
      [
        "C",
        "疑犯偷手機"
      ],
      [
        "D",
        "車速失控"
      ]
    ],
    "answer": "C",
    "explanation": "輕微盜竊風險低於追截危險。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第445題",
    "alsoFrom": []
  },
  {
    "id": "question-446",
    "number": 444,
    "chapter": "ops",
    "type": "單選題",
    "stem": "警車警號合法使用場景？",
    "options": [
      [
        "A",
        "塞車超車"
      ],
      [
        "B",
        "緊急任務受阻"
      ],
      [
        "C",
        "下班返署"
      ],
      [
        "D",
        "日常巡邏"
      ]
    ],
    "answer": "B",
    "explanation": "警號僅限緊急執勤使用。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第446題",
    "alsoFrom": []
  },
  {
    "id": "question-447",
    "number": 445,
    "chapter": "ops",
    "type": "單選題",
    "stem": "肉類、血液易變證物處理？",
    "options": [
      [
        "A",
        "露天擺放"
      ],
      [
        "B",
        "密封盡快送法證"
      ],
      [
        "C",
        "文件櫃存放"
      ],
      [
        "D",
        "下屬帶回家"
      ]
    ],
    "answer": "B",
    "explanation": "易腐證物加急化驗避免損毀。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第447題",
    "alsoFrom": []
  },
  {
    "id": "question-448",
    "number": 446,
    "chapter": "ops",
    "type": "單選題",
    "stem": "家暴強制令最長有效期？",
    "options": [
      [
        "A",
        "6個月"
      ],
      [
        "B",
        "12個月"
      ],
      [
        "C",
        "24個月"
      ],
      [
        "D",
        "3個月"
      ]
    ],
    "answer": "B",
    "explanation": "《家庭及同居暴力條例》法定12個月上限。",
    "reference": "《家庭及同居暴力條例》法定12個月上限。",
    "source": "原有本地題庫・原第448題",
    "alsoFrom": []
  },
  {
    "id": "question-449",
    "number": 447,
    "chapter": "ops",
    "type": "單選題",
    "stem": "被拘留人士需要長期處方藥，值日SG？",
    "options": [
      [
        "A",
        "一律不供"
      ],
      [
        "B",
        "批准按時供藥"
      ],
      [
        "C",
        "等IP"
      ],
      [
        "D",
        "只供清水"
      ]
    ],
    "answer": "B",
    "explanation": "羈留合理醫療需求須配合。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第449題",
    "alsoFrom": []
  },
  {
    "id": "question-450",
    "number": 448,
    "chapter": "ops",
    "type": "單選題",
    "stem": "掃賭行動錄音授權最低職級？",
    "options": [
      [
        "A",
        "SG"
      ],
      [
        "B",
        "普通PC"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "見習IP"
      ]
    ],
    "answer": "A",
    "explanation": "FPM33掃賭帶隊SG批准錄音設備。",
    "reference": "FPM33掃賭帶隊SG批准錄音設備。",
    "source": "原有本地題庫・原第450題",
    "alsoFrom": []
  },
  {
    "id": "question-451",
    "number": 449,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG長期固定所有通宵崗派單一人，屬？",
    "options": [
      [
        "A",
        "公平分配"
      ],
      [
        "B",
        "不公平人力調配"
      ],
      [
        "C",
        "輪班合理做法"
      ],
      [
        "D",
        "減少溝通成本"
      ]
    ],
    "answer": "B",
    "explanation": "PGO4人力公平，不可長期固定厭惡崗位。",
    "reference": "PGO4人力公平，不可長期固定厭惡崗位。",
    "source": "原有本地題庫・原第451題",
    "alsoFrom": []
  },
  {
    "id": "question-452",
    "number": 450,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬提交風險評估完全忽略潛在危險，SG正確動作？",
    "options": [
      [
        "A",
        "自行補充風險"
      ],
      [
        "B",
        "退回重寫補充風險分析"
      ],
      [
        "C",
        "直接批准"
      ],
      [
        "D",
        "口頭提醒不改文件"
      ]
    ],
    "answer": "B",
    "explanation": "風險評估須撰寫人員修正。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第452題",
    "alsoFrom": []
  },
  {
    "id": "question-454",
    "number": 451,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "單位懷疑內部貪污匿名舉報，SG錯誤做法？",
    "options": [
      [
        "A",
        "循ICAC舉報"
      ],
      [
        "B",
        "私下盤問涉事人員"
      ],
      [
        "C",
        "完整記錄線索"
      ],
      [
        "D",
        "上報IP"
      ]
    ],
    "answer": "B",
    "explanation": "貪污調查權屬廉署，主管不能自偵。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第454題",
    "alsoFrom": []
  },
  {
    "id": "question-455",
    "number": 452,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "搜查令副本執行完畢交予？",
    "options": [
      [
        "A",
        "裁判官"
      ],
      [
        "B",
        "處所負責人"
      ],
      [
        "C",
        "單位檔案"
      ],
      [
        "D",
        "隨身攜帶"
      ]
    ],
    "answer": "B",
    "explanation": "搜查令副本留屋主，正本歸裁判官。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第455題",
    "alsoFrom": []
  },
  {
    "id": "question-456",
    "number": 453,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "兩下屬因分工互相指責，SG第一步？",
    "options": [
      [
        "A",
        "直接判定資深正確"
      ],
      [
        "B",
        "分開聽取兩方陳述"
      ],
      [
        "C",
        "隊會公開質問"
      ],
      [
        "D",
        "調走兩人"
      ]
    ],
    "answer": "B",
    "explanation": "中立分開調解衝突。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第456題",
    "alsoFrom": []
  },
  {
    "id": "question-457",
    "number": 454,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "警車非緊急超速，事後須？",
    "options": [
      [
        "A",
        "無任何解釋"
      ],
      [
        "B",
        "書面解釋超速原因"
      ],
      [
        "C",
        "僅口頭提醒"
      ],
      [
        "D",
        "下次再處理"
      ]
    ],
    "answer": "B",
    "explanation": "PGO18警車駕駛紀律。",
    "reference": "PGO18警車駕駛紀律。",
    "source": "原有本地題庫・原第457題",
    "alsoFrom": []
  },
  {
    "id": "question-458",
    "number": 455,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "市民認領5千元以上現金，見證最低職級？",
    "options": [
      [
        "A",
        "SG"
      ],
      [
        "B",
        "普通PC"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "值日文職"
      ]
    ],
    "answer": "A",
    "explanation": "高額財物認領須SG在場簽收見證。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第458題",
    "alsoFrom": []
  },
  {
    "id": "question-459",
    "number": 456,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "未滿10歲少年涉案，警方核心處理？",
    "options": [
      [
        "A",
        "直接檢控"
      ],
      [
        "B",
        "轉介社署福利支援"
      ],
      [
        "C",
        "扣留盤問"
      ],
      [
        "D",
        "罰款了事"
      ]
    ],
    "answer": "B",
    "explanation": "無刑事責任，優先兒童福利。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第459題",
    "alsoFrom": []
  },
  {
    "id": "question-460",
    "number": 457,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "證人害怕報復拒出庭，SG禁止做法？",
    "options": [
      [
        "A",
        "解釋法律責任"
      ],
      [
        "B",
        "威脅控告藐視法庭"
      ],
      [
        "C",
        "啟證人保護"
      ],
      [
        "D",
        "完整記憂慮"
      ]
    ],
    "answer": "B",
    "explanation": "不可恐嚇證人強制出庭。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第460題",
    "alsoFrom": []
  },
  {
    "id": "question-461",
    "number": 458,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG巡邏發現下屬槍套骯髒生鏽，即時處理？",
    "options": [
      [
        "A",
        "直接紀律處分"
      ],
      [
        "B",
        "當場提醒安排保養"
      ],
      [
        "C",
        "沒收槍械"
      ],
      [
        "D",
        "忽略等待檢查"
      ]
    ],
    "answer": "B",
    "explanation": "輕微裝備問題優先輔導糾正。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第461題",
    "alsoFrom": []
  },
  {
    "id": "question-462",
    "number": 459,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "大型行動人手不足，SG不可？",
    "options": [
      [
        "A",
        "上級申請增援"
      ],
      [
        "B",
        "硬撐隱瞞人手缺口"
      ],
      [
        "C",
        "調整崗位優先高危"
      ],
      [
        "D",
        "評估風險減輕任務"
      ]
    ],
    "answer": "B",
    "explanation": "資源不足必須如實上報。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第462題",
    "alsoFrom": []
  },
  {
    "id": "question-463",
    "number": 460,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "錄口供當事人看不懂警務術語，SG應？",
    "options": [
      [
        "A",
        "繼續錄取"
      ],
      [
        "B",
        "淺白解釋至明白"
      ],
      [
        "C",
        "叫自行查詞"
      ],
      [
        "D",
        "跳過問題"
      ]
    ],
    "answer": "B",
    "explanation": "口供須當事人完全理解內容。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第463題",
    "alsoFrom": []
  },
  {
    "id": "question-464",
    "number": 461,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "路障夜間照明故障，SG？",
    "options": [
      [
        "A",
        "照常運作"
      ],
      [
        "B",
        "暫停路障等候維修"
      ],
      [
        "C",
        "縮短半小時"
      ],
      [
        "D",
        "減少人手硬撐"
      ]
    ],
    "answer": "B",
    "explanation": "安全設備故障須暫停行動。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第464題",
    "alsoFrom": []
  },
  {
    "id": "question-465",
    "number": 462,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "現場檢獲懷疑手槍，證物處理？",
    "options": [
      [
        "A",
        "徒手拿起"
      ],
      [
        "B",
        "戴手套密封標籤"
      ],
      [
        "C",
        "放警車尾箱"
      ],
      [
        "D",
        "交由下屬保管"
      ]
    ],
    "answer": "B",
    "explanation": "槍械證物防污染標準操作。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第465題",
    "alsoFrom": []
  },
  {
    "id": "question-466",
    "number": 463,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬連續多次延遲提交調查報告，SG跟進？",
    "options": [
      [
        "A",
        "只口頭提醒"
      ],
      [
        "B",
        "書面記錄上報IP"
      ],
      [
        "C",
        "直接降級"
      ],
      [
        "D",
        "完全忽略"
      ]
    ],
    "answer": "B",
    "explanation": "屢犯失誤須升級匯報跟進。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第466題",
    "alsoFrom": []
  },
  {
    "id": "question-467",
    "number": 464,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "大型公眾活動收到挑釁線報，SG？",
    "options": [
      [
        "A",
        "即時拘捕線人"
      ],
      [
        "B",
        "加強監察遵從總指揮"
      ],
      [
        "C",
        "封鎖道路"
      ],
      [
        "D",
        "解散活動"
      ]
    ],
    "answer": "B",
    "explanation": "服從整體行動指揮，不可自行決策。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第467題",
    "alsoFrom": []
  },
  {
    "id": "question-468",
    "number": 465,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "被扣留人士想通知子女，SG處理？",
    "options": [
      [
        "A",
        "一律拒絕"
      ],
      [
        "B",
        "合理安排並記錄"
      ],
      [
        "C",
        "落案後才准"
      ],
      [
        "D",
        "只准聯律師"
      ]
    ],
    "answer": "B",
    "explanation": "親友通訊包含子女，合理安排。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第468題",
    "alsoFrom": []
  },
  {
    "id": "question-469",
    "number": 466,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "內部會議下屬提出優化方案與SG計劃不同，SG？",
    "options": [
      [
        "A",
        "直接駁回"
      ],
      [
        "B",
        "客觀評估可行則採納"
      ],
      [
        "C",
        "公開訓斥"
      ],
      [
        "D",
        "完全不理會"
      ]
    ],
    "answer": "B",
    "explanation": "鼓勵建設性改善意見。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第469題",
    "alsoFrom": []
  },
  {
    "id": "question-470",
    "number": 467,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "開立失蹤人士個案強制表格？",
    "options": [
      [
        "A",
        "Pol.63B"
      ],
      [
        "B",
        "電話備忘"
      ],
      [
        "C",
        "無專用表格"
      ],
      [
        "D",
        "隨意記事簿"
      ]
    ],
    "answer": "A",
    "explanation": "PGO35標準失蹤報告表格。",
    "reference": "PGO35標準失蹤報告表格。",
    "source": "原有本地題庫・原第470題",
    "alsoFrom": []
  },
  {
    "id": "question-471",
    "number": 468,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "搜查令只列明A單位，能否搜查隔壁B單位？",
    "options": [
      [
        "A",
        "可以一併搜查"
      ],
      [
        "B",
        "絕不可越過列明地址"
      ],
      [
        "C",
        "屋主同意便可"
      ],
      [
        "D",
        "有懷疑就能擴"
      ]
    ],
    "answer": "B",
    "explanation": "搜查令地址具法定約束，不可越界。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第471題",
    "alsoFrom": []
  },
  {
    "id": "question-472",
    "number": 469,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "行動後檢討Debrief不應重點？",
    "options": [
      [
        "A",
        "總結改善空間"
      ],
      [
        "B",
        "單純公開羞辱人員"
      ],
      [
        "C",
        "梳理成功操作"
      ],
      [
        "D",
        "分析風險漏洞"
      ]
    ],
    "answer": "B",
    "explanation": "檢討目的改善而非處分人員。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第472題",
    "alsoFrom": []
  },
  {
    "id": "question-473",
    "number": 470,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "街頭合理懷疑藏毒車輛，無搜查令能否搜查？",
    "options": [
      [
        "A",
        "完全不能"
      ],
      [
        "B",
        "可依法無令搜查車內"
      ],
      [
        "C",
        "只能肉眼觀察"
      ],
      [
        "D",
        "等裁判官手令"
      ]
    ],
    "answer": "B",
    "explanation": "《危險藥物條例》賦予車輛搜查權。",
    "reference": "《危險藥物條例》賦予車輛搜查權。",
    "source": "原有本地題庫・原第473題",
    "alsoFrom": []
  },
  {
    "id": "question-474",
    "number": 471,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "被扣留人士持續胸口不適，SG？",
    "options": [
      [
        "A",
        "等錄完口供"
      ],
      [
        "B",
        "即時安排醫療評估"
      ],
      [
        "C",
        "視為藉口"
      ],
      [
        "D",
        "等IP到場"
      ]
    ],
    "answer": "B",
    "explanation": "任何身體不適優先醫護支援。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第474題",
    "alsoFrom": []
  },
  {
    "id": "question-475",
    "number": 472,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "證物袋取樣開封標準操作？",
    "options": [
      [
        "A",
        "隨意撕開"
      ],
      [
        "B",
        "沿虛線剪開見證人在場"
      ],
      [
        "C",
        "獨自開封"
      ],
      [
        "D",
        "任何位置剪開"
      ]
    ],
    "answer": "B",
    "explanation": "開封須見證人，維持證物鏈。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第475題",
    "alsoFrom": []
  },
  {
    "id": "question-476",
    "number": 473,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG長期把全部高風險崗固定同一批人員，屬？",
    "options": [
      [
        "A",
        "合理調配"
      ],
      [
        "B",
        "不公平人力安排"
      ],
      [
        "C",
        "訓練安排"
      ],
      [
        "D",
        "平衡負荷"
      ]
    ],
    "answer": "B",
    "explanation": "不可長期集中高危工作予少數下屬。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第476題",
    "alsoFrom": []
  },
  {
    "id": "question-477",
    "number": 474,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬完成高風險突發行動，SG事後必做？",
    "options": [
      [
        "A",
        "直接收隊下班"
      ],
      [
        "B",
        "覆核全部程序文件"
      ],
      [
        "C",
        "只口頭讚賞"
      ],
      [
        "D",
        "無需審核報告"
      ]
    ],
    "answer": "B",
    "explanation": "高風險行動完畢須全面覆核程序。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第477題",
    "alsoFrom": []
  },
  {
    "id": "question-478",
    "number": 475,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "同時發生企跳及金錢糾紛，優先處理？",
    "options": [
      [
        "A",
        "金錢糾紛"
      ],
      [
        "B",
        "企圖自殺"
      ],
      [
        "C",
        "同時處理"
      ],
      [
        "D",
        "延後兩宗"
      ]
    ],
    "answer": "B",
    "explanation": "生命危險永遠最高優先級。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第478題",
    "alsoFrom": []
  },
  {
    "id": "question-479",
    "number": 476,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG審核風險評告不重視？",
    "options": [
      [
        "A",
        "危險識別"
      ],
      [
        "B",
        "對應緩解措施"
      ],
      [
        "C",
        "文章文筆好壞"
      ],
      [
        "D",
        "應急人手"
      ]
    ],
    "answer": "C",
    "explanation": "風險評看內容不看文筆美醜。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第479題",
    "alsoFrom": []
  },
  {
    "id": "question-480",
    "number": 477,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "市民自願書面陳述，警務人員不可？",
    "options": [
      [
        "A",
        "解釋用詞"
      ],
      [
        "B",
        "修改美化市民原文"
      ],
      [
        "C",
        "確認明白"
      ],
      [
        "D",
        "讓市民簽署"
      ]
    ],
    "answer": "B",
    "explanation": "不得修改當事人原始表述。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第480題",
    "alsoFrom": []
  },
  {
    "id": "question-481",
    "number": 478,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "跨區聯合掃毒，SG對外區人員？",
    "options": [
      [
        "A",
        "直接指揮"
      ],
      [
        "B",
        "協調溝通不越權"
      ],
      [
        "C",
        "只處理自己隊"
      ],
      [
        "D",
        "推工作給外人"
      ]
    ],
    "answer": "B",
    "explanation": "不可越權指揮其他單位人員。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第481題",
    "alsoFrom": []
  },
  {
    "id": "question-482",
    "number": 479,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬屢次遲到崗位，多次輔導無改善，SG下一步？",
    "options": [
      [
        "A",
        "不作文字記錄"
      ],
      [
        "B",
        "書面存檔上報IP"
      ],
      [
        "C",
        "直接降級"
      ],
      [
        "D",
        "調夜班懲罰"
      ]
    ],
    "answer": "B",
    "explanation": "持續紀律問題須升級匯報。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第482題",
    "alsoFrom": []
  },
  {
    "id": "question-483",
    "number": 480,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "行動簡報時下屬指出安全漏洞，SG？",
    "options": [
      [
        "A",
        "訓斥多事"
      ],
      [
        "B",
        "評估調整行動計劃"
      ],
      [
        "C",
        "忽略繼續簡報"
      ],
      [
        "D",
        "撤換該人員"
      ]
    ],
    "answer": "B",
    "explanation": "須接納安全建議調整方案。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第483題",
    "alsoFrom": []
  },
  {
    "id": "question-484",
    "number": 481,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "單位大批裝備到期複訓，SG？",
    "options": [
      [
        "A",
        "任由下屬自行安排"
      ],
      [
        "B",
        "統一規劃訓練跟進"
      ],
      [
        "C",
        "無需登記"
      ],
      [
        "D",
        "臨時通知即可"
      ]
    ],
    "answer": "B",
    "explanation": "主管統籌強制裝備複訓。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第484題",
    "alsoFrom": []
  },
  {
    "id": "question-485",
    "number": 482,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬申請外部訓練但影響當天崗位，SG？",
    "options": [
      [
        "A",
        "直接拒絕不解釋"
      ],
      [
        "B",
        "平衡運作後再上呈"
      ],
      [
        "C",
        "一律批准"
      ],
      [
        "D",
        "叫直接找IP"
      ]
    ],
    "answer": "B",
    "explanation": "平衡單位運作與人員發展。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第485題",
    "alsoFrom": []
  },
  {
    "id": "question-486",
    "number": 483,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "執勤中兩下屬互相推諉分工，SG現場？",
    "options": [
      [
        "A",
        "公開責罵"
      ],
      [
        "B",
        "即時重新清晰分配崗位"
      ],
      [
        "C",
        "放任衝突"
      ],
      [
        "D",
        "調走兩人"
      ]
    ],
    "answer": "B",
    "explanation": "現場即時理清分工解決衝突。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第486題",
    "alsoFrom": []
  },
  {
    "id": "question-487",
    "number": 484,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "市民寫信表揚下屬，SG處理？",
    "options": [
      [
        "A",
        "隱瞞信件"
      ],
      [
        "B",
        "轉達讚賞適時上報"
      ],
      [
        "C",
        "自己收存"
      ],
      [
        "D",
        "只存檔不告知下屬"
      ]
    ],
    "answer": "B",
    "explanation": "人員工作表揚須轉達當事人。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第487題",
    "alsoFrom": []
  },
  {
    "id": "question-488",
    "number": 485,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬輕微程序錯無市民投訴，SG？",
    "options": [
      [
        "A",
        "即時紀律處分"
      ],
      [
        "B",
        "私下輔導解釋規則"
      ],
      [
        "C",
        "公開訓斥"
      ],
      [
        "D",
        "完全忽略"
      ]
    ],
    "answer": "B",
    "explanation": "輕微初犯以口頭輔導優先。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第488題",
    "alsoFrom": []
  },
  {
    "id": "question-489",
    "number": 486,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "突發重大事故IP未到，SG作現場最高級？",
    "options": [
      [
        "A",
        "原地等待"
      ],
      [
        "B",
        "權限內作出決事後匯報"
      ],
      [
        "C",
        "叫市民等IP"
      ],
      [
        "D",
        "責任推下屬"
      ]
    ],
    "answer": "B",
    "explanation": "上級未到須獨立履行主管職責。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第489題",
    "alsoFrom": []
  },
  {
    "id": "question-490",
    "number": 487,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG發出工作指令後，確認步驟？",
    "options": [
      [
        "A",
        "講完即散會"
      ],
      [
        "B",
        "要求下屬回覆確認明白"
      ],
      [
        "C",
        "無需確認"
      ],
      [
        "D",
        "不懂也無所謂"
      ]
    ],
    "answer": "B",
    "explanation": "確保下屬完全理解任務。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第490題",
    "alsoFrom": []
  },
  {
    "id": "question-491",
    "number": 488,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "長時戶外行動，安排輪休目的？",
    "options": [
      [
        "A",
        "方便辦私事"
      ],
      [
        "B",
        "減疲勞避免判斷失誤"
      ],
      [
        "C",
        "縮短工時"
      ],
      [
        "D",
        "減少警務量"
      ]
    ],
    "answer": "B",
    "explanation": "疲勞提升執勤風險，定時輪休保障判斷。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第491題",
    "alsoFrom": []
  },
  {
    "id": "question-492",
    "number": 489,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬任何小事都依賴SG請示，SG？",
    "options": [
      [
        "A",
        "全部代決"
      ],
      [
        "B",
        "引導獨立風險評估"
      ],
      [
        "C",
        "責備打擾"
      ],
      [
        "D",
        "調離該人員"
      ]
    ],
    "answer": "B",
    "explanation": "培養下屬獨立判斷能力。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第492題",
    "alsoFrom": []
  },
  {
    "id": "question-493",
    "number": 490,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG查簿冊發現大量空白頁無解釋，應？",
    "options": [
      [
        "A",
        "直接忽略"
      ],
      [
        "B",
        "要求解釋並劃線備註"
      ],
      [
        "C",
        "自行填寫"
      ],
      [
        "D",
        "撕掉空白頁"
      ]
    ],
    "answer": "B",
    "explanation": "簿冊空白處必須備註原因。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第493題",
    "alsoFrom": []
  },
  {
    "id": "question-494",
    "number": 491,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬私人債務情緒差，SG禁止動作？",
    "options": [
      [
        "A",
        "私下傾聽"
      ],
      [
        "B",
        "隊會公開其債務情況"
      ],
      [
        "C",
        "轉介EAP"
      ],
      [
        "D",
        "調輕崗位"
      ]
    ],
    "answer": "B",
    "explanation": "人員私隱不可公開披露。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第494題",
    "alsoFrom": []
  },
  {
    "id": "question-495",
    "number": 492,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "現場突發狀況令原定行動計劃失效，SG？",
    "options": [
      [
        "A",
        "硬執原計劃"
      ],
      [
        "B",
        "評風險靈活調整並上報"
      ],
      [
        "C",
        "直接放棄任務"
      ],
      [
        "D",
        "交由下屬決定"
      ]
    ],
    "answer": "B",
    "explanation": "計劃可隨現場風險彈性調整。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第495題",
    "alsoFrom": []
  },
  {
    "id": "question-496",
    "number": 493,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "SG作為主管整體核心原則不包括？",
    "options": [
      [
        "A",
        "依法公平"
      ],
      [
        "B",
        "保障人員安全"
      ],
      [
        "C",
        "只追破案數犧牲程序"
      ],
      [
        "D",
        "維持專業聲譽"
      ]
    ],
    "answer": "C",
    "explanation": "不可只重數字忽略法定程序。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第496題",
    "alsoFrom": []
  },
  {
    "id": "question-497",
    "number": 494,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "高低資深兩警員同派高危崗，SG正確安排？",
    "options": [
      [
        "A",
        "只資深獨自負責"
      ],
      [
        "B",
        "資深帶新人互相支援"
      ],
      [
        "C",
        "新人獨立處理"
      ],
      [
        "D",
        "兩人分開崗位"
      ]
    ],
    "answer": "B",
    "explanation": "高危崗新舊搭配互相支援。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第497題",
    "alsoFrom": []
  },
  {
    "id": "question-498",
    "number": 495,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "下屬報告裝備損壞，SG首步？",
    "options": [
      [
        "A",
        "繼續使用"
      ],
      [
        "B",
        "停用安排維修登記"
      ],
      [
        "C",
        "丟棄"
      ],
      [
        "D",
        "自行維修"
      ]
    ],
    "answer": "B",
    "explanation": "故障裝備即時停用維修。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第498題",
    "alsoFrom": []
  },
  {
    "id": "question-499",
    "number": 496,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "多人同時請病假人手不足，SG？",
    "options": [
      [
        "A",
        "強迫病員當值"
      ],
      [
        "B",
        "評風險向上申增援"
      ],
      [
        "C",
        "隨減巡邏崗"
      ],
      [
        "D",
        "責怪請假人員"
      ]
    ],
    "answer": "B",
    "explanation": "人手不足不可強迫病員執勤，須上報。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第499題",
    "alsoFrom": []
  },
  {
    "id": "question-500",
    "number": 497,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "撰寫下屬年度工作表現評核，錯誤做法？",
    "options": [
      [
        "A",
        "客觀記優缺點"
      ],
      [
        "B",
        "只寫正面隱藏不足"
      ],
      [
        "C",
        "與下屬面談回饋"
      ],
      [
        "D",
        "訂改善目標"
      ]
    ],
    "answer": "B",
    "explanation": "評核報告必須全面客觀記錄優缺點。",
    "reference": "待核實追溯：原始題庫未附獨立參考欄；請按題幹所涉法例／PGO／程序及現行生效版本核對。",
    "source": "原有本地題庫・原第500題",
    "alsoFrom": []
  },
  {
    "id": "question-501",
    "number": 498,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《維護國家安全條例》2024，以下哪一項屬新增境外干預罪行？",
    "options": [
      [
        "A",
        "普通街頭滋擾"
      ],
      [
        "B",
        "外國機構透過本地人士策劃干擾政府運作"
      ],
      [
        "C",
        "輕微店鋪盜竊"
      ],
      [
        "D",
        "違例泊車"
      ]
    ],
    "answer": "B",
    "explanation": "出處：《維護國家安全條例》2024第28條，境外干預為全新國安罪行，其餘選項屬普通治安違例。",
    "reference": "《維護國家安全條例》2024第28條，境外干預為全新國安罪行，其餘選項屬普通治安違例。",
    "source": "原有本地題庫・原第501題",
    "alsoFrom": []
  },
  {
    "id": "question-502",
    "number": 499,
    "chapter": "law",
    "type": "單選題",
    "stem": "警務人員處理國安案件，懷疑疑犯手機存有涉案資料，疑員拒絕提供解鎖密碼，依2026國安法實施細則最高刑罰為？",
    "options": [
      [
        "A",
        "監禁半年"
      ],
      [
        "B",
        "監禁1年"
      ],
      [
        "C",
        "監禁3年"
      ],
      [
        "D",
        "只罰款"
      ]
    ],
    "answer": "B",
    "explanation": "出處：2026年《香港國安法》第四十三條實施細則，拒絕解密最高監禁1年。",
    "reference": "2026年《香港國安法》第四十三條實施細則，拒絕解密最高監禁1年。",
    "source": "原有本地題庫・原第502題",
    "alsoFrom": []
  },
  {
    "id": "question-503",
    "number": 500,
    "chapter": "law",
    "type": "單選題",
    "stem": "特首簽發國安定性證明書後，SG處理該案不適用哪一項普通刑事程序？",
    "options": [
      [
        "A",
        "標準羈留保釋準則"
      ],
      [
        "B",
        "證物封存"
      ],
      [
        "C",
        "錄取口供"
      ],
      [
        "D",
        "安排救護"
      ]
    ],
    "answer": "A",
    "explanation": "出處：《維護國家安全（程序事宜）規例》2026，國安案件設獨立保釋審查標準，異於普通刑案。",
    "reference": "《維護國家安全（程序事宜）規例》2026，國安案件設獨立保釋審查標準，異於普通刑案。",
    "source": "原有本地題庫・原第503題",
    "alsoFrom": []
  },
  {
    "id": "question-504",
    "number": 501,
    "chapter": "law",
    "type": "單選題",
    "stem": "《刑事訴訟（修訂）條例2023》新增律政司哪項權力？",
    "options": [
      [
        "A",
        "直接自行拘捕疑犯"
      ],
      [
        "B",
        "針對法庭無罪裁決提出上訴"
      ],
      [
        "C",
        "自行簽發搜查令"
      ],
      [
        "D",
        "獨立處理羈留延長"
      ]
    ],
    "answer": "B",
    "explanation": "出處：2023刑事訴訟修訂條，新增律政司上訴無罪裁決機制。",
    "reference": "2023刑事訴訟修訂條，新增律政司上訴無罪裁決機制。",
    "source": "原有本地題庫・原第504題",
    "alsoFrom": []
  },
  {
    "id": "question-505",
    "number": 502,
    "chapter": "law",
    "type": "單選題",
    "stem": "2025道路交通修訂條生效後，駕駛人被截查出示電子駕照，SG核證重點不包括？",
    "options": [
      [
        "A",
        "證件發出有效期"
      ],
      [
        "B",
        "持有人相片與本人對比"
      ],
      [
        "C",
        "電子證背後手寫備註"
      ],
      [
        "D",
        "系統真偽查核"
      ]
    ],
    "answer": "C",
    "explanation": "出處：《道路交通（修訂）條例2025》，電子執照無紙本手寫欄位，無需核對備註。",
    "reference": "《道路交通（修訂）條例2025》，電子執照無紙本手寫欄位，無需核對備註。",
    "source": "原有本地題庫・原第505題",
    "alsoFrom": []
  },
  {
    "id": "question-506",
    "number": 503,
    "chapter": "law",
    "type": "單選題",
    "stem": "跨境車輛e-ICP電子通行證，以下正確描述？",
    "options": [
      [
        "A",
        "仍需隨身攜帶紙本副本"
      ],
      [
        "B",
        "線上核實無需實體證"
      ],
      [
        "C",
        "有效期僅7天"
      ],
      [
        "D",
        "只適用私家車"
      ]
    ],
    "answer": "B",
    "explanation": "出處2025道路交通修訂，e-ICP全面電子化，取消紙本證件。",
    "reference": "2025道路交通修訂，e-ICP全面電子化，取消紙本證件。",
    "source": "原有本地題庫・原第506題",
    "alsoFrom": []
  },
  {
    "id": "question-507",
    "number": 504,
    "chapter": "law",
    "type": "單選題",
    "stem": "2026性罪行改革諮詢方案中，針對未成年受害人新增程序為？",
    "options": [
      [
        "A",
        "單獨無社工陪同錄口供"
      ],
      [
        "B",
        "專用錄影會面機制"
      ],
      [
        "C",
        "無需通知監護人"
      ],
      [
        "D",
        "簡化傷勢記錄"
      ]
    ],
    "answer": "B",
    "explanation": "出處：2026刑事罪行條修訂公眾諮詢，未成年性受害人強制錄影會面並安排社工陪同。",
    "reference": "2026刑事罪行條修訂公眾諮詢，未成年性受害人強制錄影會面並安排社工陪同。",
    "source": "原有本地題庫・原第507題",
    "alsoFrom": []
  },
  {
    "id": "question-508",
    "number": 505,
    "chapter": "law",
    "type": "單選題",
    "stem": "《打擊洗黑錢（修訂）公告2026》對涉案現金凍結時限變化為？",
    "options": [
      [
        "A",
        "維持原14日"
      ],
      [
        "B",
        "可申請延長凍結期"
      ],
      [
        "C",
        "凍結後24小時必須解凍"
      ],
      [
        "D",
        "金額少於一萬不可凍"
      ]
    ],
    "answer": "B",
    "explanation": "出處2026洗黑錢修訂，擴展財物凍結延長申請權限。",
    "reference": "2026洗黑錢修訂，擴展財物凍結延長申請權限。",
    "source": "原有本地題庫・原第508題",
    "alsoFrom": []
  },
  {
    "id": "question-509",
    "number": 506,
    "chapter": "law",
    "type": "單選題",
    "stem": "2024少年犯條配套更新，哪類個案不適用SP警誡？",
    "options": [
      [
        "A",
        "首次偷竊價值三百元"
      ],
      [
        "B",
        "輕微店鋪盜竊"
      ],
      [
        "C",
        "涉及販危險藥物"
      ],
      [
        "D",
        "未成年無意損毀財物"
      ]
    ],
    "answer": "C",
    "explanation": "出處PGO34少年程序2024修訂，毒品相關少年個案剔除SP警誡資格。",
    "reference": "PGO34少年程序2024修訂，毒品相關少年個案剔除SP警誡資格。",
    "source": "原有本地題庫・原第509題",
    "alsoFrom": []
  },
  {
    "id": "question-510",
    "number": 507,
    "chapter": "law",
    "type": "單選題",
    "stem": "PGO26-22（2026新內部指引）關於內部性騷擾投訴正確？",
    "options": [
      [
        "A",
        "分正式、非正式兩類區分處理"
      ],
      [
        "B",
        "全部統一交C&IIB專責調查"
      ],
      [
        "C",
        "單位SG可獨立裁決"
      ],
      [
        "D",
        "無需書面記錄"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO26-22 2026年8月生效，取消非正式投訴分類，統一交由投訴及內部調查科處理。",
    "reference": "PGO26-22 2026年8月生效，取消非正式投訴分類，統一交由投訴及內部調查科處理。",
    "source": "原有本地題庫・原第510題",
    "alsoFrom": []
  },
  {
    "id": "question-511",
    "number": 508,
    "chapter": "law",
    "type": "單選題",
    "stem": "PGO76 2022私隱修訂新增崗位為？",
    "options": [
      [
        "A",
        "行動指揮官"
      ],
      [
        "B",
        "單位數據管理員(FDA)"
      ],
      [
        "C",
        "財物主管"
      ],
      [
        "D",
        "路障主管"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO12-16 2022，各單位設FDA統一管理載個人資料文件。",
    "reference": "PGO12-16 2022，各單位設FDA統一管理載個人資料文件。",
    "source": "原有本地題庫・原第511題",
    "alsoFrom": []
  },
  {
    "id": "question-512",
    "number": 509,
    "chapter": "law",
    "type": "單選題",
    "stem": "載市民個人資料文件休班帶走辦公室，2022私隱新規最低批准職級？",
    "options": [
      [
        "A",
        "SG"
      ],
      [
        "B",
        "IP或以上"
      ],
      [
        "C",
        "小隊指揮官"
      ],
      [
        "D",
        "文職"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO76修訂，攜帶個人資料文件離開單位須IP書面批准。",
    "reference": "PGO76修訂，攜帶個人資料文件離開單位須IP書面批准。",
    "source": "原有本地題庫・原第512題",
    "alsoFrom": []
  },
  {
    "id": "question-513",
    "number": 510,
    "chapter": "law",
    "type": "單選題",
    "stem": "FPM4 2025羈留室新規，閉路電視錄影機關閉要求？",
    "options": [
      [
        "A",
        "值日SG口頭批准即可"
      ],
      [
        "B",
        "須高級人員書面授權並記錄"
      ],
      [
        "C",
        "晚間可自動關閉"
      ],
      [
        "D",
        "僅打架後開機"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM4-03 2025更新，羈留CCTV停機必須書面授權留紀錄。",
    "reference": "FPM4-03 2025更新，羈留CCTV停機必須書面授權留紀錄。",
    "source": "原有本地題庫・原第513題",
    "alsoFrom": []
  },
  {
    "id": "question-514",
    "number": 511,
    "chapter": "law",
    "type": "單選題",
    "stem": "羈留人士提出宗教膳食需求，2025羈留新規授權處理職級為？",
    "options": [
      [
        "A",
        "當值日SG"
      ],
      [
        "B",
        "必須IP批准"
      ],
      [
        "C",
        "文職可處理"
      ],
      [
        "D",
        "僅SS"
      ]
    ],
    "answer": "A",
    "explanation": "出處FPM4 2025修，值日SG可直接批准合理宗教餐食。",
    "reference": "FPM4 2025修，值日SG可直接批准合理宗教餐食。",
    "source": "原有本地題庫・原第514題",
    "alsoFrom": []
  },
  {
    "id": "question-515",
    "number": 512,
    "chapter": "law",
    "type": "單選題",
    "stem": "羈留人身上發現新自殘傷，2025標準流程第一步？",
    "options": [
      [
        "A",
        "隔離無人看管"
      ],
      [
        "B",
        "即時安排醫療檢驗"
      ],
      [
        "C",
        "等候IP到場"
      ],
      [
        "D",
        "口頭勸阻即可"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM4羈留安全2025新指引，自殘傷痕優先醫療評估。",
    "reference": "FPM4羈留安全2025新指引，自殘傷痕優先醫療評估。",
    "source": "原有本地題庫・原第515題",
    "alsoFrom": []
  },
  {
    "id": "question-516",
    "number": 513,
    "chapter": "law",
    "type": "單選題",
    "stem": "FPM3 2024路障新規，設置位置與彎道最少直路距離？",
    "options": [
      [
        "A",
        "30米"
      ],
      [
        "B",
        "60米"
      ],
      [
        "C",
        "10米"
      ],
      [
        "D",
        "5米"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM3-01 2024公眾秩序更新，路障距彎道最少60米確保能見度。",
    "reference": "FPM3-01 2024公眾秩序更新，路障距彎道最少60米確保能見度。",
    "source": "原有本地題庫・原第516題",
    "alsoFrom": []
  },
  {
    "id": "question-517",
    "number": 514,
    "chapter": "law",
    "type": "單選題",
    "stem": "惡劣大霧天氣，路障運作SG酌情權2024新規？",
    "options": [
      [
        "A",
        "必須繼續運作"
      ],
      [
        "B",
        "可暫停路障保障安全"
      ],
      [
        "C",
        "縮減一半人手"
      ],
      [
        "D",
        "延長運作時段"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM3路障安全指引2024，能見度不足可暫停路障。",
    "reference": "FPM3路障安全指引2024，能見度不足可暫停路障。",
    "source": "原有本地題庫・原第517題",
    "alsoFrom": []
  },
  {
    "id": "question-518",
    "number": 515,
    "chapter": "law",
    "type": "單選題",
    "stem": "2024武力使用FPM29修訂，高速追截新增終止風險因素是？",
    "options": [
      [
        "A",
        "疑犯衣著普通"
      ],
      [
        "B",
        "網上實時直播事件"
      ],
      [
        "C",
        "車輛舊損"
      ],
      [
        "D",
        "路程遙遠"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM29-12 2024更新，追截被網上直播增加公眾安全風險須停止。",
    "reference": "FPM29-12 2024更新，追截被網上直播增加公眾安全風險須停止。",
    "source": "原有本地題庫・原第518題",
    "alsoFrom": []
  },
  {
    "id": "question-519",
    "number": 516,
    "chapter": "law",
    "type": "單選題",
    "stem": "使用塑膠手鐲後銷毀流程2024新規？",
    "options": [
      [
        "A",
        "隨意丟棄"
      ],
      [
        "B",
        "剪斷兩截以上並登記"
      ],
      [
        "C",
        "用完直接存放證物櫃"
      ],
      [
        "D",
        "交還市民"
      ]
    ],
    "answer": "A",
    "explanation": "出處FPM29約束工具修訂，塑膠手鐲銷毀前須剪斷分段記錄。",
    "reference": "FPM29約束工具修訂，塑膠手鐲銷毀前須剪斷分段記錄。",
    "source": "原有本地題庫・原第519題",
    "alsoFrom": []
  },
  {
    "id": "question-520",
    "number": 517,
    "chapter": "law",
    "type": "單選題",
    "stem": "PGO06 2023利益衝突更新，義務工作何時需要申報？",
    "options": [
      [
        "A",
        "純粹家庭義務"
      ],
      [
        "B",
        "工作會接觸市民當事人"
      ],
      [
        "C",
        "完全不接觸公眾"
      ],
      [
        "D",
        "無酬體育訓練不用"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO06-26 2023，義務崗涉及公眾人士須事前申報。",
    "reference": "PGO06-26 2023，義務崗涉及公眾人士須事前申報。",
    "source": "原有本地題庫・原第520題",
    "alsoFrom": []
  },
  {
    "id": "question-521",
    "number": 518,
    "chapter": "law",
    "type": "單選題",
    "stem": "警員親友牽涉調查個案，2023利益衝突新規？",
    "options": [
      [
        "A",
        "僅金錢往來才申報"
      ],
      [
        "B",
        "不論金錢，親屬關係須上報避嫌"
      ],
      [
        "C",
        "自行處理不申報"
      ],
      [
        "D",
        "案件完結再記錄"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO5利益申報2023，親屬涉案一律申報利益衝突。",
    "reference": "PGO5利益申報2023，親屬涉案一律申報利益衝突。",
    "source": "原有本地題庫・原第521題",
    "alsoFrom": []
  },
  {
    "id": "question-522",
    "number": 519,
    "chapter": "law",
    "type": "單選題",
    "stem": "2023操守修訂，休班網上發偏激言論損警隊形象屬？",
    "options": [
      [
        "A",
        "無紀律責任"
      ],
      [
        "B",
        "違反品格操守紀律"
      ],
      [
        "C",
        "僅口頭提醒"
      ],
      [
        "D",
        "退休才追究"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO06-01 2023，網上行為不分當休班均受紀律規管。",
    "reference": "PGO06-01 2023，網上行為不分當休班均受紀律規管。",
    "source": "原有本地題庫・原第522題",
    "alsoFrom": []
  },
  {
    "id": "question-523",
    "number": 520,
    "chapter": "law",
    "type": "單選題",
    "stem": "2023起全面推行電子記事簿，電子記錄修改要求？",
    "options": [
      [
        "A",
        "直接覆蓋文字"
      ],
      [
        "B",
        "留存修改軌跡並簽署"
      ],
      [
        "C",
        "無需任何記錄"
      ],
      [
        "D",
        "隔日刪除舊版本"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO Chapter7 2023電子簿規，修改痕跡永久存檔並確認簽署。",
    "reference": "PGO Chapter7 2023電子簿規，修改痕跡永久存檔並確認簽署。",
    "source": "原有本地題庫・原第523題",
    "alsoFrom": []
  },
  {
    "id": "question-524",
    "number": 521,
    "chapter": "law",
    "type": "單選題",
    "stem": "數碼證物移交流程2024新程序，轉移時強制文件是？",
    "options": [
      [
        "A",
        "口頭備忘"
      ],
      [
        "B",
        "數碼證物鏈移交登記表"
      ],
      [
        "C",
        "僅普通財物單"
      ],
      [
        "D",
        "無需登記"
      ]
    ],
    "answer": "B",
    "explanation": "出處PM證物2024數碼證更新，電子證轉移專用登記表格。",
    "reference": "PM證物2024數碼證更新，電子證轉移專用登記表格。",
    "source": "原有本地題庫・原第524題",
    "alsoFrom": []
  },
  {
    "id": "question-525",
    "number": 522,
    "chapter": "law",
    "type": "單選題",
    "stem": "2024跨部門災難單一總指揮架構，SG權限正確？",
    "options": [
      [
        "A",
        "指揮消防人員"
      ],
      [
        "B",
        "只負責警務範圍協調"
      ],
      [
        "C",
        "調動救護車"
      ],
      [
        "D",
        "安排工地維修"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM3-09災難應急2024，跨部門不可越權指揮其他部門。",
    "reference": "FPM3-09災難應急2024，跨部門不可越權指揮其他部門。",
    "source": "原有本地題庫・原第525題",
    "alsoFrom": []
  },
  {
    "id": "question-526",
    "number": 523,
    "chapter": "law",
    "type": "單選題",
    "stem": "2025傳媒處理新指引，前線SG面對記者不可？",
    "options": [
      [
        "A",
        "劃定專訪區"
      ],
      [
        "B",
        "猜測疑犯定罪可能性"
      ],
      [
        "C",
        "引導聯絡新聞科"
      ],
      [
        "D",
        "提供已公開事實"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM3-11 2025修，禁止前線對案情作出判斷猜測。",
    "reference": "FPM3-11 2025修，禁止前線對案情作出判斷猜測。",
    "source": "原有本地題庫・原第526題",
    "alsoFrom": []
  },
  {
    "id": "question-527",
    "number": 524,
    "chapter": "law",
    "type": "單選題",
    "stem": "2025電子定額罰款告票，適用範圍不含？",
    "options": [
      [
        "A",
        "輕微違泊"
      ],
      [
        "B",
        "超速5公里內"
      ],
      [
        "C",
        "酒後駕駛"
      ],
      [
        "D",
        "行人亂過路"
      ]
    ],
    "answer": "C",
    "explanation": "出處道路交通程序2025，酒駕屬可逮捕罪行不發電子告票。",
    "reference": "道路交通程序2025，酒駕屬可逮捕罪行不發電子告票。",
    "source": "原有本地題庫・原第527題",
    "alsoFrom": []
  },
  {
    "id": "question-528",
    "number": 525,
    "chapter": "law",
    "type": "單選題",
    "stem": "2024升級Pol.63B失蹤人士電子系統，處理外籍家傭須查系統為？",
    "options": [
      [
        "A",
        "私家車登記"
      ],
      [
        "B",
        "入境人事紀錄"
      ],
      [
        "C",
        "商舖電話"
      ],
      [
        "D",
        "水電登記"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO35 2024失蹤個案系統更新，外傭必查入境居留紀錄。",
    "reference": "PGO35 2024失蹤個案系統更新，外傭必查入境居留紀錄。",
    "source": "原有本地題庫・原第528題",
    "alsoFrom": []
  },
  {
    "id": "question-529",
    "number": 526,
    "chapter": "law",
    "type": "單選題",
    "stem": "2026國安解密細則，警員合法要求市民解鎖前提是？",
    "options": [
      [
        "A",
        "單純懷疑無客觀證據"
      ],
      [
        "B",
        "合理懷疑涉國安罪行"
      ],
      [
        "C",
        "隨機路邊抽查"
      ],
      [
        "D",
        "市民不配合便拘捕"
      ]
    ],
    "answer": "B",
    "explanation": "出處2026國安實施細，解密要求須具備國安相關合理懷疑。",
    "reference": "2026國安實施細，解密要求須具備國安相關合理懷疑。",
    "source": "原有本地題庫・原第529題",
    "alsoFrom": []
  },
  {
    "id": "question-530",
    "number": 527,
    "chapter": "law",
    "type": "單選題",
    "stem": "國安案件搜查令，2024維安條容許延長有效期最多為？",
    "options": [
      [
        "A",
        "14日"
      ],
      [
        "B",
        "28日"
      ],
      [
        "C",
        "60日"
      ],
      [
        "D",
        "永久"
      ]
    ],
    "answer": "B",
    "explanation": "出處《維護國家安全條例》搜查程序，國安搜查令可延長至28天。",
    "reference": "《維護國家安全條例》搜查程序，國安搜查令可延長至28天。",
    "source": "原有本地題庫・原第530題",
    "alsoFrom": []
  },
  {
    "id": "question-531",
    "number": 528,
    "chapter": "law",
    "type": "單選題",
    "stem": "2026性騷擾內部投訴，SG接獲後第一步？",
    "options": [
      [
        "A",
        "私下調解雙方"
      ],
      [
        "B",
        "完整書面記錄並轉C&IIB"
      ],
      [
        "C",
        "直接訓斥涉事人"
      ],
      [
        "D",
        "勸投訴人撤銷"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO26-22 2026，所有內部性騷擾投訴統一轉投訴內部調查科。",
    "reference": "PGO26-22 2026，所有內部性騷擾投訴統一轉投訴內部調查科。",
    "source": "原有本地題庫・原第531題",
    "alsoFrom": []
  },
  {
    "id": "question-532",
    "number": 529,
    "chapter": "law",
    "type": "單選題",
    "stem": "單位FDA數據管理員2022職責不含？",
    "options": [
      [
        "A",
        "監控個人資料文件存放"
      ],
      [
        "B",
        "審批檔案外攜"
      ],
      [
        "C",
        "自行偵查洩露案件"
      ],
      [
        "D",
        "定期檢查電子設備"
      ]
    ],
    "answer": "C",
    "explanation": "出處PGO76，FDA無調查權，洩露個案須上報IP。",
    "reference": "PGO76，FDA無調查權，洩露個案須上報IP。",
    "source": "原有本地題庫・原第532題",
    "alsoFrom": []
  },
  {
    "id": "question-533",
    "number": 530,
    "chapter": "law",
    "type": "單選題",
    "stem": "2025羈留新規，多名少年同時被扣處理方式？",
    "options": [
      [
        "A",
        "與成年疑犯同室"
      ],
      [
        "B",
        "盡量分開獨立看管"
      ],
      [
        "C",
        "隨意混合安排"
      ],
      [
        "D",
        "僅晚間分隔"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM4少年羈留修訂，少年須與成人分隔看管。",
    "reference": "FPM4少年羈留修訂，少年須與成人分隔看管。",
    "source": "原有本地題庫・原第533題",
    "alsoFrom": []
  },
  {
    "id": "question-534",
    "number": 531,
    "chapter": "law",
    "type": "單選題",
    "stem": "路障人手最低配置2024新標準（含主管）？",
    "options": [
      [
        "A",
        "SG+最少兩名警員"
      ],
      [
        "B",
        "單獨一名PC"
      ],
      [
        "C",
        "文職加一名警員"
      ],
      [
        "D",
        "兩PC無主管"
      ]
    ],
    "answer": "A",
    "explanation": "出處FPM3路障安全人手規範。",
    "reference": "FPM3路障安全人手規範。",
    "source": "原有本地題庫・原第534題",
    "alsoFrom": []
  },
  {
    "id": "question-535",
    "number": 532,
    "chapter": "law",
    "type": "單選題",
    "stem": "高速追截看見群眾聚集路邊，2024修訂強制動作？",
    "options": [
      [
        "A",
        "繼續加速追截"
      ],
      [
        "B",
        "即時終止追截"
      ],
      [
        "C",
        "靠邊截停目標"
      ],
      [
        "D",
        "轉小路跟蹤"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM29追截風險評2024，大量行人必須停止。",
    "reference": "FPM29追截風險評2024，大量行人必須停止。",
    "source": "原有本地題庫・原第535題",
    "alsoFrom": []
  },
  {
    "id": "question-536",
    "number": 533,
    "chapter": "law",
    "type": "單選題",
    "stem": "2023外間工作申報，義務足球教練有商家長送禮，處理？",
    "options": [
      [
        "A",
        "無需申報"
      ],
      [
        "B",
        "事前申報義務崗"
      ],
      [
        "C",
        "事後補登記"
      ],
      [
        "D",
        "收下再上報"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO06-26，有接觸市民潛在利益義務工作須先批。",
    "reference": "PGO06-26，有接觸市民潛在利益義務工作須先批。",
    "source": "原有本地題庫・原第536題",
    "alsoFrom": []
  },
  {
    "id": "question-537",
    "number": 534,
    "chapter": "law",
    "type": "單選題",
    "stem": "電子記事簿內容被下屬修改，SG審核時重點查？",
    "options": [
      [
        "A",
        "字體美醜"
      ],
      [
        "B",
        "修改歷史軌跡"
      ],
      [
        "C",
        "填寫時間"
      ],
      [
        "D",
        "選項順序"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO7電子簿，核查修改記錄確保數據真實。",
    "reference": "PGO7電子簿，核查修改記錄確保數據真實。",
    "source": "原有本地題庫・原第537題",
    "alsoFrom": []
  },
  {
    "id": "question-538",
    "number": 535,
    "chapter": "law",
    "type": "單選題",
    "stem": "2024災難總指揮架構，哪個部門不屬SG協調範圍？",
    "options": [
      [
        "A",
        "救護"
      ],
      [
        "B",
        "消防"
      ],
      [
        "C",
        "商業傳媒"
      ],
      [
        "D",
        "屋宇署"
      ]
    ],
    "answer": "C",
    "explanation": "出處跨部門應急指引，傳媒非救援協調單位。",
    "reference": "跨部門應急指引，傳媒非救援協調單位。",
    "source": "原有本地題庫・原第538題",
    "alsoFrom": []
  },
  {
    "id": "question-539",
    "number": 536,
    "chapter": "law",
    "type": "單選題",
    "stem": "市民查詢國安案件細節，2025傳媒指引SG應？",
    "options": [
      [
        "A",
        "簡單披露案情"
      ],
      [
        "B",
        "轉介新聞及傳媒科"
      ],
      [
        "C",
        "私下猜測動機"
      ],
      [
        "D",
        "出示證物照片"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM3-11，國安案件同樣統一交由新聞科回應。",
    "reference": "FPM3-11，國安案件同樣統一交由新聞科回應。",
    "source": "原有本地題庫・原第539題",
    "alsoFrom": []
  },
  {
    "id": "question-540",
    "number": 537,
    "chapter": "law",
    "type": "單選題",
    "stem": "2025電子告票發出後，市民申覆核渠道為？",
    "options": [
      [
        "A",
        "直接找前線SG"
      ],
      [
        "B",
        "透過運輸署電子系統"
      ],
      [
        "C",
        "到警署口頭申請"
      ],
      [
        "D",
        "致電巡邏隊"
      ]
    ],
    "answer": "B",
    "explanation": "出處道路交通電子罰款系統2025，覆核線上辦理。",
    "reference": "道路交通電子罰款系統2025，覆核線上辦理。",
    "source": "原有本地題庫・原第540題",
    "alsoFrom": []
  },
  {
    "id": "question-541",
    "number": 538,
    "chapter": "law",
    "type": "單選題",
    "stem": "懷疑內腔藏毒，2026配套更新體腔檢查授權最低職級？",
    "options": [
      [
        "A",
        "SG"
      ],
      [
        "B",
        "IP或以上"
      ],
      [
        "C",
        "文職"
      ],
      [
        "D",
        "值日SG"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM32毒品程序2026微修，體腔檢查須IP批准。",
    "reference": "FPM32毒品程序2026微修，體腔檢查須IP批准。",
    "source": "原有本地題庫・原第541題",
    "alsoFrom": []
  },
  {
    "id": "question-542",
    "number": 539,
    "chapter": "law",
    "type": "單選題",
    "stem": "《維護國家安全條例》下，以下哪項屬可逮捕國安罪行？",
    "options": [
      [
        "A",
        "隨街吐痰"
      ],
      [
        "B",
        "竊取政府機密文件"
      ],
      [
        "C",
        "輕微噪音滋擾"
      ],
      [
        "D",
        "違例停車"
      ]
    ],
    "answer": "B",
    "explanation": "出處23條國安條，竊取國家機密為可逮捕重罪。",
    "reference": "23條國安條，竊取國家機密為可逮捕重罪。",
    "source": "原有本地題庫・原第542題",
    "alsoFrom": []
  },
  {
    "id": "question-543",
    "number": 540,
    "chapter": "law",
    "type": "單選題",
    "stem": "2026解密細則，向執法人員提供虛假解鎖資訊刑罰為？",
    "options": [
      [
        "A",
        "監禁3年"
      ],
      [
        "B",
        "罰款五千"
      ],
      [
        "C",
        "只口頭警告"
      ],
      [
        "D",
        "監禁半年"
      ]
    ],
    "answer": "A",
    "explanation": "出處2026國安第四十三條細則，假解密資料最高監禁3年。",
    "reference": "2026國安第四十三條細則，假解密資料最高監禁3年。",
    "source": "原有本地題庫・原第543題",
    "alsoFrom": []
  },
  {
    "id": "question-544",
    "number": 541,
    "chapter": "law",
    "type": "單選題",
    "stem": "特首國安定性證明書發出後，羈留延長申請審批單位改為？",
    "options": [
      [
        "A",
        "普通裁判官"
      ],
      [
        "B",
        "國安法庭裁判官"
      ],
      [
        "C",
        "值日SG"
      ],
      [
        "D",
        "分區IP"
      ]
    ],
    "answer": "B",
    "explanation": "出處《維護國家安全（程序）規例》2026，國安羈留延長由國安法庭處理。",
    "reference": "《維護國家安全（程序）規例》2026，國安羈留延長由國安法庭處理。",
    "source": "原有本地題庫・原第544題",
    "alsoFrom": []
  },
  {
    "id": "question-545",
    "number": 542,
    "chapter": "law",
    "type": "單選題",
    "stem": "2023刑事訴訟修，普通案件與國安案件最大分野在？",
    "options": [
      [
        "A",
        "證物保管"
      ],
      [
        "B",
        "保釋審批標準"
      ],
      [
        "C",
        "錄取口供程序"
      ],
      [
        "D",
        "現場封鎖"
      ]
    ],
    "answer": "B",
    "explanation": "出處2023修訂條，國安案件保釋門檻遠更嚴格。",
    "reference": "2023修訂條，國安案件保釋門檻遠更嚴格。",
    "source": "原有本地題庫・原第545題",
    "alsoFrom": []
  },
  {
    "id": "question-546",
    "number": 543,
    "chapter": "law",
    "type": "單選題",
    "stem": "電子駕照截查核驗，SG發現畫面篡改，2025條處理第一步？",
    "options": [
      [
        "A",
        "直接放行"
      ],
      [
        "B",
        "無令拘捕有合理懷疑"
      ],
      [
        "C",
        "只抄資料"
      ],
      [
        "D",
        "口頭勸告"
      ]
    ],
    "answer": "B",
    "explanation": "出處道路交通條2025，偽改電子證屬可逮捕罪行可行使無令拘捕。",
    "reference": "道路交通條2025，偽改電子證屬可逮捕罪行可行使無令拘捕。",
    "source": "原有本地題庫・原第546題",
    "alsoFrom": []
  },
  {
    "id": "question-547",
    "number": 544,
    "chapter": "law",
    "type": "單選題",
    "stem": "跨境e-ICP過期仍駕駛，屬於？",
    "options": [
      [
        "A",
        "可逮捕罪行"
      ],
      [
        "B",
        "定額罰款非可逮捕"
      ],
      [
        "C",
        "無任何罰款"
      ],
      [
        "D",
        "僅口頭提醒"
      ]
    ],
    "answer": "B",
    "explanation": "出處2025跨境車輛規，e-ICP逾期為定額罰款違例。",
    "reference": "2025跨境車輛規，e-ICP逾期為定額罰款違例。",
    "source": "原有本地題庫・原第547題",
    "alsoFrom": []
  },
  {
    "id": "question-548",
    "number": 545,
    "chapter": "law",
    "type": "單選題",
    "stem": "2026性罪行諮詢新增罪行類別？",
    "options": [
      [
        "A",
        "簡單盜竊"
      ],
      [
        "B",
        "非自願性身體接觸"
      ],
      [
        "C",
        "街頭醉酒"
      ],
      [
        "D",
        "噪音滋擾"
      ]
    ],
    "answer": "B",
    "explanation": "出處刑事罪行條修訂草案2026，新增非自願性接觸罪名。",
    "reference": "刑事罪行條修訂草案2026，新增非自願性接觸罪名。",
    "source": "原有本地題庫・原第548題",
    "alsoFrom": []
  },
  {
    "id": "question-549",
    "number": 546,
    "chapter": "law",
    "type": "單選題",
    "stem": "洗黑錢修訂2026，可疑財物凍結申請對象是？",
    "options": [
      [
        "A",
        "裁判官"
      ],
      [
        "B",
        "聯合財富情報組FIU"
      ],
      [
        "C",
        "分區SG"
      ],
      [
        "D",
        "文職主管"
      ]
    ],
    "answer": "B",
    "explanation": "出處打擊洗黑錢公告2026，凍結財物須協調FIU。",
    "reference": "打擊洗黑錢公告2026，凍結財物須協調FIU。",
    "source": "原有本地題庫・原第549題",
    "alsoFrom": []
  },
  {
    "id": "question-550",
    "number": 547,
    "chapter": "law",
    "type": "單選題",
    "stem": "2024少年個案更新，同時涉毒品及輕微盜竊，處理方式？",
    "options": [
      [
        "A",
        "適用SP警誡"
      ],
      [
        "B",
        "排除SP警誡"
      ],
      [
        "C",
        "直接口頭警告"
      ],
      [
        "D",
        "發傳票了事"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO34，只要牽涉毒品一律不適合SP警誡。",
    "reference": "PGO34，只要牽涉毒品一律不適合SP警誡。",
    "source": "原有本地題庫・原第550題",
    "alsoFrom": []
  },
  {
    "id": "question-551",
    "number": 548,
    "chapter": "command",
    "type": "單選題",
    "stem": "單位發生內部性騷擾投訴，SG不可自行？",
    "options": [
      [
        "A",
        "記錄事件"
      ],
      [
        "B",
        "調查裁決"
      ],
      [
        "C",
        "安排支援人員"
      ],
      [
        "D",
        "保護投訴人"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO26-22 2026，內部性騷擾調查權限屬C&IIB，SG無裁決權。",
    "reference": "PGO26-22 2026，內部性騷擾調查權限屬C&IIB，SG無裁決權。",
    "source": "原有本地題庫・原第551題",
    "alsoFrom": []
  },
  {
    "id": "question-552",
    "number": 549,
    "chapter": "command",
    "type": "單選題",
    "stem": "2022私隱規，手機拍攝案件截圖發群組屬？",
    "options": [
      [
        "A",
        "輕微疏忽"
      ],
      [
        "B",
        "違反個人資料保密紀律"
      ],
      [
        "C",
        "無處分"
      ],
      [
        "D",
        "僅口頭提醒"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO76，未加密網絡傳個人資料屬違規。",
    "reference": "PGO76，未加密網絡傳個人資料屬違規。",
    "source": "原有本地題庫・原第552題",
    "alsoFrom": []
  },
  {
    "id": "question-553",
    "number": 550,
    "chapter": "command",
    "type": "單選題",
    "stem": "羈留室CCTV需維修暫停，2025規要求文件是？",
    "options": [
      [
        "A",
        "口頭備忘"
      ],
      [
        "B",
        "書面停機授權及維修記錄"
      ],
      [
        "C",
        "無需記錄"
      ],
      [
        "D",
        "下班補寫"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM4羈留錄影規，任何停機須書面備案。",
    "reference": "FPM4羈留錄影規，任何停機須書面備案。",
    "source": "原有本地題庫・原第553題",
    "alsoFrom": []
  },
  {
    "id": "question-554",
    "number": 551,
    "chapter": "command",
    "type": "單選題",
    "stem": "羈留人提出處方藥需求，2025新流程？",
    "options": [
      [
        "A",
        "等錄完口供"
      ],
      [
        "B",
        "值日SG安排醫護評估"
      ],
      [
        "C",
        "直接拒絕"
      ],
      [
        "D",
        "等候IP批准"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM4醫療福利更新，值日SG可即時安排醫護。",
    "reference": "FPM4醫療福利更新，值日SG可即時安排醫護。",
    "source": "原有本地題庫・原第554題",
    "alsoFrom": []
  },
  {
    "id": "question-555",
    "number": 552,
    "chapter": "command",
    "type": "單選題",
    "stem": "路障設在彎道前50米，SG正確動作？",
    "options": [
      [
        "A",
        "維持現場"
      ],
      [
        "B",
        "移至最少60米直路位置"
      ],
      [
        "C",
        "縮減人手"
      ],
      [
        "D",
        "延長路障時段"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM3 2024路障距離標準不足須調整位置。",
    "reference": "FPM3 2024路障距離標準不足須調整位置。",
    "source": "原有本地題庫・原第555題",
    "alsoFrom": []
  },
  {
    "id": "question-556",
    "number": 553,
    "chapter": "command",
    "type": "單選題",
    "stem": "行動直播被網民實時轉播，出現大量路人，SG2024追截規應？",
    "options": [
      [
        "A",
        "繼續追截"
      ],
      [
        "B",
        "即時停止追截"
      ],
      [
        "C",
        "加速攔截"
      ],
      [
        "D",
        "轉入小路"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM29追截新增直播風險終止條款。",
    "reference": "FPM29追截新增直播風險終止條款。",
    "source": "原有本地題庫・原第556題",
    "alsoFrom": []
  },
  {
    "id": "question-557",
    "number": 554,
    "chapter": "command",
    "type": "單選題",
    "stem": "塑膠手鐲使用完畢，2024銷毀標準？",
    "options": [
      [
        "A",
        "完整存放"
      ],
      [
        "B",
        "剪為兩截以上登記"
      ],
      [
        "C",
        "丟垃圾桶"
      ],
      [
        "D",
        "交還被扣留人"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM29約束工具管理。",
    "reference": "FPM29約束工具管理。",
    "source": "原有本地題庫・原第557題",
    "alsoFrom": []
  },
  {
    "id": "question-558",
    "number": 555,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員做義務足球教練，家長常送禮，2023利益衝突規？",
    "options": [
      [
        "A",
        "不用申報"
      ],
      [
        "B",
        "事前申報義務崗"
      ],
      [
        "C",
        "收下再上報"
      ],
      [
        "D",
        "僅節日可收"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO06外間工作申報要求。",
    "reference": "PGO06外間工作申報要求。",
    "source": "原有本地題庫・原第558題",
    "alsoFrom": []
  },
  {
    "id": "question-559",
    "number": 556,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬親叔涉案調查，SG正確處理？",
    "options": [
      [
        "A",
        "獨自負責案件"
      ],
      [
        "B",
        "上報利益衝突並調配其他人手"
      ],
      [
        "C",
        "隱瞞關係"
      ],
      [
        "D",
        "私下協助減刑"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO5 2023親屬利益申報強制要求。",
    "reference": "PGO5 2023親屬利益申報強制要求。",
    "source": "原有本地題庫・原第559題",
    "alsoFrom": []
  },
  {
    "id": "question-560",
    "number": 557,
    "chapter": "command",
    "type": "單選題",
    "stem": "休班警員在社交媒體發攻擊政府言論，2023操守規後果？",
    "options": [
      [
        "A",
        "休班不受管轄"
      ],
      [
        "B",
        "可啟紀律調查"
      ],
      [
        "C",
        "僅口頭勸告"
      ],
      [
        "D",
        "退休再處理"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO06品格操守涵蓋網絡休班行為。",
    "reference": "PGO06品格操守涵蓋網絡休班行為。",
    "source": "原有本地題庫・原第560題",
    "alsoFrom": []
  },
  {
    "id": "question-561",
    "number": 558,
    "chapter": "command",
    "type": "單選題",
    "stem": "電子記事簿被下屬刻意刪除原始記錄，SG處理？",
    "options": [
      [
        "A",
        "忽略不計"
      ],
      [
        "B",
        "上報篡改官方記錄"
      ],
      [
        "C",
        "自行補寫"
      ],
      [
        "D",
        "口頭提醒"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO7電子簿2023，刪除記錄屬嚴重違紀。",
    "reference": "PGO7電子簿2023，刪除記錄屬嚴重違紀。",
    "source": "原有本地題庫・原第561題",
    "alsoFrom": []
  },
  {
    "id": "question-562",
    "number": 559,
    "chapter": "command",
    "type": "單選題",
    "stem": "數碼手機證移交法證，2024新文件為數碼證物鏈登記表，目的？",
    "options": [
      [
        "A",
        "只作行政存檔"
      ],
      [
        "B",
        "確保電子證無篡改"
      ],
      [
        "C",
        "縮短處理時間"
      ],
      [
        "D",
        "方便分類"
      ]
    ],
    "answer": "A",
    "explanation": "出處PM數碼證程序，登記維持證物鏈完整性。",
    "reference": "PM數碼證程序，登記維持證物鏈完整性。",
    "source": "原有本地題庫・原第562題",
    "alsoFrom": []
  },
  {
    "id": "question-563",
    "number": 560,
    "chapter": "command",
    "type": "單選題",
    "stem": "多單位工業意外，SG不可指揮？",
    "options": [
      [
        "A",
        "巡邏警員"
      ],
      [
        "B",
        "消防救護人員"
      ],
      [
        "C",
        "下屬SG"
      ],
      [
        "D",
        "文職人員"
      ]
    ],
    "answer": "B",
    "explanation": "出處2024災難總指揮架構，無權指揮其他部門人員。",
    "reference": "2024災難總指揮架構，無權指揮其他部門人員。",
    "source": "原有本地題庫・原第563題",
    "alsoFrom": []
  },
  {
    "id": "question-564",
    "number": 561,
    "chapter": "command",
    "type": "單選題",
    "stem": "大批傳媒包圍工業意外現場，SG2025指引？",
    "options": [
      [
        "A",
        "獨家接受訪問"
      ],
      [
        "B",
        "劃採訪區轉新聞科"
      ],
      [
        "C",
        "披露傷者資料"
      ],
      [
        "D",
        "猜測意外成因"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM3-11傳媒標準操作。",
    "reference": "FPM3-11傳媒標準操作。",
    "source": "原有本地題庫・原第564題",
    "alsoFrom": []
  },
  {
    "id": "question-565",
    "number": 562,
    "chapter": "command",
    "type": "單選題",
    "stem": "酒後駕駛違例，2025電子告票系統？",
    "options": [
      [
        "A",
        "可發電子告票"
      ],
      [
        "B",
        "不可使用電子告票"
      ],
      [
        "C",
        "事後補電子單"
      ],
      [
        "D",
        "口頭記錄"
      ]
    ],
    "answer": "B",
    "explanation": "出處道路交通2025，酒駕屬可逮捕罪行不適用電子罰單。",
    "reference": "道路交通2025，酒駕屬可逮捕罪行不適用電子罰單。",
    "source": "原有本地題庫・原第565題",
    "alsoFrom": []
  },
  {
    "id": "question-566",
    "number": 563,
    "chapter": "command",
    "type": "單選題",
    "stem": "失蹤外籍家傭開案，2024電子系統必查入境紀錄目的？",
    "options": [
      [
        "A",
        "核實居留合法期限"
      ],
      [
        "B",
        "查消費記錄"
      ],
      [
        "C",
        "找房東電話"
      ],
      [
        "D",
        "查車輛登記"
      ]
    ],
    "answer": "A",
    "explanation": "出處PGO35外傭失蹤流程更新。",
    "reference": "PGO35外傭失蹤流程更新。",
    "source": "原有本地題庫・原第566題",
    "alsoFrom": []
  },
  {
    "id": "question-567",
    "number": 564,
    "chapter": "command",
    "type": "單選題",
    "stem": "國安案件市民拒絕解鎖手機，SG有合理懷疑可？",
    "options": [
      [
        "A",
        "直接毀壞手機"
      ],
      [
        "B",
        "按2026細則追究刑責"
      ],
      [
        "C",
        "無任何辦法"
      ],
      [
        "D",
        "只口頭勸導"
      ]
    ],
    "answer": "B",
    "explanation": "出處2026國安解密執法細則。",
    "reference": "2026國安解密執法細則。",
    "source": "原有本地題庫・原第567題",
    "alsoFrom": []
  },
  {
    "id": "question-568",
    "number": 565,
    "chapter": "command",
    "type": "單選題",
    "stem": "普通搜查令有效期14日，國安搜查令最多延長？",
    "options": [
      [
        "A",
        "7日"
      ],
      [
        "B",
        "14日"
      ],
      [
        "C",
        "28日"
      ],
      [
        "D",
        "無限期"
      ]
    ],
    "answer": "C",
    "explanation": "出處《維護國家安全條例》搜查程序。",
    "reference": "《維護國家安全條例》搜查程序。",
    "source": "原有本地題庫・原第568題",
    "alsoFrom": []
  },
  {
    "id": "question-569",
    "number": 566,
    "chapter": "command",
    "type": "單選題",
    "stem": "單位收到內部性騷擾口頭投訴，SG第一步動作？",
    "options": [
      [
        "A",
        "勸和解"
      ],
      [
        "B",
        "完整書面記錄"
      ],
      [
        "C",
        "質問涉事人員"
      ],
      [
        "D",
        "忽略處理"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO26-22 2026，口頭投訴同樣需正式存檔轉調查科。",
    "reference": "PGO26-22 2026，口頭投訴同樣需正式存檔轉調查科。",
    "source": "原有本地題庫・原第569題",
    "alsoFrom": []
  },
  {
    "id": "question-570",
    "number": 567,
    "chapter": "command",
    "type": "單選題",
    "stem": "FDA數據管理員每個周期檢查單位個人資料設備為？",
    "options": [
      [
        "A",
        "每年一次"
      ],
      [
        "B",
        "定期持續抽查"
      ],
      [
        "C",
        "案件完畢才查"
      ],
      [
        "D",
        "只需月底檢"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO76 2022私隱管理定期抽查機制。",
    "reference": "PGO76 2022私隱管理定期抽查機制。",
    "source": "原有本地題庫・原第570題",
    "alsoFrom": []
  },
  {
    "id": "question-571",
    "number": 568,
    "chapter": "command",
    "type": "單選題",
    "stem": "多名未成年人士同時被扣，2025羈留室規？",
    "options": [
      [
        "A",
        "混合同成年疑犯"
      ],
      [
        "B",
        "分開獨立看管"
      ],
      [
        "C",
        "集中一間方便監察"
      ],
      [
        "D",
        "僅晚間分開"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM4少年分隔看管強制條文。",
    "reference": "FPM4少年分隔看管強制條文。",
    "source": "原有本地題庫・原第571題",
    "alsoFrom": []
  },
  {
    "id": "question-572",
    "number": 569,
    "chapter": "command",
    "type": "單選題",
    "stem": "路障僅配置一名警員無主管，SG發現後應？",
    "options": [
      [
        "A",
        "維持運作"
      ],
      [
        "B",
        "補派SG擔任主管"
      ],
      [
        "C",
        "縮短運作時間"
      ],
      [
        "D",
        "減少檢查數量"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM3路障最低人手配置。",
    "reference": "FPM3路障最低人手配置。",
    "source": "原有本地題庫・原第572題",
    "alsoFrom": []
  },
  {
    "id": "question-573",
    "number": 570,
    "chapter": "command",
    "type": "單選題",
    "stem": "追截途中路面大量放學孩童，SG2024修訂規則？",
    "options": [
      [
        "A",
        "繼續追截"
      ],
      [
        "B",
        "即時終止追截"
      ],
      [
        "C",
        "低速跟隨"
      ],
      [
        "D",
        "轉小路跟蹤"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM29公眾安全優先終止條款。",
    "reference": "FPM29公眾安全優先終止條款。",
    "source": "原有本地題庫・原第573題",
    "alsoFrom": []
  },
  {
    "id": "question-574",
    "number": 571,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員申請義務教練崗未申報，2023利益衝突規屬？",
    "options": [
      [
        "A",
        "輕微疏忽"
      ],
      [
        "B",
        "違反外間工作申報紀律"
      ],
      [
        "C",
        "無處分"
      ],
      [
        "D",
        "僅口頭提醒"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO06-26未申報義務崗屬違規。",
    "reference": "PGO06-26未申報義務崗屬違規。",
    "source": "原有本地題庫・原第574題",
    "alsoFrom": []
  },
  {
    "id": "question-575",
    "number": 572,
    "chapter": "command",
    "type": "單選題",
    "stem": "審核電子記事簿發現多次修改無簽確認，SG應？",
    "options": [
      [
        "A",
        "直接批准上交"
      ],
      [
        "B",
        "退回補簽修改記錄"
      ],
      [
        "C",
        "自行補簽"
      ],
      [
        "D",
        "忽略問題"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO7電子簿修改須簽署確認。",
    "reference": "PGO7電子簿修改須簽署確認。",
    "source": "原有本地題庫・原第575題",
    "alsoFrom": []
  },
  {
    "id": "question-576",
    "number": 573,
    "chapter": "command",
    "type": "單選題",
    "stem": "大型火災總指揮為消防官，SG負責？",
    "options": [
      [
        "A",
        "調動救護"
      ],
      [
        "B",
        "現場警務秩序"
      ],
      [
        "C",
        "指揮消防"
      ],
      [
        "D",
        "安排維修"
      ]
    ],
    "answer": "B",
    "explanation": "出處2024跨部門單一總指揮架構。",
    "reference": "2024跨部門單一總指揮架構。",
    "source": "原有本地題庫・原第576題",
    "alsoFrom": []
  },
  {
    "id": "question-577",
    "number": 574,
    "chapter": "command",
    "type": "單選題",
    "stem": "記者詢問國安案件疑犯是否有罪，SG2025指引回覆？",
    "options": [
      [
        "A",
        "簡單回應有罪"
      ],
      [
        "B",
        "轉介新聞及傳媒科"
      ],
      [
        "C",
        "分享證物照片"
      ],
      [
        "D",
        "推測動機"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM3-11不允許前線作案情判斷。",
    "reference": "FPM3-11不允許前線作案情判斷。",
    "source": "原有本地題庫・原第577題",
    "alsoFrom": []
  },
  {
    "id": "question-578",
    "number": 575,
    "chapter": "command",
    "type": "單選題",
    "stem": "市民對電子泊車告票有異議，2025覆核渠道？",
    "options": [
      [
        "A",
        "找當日執勤SG"
      ],
      [
        "B",
        "線上運輸署系統"
      ],
      [
        "C",
        "警署值日官"
      ],
      [
        "D",
        "巡邏隊電話"
      ]
    ],
    "answer": "B",
    "explanation": "出處道路交通電子罰款行政程序。",
    "reference": "道路交通電子罰款行政程序。",
    "source": "原有本地題庫・原第578題",
    "alsoFrom": []
  },
  {
    "id": "question-579",
    "number": 576,
    "chapter": "command",
    "type": "單選題",
    "stem": "懷疑體腔藏毒拒絕體檢，2026更新規授權IP可？",
    "options": [
      [
        "A",
        "強行檢查"
      ],
      [
        "B",
        "申請法庭命令"
      ],
      [
        "C",
        "直接釋放"
      ],
      [
        "D",
        "口頭勸導"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM32毒品體腔檢查更新程序。",
    "reference": "FPM32毒品體腔檢查更新程序。",
    "source": "原有本地題庫・原第579題",
    "alsoFrom": []
  },
  {
    "id": "question-580",
    "number": 577,
    "chapter": "command",
    "type": "單選題",
    "stem": "境外組織資助本地團體干擾政府，屬2024國安條哪項罪行？",
    "options": [
      [
        "A",
        "竊取機密"
      ],
      [
        "B",
        "境外干預"
      ],
      [
        "C",
        "煽動暴力"
      ],
      [
        "D",
        "分裂國家"
      ]
    ],
    "answer": "B",
    "explanation": "出處《維護國家安全條例》第28條境外干預定義。",
    "reference": "《維護國家安全條例》第28條境外干預定義。",
    "source": "原有本地題庫・原第580題",
    "alsoFrom": []
  },
  {
    "id": "question-581",
    "number": 578,
    "chapter": "command",
    "type": "單選題",
    "stem": "向警員提供假手機解鎖密碼，2026細則刑罰上限？",
    "options": [
      [
        "A",
        "監禁1年"
      ],
      [
        "B",
        "監禁3年"
      ],
      [
        "C",
        "罰一萬"
      ],
      [
        "D",
        "只警告"
      ]
    ],
    "answer": "B",
    "explanation": "出處2026國安第四十三條實施細則。",
    "reference": "2026國安第四十三條實施細則。",
    "source": "原有本地題庫・原第581題",
    "alsoFrom": []
  },
  {
    "id": "question-582",
    "number": 579,
    "chapter": "command",
    "type": "單選題",
    "stem": "國安定性證發出後，申請釋放疑犯審核單位？",
    "options": [
      [
        "A",
        "分區值日官"
      ],
      [
        "B",
        "國安法庭"
      ],
      [
        "C",
        "普通裁判官"
      ],
      [
        "D",
        "IP"
      ]
    ],
    "answer": "B",
    "explanation": "出處《維護國家安全（程序事宜）規例》2026。",
    "reference": "《維護國家安全（程序事宜）規例》2026。",
    "source": "原有本地題庫・原第582題",
    "alsoFrom": []
  },
  {
    "id": "question-583",
    "number": 580,
    "chapter": "command",
    "type": "單選題",
    "stem": "2023刑事訴訟修，律政司可上訴哪類法庭裁決？",
    "options": [
      [
        "A",
        "定罪裁決"
      ],
      [
        "B",
        "無罪裁決"
      ],
      [
        "C",
        "輕微罰款"
      ],
      [
        "D",
        "保釋批准"
      ]
    ],
    "answer": "B",
    "explanation": "出處2023修訂條新增上訴無罪裁決權。",
    "reference": "2023修訂條新增上訴無罪裁決權。",
    "source": "原有本地題庫・原第583題",
    "alsoFrom": []
  },
  {
    "id": "question-584",
    "number": 581,
    "chapter": "command",
    "type": "單選題",
    "stem": "截查出示偽造電子駕照，SG合理懷疑可？",
    "options": [
      [
        "A",
        "只抄資料"
      ],
      [
        "B",
        "無令拘捕"
      ],
      [
        "C",
        "口頭勸告"
      ],
      [
        "D",
        "放行"
      ]
    ],
    "answer": "B",
    "explanation": "出處道路交通條2025，偽造證屬可逮捕罪行。",
    "reference": "道路交通條2025，偽造證屬可逮捕罪行。",
    "source": "原有本地題庫・原第584題",
    "alsoFrom": []
  },
  {
    "id": "question-585",
    "number": 582,
    "chapter": "command",
    "type": "單選題",
    "stem": "e-ICP跨境證過期駕車，罰款性質為？",
    "options": [
      [
        "A",
        "可逮捕重罪"
      ],
      [
        "B",
        "定額罰款違例"
      ],
      [
        "C",
        "無罰款"
      ],
      [
        "D",
        "只口頭提醒"
      ]
    ],
    "answer": "B",
    "explanation": "出處2025跨境車輛附屬法。",
    "reference": "2025跨境車輛附屬法。",
    "source": "原有本地題庫・原第585題",
    "alsoFrom": []
  },
  {
    "id": "question-586",
    "number": 583,
    "chapter": "command",
    "type": "單選題",
    "stem": "2026性罪行草案，未成年受害人錄取口供必備人員？",
    "options": [
      [
        "A",
        "僅警員"
      ],
      [
        "B",
        "社工+監護人陪同"
      ],
      [
        "C",
        "無需成人"
      ],
      [
        "D",
        "單獨錄取"
      ]
    ],
    "answer": "B",
    "explanation": "出處刑事罪行條修訂諮詢文件少年保護機制。",
    "reference": "刑事罪行條修訂諮詢文件少年保護機制。",
    "source": "原有本地題庫・原第586題",
    "alsoFrom": []
  },
  {
    "id": "question-587",
    "number": 584,
    "chapter": "command",
    "type": "單選題",
    "stem": "2026洗黑錢修，警方凍結可疑資產後需通報？",
    "options": [
      [
        "A",
        "裁判官"
      ],
      [
        "B",
        "聯合財富情報組"
      ],
      [
        "C",
        "分區SG"
      ],
      [
        "D",
        "文職"
      ]
    ],
    "answer": "B",
    "explanation": "出處打擊洗黑錢及恐怖資金公告。",
    "reference": "打擊洗黑錢及恐怖資金公告。",
    "source": "原有本地題庫・原第587題",
    "alsoFrom": []
  },
  {
    "id": "question-588",
    "number": 585,
    "chapter": "command",
    "type": "單選題",
    "stem": "少年同時藏毒品及偷錢，2024更新後能否SP警誡？",
    "options": [
      [
        "A",
        "可以"
      ],
      [
        "B",
        "不可以"
      ],
      [
        "C",
        "首次便可以"
      ],
      [
        "D",
        "僅偷錢部分處理"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO34毒品個案一律排除SP警誡。",
    "reference": "PGO34毒品個案一律排除SP警誡。",
    "source": "原有本地題庫・原第588題",
    "alsoFrom": []
  },
  {
    "id": "question-589",
    "number": 586,
    "chapter": "command",
    "type": "單選題",
    "stem": "SG處理單位內部性騷擾，可執行動作？",
    "options": [
      [
        "A",
        "獨立調查"
      ],
      [
        "B",
        "完整記錄後轉C&IIB"
      ],
      [
        "C",
        "裁決處分"
      ],
      [
        "D",
        "勸投訴人撤案"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO26-22 2026，SG僅有記錄轉介權。",
    "reference": "PGO26-22 2026，SG僅有記錄轉介權。",
    "source": "原有本地題庫・原第589題",
    "alsoFrom": []
  },
  {
    "id": "question-590",
    "number": 587,
    "chapter": "command",
    "type": "單選題",
    "stem": "未經批准用手機拍案件個人資料發微信，2022私隱規屬？",
    "options": [
      [
        "A",
        "普通疏忽"
      ],
      [
        "B",
        "違反保密紀律"
      ],
      [
        "C",
        "無需處理"
      ],
      [
        "D",
        "僅口頭提醒"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO12-16數據保安條文。",
    "reference": "PGO12-16數據保安條文。",
    "source": "原有本地題庫・原第590題",
    "alsoFrom": []
  },
  {
    "id": "question-591",
    "number": 588,
    "chapter": "command",
    "type": "單選題",
    "stem": "羈留室CCTV維修停機，缺少書面授權記錄，SG應？",
    "options": [
      [
        "A",
        "忽略"
      ],
      [
        "B",
        "補辦書面授權並上報"
      ],
      [
        "C",
        "隨意補寫"
      ],
      [
        "D",
        "不予記錄"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM4 2025羈留錄影強制備案。",
    "reference": "FPM4 2025羈留錄影強制備案。",
    "source": "原有本地題庫・原第591題",
    "alsoFrom": []
  },
  {
    "id": "question-592",
    "number": 589,
    "chapter": "command",
    "type": "單選題",
    "stem": "被扣留人持哮喘長期藥，值日SG2025流程？",
    "options": [
      [
        "A",
        "等IP"
      ],
      [
        "B",
        "安排醫護檢查用藥"
      ],
      [
        "C",
        "直接拒絕"
      ],
      [
        "D",
        "錄完口供再處理"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM4羈留醫療福利更新。",
    "reference": "FPM4羈留醫療福利更新。",
    "source": "原有本地題庫・原第592題",
    "alsoFrom": []
  },
  {
    "id": "question-593",
    "number": 590,
    "chapter": "command",
    "type": "單選題",
    "stem": "路障設於彎道50米，未達60米標準，SG須？",
    "options": [
      [
        "A",
        "原地繼續"
      ],
      [
        "B",
        "調整至60米直路區域"
      ],
      [
        "C",
        "減少人手"
      ],
      [
        "D",
        "縮短時段"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM3 2024路障安全距離。",
    "reference": "FPM3 2024路障安全距離。",
    "source": "原有本地題庫・原第593題",
    "alsoFrom": []
  },
  {
    "id": "question-594",
    "number": 591,
    "chapter": "command",
    "type": "單選題",
    "stem": "高速追截時群眾圍觀並網上直播，SG2024規定？",
    "options": [
      [
        "A",
        "持續追截"
      ],
      [
        "B",
        "即時停止追截"
      ],
      [
        "C",
        "低速跟隨"
      ],
      [
        "D",
        "轉小路"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM29追截風險新增網絡直播因子。",
    "reference": "FPM29追截風險新增網絡直播因子。",
    "source": "原有本地題庫・原第594題",
    "alsoFrom": []
  },
  {
    "id": "question-595",
    "number": 592,
    "chapter": "command",
    "type": "單選題",
    "stem": "塑膠手鐲用完完整存放不剪斷，屬2024哪項違規？",
    "options": [
      [
        "A",
        "輕微行政疏忽"
      ],
      [
        "B",
        "違反約束工具銷毀程序"
      ],
      [
        "C",
        "無處分"
      ],
      [
        "D",
        "僅口頭提醒"
      ]
    ],
    "answer": "B",
    "explanation": "出處FPM29塑膠手鐲管理規。",
    "reference": "FPM29塑膠手鐲管理規。",
    "source": "原有本地題庫・原第595題",
    "alsoFrom": []
  },
  {
    "id": "question-596",
    "number": 593,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員未申報義務輔導學生崗，2023利益衝突規後果？",
    "options": [
      [
        "A",
        "無紀律問題"
      ],
      [
        "B",
        "可啟紀律跟進"
      ],
      [
        "C",
        "節日可豁免"
      ],
      [
        "D",
        "退休再處理"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO06外間工作申報強制規定。",
    "reference": "PGO06外間工作申報強制規定。",
    "source": "原有本地題庫・原第596題",
    "alsoFrom": []
  },
  {
    "id": "question-597",
    "number": 594,
    "chapter": "command",
    "type": "單選題",
    "stem": "下屬表哥涉案，SG繼續負責調查未上報，屬？",
    "options": [
      [
        "A",
        "正常工作"
      ],
      [
        "B",
        "利益衝突未申報違規"
      ],
      [
        "C",
        "無問題"
      ],
      [
        "D",
        "案件完畢再記錄"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO5 2023親屬申報規。",
    "reference": "PGO5 2023親屬申報規。",
    "source": "原有本地題庫・原第597題",
    "alsoFrom": []
  },
  {
    "id": "question-598",
    "number": 595,
    "chapter": "command",
    "type": "單選題",
    "stem": "休班網上發貼抹黑政府部門，2023操守指引？",
    "options": [
      [
        "A",
        "休班不受管"
      ],
      [
        "B",
        "損警隊聲譽可紀律調查"
      ],
      [
        "C",
        "僅口頭勸告"
      ],
      [
        "D",
        "無任何跟進"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO06品格操守適用所有時間。",
    "reference": "PGO06品格操守適用所有時間。",
    "source": "原有本地題庫・原第598題",
    "alsoFrom": []
  },
  {
    "id": "question-599",
    "number": 596,
    "chapter": "command",
    "type": "單選題",
    "stem": "電子記事簿刪除原有事實，SG審核後處理？",
    "options": [
      [
        "A",
        "直接簽"
      ],
      [
        "B",
        "上報篡改官方記錄"
      ],
      [
        "C",
        "自行填補內容"
      ],
      [
        "D",
        "口頭提醒"
      ]
    ],
    "answer": "B",
    "explanation": "出處PGO7電子簿法定文件管理。",
    "reference": "PGO7電子簿法定文件管理。",
    "source": "原有本地題庫・原第599題",
    "alsoFrom": []
  },
  {
    "id": "question-600",
    "number": 597,
    "chapter": "command",
    "type": "單選題",
    "stem": "數碼電話證移交法證缺少數碼證鏈表，SG應？",
    "options": [
      [
        "A",
        "直接放行"
      ],
      [
        "B",
        "補齊登記移交文件"
      ],
      [
        "C",
        "不用記錄"
      ],
      [
        "D",
        "交由下屬自行處理"
      ]
    ],
    "answer": "B",
    "explanation": "出處PM2024數碼證保管程序，證物鏈缺一不可。",
    "reference": "PM2024數碼證保管程序，證物鏈缺一不可。",
    "source": "原有本地題庫・原第600題",
    "alsoFrom": []
  },
  {
    "id": "module3-part1-601",
    "number": 598,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "以下哪項是SG可行使但SS不可行使的權力？",
    "options": [
      [
        "A",
        "非正式口頭勸誡"
      ],
      [
        "B",
        "分段指揮"
      ],
      [
        "C",
        "值日行政批核權"
      ],
      [
        "D",
        "SG沒有SS不可行使的權力"
      ]
    ],
    "answer": "D",
    "explanation": "SS職權涵蓋SG所有權力並有額外行政批核權。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第601題",
    "alsoFrom": [
      "原有本地題庫・原第700題",
      "原有本地題庫・原第765題"
    ]
  },
  {
    "id": "module3-part1-602",
    "number": 599,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《道路交通條例》，2026年修訂中超速逾時速30公里以上的罰款調整為？",
    "options": [
      [
        "A",
        "675元"
      ],
      [
        "B",
        "1,000元"
      ],
      [
        "C",
        "1,500元"
      ],
      [
        "D",
        "2,000元"
      ]
    ],
    "answer": "B",
    "explanation": "19項交通違例罰款劃一加價50%。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第602題",
    "alsoFrom": [
      "原有本地題庫・原第701題",
      "原有本地題庫・原第766題"
    ]
  },
  {
    "id": "module3-part1-603",
    "number": 600,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "SG在處理案件時，發現有市民自稱目擊證人但要求身份保密。SG應？",
    "options": [
      [
        "A",
        "拒絕接受"
      ],
      [
        "B",
        "接受並紀錄，解釋保密處理，評估可信度後再跟進"
      ],
      [
        "C",
        "即場拘捕"
      ],
      [
        "D",
        "公開其身份"
      ]
    ],
    "answer": "B",
    "explanation": "SG須平衡證據收集與證人保護。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第603題",
    "alsoFrom": [
      "原有本地題庫・原第702題",
      "原有本地題庫・原第767題"
    ]
  },
  {
    "id": "module3-part1-604",
    "number": 601,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《警察通例》及《程序手冊》第26-22條，性騷擾投訴的支援人員有何修訂？",
    "options": [
      [
        "A",
        "須由IP級或以上人員擔任"
      ],
      [
        "B",
        "可由較當事人高一級的人員擔任"
      ],
      [
        "C",
        "須由同級人員擔任"
      ],
      [
        "D",
        "須由SP級人員擔任"
      ]
    ],
    "answer": "B",
    "explanation": "修訂後免除支援人員須由IP級或以上人員擔任的限制。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第604題",
    "alsoFrom": [
      "原有本地題庫・原第703題",
      "原有本地題庫・原第768題"
    ]
  },
  {
    "id": "module3-part1-605",
    "number": 602,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《釋義及通則條例》，「可逮捕罪行」的刑期門檻是？",
    "options": [
      [
        "A",
        "6個月"
      ],
      [
        "B",
        "12個月"
      ],
      [
        "C",
        "18個月"
      ],
      [
        "D",
        "24個月"
      ]
    ],
    "answer": "B",
    "explanation": "可判處超過12個月監禁的罪行屬可逮捕罪行。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第605題",
    "alsoFrom": [
      "原有本地題庫・原第704題",
      "原有本地題庫・原第769題"
    ]
  },
  {
    "id": "module3-part1-606",
    "number": 603,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "以下哪項屬SG在處理案件時的法定權限？",
    "options": [
      [
        "A",
        "批准延長扣留"
      ],
      [
        "B",
        "進行體腔檢查"
      ],
      [
        "C",
        "向裁判官申請手令"
      ],
      [
        "D",
        "分段指揮現場交通"
      ]
    ],
    "answer": "D",
    "explanation": "分段指揮屬SG權限。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第606題",
    "alsoFrom": [
      "原有本地題庫・原第705題",
      "原有本地題庫・原第770題"
    ]
  },
  {
    "id": "module3-part1-607",
    "number": 604,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據2026年《道路交通條例》修訂，駕駛時使用流動電話的定額罰款調整為？",
    "options": [
      [
        "A",
        "320元"
      ],
      [
        "B",
        "480元"
      ],
      [
        "C",
        "675元"
      ],
      [
        "D",
        "1,000元"
      ]
    ],
    "answer": "B",
    "explanation": "19項交通違例罰款劃一加價50%，原320元調整至480元。[reference:15]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第607題",
    "alsoFrom": [
      "原有本地題庫・原第706題",
      "原有本地題庫・原第771題"
    ]
  },
  {
    "id": "module3-part1-608",
    "number": 605,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "SG在處理證物時，如證物為現金，以下哪項是正確做法？",
    "options": [
      [
        "A",
        "將現金放入普通證物袋"
      ],
      [
        "B",
        "記錄金額、編號及來源，放入專用證物袋，確保證物鏈完整"
      ],
      [
        "C",
        "將現金交還嫌疑人"
      ],
      [
        "D",
        "將現金存入個人戶口"
      ]
    ],
    "answer": "B",
    "explanation": "現金證物須詳細記錄及妥善保管。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第608題",
    "alsoFrom": [
      "原有本地題庫・原第707題",
      "原有本地題庫・原第772題"
    ]
  },
  {
    "id": "module3-part1-609",
    "number": 606,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《少年犯條例》，「少年人」的年齡範圍是？",
    "options": [
      [
        "A",
        "10至13歲"
      ],
      [
        "B",
        "14至16歲"
      ],
      [
        "C",
        "14至18歲"
      ],
      [
        "D",
        "16至21歲"
      ]
    ],
    "answer": "B",
    "explanation": "《少年犯條例》中「少年人」指14至16歲。[reference:16]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第609題",
    "alsoFrom": [
      "原有本地題庫・原第708題",
      "原有本地題庫・原第773題"
    ]
  },
  {
    "id": "module3-part1-610",
    "number": 607,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據PGO，警務人員使用槍械後必須？",
    "options": [
      [
        "A",
        "不作報告"
      ],
      [
        "B",
        "即時向上級提交報告"
      ],
      [
        "C",
        "48小時內提交報告"
      ],
      [
        "D",
        "由IP決定是否報告"
      ]
    ],
    "answer": "B",
    "explanation": "PGO規定使用槍械後須即時向上級報告。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第610題",
    "alsoFrom": [
      "原有本地題庫・原第709題",
      "原有本地題庫・原第774題"
    ]
  },
  {
    "id": "module3-part1-611",
    "number": 608,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "以下哪項是SG無權作出的決定？",
    "options": [
      [
        "A",
        "口頭勸誡下屬"
      ],
      [
        "B",
        "指揮現場車輛"
      ],
      [
        "C",
        "批准下屬休假"
      ],
      [
        "D",
        "發出書面警告"
      ]
    ],
    "answer": "D",
    "explanation": "書面警告屬IP權限，SG無權發出。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第611題",
    "alsoFrom": [
      "原有本地題庫・原第710題",
      "原有本地題庫・原第775題"
    ]
  },
  {
    "id": "module3-part1-612",
    "number": 609,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《道路交通條例》2026年修訂，巴士乘客未佩戴安全帶的最高監禁刑期為？",
    "options": [
      [
        "A",
        "無監禁"
      ],
      [
        "B",
        "1個月"
      ],
      [
        "C",
        "2個月"
      ],
      [
        "D",
        "3個月"
      ]
    ],
    "answer": "D",
    "explanation": "最高監禁3個月。[reference:17]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第612題",
    "alsoFrom": [
      "原有本地題庫・原第711題",
      "原有本地題庫・原第776題"
    ]
  },
  {
    "id": "module3-part1-613",
    "number": 610,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "SG在處理案件時，發現證物記錄與實際不符。SG應如何處理？",
    "options": [
      [
        "A",
        "忽略不符"
      ],
      [
        "B",
        "即時調查原因，更正記錄，確保所有證物可追溯"
      ],
      [
        "C",
        "銷毀證物"
      ],
      [
        "D",
        "自行修改記錄"
      ]
    ],
    "answer": "B",
    "explanation": "證物記錄準確性至關重要。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第613題",
    "alsoFrom": [
      "原有本地題庫・原第712題",
      "原有本地題庫・原第777題"
    ]
  },
  {
    "id": "module3-part1-614",
    "number": 611,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《有組織及嚴重罪行條例》，洗黑錢罪行的罰款上限為？",
    "options": [
      [
        "A",
        "100萬元"
      ],
      [
        "B",
        "200萬元"
      ],
      [
        "C",
        "500萬元"
      ],
      [
        "D",
        "1,000萬元"
      ]
    ],
    "answer": "C",
    "explanation": "洗黑錢最高可判罰款500萬元。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第614題",
    "alsoFrom": [
      "原有本地題庫・原第713題",
      "原有本地題庫・原第778題"
    ]
  },
  {
    "id": "module3-part1-615",
    "number": 612,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "以下哪項是SG在無手令下拘捕時必須注意的事項？",
    "options": [
      [
        "A",
        "必須有IP在場"
      ],
      [
        "B",
        "必須有合理懷疑"
      ],
      [
        "C",
        "必須有受害人指證"
      ],
      [
        "D",
        "必須有律師在場"
      ]
    ],
    "answer": "B",
    "explanation": "無令拘捕的基礎是合理懷疑。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第615題",
    "alsoFrom": [
      "原有本地題庫・原第714題",
      "原有本地題庫・原第779題"
    ]
  },
  {
    "id": "module3-part1-616",
    "number": 613,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據2026年《維護國家安全法》實施細則修訂，警方搜查電子設備時須？",
    "options": [
      [
        "A",
        "向裁判官申請手令並獲授權"
      ],
      [
        "B",
        "只需IP授權"
      ],
      [
        "C",
        "只需合理懷疑"
      ],
      [
        "D",
        "任何情況下均可"
      ]
    ],
    "answer": "A",
    "explanation": "一般情況下須向裁判官申請手令及獲得授權。[reference:18]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第616題",
    "alsoFrom": [
      "原有本地題庫・原第715題",
      "原有本地題庫・原第780題"
    ]
  },
  {
    "id": "module3-part1-617",
    "number": 614,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《警隊條例》，SG可對下屬作出的最大紀律處分是？",
    "options": [
      [
        "A",
        "書面警告"
      ],
      [
        "B",
        "非正式口頭勸誡"
      ],
      [
        "C",
        "扣減薪金"
      ],
      [
        "D",
        "降級"
      ]
    ],
    "answer": "B",
    "explanation": "SG僅可作非正式口頭勸誡。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第617題",
    "alsoFrom": [
      "原有本地題庫・原第716題"
    ]
  },
  {
    "id": "module3-part1-618",
    "number": 615,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《道路交通條例》，「危險駕駛」的最高刑罰是？",
    "options": [
      [
        "A",
        "罰款及停牌"
      ],
      [
        "B",
        "監禁"
      ],
      [
        "C",
        "社會服務令"
      ],
      [
        "D",
        "SP警誡"
      ]
    ],
    "answer": "B",
    "explanation": "危險駕駛可判監禁。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第618題",
    "alsoFrom": [
      "原有本地題庫・原第717題"
    ]
  },
  {
    "id": "module3-part1-619",
    "number": 616,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "SG在處理案件時，發現嫌疑人為13歲兒童。根據《少年犯條例》，以下哪項是正確的？",
    "options": [
      [
        "A",
        "與成人程序相同"
      ],
      [
        "B",
        "不得判處監禁"
      ],
      [
        "C",
        "必須移交少年法庭"
      ],
      [
        "D",
        "必須拘捕"
      ]
    ],
    "answer": "B",
    "explanation": "《少年犯條例》第11條規定兒童不得被判處監禁。[reference:19]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第619題",
    "alsoFrom": [
      "原有本地題庫・原第718題"
    ]
  },
  {
    "id": "module3-part1-620",
    "number": 617,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據2026年《證據（修訂）條例草案》，傳聞證據改革的目的是？",
    "options": [
      [
        "A",
        "擴大傳聞證據的適用範圍"
      ],
      [
        "B",
        "消除普通法規則過於僵化的弊端"
      ],
      [
        "C",
        "完全禁止傳聞證據"
      ],
      [
        "D",
        "由控方決定是否接納"
      ]
    ],
    "answer": "B",
    "explanation": "目的是消除普通法規則過於僵化的弊端。[reference:20]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第620題",
    "alsoFrom": [
      "原有本地題庫・原第654題"
    ]
  },
  {
    "id": "module3-part1-622",
    "number": 618,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據2026年《道路交通條例》修訂，超速駕駛(超逾時速15公里或以下)的定額罰款調整為？",
    "options": [
      [
        "A",
        "320元"
      ],
      [
        "B",
        "400元"
      ],
      [
        "C",
        "480元"
      ],
      [
        "D",
        "675元"
      ]
    ],
    "answer": "C",
    "explanation": "超速逾15公里或以下罰款由320元調整至480元。[reference:21]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第622題",
    "alsoFrom": [
      "原有本地題庫・原第721題"
    ]
  },
  {
    "id": "module3-part1-623",
    "number": 619,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "SG在處理證物時，如證物為危險物品，以下哪項是正確做法？",
    "options": [
      [
        "A",
        "即場丟棄"
      ],
      [
        "B",
        "按危險品程序處理，通知相關部門，確保證物及人員安全"
      ],
      [
        "C",
        "自行處理"
      ],
      [
        "D",
        "將證物交還物主"
      ]
    ],
    "answer": "B",
    "explanation": "危險品證物須按特別程序處理。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第623題",
    "alsoFrom": [
      "原有本地題庫・原第722題"
    ]
  },
  {
    "id": "module3-part1-624",
    "number": 620,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《警察通例》及《程序手冊》第26-22條，性騷擾投訴不再區分？",
    "options": [
      [
        "A",
        "正式投訴與非正式投訴"
      ],
      [
        "B",
        "書面投訴與口頭投訴"
      ],
      [
        "C",
        "匿名投訴與實名投訴"
      ],
      [
        "D",
        "內部投訴與外部投訴"
      ]
    ],
    "answer": "A",
    "explanation": "2026年修訂後不再區分「正式投訴」或「非正式投訴」。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第624題",
    "alsoFrom": [
      "原有本地題庫・原第723題"
    ]
  },
  {
    "id": "module3-part1-625",
    "number": 621,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "以下哪項是SG可獨立行使的權力？",
    "options": [
      [
        "A",
        "體腔檢查"
      ],
      [
        "B",
        "路障主管"
      ],
      [
        "C",
        "延長扣留"
      ],
      [
        "D",
        "紀律調查"
      ]
    ],
    "answer": "B",
    "explanation": "SG可擔任路障主管。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第625題",
    "alsoFrom": [
      "原有本地題庫・原第659題",
      "原有本地題庫・原第724題"
    ]
  },
  {
    "id": "module3-part1-626",
    "number": 622,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《道路交通條例》，駕駛時使用流動電話的定額罰款2026年起調整至？",
    "options": [
      [
        "A",
        "320元"
      ],
      [
        "B",
        "480元"
      ],
      [
        "C",
        "675元"
      ],
      [
        "D",
        "1,000元"
      ]
    ],
    "answer": "B",
    "explanation": "19項交通違例罰款劃一加價50%。[reference:22]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第626題",
    "alsoFrom": [
      "原有本地題庫・原第660題",
      "原有本地題庫・原第725題"
    ]
  },
  {
    "id": "module3-part1-627",
    "number": 623,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "SG在處理案件時，發現證物鏈中有一環節未簽收。SG應如何處理？",
    "options": [
      [
        "A",
        "忽略未簽收"
      ],
      [
        "B",
        "即時要求補回簽收，確保證物鏈完整"
      ],
      [
        "C",
        "銷毀證物"
      ],
      [
        "D",
        "自行代簽"
      ]
    ],
    "answer": "B",
    "explanation": "證物鏈每一環節均須簽收。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第627題",
    "alsoFrom": [
      "原有本地題庫・原第726題"
    ]
  },
  {
    "id": "module3-part1-628",
    "number": 624,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《釋義及通則條例》，「可逮捕罪行」的定義包括？",
    "options": [
      [
        "A",
        "只限暴力罪行"
      ],
      [
        "B",
        "可判處超過12個月監禁的罪行"
      ],
      [
        "C",
        "所有刑事罪行"
      ],
      [
        "D",
        "只限毒品罪行"
      ]
    ],
    "answer": "B",
    "explanation": "定義為可判處超過12個月監禁或固定刑罰的罪行。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第628題",
    "alsoFrom": [
      "原有本地題庫・原第662題",
      "原有本地題庫・原第727題"
    ]
  },
  {
    "id": "module3-part1-630",
    "number": 625,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據2026年《道路交通條例》修訂，違例泊車的罰款由多少調整至多少？",
    "options": [
      [
        "A",
        "由320元調整至400元"
      ],
      [
        "B",
        "由320元調整至480元"
      ],
      [
        "C",
        "由400元調整至500元"
      ],
      [
        "D",
        "由320元調整至350元"
      ]
    ],
    "answer": "A",
    "explanation": "違例泊車罰款由320元調高至400元。[reference:23]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第630題",
    "alsoFrom": [
      "原有本地題庫・原第664題",
      "原有本地題庫・原第729題"
    ]
  },
  {
    "id": "module3-part1-631",
    "number": 626,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "SG在處理自願口供時，以下哪項是錯誤做法？",
    "options": [
      [
        "A",
        "在警誡後錄取口供"
      ],
      [
        "B",
        "確保口供自願作出"
      ],
      [
        "C",
        "在嫌疑人要求律師在場時繼續錄取口供"
      ],
      [
        "D",
        "記錄口供內容"
      ]
    ],
    "answer": "C",
    "explanation": "嫌疑人要求律師在場時應暫停。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第631題",
    "alsoFrom": [
      "原有本地題庫・原第665題",
      "原有本地題庫・原第730題"
    ]
  },
  {
    "id": "module3-part1-632",
    "number": 627,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《有組織及嚴重罪行條例》，「洗黑錢」指處理哪類財產？",
    "options": [
      [
        "A",
        "任何財產"
      ],
      [
        "B",
        "從可公訴罪行得益的財產"
      ],
      [
        "C",
        "從民事訴訟得益的財產"
      ],
      [
        "D",
        "從合法業務得益的財產"
      ]
    ],
    "answer": "B",
    "explanation": "洗黑錢指處理從可公訴罪行得益的財產。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第632題",
    "alsoFrom": [
      "原有本地題庫・原第666題",
      "原有本地題庫・原第731題"
    ]
  },
  {
    "id": "module3-part1-633",
    "number": 628,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "以下哪項是SS可行使但SG不可行使的權力？",
    "options": [
      [
        "A",
        "非正式口頭勸誡"
      ],
      [
        "B",
        "分段指揮"
      ],
      [
        "C",
        "值日行政批核權"
      ],
      [
        "D",
        "車輛指揮"
      ]
    ],
    "answer": "C",
    "explanation": "SS有較多值日行政批核權。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第633題",
    "alsoFrom": [
      "原有本地題庫・原第667題",
      "原有本地題庫・原第732題"
    ]
  },
  {
    "id": "module3-part1-634",
    "number": 629,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《警隊條例》第50條，警務人員在無手令下拘捕時，如嫌疑人反抗？",
    "options": [
      [
        "A",
        "可使用任何武力"
      ],
      [
        "B",
        "可使用合理及相稱的武力"
      ],
      [
        "C",
        "必須停止拘捕"
      ],
      [
        "D",
        "須請求支援"
      ]
    ],
    "answer": "B",
    "explanation": "武力使用須符合相稱原則。[reference:24]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第634題",
    "alsoFrom": [
      "原有本地題庫・原第668題",
      "原有本地題庫・原第733題"
    ]
  },
  {
    "id": "module3-part1-635",
    "number": 630,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據2026年《證據（修訂）條例草案》，傳聞證據可獲接納的途徑不包括？",
    "options": [
      [
        "A",
        "控辯雙方協議同意"
      ],
      [
        "B",
        "未遭反對的情況下"
      ],
      [
        "C",
        "法庭認為符合公義"
      ],
      [
        "D",
        "警方單方面決定"
      ]
    ],
    "answer": "D",
    "explanation": "警方無權單方面決定接納傳聞證據。[reference:25]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第635題",
    "alsoFrom": [
      "原有本地題庫・原第669題",
      "原有本地題庫・原第734題"
    ]
  },
  {
    "id": "module3-part1-636",
    "number": 631,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "以下哪項是SG無權行使的權力？",
    "options": [
      [
        "A",
        "非正式口頭勸誡"
      ],
      [
        "B",
        "分段指揮"
      ],
      [
        "C",
        "進行紀律調查"
      ],
      [
        "D",
        "車輛指揮"
      ]
    ],
    "answer": "C",
    "explanation": "紀律調查屬IP權限，SG無權進行。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第636題",
    "alsoFrom": [
      "原有本地題庫・原第670題",
      "原有本地題庫・原第735題"
    ]
  },
  {
    "id": "module3-part1-637",
    "number": 632,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《道路交通條例》2026年修訂，乘客在巴士上未佩戴安全帶，誰須負刑事責任？",
    "options": [
      [
        "A",
        "司機"
      ],
      [
        "B",
        "乘客"
      ],
      [
        "C",
        "巴士公司"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "乘客未佩戴安全帶構成刑事罪行。[reference:26]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第637題",
    "alsoFrom": [
      "原有本地題庫・原第671題",
      "原有本地題庫・原第736題"
    ]
  },
  {
    "id": "module3-part1-638",
    "number": 633,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "SG在處理案件時，發現證物被下屬錯誤標籤。SG應如何處理？",
    "options": [
      [
        "A",
        "責罵下屬"
      ],
      [
        "B",
        "即時更正標籤，記錄更正情況，指導正確標籤方法"
      ],
      [
        "C",
        "隱瞞事件"
      ],
      [
        "D",
        "銷毀該證物"
      ]
    ],
    "answer": "B",
    "explanation": "證物標籤準確性至關重要。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第638題",
    "alsoFrom": [
      "原有本地題庫・原第672題",
      "原有本地題庫・原第737題"
    ]
  },
  {
    "id": "module3-part1-639",
    "number": 634,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《少年犯條例》，「兒童」的年齡範圍是？",
    "options": [
      [
        "A",
        "7至9歲"
      ],
      [
        "B",
        "10至13歲"
      ],
      [
        "C",
        "10至14歲"
      ],
      [
        "D",
        "7至13歲"
      ]
    ],
    "answer": "B",
    "explanation": "《少年犯條例》中「兒童」指10至13歲。[reference:27]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第639題",
    "alsoFrom": [
      "原有本地題庫・原第673題",
      "原有本地題庫・原第738題"
    ]
  },
  {
    "id": "module3-part1-640",
    "number": 635,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據PGO，警務人員使用武力時須考慮？",
    "options": [
      [
        "A",
        "只考慮執法效果"
      ],
      [
        "B",
        "相稱性及必要性"
      ],
      [
        "C",
        "只考慮嫌疑人權利"
      ],
      [
        "D",
        "只考慮公眾安全"
      ]
    ],
    "answer": "B",
    "explanation": "武力使用須符合相稱及必要原則。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第640題",
    "alsoFrom": [
      "原有本地題庫・原第674題",
      "原有本地題庫・原第739題"
    ]
  },
  {
    "id": "module3-part1-642",
    "number": 636,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據2026年《道路交通條例》修訂，超速逾時速15公里以上的罰款調整為？",
    "options": [
      [
        "A",
        "450元"
      ],
      [
        "B",
        "675元"
      ],
      [
        "C",
        "1,000元"
      ],
      [
        "D",
        "1,500元"
      ]
    ],
    "answer": "B",
    "explanation": "超速逾15公里罰款由450元調高至675元。[reference:28]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第642題",
    "alsoFrom": [
      "原有本地題庫・原第676題",
      "原有本地題庫・原第741題"
    ]
  },
  {
    "id": "module3-part1-643",
    "number": 637,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "SG在處理案件時，發現證物袋未密封。SG應如何處理？",
    "options": [
      [
        "A",
        "忽略未密封"
      ],
      [
        "B",
        "即時重新密封並記錄，確保證物完整性"
      ],
      [
        "C",
        "丟棄證物"
      ],
      [
        "D",
        "自行處理"
      ]
    ],
    "answer": "B",
    "explanation": "證物袋須妥善密封。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第643題",
    "alsoFrom": [
      "原有本地題庫・原第677題",
      "原有本地題庫・原第742題"
    ]
  },
  {
    "id": "module3-part1-644",
    "number": 638,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《有組織及嚴重罪行條例》，洗黑錢罪行的最高刑罰是？",
    "options": [
      [
        "A",
        "罰款10萬元及監禁1年"
      ],
      [
        "B",
        "罰款500萬元及監禁14年"
      ],
      [
        "C",
        "罰款100萬元及監禁3年"
      ],
      [
        "D",
        "罰款1,000萬元及監禁10年"
      ]
    ],
    "answer": "B",
    "explanation": "洗黑錢最高可判罰款500萬元及監禁14年。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第644題",
    "alsoFrom": [
      "原有本地題庫・原第678題",
      "原有本地題庫・原第743題"
    ]
  },
  {
    "id": "module3-part1-646",
    "number": 639,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《道路交通條例》2026年修訂，違例泊車的罰款調整為？",
    "options": [
      [
        "A",
        "320元"
      ],
      [
        "B",
        "400元"
      ],
      [
        "C",
        "480元"
      ],
      [
        "D",
        "500元"
      ]
    ],
    "answer": "B",
    "explanation": "違例泊車罰款由320元調高至400元。[reference:29]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第646題",
    "alsoFrom": [
      "原有本地題庫・原第680題",
      "原有本地題庫・原第745題"
    ]
  },
  {
    "id": "module3-part1-647",
    "number": 640,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "SG在處理自願口供時，以下哪項是必須記錄的？",
    "options": [
      [
        "A",
        "口供內容及時間"
      ],
      [
        "B",
        "警誡內容"
      ],
      [
        "C",
        "以上皆是"
      ],
      [
        "D",
        "嫌疑人的衣著"
      ]
    ],
    "answer": "C",
    "explanation": "口供記錄須包括內容、時間及警誡。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第647題",
    "alsoFrom": [
      "原有本地題庫・原第681題",
      "原有本地題庫・原第746題"
    ]
  },
  {
    "id": "module3-part1-648",
    "number": 641,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《證據條例》，傳聞證據在民事法律程序中的原則是？",
    "options": [
      [
        "A",
        "一律不可接納"
      ],
      [
        "B",
        "可接納但法庭須考慮其分量"
      ],
      [
        "C",
        "與刑事程序相同"
      ],
      [
        "D",
        "由控方決定"
      ]
    ],
    "answer": "B",
    "explanation": "在民事程序中傳聞證據可接納，法庭須考慮其分量。[reference:30]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第648題",
    "alsoFrom": [
      "原有本地題庫・原第682題",
      "原有本地題庫・原第747題"
    ]
  },
  {
    "id": "module3-part1-649",
    "number": 642,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "以下哪項是SG在無手令下拘捕時須注意的？",
    "options": [
      [
        "A",
        "須有IP在場"
      ],
      [
        "B",
        "須有合理懷疑該人已犯可逮捕罪行"
      ],
      [
        "C",
        "須有受害人指證"
      ],
      [
        "D",
        "須有律師在場"
      ]
    ],
    "answer": "B",
    "explanation": "無令拘捕的基礎是合理懷疑。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第649題",
    "alsoFrom": [
      "原有本地題庫・原第683題",
      "原有本地題庫・原第748題"
    ]
  },
  {
    "id": "module3-part1-650",
    "number": 643,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據2026年《維護國家安全法》實施細則修訂，提供虛假解密資料的罰則是？",
    "options": [
      [
        "A",
        "罰款5萬元及監禁6個月"
      ],
      [
        "B",
        "罰款10萬元及監禁1年"
      ],
      [
        "C",
        "罰款50萬元及監禁3年"
      ],
      [
        "D",
        "罰款100萬元及監禁5年"
      ]
    ],
    "answer": "C",
    "explanation": "提供虛假或誤導資訊罰款50萬元及監禁3年。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第650題",
    "alsoFrom": [
      "原有本地題庫・原第684題",
      "原有本地題庫・原第749題"
    ]
  },
  {
    "id": "module3-part1-651",
    "number": 644,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《警隊條例》，SG可對下屬作出的紀律處理是？",
    "options": [
      [
        "A",
        "書面警告"
      ],
      [
        "B",
        "非正式口頭勸誡"
      ],
      [
        "C",
        "扣減薪金"
      ],
      [
        "D",
        "降級"
      ]
    ],
    "answer": "B",
    "explanation": "SG僅可作非正式口頭勸誡。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第651題",
    "alsoFrom": [
      "原有本地題庫・原第685題",
      "原有本地題庫・原第750題"
    ]
  },
  {
    "id": "module3-part1-652",
    "number": 645,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《道路交通條例》，危險駕駛引致他人死亡的最高刑罰是？",
    "options": [
      [
        "A",
        "罰款及停牌"
      ],
      [
        "B",
        "監禁"
      ],
      [
        "C",
        "社會服務令"
      ],
      [
        "D",
        "SP警誡"
      ]
    ],
    "answer": "B",
    "explanation": "危險駕駛引致死亡可判監禁。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第652題",
    "alsoFrom": [
      "原有本地題庫・原第686題",
      "原有本地題庫・原第751題"
    ]
  },
  {
    "id": "module3-part1-653",
    "number": 646,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "SG在處理案件時，發現嫌疑人為15歲少年。以下哪項程序是必須的？",
    "options": [
      [
        "A",
        "與成人程序完全相同"
      ],
      [
        "B",
        "須通知父母或監護人"
      ],
      [
        "C",
        "即時移交少年法庭"
      ],
      [
        "D",
        "不得拘捕"
      ]
    ],
    "answer": "B",
    "explanation": "《少年犯條例》要求通知父母或監護人。[reference:31]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第653題",
    "alsoFrom": [
      "原有本地題庫・原第687題",
      "原有本地題庫・原第752題"
    ]
  },
  {
    "id": "module3-part1-656",
    "number": 647,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《道路交通條例》2026年修訂，超速駕駛(超逾時速15公里或以下)的定額罰款調整為？",
    "options": [
      [
        "A",
        "320元"
      ],
      [
        "B",
        "400元"
      ],
      [
        "C",
        "480元"
      ],
      [
        "D",
        "675元"
      ]
    ],
    "answer": "C",
    "explanation": "超速逾15公里或以下罰款由320元調整至480元。[reference:33]",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第656題",
    "alsoFrom": []
  },
  {
    "id": "module3-part1-657",
    "number": 648,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "SG在處理證物時，如證物為電子設備，以下哪項是正確做法？",
    "options": [
      [
        "A",
        "即場開啟檢查"
      ],
      [
        "B",
        "放入防信號袋，記錄發現時間、地點、人員，防止資料被遠端刪改"
      ],
      [
        "C",
        "將設備關機"
      ],
      [
        "D",
        "交還物主自行處理"
      ]
    ],
    "answer": "B",
    "explanation": "數碼證物須防止資料被遠端刪改。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第657題",
    "alsoFrom": []
  },
  {
    "id": "module3-part1-658",
    "number": 649,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "根據《警察通例》及《程序手冊》第26-22條，性騷擾投訴的處理已作何修訂？",
    "options": [
      [
        "A",
        "區分正式及非正式投訴"
      ],
      [
        "B",
        "不再區分正式或非正式投訴，劃一稱為「性騷擾投訴」"
      ],
      [
        "C",
        "只處理正式投訴"
      ],
      [
        "D",
        "由SG自行裁決"
      ]
    ],
    "answer": "B",
    "explanation": "2026年修訂後不再區分「正式投訴」或「非正式投訴」。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第658題",
    "alsoFrom": []
  },
  {
    "id": "module3-part1-661",
    "number": 650,
    "chapter": "law",
    "type": "Part 1 · 模塊3",
    "stem": "SG在處理案件時，發現證物鏈中有一環節未記錄。SG應如何處理？",
    "options": [
      [
        "A",
        "忽略未記錄"
      ],
      [
        "B",
        "即時要求補回記錄，確保證物鏈完整"
      ],
      [
        "C",
        "銷毀證物"
      ],
      [
        "D",
        "自行補回記錄"
      ]
    ],
    "answer": "B",
    "explanation": "證物鏈每一環節均須記錄。",
    "reference": "使用者直接提供的模塊3 CSV – Part 1（551–665）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第661題",
    "alsoFrom": []
  },
  {
    "id": "module3-part2-688",
    "number": 651,
    "chapter": "law",
    "type": "Part 2 · 模塊3",
    "stem": "根據《警察通例》，警務人員使用槍械的其中一個條件是？",
    "options": [
      [
        "A",
        "任何拒捕情況"
      ],
      [
        "B",
        "保護任何人免受生命威脅或身體嚴重傷害"
      ],
      [
        "C",
        "所有逃跑疑犯"
      ],
      [
        "D",
        "經IP口頭批准"
      ]
    ],
    "answer": "B",
    "explanation": "PGO第29章訂明保護生命等三種情況。",
    "reference": "使用者直接提供的模塊3 CSV – Part 2（666–780）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第688題",
    "alsoFrom": [
      "原有本地題庫・原第753題"
    ]
  },
  {
    "id": "module3-part2-689",
    "number": 652,
    "chapter": "law",
    "type": "Part 2 · 模塊3",
    "stem": "以下哪項是SG在處理案件時必須注意的權限界限？",
    "options": [
      [
        "A",
        "SG可獨立進行紀律調查"
      ],
      [
        "B",
        "SG可發出書面警告"
      ],
      [
        "C",
        "SG僅可作非正式口頭勸誡，無權作出紀律裁決"
      ],
      [
        "D",
        "SG可批准體腔檢查"
      ]
    ],
    "answer": "C",
    "explanation": "SG僅可作非正式口頭勸誡，無權發書面警告、紀律裁決。",
    "reference": "使用者直接提供的模塊3 CSV – Part 2（666–780）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第689題",
    "alsoFrom": [
      "原有本地題庫・原第754題"
    ]
  },
  {
    "id": "module3-part2-690",
    "number": 653,
    "chapter": "law",
    "type": "Part 2 · 模塊3",
    "stem": "根據《道路交通條例》2026年修訂，19項違例事項的罰款調整範圍為？",
    "options": [
      [
        "A",
        "由320元至1,000元調整至480元至1,500元"
      ],
      [
        "B",
        "由320元調整至400元"
      ],
      [
        "C",
        "由450元調整至675元"
      ],
      [
        "D",
        "由320元調整至480元"
      ]
    ],
    "answer": "A",
    "explanation": "19項違例事項罰款由320元至1,000元不等調高至480元至1,500元不等。",
    "reference": "使用者直接提供的模塊3 CSV – Part 2（666–780）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第690題",
    "alsoFrom": [
      "原有本地題庫・原第755題"
    ]
  },
  {
    "id": "module3-part2-691",
    "number": 654,
    "chapter": "law",
    "type": "Part 2 · 模塊3",
    "stem": "SG在處理案件時，發現證物記錄與實際數量不符。SG應如何處理？",
    "options": [
      [
        "A",
        "忽略不符"
      ],
      [
        "B",
        "即時調查原因，更正記錄，確保所有證物可追溯"
      ],
      [
        "C",
        "銷毀證物"
      ],
      [
        "D",
        "自行修改記錄"
      ]
    ],
    "answer": "B",
    "explanation": "證物記錄準確性至關重要。",
    "reference": "使用者直接提供的模塊3 CSV – Part 2（666–780）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第691題",
    "alsoFrom": [
      "原有本地題庫・原第756題"
    ]
  },
  {
    "id": "module3-part2-692",
    "number": 655,
    "chapter": "law",
    "type": "Part 2 · 模塊3",
    "stem": "根據《有組織及嚴重罪行條例》，洗黑錢罪行的刑期最高為？",
    "options": [
      [
        "A",
        "3年"
      ],
      [
        "B",
        "7年"
      ],
      [
        "C",
        "10年"
      ],
      [
        "D",
        "14年"
      ]
    ],
    "answer": "D",
    "explanation": "洗黑錢最高可判監禁14年。",
    "reference": "使用者直接提供的模塊3 CSV – Part 2（666–780）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第692題",
    "alsoFrom": [
      "原有本地題庫・原第757題"
    ]
  },
  {
    "id": "module3-part2-693",
    "number": 656,
    "chapter": "law",
    "type": "Part 2 · 模塊3",
    "stem": "以下哪項是SG在無手令下可搜查的範圍？",
    "options": [
      [
        "A",
        "任何處所"
      ],
      [
        "B",
        "僅限於有合理懷疑涉及可逮捕罪行的人身及場所"
      ],
      [
        "C",
        "任何車輛"
      ],
      [
        "D",
        "所有公共場所"
      ]
    ],
    "answer": "B",
    "explanation": "無令搜查須基於合理懷疑及可逮捕罪行。",
    "reference": "使用者直接提供的模塊3 CSV – Part 2（666–780）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第693題",
    "alsoFrom": [
      "原有本地題庫・原第758題"
    ]
  },
  {
    "id": "module3-part2-694",
    "number": 657,
    "chapter": "law",
    "type": "Part 2 · 模塊3",
    "stem": "根據2026年《維護國家安全法》實施細則修訂，警方搜查電子設備須以什麼形式向法院申請？",
    "options": [
      [
        "A",
        "口頭申請"
      ],
      [
        "B",
        "誓章"
      ],
      [
        "C",
        "電郵申請"
      ],
      [
        "D",
        "電話申請"
      ]
    ],
    "answer": "B",
    "explanation": "須以誓章在法院申請搜查令。",
    "reference": "使用者直接提供的模塊3 CSV – Part 2（666–780）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第694題",
    "alsoFrom": [
      "原有本地題庫・原第759題"
    ]
  },
  {
    "id": "module3-part2-695",
    "number": 658,
    "chapter": "law",
    "type": "Part 2 · 模塊3",
    "stem": "根據《警隊條例》第46條，警察通例由誰制定？",
    "options": [
      [
        "A",
        "政務司司長"
      ],
      [
        "B",
        "警務處處長"
      ],
      [
        "C",
        "保安局局長"
      ],
      [
        "D",
        "律政司司長"
      ]
    ],
    "answer": "B",
    "explanation": "警察通例由警務處處長根據《警隊條例》第46條制定。",
    "reference": "使用者直接提供的模塊3 CSV – Part 2（666–780）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第695題",
    "alsoFrom": [
      "原有本地題庫・原第760題"
    ]
  },
  {
    "id": "module3-part2-696",
    "number": 659,
    "chapter": "law",
    "type": "Part 2 · 模塊3",
    "stem": "以下哪項是SS與SG在職權上的主要分別？",
    "options": [
      [
        "A",
        "SS可發書面警告"
      ],
      [
        "B",
        "SS有較多值日行政批核權"
      ],
      [
        "C",
        "SS可進行體腔檢查"
      ],
      [
        "D",
        "SS可批准延長扣留"
      ]
    ],
    "answer": "B",
    "explanation": "SS值日行政批核權較多；兩者均無紀律裁決權。",
    "reference": "使用者直接提供的模塊3 CSV – Part 2（666–780）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第696題",
    "alsoFrom": [
      "原有本地題庫・原第761題"
    ]
  },
  {
    "id": "module3-part2-697",
    "number": 660,
    "chapter": "law",
    "type": "Part 2 · 模塊3",
    "stem": "根據《道路交通條例》，「危險駕駛」的定義包括？",
    "options": [
      [
        "A",
        "超速駕駛"
      ],
      [
        "B",
        "以遠低於速度限制的速度行駛"
      ],
      [
        "C",
        "在道路上競速"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "危險駕駛涵蓋多種不當駕駛行為。",
    "reference": "使用者直接提供的模塊3 CSV – Part 2（666–780）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第697題",
    "alsoFrom": [
      "原有本地題庫・原第762題"
    ]
  },
  {
    "id": "module3-part2-698",
    "number": 661,
    "chapter": "law",
    "type": "Part 2 · 模塊3",
    "stem": "SG在處理自願口供時，如嫌疑人要求律師在場，SG應？",
    "options": [
      [
        "A",
        "拒絕要求"
      ],
      [
        "B",
        "暫停錄取口供直至律師到場"
      ],
      [
        "C",
        "繼續錄取口供"
      ],
      [
        "D",
        "將嫌疑人釋放"
      ]
    ],
    "answer": "B",
    "explanation": "嫌疑人要求律師在場時應暫停。",
    "reference": "使用者直接提供的模塊3 CSV – Part 2（666–780）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第698題",
    "alsoFrom": [
      "原有本地題庫・原第763題"
    ]
  },
  {
    "id": "module3-part2-699",
    "number": 662,
    "chapter": "law",
    "type": "Part 2 · 模塊3",
    "stem": "根據2026年《證據（修訂）條例草案》，傳聞證據可獲接納的其中一個途徑是？",
    "options": [
      [
        "A",
        "控方單方面決定接納"
      ],
      [
        "B",
        "在協議的情況下（控辯雙方同意）"
      ],
      [
        "C",
        "由警方決定"
      ],
      [
        "D",
        "由受害人決定"
      ]
    ],
    "answer": "B",
    "explanation": "草案訂明可在控辯雙方協議下接納。",
    "reference": "使用者直接提供的模塊3 CSV – Part 2（666–780）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第699題",
    "alsoFrom": [
      "原有本地題庫・原第764題"
    ]
  },
  {
    "id": "module3-part2-719",
    "number": 663,
    "chapter": "law",
    "type": "Part 2 · 模塊3",
    "stem": "根據《證據條例》，傳聞證據在刑事程序中的一般原則是？",
    "options": [
      [
        "A",
        "一律可接納"
      ],
      [
        "B",
        "原則上不可接納，除非符合特定例外"
      ],
      [
        "C",
        "只適用於刑事案件"
      ],
      [
        "D",
        "由法官自由裁量"
      ]
    ],
    "answer": "B",
    "explanation": "傳聞證據原則上不可接納。",
    "reference": "使用者直接提供的模塊3 CSV – Part 2（666–780）；僅供個人學習參考，不代表警務處官方立場。",
    "source": "原有本地題庫・原第719題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-781",
    "number": 664,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG接獲兩宗求助同時發生：一宗有人在商場內持刀徘徊，另一宗有長者在公園跌倒受傷。小隊僅有3人。SG應如何優先調配？",
    "options": [
      [
        "A",
        "全隊前往持刀案件，長者由途人協助"
      ],
      [
        "B",
        "評估風險：持刀案涉公眾安全且可能演變為暴力，優先處理，派2人前往；另1人前往長者處並請求救護車支援"
      ],
      [
        "C",
        "先處理長者，持刀案請求其他單位支援"
      ],
      [
        "D",
        "分3人各自處理，要求增援"
      ]
    ],
    "answer": "B",
    "explanation": "持刀徘徊涉即時暴力風險優先於非緊急傷病，但長者亦需人道關懷，平衡調配並求援。A忽視長者；C錯誤優先；D人手不足。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第781題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-782",
    "number": 665,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗店舖盜竊時，下屬警員未經警誡便開始向疑犯問話。SG應如何處理？",
    "options": [
      [
        "A",
        "繼續問話，事後補上警誡"
      ],
      [
        "B",
        "即時制止，重新進行警誡後才繼續錄取口供，事後指導下屬正確程序"
      ],
      [
        "C",
        "將下屬調離，自己親自問話"
      ],
      [
        "D",
        "不作處理，因已錄取內容"
      ]
    ],
    "answer": "B",
    "explanation": "口供須在警誡後錄取才具證據價值，SG須即時糾正程序錯誤。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第782題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-783",
    "number": 666,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮一宗交通意外處理時，圍觀者愈來愈多，開始阻礙救援。現場只有2名警員，救護車未到。SG應如何處理？",
    "options": [
      [
        "A",
        "先驅散群眾，再處理傷者"
      ],
      [
        "B",
        "指示一名警員設置封鎖線並呼籲群眾後退，另一名警員協助傷者，SG統籌"
      ],
      [
        "C",
        "等待增援到達才處理"
      ],
      [
        "D",
        "容許群眾圍觀，專心處理傷者"
      ]
    ],
    "answer": "B",
    "explanation": "須同時兼顧人群控制與傷者救援，有效分配有限人手。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第783題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-784",
    "number": 667,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在行動後檢討時，發現一名下屬在行動中有輕微判斷失誤，但未造成損失。SG應如何處理？",
    "options": [
      [
        "A",
        "公開批評以作警惕"
      ],
      [
        "B",
        "私下與下屬檢討失誤原因，提供改善建議，紀錄但不作懲處"
      ],
      [
        "C",
        "將失誤寫入年度評核"
      ],
      [
        "D",
        "不作處理，因無損失"
      ]
    ],
    "answer": "B",
    "explanation": "輕微失誤應以輔導及訓練方式處理，而非懲罰。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第784題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-785",
    "number": 668,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG接報一名15歲少年在公園涉嫌藏毒，到達時少年情緒激動。SG應如何處理？",
    "options": [
      [
        "A",
        "即時搜身及拘捕"
      ],
      [
        "B",
        "先安撫少年情緒，通知其父母到場，在父母陪同下進行後續程序"
      ],
      [
        "C",
        "釋放少年，不作追究"
      ],
      [
        "D",
        "將少年交予社會福利署"
      ]
    ],
    "answer": "B",
    "explanation": "少年犯須有父母或監護人在場，且須先穩定情緒。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第785題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-786",
    "number": 669,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG獲悉下屬在執勤期間向市民收取「感謝費」1000元。SG應如何處理？",
    "options": [
      [
        "A",
        "不作處理，金額不大"
      ],
      [
        "B",
        "即時制止，展開初步調查，向上級報告，按紀律程序處理"
      ],
      [
        "C",
        "私下要求歸還，警告了事"
      ],
      [
        "D",
        "收取後轉交慈善機構"
      ]
    ],
    "answer": "B",
    "explanation": "收受利益屬嚴重違紀，SG須即時制止及上報。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第786題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-787",
    "number": 670,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗行劫案現場時，一名自稱目擊者的市民主動提供關鍵線索，但要求身份保密。SG應如何處理？",
    "options": [
      [
        "A",
        "拒絕接受，因無法核實身份"
      ],
      [
        "B",
        "接受線索並記錄，解釋警方會保密處理，評估可信度後再跟進"
      ],
      [
        "C",
        "即場拘捕該市民，懷疑其參與案件"
      ],
      [
        "D",
        "公開其身份以作證人"
      ]
    ],
    "answer": "B",
    "explanation": "SG須平衡證據收集與證人保護，不應輕易拒絕或公開身份。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第787題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-788",
    "number": 671,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG帶領小隊巡邏時發現一輛車違泊阻塞消防通道，車主在旁聲稱「只停5分鐘」。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "先警告車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理，因車主在場"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻，給予機會駛離。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第788題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-789",
    "number": 672,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG處理一宗家暴案時，發現施襲者為另一紀律部隊人員。SG應如何處理？",
    "options": [
      [
        "A",
        "不予處理，以免影響部門關係"
      ],
      [
        "B",
        "按正常程序處理，同時通知其所屬部隊"
      ],
      [
        "C",
        "即時釋放施襲者"
      ],
      [
        "D",
        "將案件轉交內部調查部門"
      ]
    ],
    "answer": "B",
    "explanation": "SG須依法辦事，不受涉案人身份影響，同時知會其單位。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第789題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-790",
    "number": 673,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在罪案現場發現一名下屬在未穿反光衣的情況下在馬路旁處理證物。SG應如何處理？",
    "options": [
      [
        "A",
        "即場責罵"
      ],
      [
        "B",
        "要求下屬立即穿上反光衣，確保安全後才繼續工作"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離現場"
      ]
    ],
    "answer": "B",
    "explanation": "人員安全優先，SG須即時糾正安全疏忽。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第790題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-791",
    "number": 674,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG接獲情報指某處將有非法賽車，同時接獲一宗普通毆鬥案。小隊只有一隊人。SG應如何優先處理？",
    "options": [
      [
        "A",
        "先處理非法賽車，因涉及公眾安全"
      ],
      [
        "B",
        "先處理毆鬥，因已發生"
      ],
      [
        "C",
        "評估兩者風險：非法賽車可預先部署，毆鬥如非嚴重可先派員處理並請求增援"
      ],
      [
        "D",
        "放棄兩案，等待更多資源"
      ]
    ],
    "answer": "C",
    "explanation": "SG須風險評估，預防性行動與即時事件須平衡。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第791題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-792",
    "number": 675,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG處理一宗詐騙案時，發現涉案金額龐大且涉及跨境犯罪。SG應如何處理？",
    "options": [
      [
        "A",
        "自行調查"
      ],
      [
        "B",
        "立即報告上級並請求商業罪案調查科及國際刑警支援"
      ],
      [
        "C",
        "擱置案件"
      ],
      [
        "D",
        "要求事主自行報案"
      ]
    ],
    "answer": "B",
    "explanation": "複雜案件須請求專門部門支援，SG不應越權獨自處理。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第792題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-793",
    "number": 676,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮公眾活動時，發現一名下屬對市民態度惡劣。SG應如何處理？",
    "options": [
      [
        "A",
        "公開斥責下屬，以顯示公正"
      ],
      [
        "B",
        "即時介入並將下屬帶離前線，私下了解原因及作出勸誡"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離該區"
      ]
    ],
    "answer": "B",
    "explanation": "須即時處理不當行為，但避免公開羞辱，以維護團隊士氣。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第793題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-794",
    "number": 677,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗藏毒案時，下屬在搜身時未按程序由同性別人員進行。SG應如何處理？",
    "options": [
      [
        "A",
        "繼續搜身，因毒品重要"
      ],
      [
        "B",
        "立即制止，安排合適人員重新搜身，指導下屬正確程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "由SG親自搜身"
      ]
    ],
    "answer": "B",
    "explanation": "搜身程序須符合PGO規定，SG須即時糾正。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第794題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-795",
    "number": 678,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG接報一宗嚴重交通意外，到場後發現肇事司機企圖逃離。SG應如何處理？",
    "options": [
      [
        "A",
        "先處理傷者，放任司機逃離"
      ],
      [
        "B",
        "指示一名警員看守司機，SG親自或安排另一警員處理傷者及現場"
      ],
      [
        "C",
        "即時拘捕司機，再處理傷者"
      ],
      [
        "D",
        "鳴槍警告司機停下"
      ]
    ],
    "answer": "C",
    "explanation": "SG須同時兼顧拘捕及救援，有效分配人手。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第795題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-796",
    "number": 679,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬的筆記簿記錄不完整。SG應如何處理？",
    "options": [
      [
        "A",
        "不作處理"
      ],
      [
        "B",
        "即時指出並要求補充完整，指導正確記錄方法"
      ],
      [
        "C",
        "銷毀該筆記簿"
      ],
      [
        "D",
        "自行代為補充"
      ]
    ],
    "answer": "B",
    "explanation": "SG有責任確保紀錄完整，應指導而非代勞。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第796題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-797",
    "number": 680,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現一名可疑人士在銀行外徘徊，但無實質證據。SG應如何處理？",
    "options": [
      [
        "A",
        "即時拘捕"
      ],
      [
        "B",
        "進行監視並記錄，如有進一步可疑行為再行動"
      ],
      [
        "C",
        "驅離該人士"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "無合理懷疑不可拘捕，監視是適當做法。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第797題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-798",
    "number": 681,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG處理一宗輕微交通意外後，其中一方要求不記錄事故自行和解。SG應如何處理？",
    "options": [
      [
        "A",
        "同意不記錄"
      ],
      [
        "B",
        "按程序記錄事故，告知雙方如有需要可自行和解，但警方紀錄必須完成"
      ],
      [
        "C",
        "要求雙方簽署和解協議"
      ],
      [
        "D",
        "將車輛拖走"
      ]
    ],
    "answer": "B",
    "explanation": "交通意外須按程序記錄，保障各方權益。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第798題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-799",
    "number": 682,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG獲悉一名下屬在工作期間收到恐嚇電話。SG應如何處理？",
    "options": [
      [
        "A",
        "不作處理"
      ],
      [
        "B",
        "安撫下屬，記錄事件，評估風險，如嚴重報告上級及請求保護"
      ],
      [
        "C",
        "要求下屬更換電話號碼"
      ],
      [
        "D",
        "自行調查"
      ]
    ],
    "answer": "B",
    "explanation": "SG須處理人員安全問題，應正式評估及上報。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第799題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-800",
    "number": 683,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在行動結束後，發現一名下屬表現特別出色。SG應如何處理？",
    "options": [
      [
        "A",
        "不作處理"
      ],
      [
        "B",
        "在Debriefing中公開讚揚，並在評核報告中記錄"
      ],
      [
        "C",
        "私下給予現金獎勵"
      ],
      [
        "D",
        "推薦升職"
      ]
    ],
    "answer": "B",
    "explanation": "正面反饋有助提升士氣，應公開肯定。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第800題",
    "alsoFrom": [
      "原有本地題庫・原第809題"
    ]
  },
  {
    "id": "module4-part1-801",
    "number": 684,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時接獲電台通知，同一時間發生一宗有人企圖跳樓及一宗便利店盜竊。小隊僅3人。SG應如何處理？",
    "options": [
      [
        "A",
        "全隊前往企圖跳樓，盜竊稍後處理"
      ],
      [
        "B",
        "評估風險：企圖跳樓涉即時人命危險，優先處理，派2人前往，1人初步處理盜竊並請求增援"
      ],
      [
        "C",
        "分3人分別處理兩案"
      ],
      [
        "D",
        "先處理盜竊因較快完成"
      ]
    ],
    "answer": "B",
    "explanation": "人命安全優先，但盜竊亦需初步處理及求援。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第801題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-802",
    "number": 685,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬使用個人手機拍攝證物。SG應如何處理？",
    "options": [
      [
        "A",
        "即場讚揚記錄詳細"
      ],
      [
        "B",
        "制止並提醒必須使用官方記錄設備，個人手機不得用於記錄證物"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "要求下屬將照片發送給自己"
      ]
    ],
    "answer": "B",
    "explanation": "個人手機拍攝可能違反保密規定及證物鏈要求。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第802題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-803",
    "number": 686,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮公眾活動時，發現有下屬身體不適但仍堅持執勤。SG應如何處理？",
    "options": [
      [
        "A",
        "要求下屬繼續執勤"
      ],
      [
        "B",
        "評估下屬狀況，安排休息或替換，確保人員健康及安全"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬送院"
      ]
    ],
    "answer": "B",
    "explanation": "人員健康優先，應安排休息。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第803題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-804",
    "number": 687,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG接獲一宗可疑物品發現報告，到場後發現只是一個被遺忘的背囊。SG應如何處理？",
    "options": [
      [
        "A",
        "即時引爆"
      ],
      [
        "B",
        "按炸彈威脅程序處理，設置封鎖線，通知爆炸品處理課到場評估"
      ],
      [
        "C",
        "自行打開檢查"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "可疑物品須按既定程序處理，不可輕視。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第804題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-805",
    "number": 688,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下對市民進行截停搜查。SG應如何處理？",
    "options": [
      [
        "A",
        "即場制止並向市民道歉，事後與下屬檢討程序及法律依據"
      ],
      [
        "B",
        "不作處理"
      ],
      [
        "C",
        "公開批評下屬"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須即時糾正越權行為，維護市民權利。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第805題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-806",
    "number": 689,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現一名可疑人士在學校附近徘徊，無實質證據。SG應如何處理？",
    "options": [
      [
        "A",
        "即時拘捕"
      ],
      [
        "B",
        "進行監視並記錄，評估風險，如有進一步可疑行為再行動"
      ],
      [
        "C",
        "驅離該人士"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "無合理懷疑不可拘捕，監視是適當做法。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第806題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-807",
    "number": 690,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG處理一宗輕微交通意外，其中一方司機拒絕提供個人資料。SG應如何處理？",
    "options": [
      [
        "A",
        "同意不記錄"
      ],
      [
        "B",
        "按程序處理，解釋提供資料的法律責任，如仍拒絕則考慮檢控"
      ],
      [
        "C",
        "釋放司機"
      ],
      [
        "D",
        "將車輛拖走"
      ]
    ],
    "answer": "B",
    "explanation": "交通意外須按程序處理，拒絕提供資料可構成違法。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第807題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-808",
    "number": 691,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG獲悉一名下屬在工作期間收到死亡恐嚇。SG應如何處理？",
    "options": [
      [
        "A",
        "不作處理"
      ],
      [
        "B",
        "安撫下屬，記錄事件，評估風險，嚴重者報告上級及請求保護"
      ],
      [
        "C",
        "要求下屬自行處理"
      ],
      [
        "D",
        "自行調查"
      ]
    ],
    "answer": "B",
    "explanation": "SG須處理人員安全問題，應正式評估及上報。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第808題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-810",
    "number": 692,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬因私人情緒影響工作判斷。SG應如何處理？",
    "options": [
      [
        "A",
        "即場更換下屬"
      ],
      [
        "B",
        "將下屬帶離現場安撫，了解原因後安排適當支援或休息，必要時轉介EAP"
      ],
      [
        "C",
        "公開批評"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "SG須識別及處理下屬情緒問題，提供支援。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第810題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-811",
    "number": 693,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG接獲一宗可疑物品發現報告，到場後發現是一個被遺忘的行李箱。SG應如何處理？",
    "options": [
      [
        "A",
        "即時引爆"
      ],
      [
        "B",
        "按炸彈威脅程序處理，設置封鎖線，通知爆炸品處理課到場評估"
      ],
      [
        "C",
        "自行打開檢查"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "可疑物品須按既定程序處理。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第811題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-812",
    "number": 694,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬向嫌疑人提供了不當的法律建議。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時制止並糾正，向嫌疑人澄清正確程序，事後與下屬進行訓練檢討"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須即時糾正下屬錯誤，確保程序合法。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第812題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-813",
    "number": 695,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊處理突發事件時，發現有下屬未按指示執行戰術。SG應如何處理？",
    "options": [
      [
        "A",
        "即場更換指揮"
      ],
      [
        "B",
        "重複指示並確認下屬理解，行動後再了解原因及跟進"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "公開批評"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保指示被正確理解及執行。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第813題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-814",
    "number": 696,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG接獲一宗失蹤人口報告，報案人為失蹤者的年邁父母，失蹤者為14歲少女。SG應如何處理？",
    "options": [
      [
        "A",
        "叫報案人回家等候"
      ],
      [
        "B",
        "詳細記錄失蹤者資料，評估風險級別，按程序輸入系統及通報"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將案件轉交社會福利署"
      ]
    ],
    "answer": "B",
    "explanation": "失蹤人口案件須按程序處理及評估風險。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第814題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-815",
    "number": 697,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬對市民的投訴態度惡劣。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時介入處理市民投訴，事後與下屬檢討服務態度及溝通技巧"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離前線"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保服務質素，即時介入並輔導。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第815題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-816",
    "number": 698,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有未成年人在網吧逗留至深夜。SG應如何處理？",
    "options": [
      [
        "A",
        "即場拘捕"
      ],
      [
        "B",
        "上前了解情況，評估是否需要通知父母或社署"
      ],
      [
        "C",
        "驅離該未成年人"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "SG須關懷及評估未成年人狀況。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第816題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-817",
    "number": 699,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現證物保管紀錄有遺漏。SG應如何處理？",
    "options": [
      [
        "A",
        "自行補回紀錄"
      ],
      [
        "B",
        "即時要求負責人員補回並解釋，確保所有證物可追溯"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "銷毀該證物"
      ]
    ],
    "answer": "B",
    "explanation": "證物鏈完整性至關重要，須即時糾正。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第817題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-818",
    "number": 700,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG接獲一宗噪音投訴，到場後發現為家庭聚會，住戶態度合作。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "勸喻住戶降低音量，紀錄處理情況，如再投訴再作跟進"
      ],
      [
        "C",
        "拘捕住戶"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "輕微投訴應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第818題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-819",
    "number": 701,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬因疲勞而出現判斷失誤。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "安排下屬休息，接手處理案件，事後檢討更表安排"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將事件寫入評核"
      ]
    ],
    "answer": "B",
    "explanation": "SG須關注下屬健康及工作安排。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第819題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-820",
    "number": 702,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現一輛車內有可疑物品，車主不在現場。SG應如何處理？",
    "options": [
      [
        "A",
        "打破車窗檢查"
      ],
      [
        "B",
        "記錄車輛資料，在車旁監視並查冊，如有合理懷疑再申請手令搜查"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "拖走車輛"
      ]
    ],
    "answer": "B",
    "explanation": "SG須依法行事，不可隨意破壞財產。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第820題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-821",
    "number": 703,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄口供時遺漏了關鍵問題。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時補充提問並指導下屬正確記錄方法，事後再進行訓練"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG有責任確保口供記錄完整。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第821題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-822",
    "number": 704,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG接獲一宗高空墮物報告，到場後無人受傷但物品損毀。SG應如何處理？",
    "options": [
      [
        "A",
        "不作處理"
      ],
      [
        "B",
        "封鎖現場，記錄證據，嘗試找出源頭單位，按程序調查"
      ],
      [
        "C",
        "即時拘捕全幢大廈住戶"
      ],
      [
        "D",
        "要求管理處自行處理"
      ]
    ],
    "answer": "B",
    "explanation": "高空墮物須按程序調查。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第822題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-823",
    "number": 705,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬對少數族裔市民使用了不恰當的用語。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時制止並向市民道歉，事後與下屬檢討平等對待及溝通技巧"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保公平對待所有人。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第823題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-824",
    "number": 706,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊時，發現一名下屬的裝備不齊全。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "要求下屬立即補齊裝備，記錄事件並提醒日後注意"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離前線"
      ]
    ],
    "answer": "B",
    "explanation": "SG有責任確保下屬裝備齊全。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第824題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-825",
    "number": 707,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在未經授權下向媒體透露案情。SG應如何處理？",
    "options": [
      [
        "A",
        "即場制止並向上級報告，按程序跟進"
      ],
      [
        "B",
        "不作處理"
      ],
      [
        "C",
        "公開批評下屬"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "A",
    "explanation": "洩露案情屬嚴重違紀，須即時制止及上報。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第825題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-826",
    "number": 708,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現一名迷失長者。SG應如何處理？",
    "options": [
      [
        "A",
        "將長者帶返警署"
      ],
      [
        "B",
        "上前了解情況，安撫長者，查閱身份證明文件，嘗試聯絡家人"
      ],
      [
        "C",
        "驅離長者"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "SG須關懷及協助有需要人士。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第826題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-827",
    "number": 709,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬因個人偏見而對案件作出了不客觀的判斷。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "與下屬討論並糾正其判斷，提醒客觀執法的重要性，必要時更換處理人員"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保下屬客觀執法。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第827題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-828",
    "number": 710,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊處理突發事件時，發現現場環境比預期危險。SG應如何處理？",
    "options": [
      [
        "A",
        "繼續按原計劃執行"
      ],
      [
        "B",
        "重新評估風險，調整戰術及人手安排，必要時請求增援"
      ],
      [
        "C",
        "撤離現場"
      ],
      [
        "D",
        "等待IP指示"
      ]
    ],
    "answer": "B",
    "explanation": "SG須因應情況調整部署。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第828題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-829",
    "number": 711,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無適當授權下使用了約束工具。SG應如何處理？",
    "options": [
      [
        "A",
        "即場制止並移除約束工具，評估是否合法，事後報告及跟進"
      ],
      [
        "B",
        "不作處理"
      ],
      [
        "C",
        "公開批評下屬"
      ],
      [
        "D",
        "自行調查"
      ]
    ],
    "answer": "B",
    "explanation": "SG須即時糾正不當使用約束工具。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第829題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-830",
    "number": 712,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG接獲一宗寵物被虐報告，到場後情況屬實但輕微。SG應如何處理？",
    "options": [
      [
        "A",
        "不作處理因屬輕微"
      ],
      [
        "B",
        "記錄證據，按《防止殘酷對待動物條例》程序處理，評估是否檢控"
      ],
      [
        "C",
        "即時拘捕飼主"
      ],
      [
        "D",
        "將案件轉交愛護動物協會"
      ]
    ],
    "answer": "B",
    "explanation": "虐待動物須按法例處理。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第830題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-831",
    "number": 713,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬的警察記事冊有竄改痕跡。SG應如何處理？",
    "options": [
      [
        "A",
        "不作處理"
      ],
      [
        "B",
        "即時要求解釋，記錄事件，如懷疑不誠實則向上級報告"
      ],
      [
        "C",
        "自行修改"
      ],
      [
        "D",
        "公開批評"
      ]
    ],
    "answer": "B",
    "explanation": "記事冊竄改屬嚴重誠信問題，須嚴肅處理。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第831題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-832",
    "number": 714,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬未按時報到。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出書面警告"
      ],
      [
        "B",
        "嘗試聯絡下屬了解原因，按程序記錄，如無合理解釋再作跟進"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須先了解原因再作跟進；書面警告越權。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第832題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-833",
    "number": 715,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬對案件的法律條文理解有誤。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並解釋正確法律條文，事後安排法律知識訓練"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG有責任提升下屬法律知識。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第833題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-834",
    "number": 716,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有市民在公眾地方醉酒鬧事。SG應如何處理？",
    "options": [
      [
        "A",
        "即時拘捕"
      ],
      [
        "B",
        "上前了解情況，評估是否需要拘捕或可勸喻離去，確保公眾安全"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將醉酒者帶返警署"
      ]
    ],
    "answer": "B",
    "explanation": "SG須按情況決定處理方式。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第834題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-835",
    "number": 717,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬未按規定使用執法記錄儀。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "提醒下屬開啟記錄儀，確保執法過程有紀錄，事後再跟進"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "執法記錄儀有助保障雙方權益。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第835題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-836",
    "number": 718,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊處理大型活動時，發現人流超出預期。SG應如何處理？",
    "options": [
      [
        "A",
        "維持原有人手安排"
      ],
      [
        "B",
        "即時評估風險，調整部署並請求增援，確保公眾安全"
      ],
      [
        "C",
        "撤離現場"
      ],
      [
        "D",
        "等待IP指示"
      ]
    ],
    "answer": "B",
    "explanation": "SG須因應情況調整部署。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第836題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-837",
    "number": 719,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬因語言障礙未能與非華語市民有效溝通。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時介入協助溝通，事後安排語言訓練或建議使用翻譯服務"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保有效溝通。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第837題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-838",
    "number": 720,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG接獲一宗求助，報案人稱被跟蹤但無實質證據。SG應如何處理？",
    "options": [
      [
        "A",
        "不作處理"
      ],
      [
        "B",
        "詳細記錄，評估風險，提供安全建議，如有需要加強巡邏"
      ],
      [
        "C",
        "即時拘捕可疑人士"
      ],
      [
        "D",
        "叫報案人自行處理"
      ]
    ],
    "answer": "B",
    "explanation": "SG須認真對待每宗求助。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第838題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-839",
    "number": 721,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在未經警誡下進行了誘導性提問。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時制止並糾正提問方式，確保程序合法，事後進行訓練"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保口供程序合法。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第839題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-840",
    "number": 722,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬身體不適但堅持執勤。SG應如何處理？",
    "options": [
      [
        "A",
        "容許下屬繼續執勤"
      ],
      [
        "B",
        "評估下屬狀況，強制安排休息或求醫，確保人員健康"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬送院"
      ]
    ],
    "answer": "B",
    "explanation": "人員健康優先。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第840題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-841",
    "number": 723,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現證物標籤資料有誤。SG應如何處理？",
    "options": [
      [
        "A",
        "自行修改"
      ],
      [
        "B",
        "即時要求負責人員更正並確認，確保證物資料準確"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "銷毀該證物"
      ]
    ],
    "answer": "B",
    "explanation": "證物資料準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第841題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-842",
    "number": 724,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在禁止停車區域上落客。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻司機盡快駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "輕微違規應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第842題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-843",
    "number": 725,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬對案件存在嚴重的確認偏誤。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "與下屬討論並引導其客觀分析證據，確保調查方向正確"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保調查客觀。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第843題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-844",
    "number": 726,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊處理突發事件時，發現有下屬未按安全程序執行。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並確保安全程序被遵守，行動後再作訓練檢討"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "人員安全優先。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第844題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-845",
    "number": 727,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拖延了處理時間。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "了解原因，督促加快處理，必要時接手處理，事後跟進"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保案件及時處理。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第845題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-846",
    "number": 728,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有市民在禁煙區吸煙。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出定額罰款通知書"
      ],
      [
        "B",
        "上前勸喻並提醒禁煙規定，如不遵從才發出罰款通知書"
      ],
      [
        "C",
        "即時拘捕"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "SG應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第846題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-847",
    "number": 729,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中遺漏了重要事實。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求補充並確保記錄準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG有責任確保記錄完整準確。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第847題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-848",
    "number": 730,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬未經批准擅自離崗。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出書面警告"
      ],
      [
        "B",
        "了解原因，按程序記錄，如無合理解釋再作跟進"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須先了解原因；書面警告越權。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第848題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-849",
    "number": 731,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬對市民的投訴處理不當。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時介入處理，事後與下屬檢討投訴處理技巧及程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保投訴處理得當。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第849題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-850",
    "number": 732,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有店舖懷疑售賣侵權物品。SG應如何處理？",
    "options": [
      [
        "A",
        "即時搜查店舖"
      ],
      [
        "B",
        "記錄觀察，如有合理懷疑則按程序申請手令或報告上級"
      ],
      [
        "C",
        "即時拘捕店主"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "SG須依法行事，不可隨意搜查。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第850題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-851",
    "number": 733,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無適當理由下使用了較高級別的武力。SG應如何處理？",
    "options": [
      [
        "A",
        "即場制止並評估是否合法，事後報告及跟進"
      ],
      [
        "B",
        "不作處理"
      ],
      [
        "C",
        "公開批評下屬"
      ],
      [
        "D",
        "自行調查"
      ]
    ],
    "answer": "B",
    "explanation": "SG須即時糾正不當武力使用。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第851題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-852",
    "number": 734,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮公眾活動時，發現有下屬與市民發生口角。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責下屬"
      ],
      [
        "B",
        "即時介入分開雙方，將下屬帶離現場了解，確保專業形象"
      ],
      [
        "C",
        "支持下屬繼續爭執"
      ],
      [
        "D",
        "將市民驅離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須即時處理及維護專業形象。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第852題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-853",
    "number": 735,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用不恰當的術語。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並指導正確用語，確保記錄專業準確"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG有責任確保記錄專業。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第853題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-854",
    "number": 736,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在雙黃線停泊。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第854題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-855",
    "number": 737,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬對案件的嚴重性評估不足。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "與下屬討論並重新評估案件，確保採取適當級別的行動"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保案件評估準確。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第855題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-856",
    "number": 738,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬未按規定使用安全設備。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時提醒並確保正確使用，事後進行安全訓練"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "人員安全優先。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第856題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-857",
    "number": 739,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無適當授權下進行了搜查。SG應如何處理？",
    "options": [
      [
        "A",
        "即場制止並評估是否合法，事後報告及跟進"
      ],
      [
        "B",
        "不作處理"
      ],
      [
        "C",
        "公開批評下屬"
      ],
      [
        "D",
        "自行調查"
      ]
    ],
    "answer": "B",
    "explanation": "SG須即時糾正越權行為。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第857題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-858",
    "number": 740,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有市民在公眾地方行為不檢。SG應如何處理？",
    "options": [
      [
        "A",
        "即時拘捕"
      ],
      [
        "B",
        "上前了解情況，評估是否需要拘捕或可警告處理"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將市民帶返警署"
      ]
    ],
    "answer": "B",
    "explanation": "SG須按情況決定處理方式。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第858題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-859",
    "number": 741,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用不準確的時間。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保時間準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第859題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-860",
    "number": 742,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊處理突發事件時，發現有下屬猶豫不決。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "給予明確指示並鼓勵果斷執行，行動後再作訓練"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須提升下屬執行力。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第860題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-861",
    "number": 743,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下延誤了證物送檢。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "了解原因，督促即時送檢，確保證物及時處理"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "證物及時處理對案件重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第861題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-862",
    "number": 744,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有店舖違反營業規定。SG應如何處理？",
    "options": [
      [
        "A",
        "即時拘捕店主"
      ],
      [
        "B",
        "記錄違規情況，按程序轉交相關部門跟進"
      ],
      [
        "C",
        "即時搜查店舖"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "SG須按程序轉交適當部門。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第862題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-863",
    "number": 745,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了主觀判斷而非客觀事實。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並指導客觀記錄方法，確保記錄專業"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG有責任確保記錄客觀。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第863題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-864",
    "number": 746,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬對指令理解有誤。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "重複並澄清指令，確保下屬正確理解後才執行"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保指令被正確理解。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第864題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-865",
    "number": 747,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無適當理由下對市民使用了約束工具。SG應如何處理？",
    "options": [
      [
        "A",
        "即場制止並移除約束工具，評估是否合法，事後報告及跟進"
      ],
      [
        "B",
        "不作處理"
      ],
      [
        "C",
        "公開批評下屬"
      ],
      [
        "D",
        "自行調查"
      ]
    ],
    "answer": "B",
    "explanation": "SG須即時糾正不當使用約束工具。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第865題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-866",
    "number": 748,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在行人過路處停泊。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第866題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-867",
    "number": 749,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中遺漏了關鍵證人資料。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求補充並確保資料完整，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG有責任確保記錄完整。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第867題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-868",
    "number": 750,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬在執勤期間使用個人手機。SG應如何處理？",
    "options": [
      [
        "A",
        "即時沒收手機"
      ],
      [
        "B",
        "提醒執勤紀律，如非緊急情況應避免使用"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG可作口頭提醒。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第868題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-869",
    "number": 751,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬對案件的法律程序不熟悉。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時指導正確程序，事後安排法律知識訓練"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG有責任提升下屬專業知識。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第869題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-870",
    "number": 752,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有市民在公眾地方派發未經批准的宣傳品。SG應如何處理？",
    "options": [
      [
        "A",
        "即時拘捕"
      ],
      [
        "B",
        "上前了解，如有違法則按程序處理，如僅屬輕微則勸喻停止"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "沒收宣傳品"
      ]
    ],
    "answer": "B",
    "explanation": "SG須按實際情況處理。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第870題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-871",
    "number": 753,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不恰當的簡稱。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並指導使用標準術語，確保記錄專業"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG有責任確保記錄專業。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第871題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-872",
    "number": 754,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮公眾活動時，發現有下屬與同事發生爭執。SG應如何處理？",
    "options": [
      [
        "A",
        "公開調解"
      ],
      [
        "B",
        "將雙方分開，分別了解原因，進行調解，必要時報告上級"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將雙方調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須處理團隊內部矛盾。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第872題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-873",
    "number": 755,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕受理市民報案。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並受理報案，事後與下屬檢討受理準則"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民報案被受理。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第873題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-874",
    "number": 756,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在消防通道停泊。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第874題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-875",
    "number": 757,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中沒有簽署。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求簽署並提醒簽署的重要性，確保記錄有效"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "簽署確認記錄有效性。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第875題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-876",
    "number": 758,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬未經批准使用單位資源。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出書面警告"
      ],
      [
        "B",
        "了解原因，提醒資源使用規定，如有需要則按程序跟進"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須先了解；書面警告越權。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第876題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-877",
    "number": 759,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬對證據的詮釋有偏差。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "與下屬討論並引導正確詮釋證據，確保調查客觀"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保證據詮釋客觀。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第877題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-878",
    "number": 760,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有市民在公眾地方販賣未經許可的物品。SG應如何處理？",
    "options": [
      [
        "A",
        "即時拘捕"
      ],
      [
        "B",
        "上前了解，如有違法則按程序處理，如僅屬輕微則轉交適當部門"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "沒收物品"
      ]
    ],
    "answer": "B",
    "explanation": "SG須按實際情況處理。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第878題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-879",
    "number": 761,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的地點描述。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保地點準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第879題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-880",
    "number": 762,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊處理突發事件時，發現有下屬出現壓力反應。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "安排短暫休息，提供支援，必要時轉介EAP"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須關注下屬心理健康。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第880題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-881",
    "number": 763,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無適當理由下延誤了案件處理。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "了解原因，督促加快處理，必要時接手，事後跟進"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保案件及時處理。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第881題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-882",
    "number": 764,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在單黃線停泊（非限制時段）。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "確認是否在限制時段內，如在時段外則不需處理"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "警告車主駛離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確認違規事實。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第882題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-883",
    "number": 765,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中遺漏了案件編號。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求補充並確保記錄完整，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "案件編號是記錄的重要部分。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第883題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-884",
    "number": 766,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬對新程序不熟悉。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時指導並安排訓練，確保下屬掌握新程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG有責任提升下屬能力。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第884題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-885",
    "number": 767,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向市民提供協助。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供協助，事後與下屬檢討服務態度"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民獲得協助。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第885題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-886",
    "number": 768,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在黃格內停泊。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第886題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-887",
    "number": 769,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不當的語氣。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並指導專業語氣，確保記錄專業"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG有責任確保記錄專業。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第887題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-888",
    "number": 770,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在指揮小隊處理大型活動時，發現有下屬擅離職守。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出書面警告"
      ],
      [
        "B",
        "了解原因，按程序記錄，如無合理解釋再作跟進"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須先了解原因；書面警告越權。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第888題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-889",
    "number": 771,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無適當理由下對市民進行了不必要的搜查。SG應如何處理？",
    "options": [
      [
        "A",
        "即場制止並向市民道歉，事後與下屬檢討程序及法律依據"
      ],
      [
        "B",
        "不作處理"
      ],
      [
        "C",
        "公開批評下屬"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須即時糾正越權行為。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第889題",
    "alsoFrom": []
  },
  {
    "id": "module4-part1-890",
    "number": 772,
    "chapter": "supervision",
    "type": "Part 1 · 模塊4",
    "stem": "SG在巡邏時發現有市民在公眾地方大聲喧嘩。SG應如何處理？",
    "options": [
      [
        "A",
        "即時拘捕"
      ],
      [
        "B",
        "上前勸喻降低聲量，如不遵從再按程序處理"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將市民帶返警署"
      ]
    ],
    "answer": "B",
    "explanation": "輕微滋擾應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第890題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-891",
    "number": 773,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的日期。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保日期準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第891題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-892",
    "number": 774,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬對指令消極對待。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "了解原因，重申指令重要性，必要時調整溝通方式"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保指令被有效執行。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第892題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-893",
    "number": 775,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕記錄市民的投訴。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並記錄投訴，事後與下屬檢討投訴處理程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保投訴被記錄。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第893題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-894",
    "number": 776,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在禁止停車區域停泊但車內有人。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻司機駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第894題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-895",
    "number": 777,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中沒有註明時間。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求補充並確保時間準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "時間是記錄的重要部分。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第895題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-896",
    "number": 778,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮公眾活動時，發現有下屬對市民使用不禮貌用語。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時介入並向市民道歉，事後與下屬檢討專業態度"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須維護專業形象。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第896題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-897",
    "number": 779,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無適當理由下對案件作出了過早的結論。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "與下屬討論並引導其客觀分析證據，確保調查全面"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保調查客觀全面。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第897題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-898",
    "number": 780,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG接獲電台通知，同一時間有兩宗案件：一宗便利店盜竊及一宗的士與私家車相撞有人受傷。小隊只有4人。SG應如何處理？",
    "options": [
      [
        "A",
        "全隊前往交通意外，盜竊案稍後處理"
      ],
      [
        "B",
        "評估風險：交通意外有人命傷亡優先，派3人處理，1人初步處理盜竊案並請求增援"
      ],
      [
        "C",
        "分2人各處理一宗"
      ],
      [
        "D",
        "先處理盜竊案因較快完成"
      ]
    ],
    "answer": "B",
    "explanation": "人命安全優先於財產案件。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第898題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-899",
    "number": 781,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案金額。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保金額準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第899題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-900",
    "number": 782,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬在執勤期間進食。SG應如何處理？",
    "options": [
      [
        "A",
        "即時沒收食物"
      ],
      [
        "B",
        "提醒執勤紀律，如非緊急情況應避免進食"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG可作口頭提醒。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第900題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-901",
    "number": 783,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向受害人提供案件編號。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供案件編號，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保受害人獲得應有服務。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第901題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-902",
    "number": 784,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在巴士站停泊。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第902題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-903",
    "number": 785,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不恰當的標點符號影響含義。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並指導清晰準確的記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄清晰準確至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第903題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-904",
    "number": 786,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊處理突發事件時，發現有下屬未按戰術要求佩戴頭盔。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時提醒並要求佩戴，確保人員安全"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "人員安全優先。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第904題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-905",
    "number": 787,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無適當理由下拒絕向受害者提供援助。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供援助，事後與下屬檢討服務態度"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保受害者獲得援助。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第905題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-906",
    "number": 788,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在電車軌上停泊。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第906題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-907",
    "number": 789,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的證物描述。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保描述準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "證物描述準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第907題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-908",
    "number": 790,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬未經批准使用手提雷達測速儀。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出書面警告"
      ],
      [
        "B",
        "了解原因，提醒設備使用規定，如有需要則按程序跟進"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須先了解；書面警告越權。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第908題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-909",
    "number": 791,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向市民解釋執法依據。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並解釋，事後與下屬檢討溝通技巧"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民獲得適當解釋。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第909題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-910",
    "number": 792,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在單車徑上停泊。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第910題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-911",
    "number": 793,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案人數。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保人數準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第911題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-912",
    "number": 794,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮公眾活動時，發現有下屬對市民的查詢表現不耐煩。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時介入處理查詢，事後與下屬檢討服務態度"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保服務質素。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第912題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-913",
    "number": 795,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向受害人提供協助熱線資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保受害人獲得適當支援。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第913題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-914",
    "number": 796,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在的士站停泊（非的士）。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第914題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-915",
    "number": 797,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案日期。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保日期準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第915題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-916",
    "number": 798,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬在執勤期間閱讀私人書籍。SG應如何處理？",
    "options": [
      [
        "A",
        "即時沒收書籍"
      ],
      [
        "B",
        "提醒執勤紀律及專注力要求，如非休息時間應避免閱讀"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG可作口頭提醒。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第916題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-917",
    "number": 799,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向市民提供報案編號。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供編號，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民獲得應有服務。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第917題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-918",
    "number": 800,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在緊急車輛通道停泊。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第918題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-919",
    "number": 801,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案地點。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保地點準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第919題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-920",
    "number": 802,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊處理突發事件時，發現有下屬未按指令攜帶所需裝備。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時提醒並確保裝備齊全，行動後再作跟進"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG有責任確保下屬裝備齊全。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第920題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-921",
    "number": 803,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向受害人提供警方聯絡方式。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供聯絡方式，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保受害人獲得適當聯絡渠道。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第921題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-922",
    "number": 804,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在行人專用區行駛。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前截停司機，確認情況，按程序檢控"
      ],
      [
        "C",
        "即時拘捕司機"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "行人專用區行駛屬交通違例，須按程序處理。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第922題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-923",
    "number": 805,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案車輛資料。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保資料準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第923題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-924",
    "number": 806,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬在執勤期間使用擴音器作非公務用途。SG應如何處理？",
    "options": [
      [
        "A",
        "即時沒收擴音器"
      ],
      [
        "B",
        "提醒裝備使用規定及執勤紀律，如非公務應避免使用"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG可作口頭提醒。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第924題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-925",
    "number": 807,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向市民提供服務承諾資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民獲得應有資訊。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第925題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-926",
    "number": 808,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在限制區停泊。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第926題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-927",
    "number": 809,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案財物價值。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保價值準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第927題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-928",
    "number": 810,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮公眾活動時，發現有下屬對市民的投訴表現漠不關心。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時介入處理投訴，事後與下屬檢討服務態度"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保服務質素。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第928題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-929",
    "number": 811,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向受害人提供案件進度查詢方式。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供查詢方式，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保受害人獲得適當服務。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第929題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-930",
    "number": 812,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在禁區停泊。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第930題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-931",
    "number": 813,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案傷勢描述。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保描述準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第931題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-932",
    "number": 814,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬在執勤期間使用公務車輛接載未經授權人士。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出書面警告"
      ],
      [
        "B",
        "了解原因，提醒車輛使用規定，如有需要則按程序跟進"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須先了解；書面警告越權。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第932題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-933",
    "number": 815,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向受害人提供支援服務資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保受害人獲得適當支援。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第933題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-934",
    "number": 816,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在違例泊車區域停泊但車主在附近。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車主在場應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第934題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-935",
    "number": 817,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案工具描述。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保描述準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第935題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-936",
    "number": 818,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊處理突發事件時，發現有下屬未按程序使用無線電通訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提醒正確通訊程序，行動後再作訓練"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保通訊程序正確。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第936題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-937",
    "number": 819,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向市民提供報案進度查詢。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供查詢方式，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民獲得應有服務。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第937題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-938",
    "number": 820,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在違例泊車區域停泊但車內有乘客。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻司機駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第938題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-939",
    "number": 821,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案毒品種類。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保種類準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第939題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-940",
    "number": 822,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬在執勤期間使用未經授權的應用程式。SG應如何處理？",
    "options": [
      [
        "A",
        "即時沒收設備"
      ],
      [
        "B",
        "提醒資訊安全規定，要求移除未授權應用程式，記錄跟進"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "資訊安全管理是SG職責。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第940題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-941",
    "number": 823,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向受害人提供保護措施建議。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供建議，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保受害人獲得適當保護建議。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第941題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-942",
    "number": 824,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在禁區停泊但車主聲稱「只停一分鐘」。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "勸喻車主駛離，解釋禁區停泊規定，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第942題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-943",
    "number": 825,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案關係人描述。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保描述準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第943題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-944",
    "number": 826,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮公眾活動時，發現有下屬在執勤期間使用粗言穢語。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時制止並提醒專業用語，事後與下屬檢討專業態度"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須維護專業形象。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第944題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-945",
    "number": 827,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向市民提供法律權益資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民獲得應有權益資訊。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第945題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-946",
    "number": 828,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在違例泊車區域停泊但車主在車內睡覺。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "敲窗叫醒車主，勸喻駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第946題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-947",
    "number": 829,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案時間順序。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保時間順序準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第947題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-948",
    "number": 830,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬在執勤期間使用擴音器引起騷擾。SG應如何處理？",
    "options": [
      [
        "A",
        "即時沒收擴音器"
      ],
      [
        "B",
        "提醒裝備使用規定及執勤紀律，確保不影響公眾"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG可作口頭提醒。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第948題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-949",
    "number": 831,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向受害人提供後續跟進資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保受害人獲得適當跟進。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第949題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-950",
    "number": 832,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在限制區停泊但車主在附近。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "上前勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車主在場應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第950題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-951",
    "number": 833,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案物品數量。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保數量準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第951題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-952",
    "number": 834,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊處理突發事件時，發現有下屬未按程序使用滅火設備。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提醒正確使用程序，行動後再作訓練"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保安全程序正確。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第952題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-953",
    "number": 835,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向市民提供投訴渠道資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民獲得適當投訴渠道。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第953題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-954",
    "number": 836,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在違例泊車區域停泊但車主在車內閱讀。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "敲窗勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第954題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-955",
    "number": 837,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案車輛型號。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保型號準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第955題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-956",
    "number": 838,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬在執勤期間使用未經授權的通訊設備。SG應如何處理？",
    "options": [
      [
        "A",
        "即時沒收設備"
      ],
      [
        "B",
        "提醒通訊設備使用規定，要求使用授權設備，記錄跟進"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "通訊安全管理是SG職責。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第956題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-957",
    "number": 839,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向受害人提供案件參考編號。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供編號，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保受害人獲得應有服務。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第957題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-958",
    "number": 840,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在禁區停泊但車主聲稱「即走」。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "勸喻車主立即駛離，解釋禁區停泊規定，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "違泊處理應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第958題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-959",
    "number": 841,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案藥物品種。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保品種準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第959題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-960",
    "number": 842,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮公眾活動時，發現有下屬對市民的查詢提供錯誤資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時介入糾正並提供正確資訊，事後與下屬檢討服務質素"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保服務質素。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第960題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-961",
    "number": 843,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向市民提供服務標準資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民獲得應有服務標準資訊。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第961題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-962",
    "number": 844,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在違例泊車區域停泊但車主在車內用餐。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "敲窗勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第962題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-963",
    "number": 845,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案行為描述。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保描述準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第963題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-964",
    "number": 846,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬在執勤期間使用單位資源進行個人進修。SG應如何處理？",
    "options": [
      [
        "A",
        "容許因提升能力"
      ],
      [
        "B",
        "提醒資源使用規定，私人進修應在非執勤時間進行"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "即時發出書面警告"
      ]
    ],
    "answer": "B",
    "explanation": "SG可作口頭提醒；書面警告越權。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第964題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-965",
    "number": 847,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向受害人提供相關法例條文資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保受害人獲得適當法例資訊。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第965題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-966",
    "number": 848,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在限制區停泊但車主在車內等候。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "敲窗勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第966題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-967",
    "number": 849,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案武器描述。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保描述準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第967題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-968",
    "number": 850,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊處理突發事件時，發現有下屬未按程序使用急救設備。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提醒正確使用程序，行動後再作訓練"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保急救程序正確。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第968題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-969",
    "number": 851,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向市民提供警方服務承諾資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民獲得應有服務承諾資訊。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第969題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-970",
    "number": 852,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在違例泊車區域停泊但車主在車內工作。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "敲窗勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第970題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-971",
    "number": 853,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案衣物描述。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保描述準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第971題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-972",
    "number": 854,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮公眾活動時，發現有下屬對市民的投訴表現不專業。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時介入處理投訴，事後與下屬檢討服務態度及專業操守"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保服務質素。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第972題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-973",
    "number": 855,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向受害人提供案件進度更新。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供更新，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保受害人獲得適當案件進度資訊。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第973題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-974",
    "number": 856,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在禁區停泊但車主在車內。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "敲窗勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第974題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-975",
    "number": 857,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案車輛顏色。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保顏色準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第975題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-976",
    "number": 858,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬在執勤期間使用單位資源進行私人通訊。SG應如何處理？",
    "options": [
      [
        "A",
        "容許因緊急情況"
      ],
      [
        "B",
        "提醒資源使用規定，私人通訊應盡量避免使用單位資源"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "即時發出書面警告"
      ]
    ],
    "answer": "B",
    "explanation": "SG可作口頭提醒；書面警告越權。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第976題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-977",
    "number": 859,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向市民提供報案證明。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供證明，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民獲得應有報案證明。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第977題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-978",
    "number": 860,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在限制區停泊但車主在車內休息。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "敲窗勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第978題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-979",
    "number": 861,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案傷者人數。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保人數準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第979題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-980",
    "number": 862,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊處理突發事件時，發現有下屬未按程序使用通訊代碼。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提醒正確通訊代碼使用，行動後再作訓練"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保通訊程序正確。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第980題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-981",
    "number": 863,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向市民提供警方熱線資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民獲得應有熱線資訊。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第981題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-982",
    "number": 864,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在違例泊車區域停泊但車主在車內打電話。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "敲窗勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第982題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-983",
    "number": 865,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案車輛車牌。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保車牌準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第983題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-984",
    "number": 866,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬在執勤期間使用單位資源進行個人網上購物。SG應如何處理？",
    "options": [
      [
        "A",
        "容許因方便"
      ],
      [
        "B",
        "提醒資源使用規定，私人活動不應使用單位資源"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "即時發出書面警告"
      ]
    ],
    "answer": "B",
    "explanation": "SG可作口頭提醒；書面警告越權。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第984題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-985",
    "number": 867,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向受害人提供證人支援資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保受害人獲得適當證人支援。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第985題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-986",
    "number": 868,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在禁區停泊但車主在車內等待。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "敲窗勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第986題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-987",
    "number": 869,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案地址。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保地址準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第987題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-988",
    "number": 870,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮公眾活動時，發現有下屬對市民的查詢表現不禮貌。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時介入處理查詢並道歉，事後與下屬檢討服務態度"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保服務質素及專業形象。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第988題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-989",
    "number": 871,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向市民提供案件處理時間資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民獲得應有服務時間資訊。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第989題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-990",
    "number": 872,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在限制區停泊但車主在車內。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "敲窗勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第990題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-991",
    "number": 873,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案物品特徵。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保特徵準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第991題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-992",
    "number": 874,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬在執勤期間使用單位資源進行私人社交媒體活動。SG應如何處理？",
    "options": [
      [
        "A",
        "容許因放鬆心情"
      ],
      [
        "B",
        "提醒資源使用規定，私人活動不應使用單位資源"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "即時發出書面警告"
      ]
    ],
    "answer": "B",
    "explanation": "SG可作口頭提醒；書面警告越權。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第992題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-993",
    "number": 875,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向受害人提供保護令申請資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保受害人獲得適當保護令資訊。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第993題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-994",
    "number": 876,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在違例泊車區域停泊但車主在車內。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "敲窗勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第994題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-995",
    "number": 877,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案嫌疑人特徵。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保特徵準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第995題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-996",
    "number": 878,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊處理突發事件時，發現有下屬未按程序使用警示設備。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提醒正確使用程序，行動後再作訓練"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保安全程序正確。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第996題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-997",
    "number": 879,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在無合理理由下拒絕向市民提供法律援助資訊。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時糾正並提供資訊，事後與下屬檢討服務程序"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "SG須確保市民獲得應有法律援助資訊。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第997題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-998",
    "number": 880,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在巡邏時發現有車輛在禁區停泊但車主在車內看手機。SG應如何處理？",
    "options": [
      [
        "A",
        "即時發出告票"
      ],
      [
        "B",
        "敲窗勸喻車主駛離，如不遵從才發出告票"
      ],
      [
        "C",
        "即時拖車"
      ],
      [
        "D",
        "不作處理"
      ]
    ],
    "answer": "B",
    "explanation": "車內有人應先勸喻。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第998題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-999",
    "number": 881,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在處理一宗案件時，發現下屬在記錄中使用了不準確的涉案聯絡方式。SG應如何處理？",
    "options": [
      [
        "A",
        "即場斥責"
      ],
      [
        "B",
        "即時要求更正並確保聯絡方式準確，指導正確記錄方法"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "將下屬調離"
      ]
    ],
    "answer": "B",
    "explanation": "記錄準確性至關重要。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第999題",
    "alsoFrom": []
  },
  {
    "id": "module4-part2-1000",
    "number": 882,
    "chapter": "supervision",
    "type": "Part 2 · 模塊4",
    "stem": "SG在指揮小隊時，發現有下屬在執勤期間使用單位資源進行私人通話。SG應如何處理？",
    "options": [
      [
        "A",
        "容許因緊急"
      ],
      [
        "B",
        "提醒資源使用規定，私人通話應避免使用單位資源"
      ],
      [
        "C",
        "不作處理"
      ],
      [
        "D",
        "即時發出書面警告"
      ]
    ],
    "answer": "B",
    "explanation": "SG可作口頭提醒；書面警告越權。",
    "reference": "待核實追溯：題幹所列法例／PGO／程序名稱；原始來源為使用者提供的模塊4 CSV，實際處理以現行生效版本及授權為準。",
    "source": "原有本地題庫・原第1000題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-001",
    "number": 883,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，在可行情況下，警務人員在接見16歲以下的兒童及青少年時：",
    "options": [
      [
        "A",
        "不論他/她涉嫌犯罪與否，均應盡量安排其父母或監護人在場"
      ],
      [
        "B",
        "如他/她涉嫌犯罪，才須盡量安排其父母或監護人在場"
      ],
      [
        "C",
        "如他/她涉嫌犯罪，才須一位年滿18歲及與他/她性別相同的人陪同"
      ],
      [
        "D",
        "無須任何人陪同"
      ]
    ],
    "answer": "A",
    "explanation": "依2007原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第1題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-002",
    "number": 884,
    "chapter": "ops",
    "type": "單選題",
    "stem": "警務人員在執行職務時接獲涉及其本人的投訴，根據《警察通例》，他應該：",
    "options": [
      [
        "A",
        "在任何情況下，警務人員須使用電話(不應使用無線電巡邏通訊器)，向所屬的分區控制台報告投訴，由控制台主管採取適當行動"
      ],
      [
        "B",
        "盡快把投訴通知其直屬上司及告知投訴人可致電投訴警察課或親身前往任何警署作出投訴"
      ],
      [
        "C",
        "警務人員無須立即採取行動，只須在返回警署後，向值日官報告有關情況"
      ],
      [
        "D",
        "告知投訴人會將其投訴記錄在案，稍後會通知他警方所採取的行動，以及在仍有疑問時，應向投訴警察課提出"
      ]
    ],
    "answer": "B",
    "explanation": "依2007原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第2題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-003",
    "number": 885,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下兩人有否干犯「摧毀或損壞財產」罪： (i) 同居情侶因感情問題在住所中發生爭吵，其中一人把飼養了多年的狗隻從單位內掟出，使牠倒斃於大廈平台。 (ii) 17歲的電器學徒因經常遲到被管工責備，他乘人不覺時，刻意地拆去工廠一台生產機器的主要零件並扔掉，導致工廠的生產停頓。",
    "options": [
      [
        "A",
        "只有(i)干犯"
      ],
      [
        "B",
        "只有(ii)干犯"
      ],
      [
        "C",
        "兩人都干犯"
      ],
      [
        "D",
        "兩人都沒有干犯"
      ]
    ],
    "answer": "C",
    "explanation": "依2007原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第3題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-004",
    "number": 886,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《程序手冊》所載，「利益」的定義包括： (i) 獲准免遭採取紀律上的行動或程序。 (ii) 行使或不行使任何權利、權力或職責。 (iii) 貸款。 (iv) 受僱工作或合約。",
    "options": [
      [
        "A",
        "i、ii、iii"
      ],
      [
        "B",
        "i、ii、iv"
      ],
      [
        "C",
        "ii、iii、iv"
      ],
      [
        "D",
        "以上所有都包括在內"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第4題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-005",
    "number": 887,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名失婚婦人，因暗戀其同事被拒，於是取出一支預先藏在手提袋中的木棒襲擊他的雙腳，致使他腳骨折斷，屬干犯了：",
    "options": [
      [
        "A",
        "「誤殺」罪"
      ],
      [
        "B",
        "「意圖造成身體嚴重傷害而傷人」罪"
      ],
      [
        "C",
        "「傷人或對他人身體加以嚴重傷害」罪"
      ],
      [
        "D",
        "「襲擊致造成身體傷害」罪"
      ]
    ],
    "answer": "B",
    "explanation": "依2007原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第5題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-006",
    "number": 888,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名女店員向一名遊客兜售一隻手錶，訛稱該錶是以真金製造的。該遊客明知她所說的是謊言，但因甚喜歡該手錶的獨特設計及被女店員的美貌所吸引，最終購買了該手錶。在此情況下，該女店員有否干犯以下罪行：",
    "options": [
      [
        "A",
        "「盜竊罪」"
      ],
      [
        "B",
        "「以欺騙手段取得金錢利益」罪"
      ],
      [
        "C",
        "「以欺騙手段取得財產」罪"
      ],
      [
        "D",
        "沒有干犯上述罪行"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第6題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-007",
    "number": 889,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《警察通例》，警務人員使用武力的原則包括： i. 所使用的武力必須是為達到目的而須使用的最低程度武力。 ii. 達到目的後，須立即停止使用。 iii. 該等武力必須在當時情況下屬合理的。",
    "options": [
      [
        "A",
        "包括(i),(ii)"
      ],
      [
        "B",
        "包括(i),(iii)"
      ],
      [
        "C",
        "包括(ii),(iii)"
      ],
      [
        "D",
        "包括(i),(ii),(iii)"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第7題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-008",
    "number": 890,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《警察通例》，警務人員向任何人使用胡椒噴劑後，若情況許可的話，應為受胡椒噴劑沾染者進行清洗，並採取以下那項行動以協助該「受沾染者」： i. 任何時間，在警方看管下「受沾染者」都不應無人看顧。 ii. 把「受沾染者」移離現場時，其上身須保持挺直。 iii. 胡椒噴劑引致的不適應屬暫時性質，若不適徵狀持續，須延醫治理。",
    "options": [
      [
        "A",
        "包括(i),(ii)"
      ],
      [
        "B",
        "包括(i),(iii)"
      ],
      [
        "C",
        "包括(ii),(iii)"
      ],
      [
        "D",
        "包括(i),(ii),(iii)"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第8題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-009",
    "number": 891,
    "chapter": "law",
    "type": "單選題",
    "stem": "《警隊條例》第54(1)條授權警務人員，可以在公眾地方把行動可疑的人士截停，並可採取以下那項行動： (i) 要求該人出示身分證明文件，以供查閱。 (ii) 在截停該人的現場，進行有限度的調查。 (iii) 若警務人員為本身安全著想而認為有需要，可搜查該人是否藏有危害該人員的任何物件。 (iv) 向該人搜查任何相當可能對調查該人所犯或有理由懷疑該人已經或即將或意圖犯的罪行有價值的東西（不論就其本身或連同任何其他東西）",
    "options": [
      [
        "A",
        "包括(i),(ii),(iii)"
      ],
      [
        "B",
        "包括(i),(ii),(iv)"
      ],
      [
        "C",
        "包括(i),(iii),(iv)"
      ],
      [
        "D",
        "包括(ii),(iii),(iv)"
      ]
    ],
    "answer": "A",
    "explanation": "依2007原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第9題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-011",
    "number": 892,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名警務人員在街上截查時拘捕了一名疑人涉嫌干犯了「管有危險藥品」罪。根據「查問疑犯規則」，該人員應：",
    "options": [
      [
        "A",
        "即時將該被捕人帶返所屬警署後才進行警誡"
      ],
      [
        "B",
        "即時進行問話或進一步查問，之後才施行警誡"
      ],
      [
        "C",
        "即時向該被捕人施行警誡，才進行問話或作進一步查問"
      ],
      [
        "D",
        "以上答案皆不是"
      ]
    ],
    "answer": "C",
    "explanation": "依2007原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第11題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-012",
    "number": 893,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《道路交通條例》，以下那些違例事項適用於「私家道路」的範圍內： (i) 不小心騎踏單車。 (ii) 魯莽騎踏單車。",
    "options": [
      [
        "A",
        "只有(i)適用"
      ],
      [
        "B",
        "只有(ii)適用"
      ],
      [
        "C",
        "兩者都適用"
      ],
      [
        "D",
        "兩者不適用"
      ]
    ],
    "answer": "C",
    "explanation": "依2007原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第12題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-013",
    "number": 894,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名英國旅客如要在香港駕駛私家車，根據《道路交通(駕駛執照)規例》，她須符合以下的條件： i. 年滿在本港駕駛私家車所指明的最低年齡(即18歲)。 ii. 持有本港發出的國際駕駛許可證 iii. 持有有效當地(英國)駕駛執照或許可證。 iv. 於最近一次入境之日後12個月內駕駛。",
    "options": [
      [
        "A",
        "i、ii、iii"
      ],
      [
        "B",
        "i、ii、iv"
      ],
      [
        "C",
        "i、iii、iv"
      ],
      [
        "D",
        "ii、iii、iv"
      ]
    ],
    "answer": "C",
    "explanation": "依2007原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第13題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-014",
    "number": 895,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名自稱是持有香港居民身份證的男子，在公眾地方被警務人員進行反非法入境行動截查時，聲稱他亦是加拿大公民，但當時並沒有任何文件可以證明，他有否干犯以下罪行：",
    "options": [
      [
        "A",
        "干犯了《警隊條例》第63條有關「出示身分證明文件供該警務人員查閱」的罪行"
      ],
      [
        "B",
        "干犯了《簡易程序治罪條例》第23條有關「抗拒或阻礙公職人員或其他依法執行公務的人」的罪行"
      ],
      [
        "C",
        "干犯了《入境條例》第17C條有關「攜帶及出示身分證明文件」的罪行"
      ],
      [
        "D",
        "未有干犯上述罪行"
      ]
    ],
    "answer": "C",
    "explanation": "依2007原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第14題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-015",
    "number": 896,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《警務手冊》所載，在公眾地方使用「擴音器」的有關條文為：",
    "options": [
      [
        "A",
        "必須領有警務處處長簽發的「許可證」才能使用"
      ],
      [
        "B",
        "必須領有警務處牌照科總警司簽發的「許可證」才能使用"
      ],
      [
        "C",
        "必須領有民政市務局局長簽發的「許可證」才能使用"
      ],
      [
        "D",
        "以往必須領有警務處處長簽發的「許可證」的規定已予廢除"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第15題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-016",
    "number": 897,
    "chapter": "ops",
    "type": "單選題",
    "stem": "《警察通例》中列具了警車上正確使用「警號／警號燈」的指引，以下選項中屬「不」正確的指引：",
    "options": [
      [
        "A",
        "必須由警署值日官指示才可使用"
      ],
      [
        "B",
        "警車上的高級警務人員須負責使用警號"
      ],
      [
        "C",
        "只可在緊急情況或執行其他必需任務，而警車前往目的地受阻延可能產生嚴重後果，或在前往事發現場或處理事件可能受到阻礙時，才能響起警號"
      ],
      [
        "D",
        "在隧道範圍內不可使用警號或藍色警號燈"
      ]
    ],
    "answer": "A",
    "explanation": "依2007原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第16題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-017",
    "number": 898,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "根據《警察通例》，以下那項是警務人員(警長)需查閱下屬「記事冊」的指引屬正確： i. 初級警務人員在開始值班時，應向其直屬上司出示他現時所使用的記事冊。 ii. 初級警務人員的直屬上司，應在人員當值期間至少檢查人員的記事冊一次。",
    "options": [
      [
        "A",
        "只有(i)屬正確"
      ],
      [
        "B",
        "只有(ii)屬正確"
      ],
      [
        "C",
        "兩者都屬正確"
      ],
      [
        "D",
        "兩者都不正確"
      ]
    ],
    "answer": "C",
    "explanation": "依2007原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第17題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-018",
    "number": 899,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名老婦正在殘酷地對待她的狗隻，根據《防止殘酷對待動物條例》，甚麼人士可無需手令而截停檢驗該動物並拘捕該老婦。",
    "options": [
      [
        "A",
        "須在督察或以上人員授權下的警務人員"
      ],
      [
        "B",
        "須在警員或以上人員授權下的警務人員"
      ],
      [
        "C",
        "任何警務人員"
      ],
      [
        "D",
        "須在漁農自然護理署主任書面授權下的任何警務人員"
      ]
    ],
    "answer": "C",
    "explanation": "依2007原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第18題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-019",
    "number": 900,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名男子遺失了門匙，他於是拾起石頭打破窗門進入相信是自己的家中，但於內進後才發覺是鄰居的單位，他有否干犯以下罪行：",
    "options": [
      [
        "A",
        "他干犯「刑事損壞」罪"
      ],
      [
        "B",
        "他干犯「管有任何物品意圖摧毀或損壞財產」罪"
      ],
      [
        "C",
        "他同時干犯「刑事損壞」罪及「管有任何物品意圖摧毀或損壞財產」罪"
      ],
      [
        "D",
        "他沒有干犯上述罪行"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第19題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-020",
    "number": 901,
    "chapter": "law",
    "type": "單選題",
    "stem": "《警隊條例》賦予警務人員權力可以從疑犯身上收取「體內樣本」及「非體內樣本」作「染色體檢驗」之用。根據《警務手冊》，以下選項中，那一個並不屬於「體內樣本」的類別：",
    "options": [
      [
        "A",
        "頭髮樣本"
      ],
      [
        "B",
        "牙齒印模"
      ],
      [
        "C",
        "精液"
      ],
      [
        "D",
        "尿液"
      ]
    ],
    "answer": "A",
    "explanation": "依2007原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第20題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-021",
    "number": 902,
    "chapter": "law",
    "type": "單選題",
    "stem": "為查證疑犯曾否處理危險藥物，根據《危險藥物條例》，甚麼職級的警務人員才可要求疑犯削剪手指甲及用水洗手，以便把指甲及洗手水送交政府化驗師作出分析。疑犯如不遵從，即屬犯罪。",
    "options": [
      [
        "A",
        "總督察級或以上"
      ],
      [
        "B",
        "督察級或以上"
      ],
      [
        "C",
        "警署警長級或以上"
      ],
      [
        "D",
        "警長級或以上"
      ]
    ],
    "answer": "B",
    "explanation": "依2007原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第21題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-022",
    "number": 903,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下兩項事例中，那人干犯了「搶劫」罪： i. 一名男子在公園抱起一位女士的3歲女兒，並用刀威脅她要把身上的財物交出，否則會刺傷她的女兒，該女士於是交出了身上的財物。 ii. 一名男子在參觀圖書展覽時偷取了兩本圖書，他在會場出口處被保安員截停，他於是揮拳襲擊保安員的面部，然後逃去。",
    "options": [
      [
        "A",
        "只有(i)干犯"
      ],
      [
        "B",
        "只有(ii)干犯"
      ],
      [
        "C",
        "兩人都有干犯"
      ],
      [
        "D",
        "兩人都沒有干犯"
      ]
    ],
    "answer": "A",
    "explanation": "依2007原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第22題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-023",
    "number": 904,
    "chapter": "law",
    "type": "單選題",
    "stem": "若要把一名被告控以《侵害人身罪條例》中的「襲擊、抗拒及阻撓警務人員」罪，控方須要證明： i. 受害人是警務人員，或在協助該警務人員的人士 ii. 當時警務人員在正當執行職務 iii. 受害人遭受襲擊、抗拒或阻撓",
    "options": [
      [
        "A",
        "包括(i),(ii)"
      ],
      [
        "B",
        "包括(i),(iii)"
      ],
      [
        "C",
        "包括(ii),(iii)"
      ],
      [
        "D",
        "包括(i),(ii),(iii)"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第23題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-024",
    "number": 905,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，當警務人員在罪案現場檢獲電槍時，如果需要量度電槍的電力及其裝置的性能，應該把有關的電槍轉送那個部門的專家作檢驗。",
    "options": [
      [
        "A",
        "資訊系統部通訊科"
      ],
      [
        "B",
        "牌照科"
      ],
      [
        "C",
        "軍械法證科"
      ],
      [
        "D",
        "政府化驗所"
      ]
    ],
    "answer": "A",
    "explanation": "依2007原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第24題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-027",
    "number": 906,
    "chapter": "ops",
    "type": "單選題",
    "stem": "當便衣警務人員帶同隊員及「搜查令」搜查住宅處所時，根據《警察通例》，在場的高級警務人員須要： i. 說出自己的姓名、職級、單位及出示警察委任證。 ii. 確保所有其他隨行的便衣人員均出示及配上警察委任證。 iii. 說明搜查的目的，並解釋這項行動所依據的權力。 iv. 出示手令。",
    "options": [
      [
        "A",
        "i、ii、iii"
      ],
      [
        "B",
        "i、ii、iv"
      ],
      [
        "C",
        "ii、iii、iv"
      ],
      [
        "D",
        "以上所有都包括在內"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第27題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-028",
    "number": 907,
    "chapter": "ops",
    "type": "單選題",
    "stem": "如警方根據某條例或拘捕令而把一名人士扣留一段指定的時間，有關警署的值日官須負責確保扣留的時間不超過法例規定的期限。根據《警察通例》，值日官在期限屆滿前多少小時內，仍未接獲釋放被扣留人士的指示或授權繼續扣留被扣留人士的拘捕令，他須通知案件主管。",
    "options": [
      [
        "A",
        "6小時"
      ],
      [
        "B",
        "12小時"
      ],
      [
        "C",
        "24小時"
      ],
      [
        "D",
        "26小時"
      ]
    ],
    "answer": "B",
    "explanation": "依2007原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第28題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-029",
    "number": 908,
    "chapter": "law",
    "type": "單選題",
    "stem": "《普通法》中的「在公職中行為失當」罪行的構成「要素」，除了是「公職人員」外，還包括： i. 在執行公職期間或執行有關公職時。 ii. 蓄意或有意地。 iii. 自行作出有罪的失當行為。",
    "options": [
      [
        "A",
        "i、ii"
      ],
      [
        "B",
        "i、iii"
      ],
      [
        "C",
        "ii、iii"
      ],
      [
        "D",
        "以上所有都包括在內"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第29題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-030",
    "number": 909,
    "chapter": "ops",
    "type": "單選題",
    "stem": "在執行路障任務時，如果道路情況並不理想，根據《程序手冊》，甚麼人士有權「自行決定」取消所設置的路障。",
    "options": [
      [
        "A",
        "警長或以上職級人員"
      ],
      [
        "B",
        "警車車長"
      ],
      [
        "C",
        "路障的主管人員"
      ],
      [
        "D",
        "值日官"
      ]
    ],
    "answer": "C",
    "explanation": "依2007原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第30題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-031",
    "number": 910,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，休班警務人員如目睹交通違例事件認為必須檢控有關司機，應把發生違例事件的時間、日期、地點、違例車輛的登記號碼及事件詳情記錄下來：",
    "options": [
      [
        "A",
        "然後盡快把一份簡短的口供(及如有需要連同有關草圖)，送交總區交通單位的交通調查組"
      ],
      [
        "B",
        "然後盡快補錄在記事冊後，寫一份簡短的口供(及如有需要連同有關草圖)，送交總區交通單位的交通調查組"
      ],
      [
        "C",
        "然後盡快補錄在記事冊後，寫一份簡短的口供(及如有需要連同有關草圖)並交由該發生事件所屬警署的值日官處理"
      ],
      [
        "D",
        "然後填寫一份 Pol.287，送交總區交通單位的交通調查組"
      ]
    ],
    "answer": "A",
    "explanation": "依2007原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第31題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-032",
    "number": 911,
    "chapter": "law",
    "type": "單選題",
    "stem": "警務人員如要進入懷疑有未成年少女賣淫的單位調查，須先獲得警務處處長的書面授權。而根據《保護兒童及少年條例》，該授權書會發給不低於甚麼職級的警務人員。",
    "options": [
      [
        "A",
        "總督察級"
      ],
      [
        "B",
        "督察級"
      ],
      [
        "C",
        "警署警長級"
      ],
      [
        "D",
        "警長級"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第32題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-033",
    "number": 912,
    "chapter": "law",
    "type": "單選題",
    "stem": "警務人員獲警司書面授權而進入一間懷疑是賭場的單位搜查，在進入該處所時若受到阻止、阻礙或拖延，根據《賭博條例》：",
    "options": [
      [
        "A",
        "可推定在該處所內的人協助阻止、阻撓或拖延警務人員入該處所"
      ],
      [
        "B",
        "可推定在該處所門外行走的人曾在該賭場內賭博"
      ],
      [
        "C",
        "可推定在該處所內的人身上發現的任何金錢用於非法賭博或與非法賭博有關的用途"
      ],
      [
        "D",
        "可推定在該處所內的人為該處所的經營者"
      ]
    ],
    "answer": "C",
    "explanation": "依2007原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第33題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-034",
    "number": 913,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，家庭暴力而須警方介入是指「任何在一般被稱為有婚姻或家庭關係的人士間所發生涉及襲擊或破壞社會安寧的事件」。而所謂「有婚姻或家庭關係者」，包括： i. 同居男女 ii. 情侶 iii. 已分居的夫婦 iv. 離婚的夫婦",
    "options": [
      [
        "A",
        "i、ii、iii"
      ],
      [
        "B",
        "i、ii、iv"
      ],
      [
        "C",
        "ii、iii、iv"
      ],
      [
        "D",
        "以上所有都包括在內"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第34題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-035",
    "number": 914,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，軍裝部的初級警務人員當值時，會有甚麼限制： i. 只可穿著「制服」 ii. 只可穿著「制服」或「便服」 iii. 除非獲得警司或以上職級人員的批准，否則不得攜帶金錢超過500元。如某更份非由警司或以上職級人員管理，此項授權可由警署警長或主管警長作出。 iv. 除非獲得警署警長或以上職級人員的批准，否則不得攜帶金錢超過500元。如某更份非由督察或以上職級人員管理，此項授權可由主管警長作出。",
    "options": [
      [
        "A",
        "i、iii"
      ],
      [
        "B",
        "ii、iii"
      ],
      [
        "C",
        "i、iv"
      ],
      [
        "D",
        "ii、iv"
      ]
    ],
    "answer": "B",
    "explanation": "依2007原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第35題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-036",
    "number": 915,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，警務人員如被要求以私人身分出庭為某人的品行作證，須：",
    "options": [
      [
        "A",
        "先得到其主要單位指揮官的批准，並且於作證時不應穿著制服"
      ],
      [
        "B",
        "先得到其主要單位指揮官的批准，並且於作證時可穿著制服"
      ],
      [
        "C",
        "先得到其主要小隊指揮官的批准，並且於作證時不應穿著制服"
      ],
      [
        "D",
        "先得到其主要小隊指揮官的批准，並且於作證時可穿著制服"
      ]
    ],
    "answer": "A",
    "explanation": "依2007原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第36題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-037",
    "number": 916,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "在戰略訓練事例中，當「暑熱壓力指標」是「紅色」時，根據《程序手冊》，負責的警長：",
    "options": [
      [
        "A",
        "可以帶領隊員進行正常訓練，如察覺過於艱辛，則可加以修改"
      ],
      [
        "B",
        "可以帶領隊員進行需要體能但不太艱辛的訓練，但須留意隊員是否有受暑熱壓力的跡象，並安排有足夠飲用水供應"
      ],
      [
        "C",
        "應完全避免艱辛訓練活動，經常留意參加者是否有受到暑熱壓力的跡象，確保有飲用水供應"
      ],
      [
        "D",
        "須請示小隊指揮官的批准以作任何訓練"
      ]
    ],
    "answer": "B",
    "explanation": "依2007原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第37題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-038",
    "number": 917,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，所有人員必須取得直屬上司的書面許可，才可攜帶載有個人資料的指定文件或其他物品下班。然而，《警察通例》已給予「一般許可」，",
    "options": [
      [
        "A",
        "除機密文件外，其他都可以攜帶下班"
      ],
      [
        "B",
        "所有人員可以攜帶「警察記事冊」下班"
      ],
      [
        "C",
        "只有警長級或以上人員可以攜帶「警察記事冊」下班"
      ],
      [
        "D",
        "只要「警察記事冊」內不包含任何個人資料，否則不得攜帶「警察記事冊」下班"
      ]
    ],
    "answer": "B",
    "explanation": "依2007原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第38題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-039",
    "number": 918,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《警察通例》，如沒有適當的警察交通工具可供使用，在緊急情況下，或已預先取得單位的警司級人員允許，警務人員可使用私家車輛執行警務工作，但須先確保以下的那項條件： i. 如他並非該車輛的註冊車主，須獲得註冊車主同意，才可使用該車輛作預定的用途。 ii. 該車輛適合作預定的用途。 iii. 該車輛已領有牌照及購買適當保險。",
    "options": [
      [
        "A",
        "i、ii"
      ],
      [
        "B",
        "i、iii"
      ],
      [
        "C",
        "ii、iii"
      ],
      [
        "D",
        "以上所有都是"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第39題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-040",
    "number": 919,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，警署的值日官在處理醉酒被扣留人士時，除了應安排替他採取3/4臥式及避免他吸入嘔吐物之外，還須要多少小時視察一次，如發現情況惡化，應再行送院治理：",
    "options": [
      [
        "A",
        "每半小時視察一次"
      ],
      [
        "B",
        "每一個小時視察一次"
      ],
      [
        "C",
        "每一個半小時視察一次"
      ],
      [
        "D",
        "每兩個小時視察一次"
      ]
    ],
    "answer": "A",
    "explanation": "依2007原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第40題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-041",
    "number": 920,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，如傳媒工作者欲進入警務人員看守著的私人處所時，應",
    "options": [
      [
        "A",
        "除非該處所經已受警方封鎖，否則傳媒工作者可隨同正在執行職務的警務人員進入任何處所"
      ],
      [
        "B",
        "不得隨同正在執行職務的警務人員進入任何處所，除非他已徵得處所擁有人/佔用人的許可"
      ],
      [
        "C",
        "須得到小隊指揮官的批准方能讓傳媒工作者隨同警務人員進入該處所"
      ],
      [
        "D",
        "任何時候傳媒工作者不得隨同警務人員進入該處所"
      ]
    ],
    "answer": "B",
    "explanation": "依2007原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第41題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-042",
    "number": 921,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《警察通例》，警務人員以證人身分出庭作證，當他到達法庭時，必須：",
    "options": [
      [
        "A",
        "向負責案件的案件主管報到"
      ],
      [
        "B",
        "向負責案件的法庭主控官報到"
      ],
      [
        "C",
        "向負責案件的法庭檢控主任報到"
      ],
      [
        "D",
        "向負責案件的法庭書記報到"
      ]
    ],
    "answer": "B",
    "explanation": "依2007原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第42題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-043",
    "number": 922,
    "chapter": "ops",
    "type": "單選題",
    "stem": "《警察通例》中對「拾獲財物」的指引包括： i. 如在政府樓宇開放時間內的公眾地方拾獲財物，應視作在公共地方找到財物論 ii. 如在赤鱲角機場範圍內拾獲財物交給警署，有關人員須告知拾獲財物者無權認領該財物 iii. 如政府僱員在執行職務期間拾獲財物，就算財物在拾獲三個月後仍無人認領，該等財物亦不會歸還予該政府僱員",
    "options": [
      [
        "A",
        "i、ii"
      ],
      [
        "B",
        "i、iii"
      ],
      [
        "C",
        "ii、iii"
      ],
      [
        "D",
        "以上所有都是"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第43題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-044",
    "number": 923,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《程序手冊》，一名警員在離港往外地旅遊前，他的委任證可以如何保存：",
    "options": [
      [
        "A",
        "必須交由其單位指揮官(特定人員)代為保存"
      ],
      [
        "B",
        "須得到小隊指揮官批准方能將委任證帶離香港"
      ],
      [
        "C",
        "可自行決定是否把委任證交給小隊指揮官代為保存"
      ],
      [
        "D",
        "可自行決定是否把委任證交給其單位指揮官(特定人員)代為保存"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第44題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-045",
    "number": 924,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，作為執法者，警務人員在「家庭暴力」事件現場的主要工作包括： i. 保護受害人及其子女免受襲擊。 ii. 防止受害人及其子女再受襲擊。 iii. 對疑犯採取堅定和積極行動及調查任何可能干犯了的罪行。 iv. 向疑犯發出家庭事件通知書。 v. 轉介受害人及疑犯至適當的政府部門或非政府機構尋求協助。",
    "options": [
      [
        "A",
        "包括i、ii、iii"
      ],
      [
        "B",
        "包括ii、iii、iv"
      ],
      [
        "C",
        "包括iii、iv、v"
      ],
      [
        "D",
        "以上所有皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第45題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-046",
    "number": 925,
    "chapter": "ops",
    "type": "單選題",
    "stem": "一名被拘留於警署羈留室的外籍人士，若基於種族及宗教信仰的規定，未能進食由警署食堂所提供的標準中式食品，而該食堂亦未能為他特別提供合適的膳食。根據《程序手冊》，如何可安排膳食給該外籍人士：",
    "options": [
      [
        "A",
        "值日官可自行經由領有食物業牌照的食肆，為他提供合適的膳食"
      ],
      [
        "B",
        "讓該名外籍人士自行致電其所合適的食肆購買外賣餐，但在給予該外籍人士進食前須由值日官檢查"
      ],
      [
        "C",
        "值日官在獲得不低於督察級人員的許可，可經由領有食物業牌照的食肆，為他提供合適的膳食"
      ],
      [
        "D",
        "值日官可批准該外籍人士的親屬安排其膳食，但在給予該外籍人士進食前須由值日官檢查"
      ]
    ],
    "answer": "C",
    "explanation": "依2007原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第46題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-047",
    "number": 926,
    "chapter": "ops",
    "type": "單選題",
    "stem": "一名男子質疑警務人員在行動中侵犯了他的權利。根據《警務手冊》，該人員應該： i. 向他解釋正在行使的權力及理由 ii. 可向他解釋香港法例所賦予警務人員的權力是凌駕人權法，所以根本不存在侵犯了他的權利的依據 iii. 把事件記錄在自己的警察記事冊內，說明所行使權力的性質及理由",
    "options": [
      [
        "A",
        "i、ii"
      ],
      [
        "B",
        "i、iii"
      ],
      [
        "C",
        "ii、iii"
      ],
      [
        "D",
        "以上所有都是"
      ]
    ],
    "answer": "B",
    "explanation": "依2007原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第47題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-048",
    "number": 927,
    "chapter": "ops",
    "type": "單選題",
    "stem": "在本題的事例中，獲得警察牌照課簽發「舞獅許可證」的醒獅隊的車輛，在駛往表演場地途中作出下列那些情況，根據《程序手冊》是「違反」了舞獅許可證的規定： i. 醒獅隊在車上敲鑼打鼓。 ii. 車輛兩側展示了多張橫額。 iii. 車輛上插了四面武館的旗幟。 iv. 車輛兩側張貼了多張海報。",
    "options": [
      [
        "A",
        "i、ii、iii"
      ],
      [
        "B",
        "i、ii、iv"
      ],
      [
        "C",
        "ii、iii、iv"
      ],
      [
        "D",
        "以上所有都包括在內"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第48題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-049",
    "number": 928,
    "chapter": "command",
    "type": "單選題",
    "stem": "《警察通例》中關於「敬禮」的指引（在本題的選項中）包括： i. 穿著制服的初級警務人員須向督察及以上職級的人員敬禮。 ii. 在法庭範圍內，穿著制服的警務人員須向高等法院、區域法院或裁判法院的法官敬禮。 iii. 穿著制服的警務人員在任何時間，均須向行政長官(或署理行政長官)、終審法院首席法官、高等法院首席法官以及政務司司長敬禮。",
    "options": [
      [
        "A",
        "i、ii"
      ],
      [
        "B",
        "i、iii"
      ],
      [
        "C",
        "ii、iii"
      ],
      [
        "D",
        "以上所有都是"
      ]
    ],
    "answer": "D",
    "explanation": "依2007原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第49題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2007-050",
    "number": 929,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，以下有關行為(擔任保證人)的描述屬正確：",
    "options": [
      [
        "A",
        "任何警務人員可贊同護照的申請，但未經主要單位指揮官批准，不得就申請人的資格作出保證"
      ],
      [
        "B",
        "警長或以上職級的警務人員可贊同護照的申請，但未經主要單位指揮官批准，不得就申請人的資格作出保證"
      ],
      [
        "C",
        "任何警務人員可贊同護照的申請，但未經警務處處長批准，不得就申請人的資格作出保證"
      ],
      [
        "D",
        "任何情況下，警務人員均不得贊同護照的申請或就申請人的資格作出保證"
      ]
    ],
    "answer": "B",
    "explanation": "依2007原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2007・第50題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-001",
    "number": 930,
    "chapter": "law",
    "type": "單選題",
    "stem": "在一般情況下，被控人的丈夫或妻子並不是可予強迫為控方提供證據的證人。然而，被控人如被控以下指明罪行，根據《刑事訴訟程序條例》，以下那個情況被控人的丈夫或妻子「可予強迫」為控方提供證據： i. 涉及襲擊、傷害或恐嚇傷害被控人的丈夫或妻子。 ii. 涉及襲擊、傷害或恐嚇傷害家庭子女或導致家庭子女死亡。 iii. 屬指稱就家庭子女而犯的性罪行",
    "options": [
      [
        "A",
        "包括 i、ii"
      ],
      [
        "B",
        "包括 i、iii"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 i、ii、iii"
      ]
    ],
    "answer": "D",
    "explanation": "依2016原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第1題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-002",
    "number": 931,
    "chapter": "law",
    "type": "單選題",
    "stem": "警務人員就《防止殘酷對待動物條例》執行相關法例時，根據《警務手冊》，正確的指引包括： i. 任何警務人員可無需手令而逮捕他有理由相信曾殘酷對待動物的人。 ii. 警務人員如有理由懷疑在任何建築物、車輛或船隻上有人正在或曾經殘酷對待動物，可進入搜查。 iii. 警務人員可以在公眾地方截停檢驗懷疑是曾受殘酷對待的動物。",
    "options": [
      [
        "A",
        "包括 i、ii"
      ],
      [
        "B",
        "包括 i、iii"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 i、ii、iii"
      ]
    ],
    "answer": "D",
    "explanation": "依2016原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第2題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-003",
    "number": 932,
    "chapter": "law",
    "type": "單選題",
    "stem": "受聘負責照顧及看管一名5歲小童的家務助理未有依照顧主的吩咐，私自把該小童獨留在家中，小童期後因攀爬窗口墮下平台引致骨折，該家務助理有否干犯以下罪行：",
    "options": [
      [
        "A",
        "干犯了「疏忽照顧兒童而引致受傷」罪"
      ],
      [
        "B",
        "干犯了「遺棄兒童以致生命受危害」罪"
      ],
      [
        "C",
        "干犯了「對所看管兒童虐待或忽略」罪"
      ],
      [
        "D",
        "沒有干犯任何罪行"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第3題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-004",
    "number": 933,
    "chapter": "law",
    "type": "單選題",
    "stem": "在本題的以下兩則事例中，那人干犯了「盜竊」罪： i. 一名渡輪乘客，於鄰座乘客不留意時，取走了他的收音機並拋進海裏。 ii. 一名女子於酒樓進食後結賬時收多了找贖，她回家發覺後，把多收了的金錢捐了給慈善機構。",
    "options": [
      [
        "A",
        "只有(i)干犯"
      ],
      [
        "B",
        "只有(ii)干犯"
      ],
      [
        "C",
        "兩人都干犯"
      ],
      [
        "D",
        "兩人都沒有干犯"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第4題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-005",
    "number": 934,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《盜竊罪條例》，如任何人藉作任何欺騙（不論所作欺騙是否唯一或主要誘因），並意圖詐騙而誘使另一人作出任何作為或有任何不作為，而「導致」有以下那些情況，則該進行誘使的人屬干犯了「欺詐」罪： i. 該另一人以外的任何人獲得利益。 ii. 令任何人獲得利益。 iii. 該進行誘使的人以外的任何人蒙受不利或有相當程度的可能性會蒙受不利。 iv. 令任何人蒙受不利或有相當程度的可能性會蒙受不利。",
    "options": [
      [
        "A",
        "包括 i、iii"
      ],
      [
        "B",
        "包括 i、iv"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 ii、iv"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第5題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-006",
    "number": 935,
    "chapter": "law",
    "type": "單選題",
    "stem": "《警隊條例》授予警務人員搜查可疑人士的權力。但是，在搜查時如須要疑犯涉及脫下/脫下部份/向內查看/搜查及要求脫下疑犯用以遮蔽其私處的衣物，根據《警察通例》，正確的指引(在本題的選項中)包括： i. 這類搜查只可在警署的隱閉地方、水警輪或其他可同樣保障疑犯私隱的地方進行。 ii. 只有事先獲得一名警長或以上職級人員的批准方能進行這類搜查。搜查者須把搜查詳情記錄在通用資訊系統或其警察記事冊內。 iii. 授權進行這類搜查的警長或以上職級人員須確保搜查人員有充份理由作出搜查，並指示一名相同性別的人員在旁協助作為看守/見證搜查人員。",
    "options": [
      [
        "A",
        "包括 i、ii"
      ],
      [
        "B",
        "包括 i、iii"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 i、ii、iii"
      ]
    ],
    "answer": "D",
    "explanation": "依2016原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第6題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-007",
    "number": 936,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《盜竊罪條例》，任何人在不在其居住地方時，備有任何物品以供下列事項的過程中使 用；或在與下列有關的「事項」上使用，屬干犯了「外出時備有偷竊用的物品」罪： i. 入屋犯法。 ii. 搶劫或損壞財產 iii. 盜竊。 iv. 行騙。",
    "options": [
      [
        "A",
        "包括 i、ii、iii"
      ],
      [
        "B",
        "包括 i、ii、iv"
      ],
      [
        "C",
        "包括 i、iii、iv"
      ],
      [
        "D",
        "包括 ii、iii、iv"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第7題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-008",
    "number": 937,
    "chapter": "law",
    "type": "單選題",
    "stem": "《普通法》中的「在公職中行為失當」罪行的構成要素，除了干犯者是「公職人員」及他/她是「自行作出有罪的失當行為」外，還須包括： i. 在執行公職期間或執行有關公職時。 ii. 不論是否在公職期間或執行有關公職時。 iii. 蓄意或有意地。 iv. 不論是否蓄意或有意地。",
    "options": [
      [
        "A",
        "包括 i、iii"
      ],
      [
        "B",
        "包括 i、iv"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 ii、iv"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第8題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-009",
    "number": 938,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《火器及彈藥條例》的規定，任何人「管有仿製火器」即屬犯罪，除非他/她能令裁判官信納以下的「辯護理由」： i. 在有關時間，他/她的年齡在 15 歲以下。 ii. 他/她以仿製火器的經管人或其受僱人的身分管有該等仿製火器。 iii. 他/她管有仿製火器的目的並不會危害公眾安寧，亦非以犯罪為目的。",
    "options": [
      [
        "A",
        "包括 i、ii"
      ],
      [
        "B",
        "包括 i、iii"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 i、ii、iii"
      ]
    ],
    "answer": "D",
    "explanation": "依2016原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第9題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-010",
    "number": 939,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "已接受伸縮警棍訓練而該訓練已紀錄在人事資訊通用系統(PICS)的警務人員，才可獲發或使用伸縮警棍。根據《程序手冊》，以下那類已接受伸縮警棍訓練的人員，在當值時「無須」攜帶伸縮警棍： i. 穿著便衣的軍裝人員。 ii. 交通、水警及偵緝人員。 iii. 總督察級或以上人員",
    "options": [
      [
        "A",
        "包括 i、ii"
      ],
      [
        "B",
        "包括 i、iii"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 i、ii、iii"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第10題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-011",
    "number": 940,
    "chapter": "law",
    "type": "單選題",
    "stem": "警務人員根據《警隊條例》所授予的權力而把任何人逮捕，可向該人： i. 拍攝照片、套取指紋掌印、量度體重身高。 ii. 檢取體內樣本作法證科學化驗 iii. 如有理由相信腳底足趾印痕對調查罪行有幫助，可套取該等印痕。",
    "options": [
      [
        "A",
        "包括 i、ii"
      ],
      [
        "B",
        "包括 i、iii"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 i、ii、iii"
      ]
    ],
    "answer": "B",
    "explanation": "依2016原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第11題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-012",
    "number": 941,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》有關「處理家庭暴力」事件的指引，警務人員在事件現場應採取的行動包括： i. 假如受害人需要接受治療，應安排救護車載送他/她到附近的醫院急症室治理。 ii. 如疑犯在場，不應詢問受害人是否希望向疑犯提出刑事起訴和是否準備出庭作供。 iii. 應在疑犯面前詢問受害人是否希望向疑犯提出刑事起訴和是否準備出庭作供。",
    "options": [
      [
        "A",
        "包括 i"
      ],
      [
        "B",
        "包括 ii"
      ],
      [
        "C",
        "包括 i、ii"
      ],
      [
        "D",
        "包括 i、iii"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第12題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-013",
    "number": 942,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，警方應安排以下類型的交通工具來載運被拘捕但肢體傷殘並需倚賴輪椅活動的疑犯： i. 醫療輔助隊的車輛 ii. 香港復康會的復康巴士 iii. 由警司或以上所批准的交通警察車輛",
    "options": [
      [
        "A",
        "包括 i、ii"
      ],
      [
        "B",
        "包括 i、iii"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 i、ii、iii"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第13題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-014",
    "number": 943,
    "chapter": "law",
    "type": "單選題",
    "stem": "《警隊條例》第54(1)條授權警務人員可以在公眾地方向行動可疑的人士採取一些行動，那些行動包括是可以 i. 截停該人 ii. 要求該人出示身份證明文件，以供查閱 iii. 在有合理理由懷疑下進行徹底須脫去衣服的搜查",
    "options": [
      [
        "A",
        "包括 i、ii"
      ],
      [
        "B",
        "包括 i、iii"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 i、ii、iii"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第14題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-015",
    "number": 944,
    "chapter": "ops",
    "type": "單選題",
    "stem": "一名15歲的少年與21歲的成年人因「搶劫」罪而一同被捕，其後更被一併提控。根據《警務手冊》，在以下的扣押過程中，那個情況下警方「毋須」把他們分隔來處理： i. 當他們被解往或帶離法庭時。 ii. 當他們應訊前後在法庭聽候時。",
    "options": [
      [
        "A",
        "只有 i 毋須分隔"
      ],
      [
        "B",
        "只有 ii 毋須分隔"
      ],
      [
        "C",
        "兩者皆毋須分隔"
      ],
      [
        "D",
        "兩者皆須分隔"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第15題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-016",
    "number": 945,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名警員以證人身份出席法庭審訊，根據《警務手冊》，他所作出以下那項表現是正確的： i. 當法庭讀出被告的姓名時，該警員立刻離開法庭，等候召喚作證。 ii. 當法庭傳召該警員作證時，他在進入律師席範圍前，先向裁判官鞠躬，然後依照主控官的指示步上證人台。 iii. 當該警員作宣誓時，他拿起自己所信奉宗教的經書，以右手把書舉及肩膊，在接過法庭書記遞來的卡紙後，他大聲讀出其上的字句。 iv. 在回答主控官或辯方的發問時，應面向該主控官或辯方回答。",
    "options": [
      [
        "A",
        "包括 i、ii、iii"
      ],
      [
        "B",
        "包括 i、ii、iv"
      ],
      [
        "C",
        "包括 i、iii、iv"
      ],
      [
        "D",
        "包括 ii、iii、iv"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第16題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-019",
    "number": 946,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，與「虐老」有關的釋義包括： i. 長者是指60歲或以上的人士。 ii. 長者是指65歲或以上的人士。 iii. 虐老的形式包括：身體虐待、精神虐待、疏忽照顧、遺棄長者及性虐待。 iv. 虐老的形式包括：身體虐待、精神虐待、疏忽照顧、侵吞財產、遺棄長者及性虐待。",
    "options": [
      [
        "A",
        "包括 i、iii"
      ],
      [
        "B",
        "包括 i、iv"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 ii、iv"
      ]
    ],
    "answer": "B",
    "explanation": "依2016原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第19題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-020",
    "number": 947,
    "chapter": "ops",
    "type": "單選題",
    "stem": "當遇上災難現場，醫務人員除了須按情況執行包括搶救被困人士、為傷者進行急救和送院、以及控制火勢等任務外，根據《程序手冊》，在事發現場的警務人員的其他主要工作還包括： i. 封鎖災區及控制災區的入口。 ii. 查明意外事件或災難的起因。 iii. 處理親屬的查詢。 iv. 必要時召喚其他方面人員及專家到場協助。",
    "options": [
      [
        "A",
        "包括 i、iv"
      ],
      [
        "B",
        "包括 i、ii、iii"
      ],
      [
        "C",
        "包括 ii、iii、iv"
      ],
      [
        "D",
        "包括 i、ii、iii、iv"
      ]
    ],
    "answer": "D",
    "explanation": "依2016原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第20題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-021",
    "number": 948,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《警務手冊》，當警務人員為「文盲」（不能閱讀）的證人或疑犯錄取口供時，應遵照《查問疑犯及錄取口供的規則及指示》，包括： i. 若證人或疑犯不能閱讀或拒絕閱讀口供，須有一名高級警務人員在場見證警方向該人覆讀口供及/或當時發生的事情。 ii. 須一名親人、監護人或其他負責照顧或看守他的人在場。 iii. 在場高級警務人員可簽署承認向證人覆讀口供一事與及證人亦承認口供真確無訛。 iv. 警務人員可視乎案件的複雜程度及口供作為證據的重要性，考慮向文盲的疑犯或證人以錄影會面方式錄取口供，以確保可真實地記錄錄取口供時的情況。",
    "options": [
      [
        "A",
        "包括 i、ii、iii"
      ],
      [
        "B",
        "包括 i、ii、iv"
      ],
      [
        "C",
        "包括 i、iii、iv"
      ],
      [
        "D",
        "包括 ii、iii、iv"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第21題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-022",
    "number": 949,
    "chapter": "law",
    "type": "單選題",
    "stem": "警務人員有證據及合理理由懷疑任何人干犯罪行，便應先向該人施行或安排施行「警誡」，才可進行詢問或進一步查問。根據《查問疑犯及錄取口供的規則及指示》，「警誡詞」的標準原文應該是：",
    "options": [
      [
        "A",
        "「唔係必要你講□，除非你自己想講喇，但係你所講□□，可能用筆寫低及用□做證供□。」"
      ],
      [
        "B",
        "「你想唔想講□？唔係必要你講□，除非你自己想講喇，但係無論你講乜□，都會用筆寫低，可能用□做證供□。」"
      ],
      [
        "C",
        "「我而家有□問題問你，係關於你被落案□控罪(或者關於你可能被控的罪行)，唔係必要你回答呢□問題，但如果你回答的話，呢□問題同答覆會用筆寫低，可能用□做證供□。」"
      ],
      [
        "D",
        "以上任何一個皆可以"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第22題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-023",
    "number": 950,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名女子得悉男友已婚於是提出分手但遭拒絕，男友聲稱藏有兩人以往交歡片段的光碟（內容其實只是一齣電影），並命令女友定時到他家中與他性交，否則會把光碟上載至互聯網發放，該男友有否干犯以下罪行：",
    "options": [
      [
        "A",
        "干犯了勒索罪。"
      ],
      [
        "B",
        "干犯了刑事恐嚇罪。"
      ],
      [
        "C",
        "干犯了企圖強姦罪。"
      ],
      [
        "D",
        "干犯了強姦罪。"
      ]
    ],
    "answer": "B",
    "explanation": "依2016原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第23題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-024",
    "number": 951,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，在處理家庭暴力事件時，警方「跟進探訪」行動的目的包括： i. 重申警隊致力為有關家庭提供優質服務的承諾。 ii. 確保受害人及其子女不再遭受暴力對待。 iii. 向受害人及其子女保證警方會正視此事。 iv. 提醒施暴者停止使用暴力。",
    "options": [
      [
        "A",
        "包括 i、iii"
      ],
      [
        "B",
        "包括 i、ii、iv"
      ],
      [
        "C",
        "包括 i、iii、iv"
      ],
      [
        "D",
        "包括 i、ii、iii、iv"
      ]
    ],
    "answer": "D",
    "explanation": "依2016原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第24題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-025",
    "number": 952,
    "chapter": "ops",
    "type": "單選題",
    "stem": "任何在街道上尋獲並根據《公眾衛生及市政條例》中的「阻塞通道」罪而檢獲的物品，根據《程序手冊》，正確的處理方法包括： i. 物主倘能證明該物品是屬於他所有，均可在7日之內認領。 ii. 物主倘能證明該物品是屬於他所有，均可在14日之內認領。 iii. 每次所檢獲的物品如價值估計達300元或以上，應存放在待領處7天，等待物主認領。 iv. 每次所檢獲的物品如價值估計達500元或以上，應存放在待領處14天，等待物主認領。",
    "options": [
      [
        "A",
        "包括 i、iii"
      ],
      [
        "B",
        "包括 i、iv"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 ii、iv"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第25題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-026",
    "number": 953,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《警察通例》，除非財物已交回給被扣留人士，否則，正確開啟財物封套或貴重財物封套的方法應該是",
    "options": [
      [
        "A",
        "須由案件主管親自在被扣留人面前開啟他的財物封套或貴重財物封套，並有另一名警務人員在場見證"
      ],
      [
        "B",
        "須由值日官親自在被扣留人面前開啟他的財物封套或貴重財物封套，並有另一名警務人員在場見證"
      ],
      [
        "C",
        "須由一名警務人員親自在被扣留人面前開啟他的財物封套或貴重財物封套，並有值日官或副值日官在場見證"
      ],
      [
        "D",
        "須由一名警務人員親自在被扣留人面前開啟他的財物封套或貴重財物封套，並有另外一名警務人員在場見證"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第26題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-027",
    "number": 954,
    "chapter": "ops",
    "type": "單選題",
    "stem": "一名以母乳哺兒的女士被警方扣留，但是其哺母乳的嬰兒不能離開母親，否則會引致極度悲痛。根據《程序手冊》，值日官應：",
    "options": [
      [
        "A",
        "可容許該女被扣留人士與她的嬰兒一同進入羈留室"
      ],
      [
        "B",
        "可將嬰兒送往由政府開設的託管機構"
      ],
      [
        "C",
        "可將嬰兒送往社會福利署，由他們處理"
      ],
      [
        "D",
        "可將嬰兒送往就近醫院，由他們驗過其嬰兒健康後才交由社會福利署處理"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第27題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-030",
    "number": 955,
    "chapter": "ops",
    "type": "單選題",
    "stem": "一名17歲男子，因干犯了刑事罪行被警方拘捕，根據《程序手冊》：",
    "options": [
      [
        "A",
        "由於他未成年，在毋須他的同意或反對下，警方可通知其家人"
      ],
      [
        "B",
        "由於他已年滿16歲，因此毋須作出通知其家人的安排"
      ],
      [
        "C",
        "警方須確定他是否反對警方通知其家人，如他並無提出反對，警方應設法通知其家人"
      ],
      [
        "D",
        "除非該男子自行提出，否則警方毋須詢問他是否須通知其家人"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第30題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-031",
    "number": 956,
    "chapter": "ops",
    "type": "單選題",
    "stem": "《程序手冊》就執行路障任務作出了一些指引，以下那項是正確：",
    "options": [
      [
        "A",
        "路障應設在一段直路上，與彎角距離最少30米"
      ],
      [
        "B",
        "路障應設在一段直路上，與彎角距離最少50米"
      ],
      [
        "C",
        "路障應設在一段直路上，與彎角距離最少70米"
      ],
      [
        "D",
        "路障應設在一段直路上，與彎角距離最少100米"
      ]
    ],
    "answer": "B",
    "explanation": "依2016原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第31題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-032",
    "number": 957,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，警務人員在執行交通法例時，必須公正持平，力求反映以下的「基本原則」： i. 減低在道路上因交通意外而導致的死亡、受傷及財產損毀的數字。 ii. 在安全的情況下保持交通暢順流通。 iii. 防止及偵破交通罪案。",
    "options": [
      [
        "A",
        "包括 i、ii"
      ],
      [
        "B",
        "包括 i、iii"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 i、ii、iii"
      ]
    ],
    "answer": "D",
    "explanation": "依2016原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第32題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-033",
    "number": 958,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下兩則事例中，那人干犯了與「賭博」有關的罪行： i. 一名男子明知他的親友向他借錢，是為了開設非法賭場之用，但依然如數向他提供了金錢。 ii. 一名男子明知是他的朋友借用他空置了的村屋，是用作開設臨時非法賭場之用，但是依然借出了該村屋給他。",
    "options": [
      [
        "A",
        "只有 i 干犯"
      ],
      [
        "B",
        "只有 ii 干犯"
      ],
      [
        "C",
        "兩人都干犯"
      ],
      [
        "D",
        "兩人都沒有干犯"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第33題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-034",
    "number": 959,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《道路交通條例》，以下那項違例事項適用於「私家道路」的範圍內： i. 不小心騎踏單車。 ii. 魯莽騎踏單車。 iii. 在酒類或藥物影響下騎踏單車。",
    "options": [
      [
        "A",
        "包括 i、ii"
      ],
      [
        "B",
        "包括 i、iii"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 i、ii、iii"
      ]
    ],
    "answer": "D",
    "explanation": "依2016原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第34題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-035",
    "number": 960,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名青少年向漫畫書店主購買了一本不雅的刊物，根據《淫褻及不雅物品管制條例》，當中列有一些法定的「免責辯護」，而正確的「免責辯護」應該是：",
    "options": [
      [
        "A",
        "青少年向店主聲稱已年滿十八歲"
      ],
      [
        "B",
        "店主曾向該青少年要求出示身分證以核實他的年齡，但遭該青少年拒絕"
      ],
      [
        "C",
        "店主指稱於罪行發生的時間，曾經查閱該青少年的身分證，及有合理理由相信他不是青少年"
      ],
      [
        "D",
        "發佈不雅物品沒有免責辯護，只有發佈淫褻物品才有免責辯護"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第35題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-036",
    "number": 961,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《道路交通(安全裝備)規例》，貨車、小型巴士及的士如裝備有安全帶，在道路上行駛時，乘客必須把它穩妥繫於其座位上。以下那項情況，私家小型巴士司機駕駛有關的車輛時，須要負上法律責任：",
    "options": [
      [
        "A",
        "前排座位的乘客沒有穩妥繫上安全帶"
      ],
      [
        "B",
        "後排座位的乘客沒有穩妥繫上安全帶"
      ],
      [
        "C",
        "前排座位的一名14歲乘客因沒有穩妥繫上安全帶"
      ],
      [
        "D",
        "後排座位乘客佔用沒有裝設安全帶的後排座位，但該車內有另一個裝設了安全帶且無人佔用的後排座位"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第36題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-037",
    "number": 962,
    "chapter": "command",
    "type": "單選題",
    "stem": "以下兩則事例中，是否有人違反了《警察通例》中有關「行為及紀律」的規定： i. 一位警長私下借出港幣4,000元給一名警員。 ii. 一名警員於休班時以私人身分幫助一位警長的親友偵查案件。",
    "options": [
      [
        "A",
        "只有(i)違反"
      ],
      [
        "B",
        "只有(ii)違反"
      ],
      [
        "C",
        "兩人都違反"
      ],
      [
        "D",
        "兩人都沒有違反"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第37題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-038",
    "number": 963,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，所有人員必須取得直屬上司的書面許可，才可攜帶「載有個人資料的指定文件或其他物品」下班。而上述的「指定文件/物品」包括以下那項： i. 載有個人資料的事件檔案。 ii. 載有罪犯個人資料的電腦磁碟。",
    "options": [
      [
        "A",
        "只包括(i)"
      ],
      [
        "B",
        "只包括(ii)"
      ],
      [
        "C",
        "兩者都屬於上述「指定文件/物品」"
      ],
      [
        "D",
        "兩者都不屬於上述「指定文件/物品」"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第38題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-039",
    "number": 964,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，警務人員在穿著制服時，除可佩帶以下那些物品外，不得把佩帶的任何珠寶飾物露於制服：",
    "options": [
      [
        "A",
        "可佩帶一雙手錶及兩枚戒指外。"
      ],
      [
        "B",
        "可佩帶一雙手錶及一枚戒指外。"
      ],
      [
        "C",
        "可佩帶一雙手錶、兩雙耳環及一枚戒指外。"
      ],
      [
        "D",
        "可佩帶一隻手錶、一條頸鏈及一枚戒指外。"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第39題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-040",
    "number": 965,
    "chapter": "command",
    "type": "單選題",
    "stem": "以下事例中，那人違反了《程序手冊》有關「預先警告投訴警察個案中的被投訴人」的規定： i. 值日官接獲犯人投訴被警員毆打的報告後，隨即致電告知該警員。 ii. 報案室警員得知分區調查隊的警員被市民投訴後，立即打電話告知該分區調查隊的主管。 iii. 休班警員在警署內偶然聽到一宗投訴警察的個案後，把事情告知被投訴的警務人員。",
    "options": [
      [
        "A",
        "包括 i、ii"
      ],
      [
        "B",
        "包括 i、iii"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 i、ii、iii"
      ]
    ],
    "answer": "D",
    "explanation": "依2016原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第40題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-041",
    "number": 966,
    "chapter": "command",
    "type": "單選題",
    "stem": "單位指揮官認為一名警員濫用放取病假的權利，於是以書面規定該警員每逢打算放取病假時，須向任何政府或醫院管理局醫生求診。如該警員只出示一張由私家醫生發出的病假證明書作為因病缺勤的證明，根據《程序手冊》，",
    "options": [
      [
        "A",
        "該證明書將會遞交予衞生署署長以作核實後才批准其病假"
      ],
      [
        "B",
        "由單位指揮官向該私家醫生索取一份該警員的醫療報告才決定批准其病假"
      ],
      [
        "C",
        "該證明書將不會獲接納批准放取病假，該警員應立即申請已賺取的假期，以抵銷缺勤的期間"
      ],
      [
        "D",
        "該證明書將不會獲接納批准放取病假，並須要求該警員上班"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第41題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-042",
    "number": 967,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，在接獲「個人財物因警方人員執行行動而損毀」的投訴或索償要求後，在現場的警務人員主管須： i. 向投訴人錄取口供。 ii. 向造成損毀的警務人員錄取口供。 iii. 拍下損毀情況的照片。 iv. 要求投訴人遞交修理帳單。 v. 把事件向所屬的單位指揮官報告。",
    "options": [
      [
        "A",
        "包括 i、ii、iii"
      ],
      [
        "B",
        "包括 i、iii、iv"
      ],
      [
        "C",
        "包括 ii、iv、v"
      ],
      [
        "D",
        "包括 i、ii、iii、iv、v"
      ]
    ],
    "answer": "D",
    "explanation": "依2016原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第42題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-043",
    "number": 968,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，除非沒有適當的警察交通工具可供使用，否則不可使用私家車輛執行警務工作。但在緊急情況下或行程迫切，所屬單位的甚麼職級的人員可以允許警務人員使用其私家車輛來執行警務工作。",
    "options": [
      [
        "A",
        "警司級"
      ],
      [
        "B",
        "總督察級"
      ],
      [
        "C",
        "督察級"
      ],
      [
        "D",
        "警署警長級"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第43題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-044",
    "number": 969,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，警署的值日官在處理醉酒被扣留人士時，除了應安排替他採取3/4臥式，頭側放，以免他吸入嘔吐物之外，還須要多少小時視察一次，如發現情況惡化，應再行送院治理：",
    "options": [
      [
        "A",
        "每半小時視察一次"
      ],
      [
        "B",
        "每一個小時視察一次"
      ],
      [
        "C",
        "每一個半小時視察一次"
      ],
      [
        "D",
        "每兩個小時視察一次"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第44題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-045",
    "number": 970,
    "chapter": "ops",
    "type": "單選題",
    "stem": "當報案室值日官遇有市民欲申請法律援助時，根據《程序手冊》，警務人員應該： i. 指示他閱讀有關「民事訴訟的法律援助 — 怎樣才能獲得律師的幫助」的單張。 ii. 幫助他填寫法律援助的申請表格 iii. 除指示他在什麼地方可獲取進一步資料外，不應給予其他意見。",
    "options": [
      [
        "A",
        "包括 i、ii"
      ],
      [
        "B",
        "包括 i、iii"
      ],
      [
        "C",
        "包括 ii、iii"
      ],
      [
        "D",
        "包括 i、ii、iii"
      ]
    ],
    "answer": "B",
    "explanation": "依2016原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第45題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-046",
    "number": 971,
    "chapter": "law",
    "type": "單選題",
    "stem": "有關領事館官員及僱員所擁有的特權及豁免權，載於香港特別行政區頒布的《中華人民共和國領事特權與豁免條例》及《領事關係條例》。根據《程序手冊》，職業領事(即公職人員及並非從事私人業務的派遣國國民)所擁有的一般豁免權，其中與警務工作有關的包括以下那項： i. 未經領事館館長的同意，不得進入領事館館舍，但遇火警或其他意外，則不在此限。 ii. 只可在領事館官員涉及嚴重罪行，並根據法庭決定，才可逮捕或拘留領事館官員。 iii. 領事館官員的私人行李免受檢查，但如有重大理由相信其中藏有本港法律禁止入口或出口的物品，則不在此限。 iv. 領事館官員及僱員「為執行領事職務而作出的行動」，不受本港法庭的司法管轄",
    "options": [
      [
        "A",
        "包括 i、ii、iii"
      ],
      [
        "B",
        "包括 i、iii、iv"
      ],
      [
        "C",
        "包括 ii、iii、iv"
      ],
      [
        "D",
        "包括 i、ii、iii、iv"
      ]
    ],
    "answer": "D",
    "explanation": "依2016原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第46題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-047",
    "number": 972,
    "chapter": "command",
    "type": "單選題",
    "stem": "一名警員欲以個人名義於休班時從事外間工作賺取報酬(接受受薪職位)，根據《警察通例》，他需要事先得到以下那人的書面批准。",
    "options": [
      [
        "A",
        "警區指揮官"
      ],
      [
        "B",
        "分區指揮官"
      ],
      [
        "C",
        "分區助理指揮官"
      ],
      [
        "D",
        "小隊指揮官"
      ]
    ],
    "answer": "A",
    "explanation": "依2016原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第47題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-048",
    "number": 973,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名男子冒認自己是在保釋期間的被告前往警署報到，但遭警務人員小心確認其身份時識破。根據《警務手冊》，該男子有否干犯以下罪行：",
    "options": [
      [
        "A",
        "「浪費警力」罪"
      ],
      [
        "B",
        "「行使虛假文件」罪"
      ],
      [
        "C",
        "「企圖妨礙司法公正」罪"
      ],
      [
        "D",
        "「誤導警務人員」罪"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第48題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-049",
    "number": 974,
    "chapter": "command",
    "type": "單選題",
    "stem": "以下兩則事例中，那人違反了有關「接受利益（行政長官許可）公告」中的規定： i. 一名女警員接受了未婚夫給予的港幣30,000元作為籌備母親喪禮的費用。 ii. 一名偵緝警長接受了乾兒子送贈價值港幣3,500元的公司禮券作為生日禮物。",
    "options": [
      [
        "A",
        "只有(i)違反"
      ],
      [
        "B",
        "只有(ii)違反"
      ],
      [
        "C",
        "兩人都違反"
      ],
      [
        "D",
        "兩人都沒有違反"
      ]
    ],
    "answer": "B",
    "explanation": "依2016原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第49題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2016-050",
    "number": 975,
    "chapter": "ops",
    "type": "單選題",
    "stem": "以下兩則事例中，根據《程序手冊》，那項屬於「家庭暴力」事件： i. 一名男子在街上目睹前妻與男友態度親暱，於是拾起一條木棒毆打前妻，引致她身體多處受傷。 ii. 一對同居男女因意見不合遭女方要求分手，男方返回同居寓所收拾衣物時被拒諸門外，他於是不斷大力拍打木門且瘋狂大叫，女方擔心他在情緒失控下會破門入屋傷害她。",
    "options": [
      [
        "A",
        "只有(i)屬於"
      ],
      [
        "B",
        "只有(ii)屬於"
      ],
      [
        "C",
        "兩項都屬於"
      ],
      [
        "D",
        "兩項都不屬於"
      ]
    ],
    "answer": "C",
    "explanation": "依2016原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2016・第50題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-001",
    "number": 976,
    "chapter": "law",
    "type": "單選題",
    "stem": "在一般情形下，警務人員接見一名懷疑或已知為精神錯亂的人士時，不論其涉嫌犯罪與否，應盡量安排一名合適的成年人在場。但是，如果未能即時作此安排，而押後會見該名人士可能會有即時的危險，足以引致有人受傷害或財物嚴重損毀，則屬例外。根據《警務手冊》某職級的警務人員，可授權在沒有適當成年人在場的情況下，即時會見該名人士：PM21-36",
    "options": [
      [
        "A",
        "任何職級的案件主管"
      ],
      [
        "B",
        "督察或以上"
      ],
      [
        "C",
        "總督察或以上"
      ],
      [
        "D",
        "警司或以上"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM21-36",
    "source": "2020(1)・第1題（原卷題號 31）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-002",
    "number": 977,
    "chapter": "law",
    "type": "單選題",
    "stem": "警員在暴動現場截獲一名男子，搜出一支汽油彈及火機，男子承認打算向警署掟汽油彈，男子干犯了：PM31-06",
    "options": [
      [
        "A",
        "企圖摧毀或損壞財產"
      ],
      [
        "B",
        "企圖縱火罪"
      ],
      [
        "C",
        "縱火罪"
      ],
      [
        "D",
        "管有攻擊性武器等，並有所意圖罪"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM31-06",
    "source": "2020(1)・第2題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-003",
    "number": 978,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名男子抱起別人的狗隻威脅要求該人把財物交出，否則便勒死該狗隻，然後取走了該人所交出的財物，男子干犯了：PM28-02(1-2)，24-02(1,6)",
    "options": [
      [
        "A",
        "盜竊罪"
      ],
      [
        "B",
        "搶劫罪"
      ],
      [
        "C",
        "勒索罪"
      ],
      [
        "D",
        "殘酷對待動物"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM28-02(1-2)，24-02(1,6)",
    "source": "2020(1)・第3題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-004",
    "number": 979,
    "chapter": "law",
    "type": "單選題",
    "stem": "機場正在舉行集會，警員接報集會中有人受傷，警員協助傷者離開時，A用像筋射向警員，但像筋未有射中警員，B於警員離開時用身體阻礙警員離開現場，二人干犯了：PM19-10(1)",
    "options": [
      [
        "A",
        "干犯侵害人身罪條例，B無干犯罪行"
      ],
      [
        "B",
        "A無干犯罪行 B干犯侵害人身罪條例"
      ],
      [
        "C",
        "A及B干犯侵害人身罪條例"
      ],
      [
        "D",
        "AB二人無干犯罪行"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM19-10(1)",
    "source": "2020(1)・第4題（原卷題號 43N）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-005",
    "number": 980,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名送外賣職員未獲餐廳同意，於休假時取用單車遊玩，外賣職員干犯了：PM26-03",
    "options": [
      [
        "A",
        "盜竊罪"
      ],
      [
        "B",
        "以欺騙手段取得財產罪"
      ],
      [
        "C",
        "未獲授權而取用運輸工具罪"
      ],
      [
        "D",
        "沒有干犯上述罪行"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM26-03",
    "source": "2020(1)・第5題（原卷題號 84）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-006",
    "number": 981,
    "chapter": "ops",
    "type": "單選題",
    "stem": "《警察通例》中有關警務人員處理「身分不詳的屍體」的指引包括：38-10 (i) 須拍下照片 (ii) 把死者身上衣物的質料、款式、顏色、特別標誌及牌子等資料記錄下來 (iii) 及死者如未滿10歲，則須印取其腳掌紋，以期從醫院的記錄中鑑定死者的身分等。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "38-10",
    "source": "2020(1)・第6題（原卷題號 57）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-007",
    "number": 982,
    "chapter": "command",
    "type": "單選題",
    "stem": "《警察通例》中有關「舉報貪污行為」的指引，包括警務人員遇到有人向他行賄並應允稍後給予賄賂時，須立即 27-12(1-3) (i) 向所屬單位指揮官或廉政公署舉報 (ii) 向廉政公署舉報，無須再作出任何行動 (iii) 警務人員須拘捕任何向其行賄的人，並拿走行賄物作為證物",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "只有 i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "27-12(1-3)",
    "source": "2020(1)・第7題（原卷題號 36）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-008",
    "number": 983,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名男子網上結識一名10歲女童，男子邀請她一起觀看成人影片，男子取得女童同意替他手淫，屬干犯了：20-18",
    "options": [
      [
        "A",
        "猥褻侵犯"
      ],
      [
        "B",
        "向年齡在16歲以下的兒童作出猥褻行為"
      ],
      [
        "C",
        "猥褻暴露身體"
      ],
      [
        "D",
        "發布不雅物品"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "20-18",
    "source": "2020(1)・第8題（原卷題號 51N）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-009",
    "number": 984,
    "chapter": "law",
    "type": "單選題",
    "stem": "《刑事罪行條例》中的「遊蕩」罪共載有三項罪行，條文內容是「任何人在公眾地方或建築物的共用部份遊蕩」與及：PM30-06 (i) 意圖犯香港法例所列明的任何一項罪行 (ii) 並以任何方式故意妨礙他人使用該公眾地方或該建築物的共用部份 (iii) 不論單獨或結伴在該處出現，而導致他人合理地擔心本身的安全或利益",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM30-06",
    "source": "2020(1)・第9題（原卷題號 103）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-010",
    "number": 985,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下兩項事例中，並沒有人干犯「搶劫」罪：24-01(6,7) (i) 遊客在商店收銀處偷取了金錢，及後被售貨員發覺追截，該遊客用指甲銼把售貨員弄傷後逃去 (ii) 男子向前僱主追討欠薪時發生爭執並把前僱主推跌，前僱主的錢包從衫袋中掉下，男子見狀從該錢包內取走了欠款然後離去",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "24-01(6,7)",
    "source": "2020(1)・第10題（原卷題號 75）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-011",
    "number": 986,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下兩項事例中，有人干犯了「謀殺」罪：18-02(6),18-04(3,12) (i) 一名女子與一名青年發生口角，被該青年持刀斬傷送院，留醫一年零兩日後不治身亡。 (ii) 賊人入屋用刀斬傷一名男子並正再刺向他，該男子的兒子為拯救父親隨手拿起剪刀刺向賊人，賊人被送院後傷重身亡。",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "18-02(6),18-04(3,12)",
    "source": "2020(1)・第11題（原卷題號 35）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-012",
    "number": 987,
    "chapter": "command",
    "type": "單選題",
    "stem": "以下兩項事例中，有人違反了有關「接受利益（行政長官許可）公告」中的規定：15-03 (i) 一名軍裝女警長的母親病逝，她的未婚夫給予她港幣30,000元作為籌備喪禮的費用，並安慰她不需要償還該筆款項 (ii) 一名值日警長於生日前夕，接受了乾女兒送贈價值港幣3,500元的公司禮券作為生日禮物",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "15-03",
    "source": "2020(1)・第12題（原卷題號 113）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-013",
    "number": 988,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《火器及彈藥條例》的定義，本題中所列舉以下物件屬於「槍械」：36-02(1b,fn(ii)) (i) 一支使用強力橡筋驅動的魚槍 (ii) 一支可發射出有害液體及作為武器之用的防狼器 (iii) 一支槍口能量為3焦耳的氣槍 (iv) 拉力逾5公斤的弩",
    "options": [
      [
        "A",
        "只有 i、iii"
      ],
      [
        "B",
        "只有 i、ii、iii"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "36-02(1b,fn(ii))",
    "source": "2020(1)・第13題（原卷題號 119）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-014",
    "number": 989,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《警務手冊》有關「搜查被羈留人士」的指引，值日官應：06-03(5) (i) 向被羈留人士解釋搜查的原因和說明搜查的範圍 (ii) 求被羈留人士在羈留搜查表格上簽署，以示已知悉可享有的權利和權益 (iii) 倘警務人員對被羈留人士進行搜查而後者提出關注或異議，值日官應再作解釋後，便可進行搜查",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "06-03(5)",
    "source": "2020(1)・第14題（原卷題號 5）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-015",
    "number": 990,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下事例中，法庭可以接納證人的「意見」為證據：43-12(2),43-13(1) (i) 老師指出她的學生頑皮及態度惡劣 (ii) 一位指模鑑證科的警長，以專家身份指出案發現場所發現的指模屬於被告 (iii) 受害人辨認出事發時用來刺傷他的一把小刀",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "43-12(2),43-13(1)",
    "source": "2020(1)・第15題（原卷題號 143）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-016",
    "number": 991,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《警察通例》，警務人員於本題中的下列情況可對被捕人士使用「手鐐鍊帶」：PGO29-11(5) (i) 在《精神健康條例》（第136章）第71(b)條下懷疑精神紊亂而被羈留的人士 (ii) 當警務人員有理由相信被捕人士可能逃走，警務人員須確保該人安全和受控制 (iii) 警務人員須保護自己或其他人（包括被捕人士）免受傷害。",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO29-11(5)",
    "source": "2020(1)・第16題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-017",
    "number": 992,
    "chapter": "ops",
    "type": "單選題",
    "stem": "《警察通例》中列具了「應經常被列作『需受特別看管』的被扣留人士」的「類別」，包括：49-07(1a,c,d,e) (i) 曾有嚴重及暴力罪行記錄，或曾使用槍械或炸藥犯案的被扣留人士 (ii) 所有代他政府部門扣留並等候保釋的人 (iii) 曾經越押或相信極有可能會逃走的被扣留人士 (iv) 明顯或已知有自殺傾向的被扣留人士",
    "options": [
      [
        "A",
        "只有 i、ii、iii"
      ],
      [
        "B",
        "只有 i、ii、iv"
      ],
      [
        "C",
        "只有 i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "49-07(1a,c,d,e)",
    "source": "2020(1)・第17題（原卷題號 74）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-018",
    "number": 993,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《程序手冊》，如須向一名女子進行搜查，但第二名女性警務人員未能在場協助見證該項搜查，人員仍可繼續進行涉及脫下或檢查被搜查者的內衣褲的搜查，人員應：FPM44-05(24) (i) 用以進行搜查的房間必須關閉房門，並且鎖上房門進行搜查 (ii) 需要有一名男性警務人員在門外看守，在有需要時可以隨時提供協助 (iii) 指揮搜查行動的人員必須在其記事冊作記項，列出採取此行動的充份理據。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM44-05(24)",
    "source": "2020(1)・第18題（原卷題號 111N）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-019",
    "number": 994,
    "chapter": "ops",
    "type": "單選題",
    "stem": "如有關人士在被捕時帶有處方藥物或其他藥物，值日官應：49-36 (i) 將被拘留人士帶有的處方藥物封存 (ii) 將被拘留人士送往最近的政府診所或醫院 (iii) 被警方拘留人士只准服用政府醫生認可的藥物 (iv) 依拘留人士身體狀況服用藥物",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "49-36",
    "source": "2020(1)・第19題（原卷題號 80）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-020",
    "number": 995,
    "chapter": "law",
    "type": "單選題",
    "stem": "遇有下列情形，裁判官可以謝絕公眾聆訊：40-25(2) (i) 案情內容不雅 (ii) 控方按《社團條例》把案件提訊，而該案或與三合會有關 (iii) 當時正進行初級偵訊（交付審判程序），裁判官考慮情況之後，為了維護司法公正，決定下令所有未經他同意或批准的人士不得進入、處身或逗留在法庭或法庭所在的建築物內 (iv) 與案件有關的當事人提出這樣的申請，但請求清堂聆訊的人士須證明確有需要謝絕公眾聆訊",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii、iv"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "40-25(2)",
    "source": "2020(1)・第20題（原卷題號 137）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-021",
    "number": 996,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名男子干犯了刑事罪行，在法庭保釋期間，他吩咐胞弟冒充他到警署簽到一次，但被助理值日官揭發，該男子干犯了：06-11(2)",
    "options": [
      [
        "A",
        "隱瞞罪行"
      ],
      [
        "B",
        "協助罪犯"
      ],
      [
        "C",
        "企圖妨礙司法公正"
      ],
      [
        "D",
        "沒有干犯以上罪行"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "06-11(2)",
    "source": "2020(1)・第21題（原卷題號 8）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-022",
    "number": 997,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《警察通例》，下列有關「武力的使用」的指引是正確的：29-01(1-3) (i) 除非有絕對需要及並沒有其他辦法可完成合法任務，否則不得使用武力。 (ii) 在使用武力前，須表明身分及在情況許可下盡量向對方發出警告，表明將使用何種武力和武力的程度。 (iii) 在可行範圍內，應盡量讓對方有機會服從警方命令，然後才可使用武力。",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "29-01(1-3)",
    "source": "2020(1)・第22題（原卷題號 38）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-023",
    "number": 998,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，被羈留人士財物中如有超過10,000元的單一現金或價值相信超過10,000元物品，或當其財物總值超過20,000元，財物保管人員應為：49-05(10)",
    "options": [
      [
        "A",
        "值日官"
      ],
      [
        "B",
        "小隊指揮官"
      ],
      [
        "C",
        "行政支援小隊指揮官"
      ],
      [
        "D",
        "行動支援小隊指揮官"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "49-05(10)",
    "source": "2020(1)・第23題（原卷題號 20）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-024",
    "number": 999,
    "chapter": "law",
    "type": "單選題",
    "stem": "警員在一宗「搶劫」案件的審訊期間，轉述了受害人（後來不幸逝世）的一番與搶劫（並非死因）有關的說話。該番說話雖然是屬於「傳聞證據」，被控人當時亦在場親耳聽到受害人的該番說話，並有適當機會作出回應。根據警務手冊：43-11(6)",
    "options": [
      [
        "A",
        "絕對不會被法庭接納傳聞證供"
      ],
      [
        "B",
        "警員所引述的傳聞證供可以被法庭接納為證供"
      ],
      [
        "C",
        "如屬於受害人於案發後第一時間所作出的控訴，才會被法庭接納"
      ],
      [
        "D",
        "如能證明被控人引致受害人死亡，才會被法庭接納"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "43-11(6)",
    "source": "2020(1)・第24題（原卷題號 142）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-025",
    "number": 1000,
    "chapter": "law",
    "type": "單選題",
    "stem": "如相信被捕人士是特定領事協議簽署國的外國公民，必須立即通知有關的領事館，不得延誤。以下哪個國家與中華人民政府已與下述國家簽署適用於香港特別行政區的特定領事協議：FPM43-04(5) (i) 馬來西亞 (ii) 澳州 (iii) 菲律賓 (iv) 英國 (v) 俄羅斯",
    "options": [
      [
        "A",
        "i、iii、v"
      ],
      [
        "B",
        "ii、iv、v"
      ],
      [
        "C",
        "i、iii、iv、v"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM43-04(5)",
    "source": "2020(1)・第25題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-026",
    "number": 1001,
    "chapter": "ops",
    "type": "單選題",
    "stem": "以下事例中，根據警察《程序手冊》，警務人員可以行使「酌情權」警告違例者：FPM64-03(3) (i) 一名超過60歲的行人違反了交通燈的指示而橫過馬路，但並沒有影響到其他的道路使用者。 (ii) 一名剛抵港的遊客因誤解了交通標誌，把私家車停泊在「禁止泊車」的範圍內，但沒有造成阻礙。 (iii) 乘客投訴的士司機濫收車資，而司機承認是一時貪心",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM64-03(3)",
    "source": "2020(1)・第26題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-027",
    "number": 1002,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，在處理家庭暴事件時，警方「跟進探訪」行動的目的包括：34-15(34) (i) 重申警隊致力為有關家庭提供優質服務的承諾 (ii) 確保受害人及其子女不再遭受暴力對待 (iii) 向受害人及其子女保證警方會正視此事 (iv) 提醒疑犯應停止使用暴力",
    "options": [
      [
        "A",
        "只有 i、ii、iii"
      ],
      [
        "B",
        "只有 ii、iii"
      ],
      [
        "C",
        "只有 i、ii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "34-15(34)",
    "source": "2020(1)・第27題（原卷題號 73）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-028",
    "number": 1003,
    "chapter": "law",
    "type": "單選題",
    "stem": "市民（於社交場合）在私人處所以外的「其他處所」進行「並非為生意或業務」而進行的「博彩遊戲」時，須遵照以下情況才算「合法」：38-03(1a) (i) 博彩遊戲並非由任何掌管、管理、營辦該處所的人或受僱於該處所的人進行 (ii) 並非與一個由一名或多名博彩者獨佔做莊的莊家對賭 (iii) 並非為個人利益而進行博彩（以博彩者身分贏得的利益除外）",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "38-03(1a)",
    "source": "2020(1)・第28題（原卷題號 130）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-029",
    "number": 1004,
    "chapter": "ops",
    "type": "單選題",
    "stem": "一所遊戲機中心的負責人向警方要求協助，處理在該中心內一名男子拒絕停止吸煙及不願提供身份證明資料的事件。警員到場後，男子最終提供了身份證明資料。根據《警務手冊》的指引，警方應：56-23",
    "options": [
      [
        "A",
        "記錄該男子的資料並申請傳票檢控"
      ],
      [
        "B",
        "拘捕該男子並帶回警署交由值日官作出檢控"
      ],
      [
        "C",
        "記錄該男子的資料，向他作出口頭警告，然後命他立刻離開該遊戲機中心"
      ],
      [
        "D",
        "無須採取進一步行動，由遊戲機中心負責人向影視及娛樂事務管理處報告以便採取跟進行動"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "56-23",
    "source": "2020(1)・第29題（原卷題號 182）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-030",
    "number": 1005,
    "chapter": "law",
    "type": "單選題",
    "stem": "警務人員就《防止殘酷對待動物條例》執行相關法例時，根據《警務手冊》，正確的指引包括：63-03(4) (i) 任何警務人員可無需手令而逮捕他有理由相信曾殘酷對待動物的人 (ii) 只有警長級或以上人員如有理由懷疑在任何建築物、車輛或船隻上有人正在或曾經殘酷對待動物，可進入搜查 (iii) 警務人員可以在公眾地方截停檢驗懷疑是曾受殘酷對待的動物",
    "options": [
      [
        "A",
        "只有 iii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "63-03(4)",
    "source": "2020(1)・第30題（原卷題號 186）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-031",
    "number": 1006,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《道路交通規例》，每輛汽車在黑夜時間或能見度低的情況下在道路上行駛時，必須裝有兩盞向前方發出可從合理距離看見白光的燈。「黑夜時間」是指由香港天文台釐定的某段時間：46-07(1,3)",
    "options": [
      [
        "A",
        "落後15分鐘起，至日出前15分鐘止的一段時間"
      ],
      [
        "B",
        "落後15分鐘起，至日出前30分鐘止的一段時間"
      ],
      [
        "C",
        "落前15分鐘起，至日出後15分鐘止的一段時間"
      ],
      [
        "D",
        "落前30分鐘起，至日出後30分鐘止的一段時間"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "46-07(1,3)",
    "source": "2020(1)・第31題（原卷題號 158）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-032",
    "number": 1007,
    "chapter": "ops",
    "type": "單選題",
    "stem": "《警察通例》對「設置路障／檢查站」作出了一些指引，「正確」的包括：41-04(6,7) (i) 路障位置應與彎角距離最少60米 (ii) 所有執行路障職務的人員，包括司機及便衣人員，均須穿著反光背心 (iii) 如因天氣至令交通情況不理想，路障主管必須先獲總區指揮及控制中心批准才可取消路障 (iv) 執行路障職務的人員不應在該處工作超過半小時",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "41-04(6,7)",
    "source": "2020(1)・第32題（原卷題號 60N）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-033",
    "number": 1008,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《家庭及同居關係暴力條例》（第189章），當申請人向區域法院或原訟法庭提出申請時，法庭可發出載有以下任何一項條文的強制令：34-15(64,65) (i) 禁制有家庭關係的另一方對申請人或與申請人同住的兒童施用暴力 (ii) 禁止有家庭關係的另一方進入申請人的居所或申請人居所的指明部分或一處指明地方 (iii) 強制令的有效期最長為12個月 (iv) 強制令有效期內均可附加逮捕授權書，授權警務人員進入某處所逮捕和拘留罪犯。",
    "options": [
      [
        "A",
        "只有 i、iii"
      ],
      [
        "B",
        "只有 ii、iii、iv"
      ],
      [
        "C",
        "只有 i、ii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "34-15(64,65)",
    "source": "2020(1)・第33題（原卷題號 74）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-034",
    "number": 1009,
    "chapter": "ops",
    "type": "單選題",
    "stem": "一部車輛停泊於私家路，令上址交通造成阻塞，警員接報到場應如何處理：PM45-27(2)，48-09(3)",
    "options": [
      [
        "A",
        "向車輛作出票控"
      ],
      [
        "B",
        "通知上址管理人員自行處理"
      ],
      [
        "C",
        "致電司機回來將車輛駛走"
      ],
      [
        "D",
        "將車輛拖走"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM45-27(2)，48-09(3)",
    "source": "2020(1)・第34題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-035",
    "number": 1010,
    "chapter": "ops",
    "type": "單選題",
    "stem": "已取得由警務處發出的「舞獅許可證」的舞獅隊伍抵達表演場地時，當持有許可證副本的警長到場後，作為現場的主管人員，根據《程序手冊》，他應該：31 Annex G (i) 確保主辦人已經到達場地，並持有許可證 (ii) 確保現場所有參加者的資料載列於經核准的許可證名單上 (iii) 如發現參加者與許可證上載列的資料有任何差異，立即更改許可證上的名單",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "31 Annex G",
    "source": "2020(1)・第35題（原卷題號 56）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-036",
    "number": 1011,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《道路交通（公共服務車輛）規例》，的士司機在掌管的士供租用時，為方便找贖，須攜帶不少於：64-11(13) (i) $10面額鈔票或$2或以上面額硬幣達$90 (ii) $1或以下面額硬幣達$10 (iii) $100面額鈔票達$500",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 iii"
      ],
      [
        "C",
        "只有 i、ii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "64-11(13)",
    "source": "2020(1)・第36題（原卷題號 135）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-037",
    "number": 1012,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《保護兒童及少年條例》、《少年犯條例》及警司警誡中，「兒童」及「少年罪犯」界定為：PM21-11，21-16(2)",
    "options": [
      [
        "A",
        "兒童指未滿14歲，少年指14歲或以上而未滿18歲的人"
      ],
      [
        "B",
        "兒童指未滿10歲，少年指16歲或以上而未滿18歲的人"
      ],
      [
        "C",
        "兒童指未滿14歲，少年指16歲或以上而未滿18歲的人"
      ],
      [
        "D",
        "兒童指未滿14歲，少年指14歲或以上而未滿21歲的人"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM21-11，21-16(2)",
    "source": "2020(1)・第37題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-038",
    "number": 1013,
    "chapter": "command",
    "type": "單選題",
    "stem": "《警察通例》第6-01章對警務人員的「行為」訂出了若干的規定。在本題的以下事例中警務人員違反了這些規定：06-01(5,7,16) (i) 一名警員為駐守同區的好友（警員）充當一項貸款合約的擔保人。 (ii) 一名警員的經濟狀況出現了困難，他的上級警長私人借出港幣4,000元給他應急，於一星期後他歸還港幣4,000元予警長。 (iii) 一名警員於休假時，遵照他前任小隊警長的請求，以私人身份協助警長的一位表兄偵查其外甥失的案件。",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "06-01(5,7,16)",
    "source": "2020(1)・第38題（原卷題號 5）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-039",
    "number": 1014,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，警務人員在穿著制服時，「不得」把佩帶的任何珠寶飾物置於制服外，除了：15-01(c)",
    "options": [
      [
        "A",
        "只可佩帶一隻手錶及兩枚戒指"
      ],
      [
        "B",
        "只可佩帶一隻手錶及一枚戒指"
      ],
      [
        "C",
        "由不低於警署警長批准可多於警察通例限制"
      ],
      [
        "D",
        "由警司級人員書面批准可多於警察通例限制"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "15-01(c)",
    "source": "2020(1)・第39題（原卷題號 16）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-040",
    "number": 1015,
    "chapter": "law",
    "type": "單選題",
    "stem": "警務人員於街道上處理非法集結時進行清場行動時，有部份非法集合人士進入商場逃避追捕，警務人員當進入商場時被保安阻止內進，並表示商場為私人地方，警方可根據以下權力進入：",
    "options": [
      [
        "A",
        "Cap 232 s50(1)"
      ],
      [
        "B",
        "Cap 232 s50(3)"
      ],
      [
        "C",
        "Cap 232 s54(2)"
      ],
      [
        "D",
        "Cap 245 s33(6)"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2020(1)・第40題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-041",
    "number": 1016,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "一名單位指揮官認為某人員濫用放取病假的權利，於是以書面要求該員每逢打算放取病假時，向任何政府或醫院管理局醫生求診。如該員出示一張由私家醫生發出的病假證明書，作為他因病缺勤的理由及證明，根據《程序手冊》的處理方法是：09-02(30-31)",
    "options": [
      [
        "A",
        "告知該警員他以此類醫生證明書作為缺勤的理由，不會獲接納作為批准放取病假，並告知他應立即申請放取已預取的假期，以抵銷缺勤的期間"
      ],
      [
        "B",
        "把私家醫生病假證明書轉交衛生署署長作鑑定及處理"
      ],
      [
        "C",
        "批簽該病假證明書，而就違反書面命令一項向他發出口頭警告"
      ],
      [
        "D",
        "有關規定只是對超過兩天的病假才會受到限制，如該員的病假只有一天，便無須採取任何行動"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "09-02(30-31)",
    "source": "2020(1)・第41題（原卷題號 8）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-042",
    "number": 1017,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "女警員在當值時受到男同事性騷擾。根據《程序手冊》，在任何情況下，當向有關性騷擾的投訴人索取詳細資料時：26-22(4) (i) 會見人員的實任職級須最少較投訴人高一級 (ii) 並須屬同一性別 (iii) 有關投訴如正式歸類為性騷擾投訴，員工投訴主任會在接獲投訴後十四個工作天內發出認收函件。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "26-22(4)",
    "source": "2020(1)・第42題（原卷題號 44）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-043",
    "number": 1018,
    "chapter": "command",
    "type": "單選題",
    "stem": "人員以公職身分出席社交或節日活動時，或會獲贈獎券或獲邀參加免費抽獎，他／她們均應婉拒。假如無法婉拒，任何獲得的獎品均應交回主辦者再行抽出幸運兒。如果這樣做會引起冒犯或造成尷尬，應把獎品帶回所屬的單位，應如何處理：06-32(15,20) (i) 在不會引起冒犯或造成尷尬的情形下，把禮物退回饋贈者 (ii) 容易變壞的禮物，例如食物、飲品、鮮花，可由辦事處的同事分享，或擺放在辦事處 (iii) 如情況適宜，且有關禮物的價值不超過5000元，可捐給部門，用作社交活動的抽獎禮物 (iv) 人員私人保留下刻上有關人員的名字的錦旗或其他禮品，但人員須作出申報",
    "options": [
      [
        "A",
        "只有 i、ii、iii"
      ],
      [
        "B",
        "只有 i、ii、iv"
      ],
      [
        "C",
        "只有 i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "06-32(15,20)",
    "source": "2020(1)・第43題（原卷題號 5）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-044",
    "number": 1019,
    "chapter": "ops",
    "type": "單選題",
    "stem": "香港設有法律援助服務，市民可經警署報案室尋求協助。當報案室值日官遇有市民欲申請法律援助時，根據《程序手冊》，他應該：20-26(3-4) (i) 指示他閱讀有關「民事訴訟的法律援助 — 怎樣才能獲得律師的幫助」的單張 (ii) 除指示他在什麼地方可獲取進一步資料外，不應給予其他意見 (iii) 警務人員可以替文盲申請人填寫法律援助的申請表格",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "20-26(3-4)",
    "source": "2020(1)・第44題（原卷題號 24）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-045",
    "number": 1020,
    "chapter": "law",
    "type": "單選題",
    "stem": "警務人員不得把警察槍械指向任何人，不論該槍械上彈與否，除非人員：16-02(4b) (i) 正接受特別槍械訓練課程及練習 (ii) 在武力使用教官的直接監督下 (iii) 使用空彈或作訓練用途附有特別「標記」的彈藥",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "16-02(4b)",
    "source": "2020(1)・第45題（原卷題號 18）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-046",
    "number": 1021,
    "chapter": "ops",
    "type": "單選題",
    "stem": "一名被拘留於警署羈留室的外籍人士，基於種族及宗教信仰的規定，拒絕進食由警署食堂所提供的標準中式食品。根據《程序手冊》，值日官應：11-37(7,11)",
    "options": [
      [
        "A",
        "在獲得一名不低於督察職級人員的許可下，可經由領有食物業牌照的食肆為他提供合適種類的膳食"
      ],
      [
        "B",
        "值日官可自行決定提供任何他喜愛的食物"
      ],
      [
        "C",
        "在被拘留人士同意於自費下，可在食肆訂購他自選的食物"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "11-37(7,11)",
    "source": "2020(1)・第46題（原卷題號 12）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-047",
    "number": 1022,
    "chapter": "ops",
    "type": "單選題",
    "stem": "警方不得應管方的要求而將有關人等驅離處所，除非是接獲某職級的指示而這樣做：FPM71-12",
    "options": [
      [
        "A",
        "總區指揮官"
      ],
      [
        "B",
        "警區指揮官"
      ],
      [
        "C",
        "單位指揮官"
      ],
      [
        "D",
        "小隊指揮官"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM71-12",
    "source": "2020(1)・第47題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-048",
    "number": 1023,
    "chapter": "ops",
    "type": "單選題",
    "stem": "如警務人員接獲違反《私隱條例》的投訴時應採取行動，應首先分辨投訴是只屬於違反保障資料原則，抑或涉及一項罪行，如投訴關乎《私隱條例》所訂罪行，該人員應：72-08(2,4) (i) 開立「求警調查」的報案號碼； (ii) 記錄投訴人個人資料外，事件的扼要內容及發生地點 (iii) 把上述資料轉交值日官作轉介 (iv) 著投訴人自行聯絡私隱專員處理，並提供聯絡資料",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "72-08(2,4)",
    "source": "2020(1)・第48題（原卷題號 142）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-049",
    "number": 1024,
    "chapter": "ops",
    "type": "單選題",
    "stem": "警務人員如對某人自稱是當值執法人員或當值警務人員的身分有懷疑，或須向該名人士行使警察權力，便須採取下列行動：FPM71-16(7) (i) 要求該名人士出示其部門職員證／委任證，並把詳情記錄在警察記事冊中 (ii) 要求該名人士提供一名其部門高級人員的姓名及電話號碼，而該高級人員能夠證明該人士的真正身分 (iii) 要求該名人士停止其行動，然後要求總區指揮及控制中心、警署或其他控制中心（視乎情況而定）協助聯絡上述的高級人員。至於警司或以上職級的人員，則可直接與該部門的高級人員聯絡 (iv) 如未能聯絡到該部門的高級人員，則可先讓該名人士繼續執行其職務，事後才對其部門職員證／委任證所記錄的詳情，進行查核",
    "options": [
      [
        "A",
        "只有 i、iii"
      ],
      [
        "B",
        "只有 ii、iii、iv"
      ],
      [
        "C",
        "只有 i、ii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM71-16(7)",
    "source": "2020(1)・第49題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-1-050",
    "number": 1025,
    "chapter": "command",
    "type": "單選題",
    "stem": "以下情況休班警隊成員被投訴的個案可能歸類為須匯報投訴調查：PGO26-02，AnnexB (i) 休班的警隊成員正式表明身分 (ii) 事件有關的人均得悉其身分而無需表明身分",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO26-02，AnnexB",
    "source": "2020(1)・第50題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-001",
    "number": 1026,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下兩項事例中，有人干犯了「人屋犯法」罪： (i) 一名男子偷取帳幕內的財物 (ii) 一名男子(侵入者)攜帶一把刀，並於凌晨時分進入一間村屋取了財物",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM25-02(3)，25-06(4)",
    "source": "2020(2)・第1題（原卷題號 81）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-002",
    "number": 1027,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下兩項事例干犯了搶劫罪： (i) 一名男子抱起別人的女兒威脅要求該人把財物交出，否則便勒死該女童，然後取走了該人所交出的財物 (ii) 一名男子在展覽館偷取了兩本書，離開時在門外被保安員截停，他於是揮拳襲擊保安員以便逃走",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM24-01(1)，24-02(5)",
    "source": "2020(2)・第2題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-003",
    "number": 1028,
    "chapter": "law",
    "type": "單選題",
    "stem": "如法官或裁判官下令將載有藥物的包裹拆開，則除非他們另有指示，否則應如下列方法處理： (i) 由案件主管或法庭檢控主任在法庭上以新的防干擾財物封套重新密封 (ii) 法庭書記須在場見證，並在封套上簽署，而法官或裁判官必需在場 (iii) 法庭檢控主任或案件主管須在一份說明包裹拆開過程的便箋上簽署，然後將便箋夾附在包裹上，送回有關單位 (iv) 單位指揮官須確保包裹在送交毒品處理組時，附有上述便箋",
    "options": [
      [
        "A",
        "i、iii"
      ],
      [
        "B",
        "i、ii、iii"
      ],
      [
        "C",
        "i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO32-10(1)",
    "source": "2020(2)・第3題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-005",
    "number": 1029,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名男子醉酒及遺失了門匙，於是拾起石頭破窗進入相信是自己的家中，但於內進後才發覺誤闖了鄰居的單位。他干犯了：",
    "options": [
      [
        "A",
        "摧毀或損壞財產罪"
      ],
      [
        "B",
        "人屋犯法罪"
      ],
      [
        "C",
        "嚴重人屋犯法罪"
      ],
      [
        "D",
        "沒有干犯以上罪行"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "31-07(11)",
    "source": "2020(2)・第5題（原卷題號 108）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-006",
    "number": 1030,
    "chapter": "command",
    "type": "單選題",
    "stem": "以下兩項事例中，有人違反了有關「接受利益（行政長官許可）公告」中的規定： (i) 一名軍裝女警長的母親病逝，她的未婚夫給予她港幣30,000元作籌備喪禮的費用，並安慰她不需要償還該筆款項 (ii) 一名偵緝警長於生日前夕，接受了乾女兒送贈價值港幣3,500元的公司禮卷作為生日禮物",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "35-03",
    "source": "2020(2)・第6題（原卷題號 113）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-007",
    "number": 1031,
    "chapter": "command",
    "type": "單選題",
    "stem": "以下事例中的警務人員，違反了「接受利益(行政長官許可)公告」中的規定： (i) 一名警長因職務關係應邀出席一間商業機構的晚宴，並收取了價值港幣500元的書卷作為兒子的禮物 (ii) 一名警長因職務關係應邀出席一個社區團體的宴會，並抽中了價值港幣1200元的獎品，然後帶回家中使用",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "35-03",
    "source": "2020(2)・第7題（原卷題號 115）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-008",
    "number": 1032,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《火器及彈藥條例》授予警察的權力，包括： (i) 警長級或以上職級可進入和視察經營人的處所，以及查驗該處的槍械及彈藥，或開列有關清單 (ii) 警長級或以上職級有合理理由懷疑在公眾地方干犯該等罪行時，搜查該車輛，並在有需要時要求司機停車 (iii) 如警司或以上職級的警務人員認為有合理理由懷疑有人犯了該條例所訂的罪行，並有需要行使這些權力，但申請手令會造成延誤，使進入搜查的目的不能達成，可用書面給予任何警務人員權限",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有i、iii"
      ],
      [
        "C",
        "只有ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM36-06(1c,3,7)",
    "source": "2020(2)・第8題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-009",
    "number": 1033,
    "chapter": "law",
    "type": "單選題",
    "stem": "在一般情況下，被控人的丈夫或妻子並不是可予強迫為控方提供證據的證人。然而，被控人如被控以以下指明罪行，根據《刑事訴訟程序條例》，被控人的丈夫或妻子「可予強迫」為控方提供證據： (i) 涉及襲擊、傷害或恐嚇傷害被控人的丈夫或妻子 (ii) 涉及襲擊、傷害或恐嚇傷害家庭子女或導致家庭子女死亡 (iii) 由企圖、串謀、協助、教唆、慫使、促致或煽惑犯該等罪行所構成",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有i及ii"
      ],
      [
        "C",
        "以上皆是"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "21-33(11)",
    "source": "2020(2)・第9題（原卷題號 27）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-010",
    "number": 1034,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據警務《程序手冊》，當巡邏人員接獲「綁架」的報告時，應立即： (i) 把報案人帶到一處不受干擾的地方，以便獲取真相 (ii) 應立即以無線電通訊機報告並要求派警車到場 (iii) 應陪同報案人步行回署向值日官報告",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有ii"
      ],
      [
        "C",
        "只有ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "27-14(3,4,5)",
    "source": "2020(2)・第10題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-012",
    "number": 1035,
    "chapter": "law",
    "type": "單選題",
    "stem": "在本題的以下兩個事例中，有人「串謀」犯罪： (i) 夫婦二人在電話中向親友訛稱被脅持及威脅，親友在受驚下把港幣100萬元存入了該夫婦的銀行戶口，夫婦於是把款項用作支付買樓的首期 (ii) 一名男子與朋友合謀上演一幕「撞車有人受傷」事件，並企圖向社會福利署申請賠償，事後其中一人因受重創，於是向調查的警員說出了真相",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "16-14(1-5)",
    "source": "2020(2)・第12題（原卷題號 29）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-013",
    "number": 1036,
    "chapter": "law",
    "type": "單選題",
    "stem": "在下列情形襲擊或毆打行為是合法辯護理由包括： (i) 同意：某人參加一項合法的體育活動如拳賽或足球比賽 (ii) 懲教：父母或監護人有權對孩童施予適當或合理的體罰 (iii) 自衛及防止罪案 (iv) 人與人之間常有的接觸",
    "options": [
      [
        "A",
        "只有i、ii、iii"
      ],
      [
        "B",
        "只有i、ii、iv"
      ],
      [
        "C",
        "只有i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "19-05",
    "source": "2020(2)・第13題（原卷題號 39）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-014",
    "number": 1037,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《警隊條例》有關高速追截車輛的指引，如遇有以下的情況，須停止進行高速追截： (i) 已超出有關警車或司機的能力範圍 (ii) 人士所觸犯的罪行性質後，發覺進行高速追截對任何人造成的危險，較被追截人士所造成的危險更大 (iii) 須在實際可行的範圍內盡快通知有關總區指揮及控制中心主管，並設法將在逃車輛的車速及去向通知總區指揮及控制中心",
    "options": [
      [
        "A",
        "只有i、ii"
      ],
      [
        "B",
        "只有i、iii"
      ],
      [
        "C",
        "只有ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "29-12(1,3)",
    "source": "2020(2)・第14題（原卷題號 45）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-015",
    "number": 1038,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，警方應安排以下類型的「交通公具」來載運被拘捕但「肢體傷殘並需倚賴輪椅活動」的疑犯： (i) 醫療輔助隊的車輛 (ii) 香港復康會的復康巴士",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有ii"
      ],
      [
        "C",
        "以上皆是"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "43-17(2)",
    "source": "2020(2)・第15題（原卷題號 105）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-016",
    "number": 1039,
    "chapter": "ops",
    "type": "單選題",
    "stem": "警務人員接獲匿名人士信件與報一個處所內藏有毒品，應： (i) 盡可能確定該項指稱是否屬實 (ii) 確定各入口通道及逃走途徑 (iii) 查明負責人士的身分 (iv) 這些資料沒有其他由觀察及調查或警方記錄所得的事實支持，警務人員不應進入處所。",
    "options": [
      [
        "A",
        "只有i、ii、iii"
      ],
      [
        "B",
        "只有i、ii、iv"
      ],
      [
        "C",
        "只有i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM44-04(10)",
    "source": "2020(2)・第16題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-017",
    "number": 1040,
    "chapter": "law",
    "type": "單選題",
    "stem": "隸屬警隊的文職專業人士（例如法醫科醫生、化驗師或車輛檢驗主任等），如須出庭作證，應發出：",
    "options": [
      [
        "A",
        "出席法庭表格 Pol.335"
      ],
      [
        "B",
        "證人通知書"
      ],
      [
        "C",
        "出席法庭表格或證人通知書均可"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM45-15(3)",
    "source": "2020(2)・第17題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-018",
    "number": 1041,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據程序手冊，錄影會見的準則，包括： (i) 相信會交由區域法院或原訟法庭審理的案件 (ii) 涉及失明或懷疑或已知為智障的疑犯的案件 (iii) 考慮到案件的複雜性、敏感性或案件性質特殊，而錄影會見為探查案件全部事實的最好方法 (iv) 有關罪行可能涉及重大的公眾利益 (v) 按會見人士的要求 (vi) 根據調查單位的總督察或以上職級人員發出的特別指示",
    "options": [
      [
        "A",
        "只有i、ii、vi"
      ],
      [
        "B",
        "只有i、iii、iv、v"
      ],
      [
        "C",
        "只有ii、iii、iv、vi"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "46-37(2)",
    "source": "2020(2)・第18題（原卷題號 113）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-019",
    "number": 1042,
    "chapter": "law",
    "type": "單選題",
    "stem": "如根據某項條例或拘捕令而把一名人士扣留一段指定的時間，有關警署的值日官須負責確保扣留的時間不超過法例規定的期限。根據《警察通例》，如值日官在期限屆滿前幾小時內，仍未接到釋放被扣留人士的指示或授權繼續扣留被扣留人士的拘捕令，則須通知案件主管：",
    "options": [
      [
        "A",
        "6小時"
      ],
      [
        "B",
        "8小時"
      ],
      [
        "C",
        "10小時"
      ],
      [
        "D",
        "24小時"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "49-01(14)",
    "source": "2020(2)・第19題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-020",
    "number": 1043,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據警務手冊拘捕及搜查的一般權力包括： (i) 拘捕的目的是為了將涉嫌犯案的人提控，拘捕是提控的唯一方法 (ii) 便衣警務人員進行拘捕時，必須表明其警務人員身分和出示委任證 (iii) 如須交通工具接載被捕人士，為保安起見，在押解被捕人士上車前應搜查該交通工具 (iv) 任何涉及身體接觸的搜查只可由與被搜查人士同一性別的人員進行",
    "options": [
      [
        "A",
        "只有i、ii"
      ],
      [
        "B",
        "只有i、ii、iv"
      ],
      [
        "C",
        "只有ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "05-03(1,3,6)",
    "source": "2020(2)・第20題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-021",
    "number": 1044,
    "chapter": "law",
    "type": "單選題",
    "stem": "倘被捕人士未滿16歲而又未能立刻帶上少年法庭受審，根據《少年犯條例》（第226章）第4條，警方必須批准他們保釋外出，但下述情形除外： (i) 控罪是殺人罪或其他嚴重罪行 (ii) 為了被捕人士本身利益著想，有需要隔離他們與任何人的聯繫 (iii) 有關的警務人員有理由相信讓被捕人士保釋外出，將妨礙司法公正",
    "options": [
      [
        "A",
        "只有ii"
      ],
      [
        "B",
        "只有i、ii"
      ],
      [
        "C",
        "只有i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "06-06(1)",
    "source": "2020(2)・第21題（原卷題號 6）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-022",
    "number": 1045,
    "chapter": "law",
    "type": "單選題",
    "stem": "人員在法庭上使用記事冊的指引，包括： (i) 取出記事冊觀看前應向法官得到批准 (ii) 人員不得直接讀出筆記內容，記事冊只是用作喚起記憶，翻閱次數不限 (iii) 裁判官、主控官或辯方律師可要求查看該人員的記事冊。如該人員曾翻查記事冊，應立即將記事冊交與法庭書記，不得有任何意見。如未有翻查記事冊，但辯方提出這項要求，應向裁判官或主控官請示 (iv) 查閱記事冊時，不一定只查閱與聆訊中案件有關的部分，該人員不得反對查閱，應相信法庭會保障其利益",
    "options": [
      [
        "A",
        "只有i、iii"
      ],
      [
        "B",
        "只有ii、iv"
      ],
      [
        "C",
        "只有i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "09-07",
    "source": "2020(2)・第22題（原卷題號 10）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-023",
    "number": 1046,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《警察手冊》： (i) 如果某人被控需要證明犯罪意圖的罪行(例如「刑事破壞」罪)，但其後經證實因肆意飲酒以至「醺醉」，以致無能力構想出所指的犯罪意圖，則可以洗脫罪名 (ii) 一名「醺醉」人士如犯上不需要證明特定犯罪意圖的罪行(例如「在公眾地方打鬥」罪)，便不能引用「醺醉」為辯護理由",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "17-10(2)",
    "source": "2020(2)・第23題（原卷題號 33）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-024",
    "number": 1047,
    "chapter": "law",
    "type": "單選題",
    "stem": "在法庭作證時，證人在被問及與以下事情有關的問題，可無須作答： (i) 當問題涉及有關律師與當事人之間對於在專業保密情況下互通的資料或文件 (ii) 當被問及傾向於導致自己或配偶入罪的問題 (iii) 當問題涉及與會計師之間的商業賬項安排",
    "options": [
      [
        "A",
        "只有iii"
      ],
      [
        "B",
        "只有i、ii"
      ],
      [
        "C",
        "只有i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "43-07(1)",
    "source": "2020(2)・第24題（原卷題號 140）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-025",
    "number": 1048,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》規定當一宗牽涉兩方的爭議案獲得解決而彼此均同意私下和解時應： (i) 在案發現場的有關人員應在記事冊上作出記錄，並須要求涉案各方在記事冊有關記錄的下方簽署 (ii) 如爭議的一方或多方拒絕簽署，人員須在記事冊上記錄此事，並在可行情況下註明理由 (iii) 人員須記錄由涉案各方提供的姓名、身分證號碼及地址",
    "options": [
      [
        "A",
        "只有ii"
      ],
      [
        "B",
        "只有i、iii"
      ],
      [
        "C",
        "以上皆是"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM53-08(1-4)",
    "source": "2020(2)・第25題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-026",
    "number": 1049,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，在下列情況，案件主管可考慮把違法者交由憲兵當局人員，按違法者的軍部規則處理： (i) 外國軍部人員因侵犯人身而觸犯香港法律，而受害人並無受傷或只輕微受傷，並與違法者同屬某個國家的武裝部隊。 (ii) 外國軍部人員因損毀財物而觸犯香港法律，而有關財物屬違法者所屬國家的武裝部隊所有。 (iii) 外國軍部人員因損毀一名香港市民的財物而觸犯香港法律，而財物損毀的價值財物損毀的價值不超過港幣2,000元及只是引致該市民輕微受傷。",
    "options": [
      [
        "A",
        "只有ii"
      ],
      [
        "B",
        "只有i、ii"
      ],
      [
        "C",
        "只有i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "23-02(1)",
    "source": "2020(2)・第26題（原卷題號 36）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-027",
    "number": 1050,
    "chapter": "ops",
    "type": "單選題",
    "stem": "當遇上突發現場，警務人員除了須按情況執行包括搶救被困人士、為傷者進行急救和滅火等任務外，根據《程序手冊》，在事發現場的警務人員的其他主要工作包括： (i) 封鎖現場及控制現場的入口 (ii) 查明意外事件或災難的起因 (iii) 處理現場的查問 (iv) 必要時召喚其他方面人員及專家到場協助",
    "options": [
      [
        "A",
        "只有i、ii、iii"
      ],
      [
        "B",
        "只有i、ii、iv"
      ],
      [
        "C",
        "只有ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "25-02(3)",
    "source": "2020(2)・第27題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-028",
    "number": 1051,
    "chapter": "ops",
    "type": "單選題",
    "stem": "在現場處理牽涉親屬關係受害人或被指稱的罪犯時人員應採取的行動： (i) 分開會見受害人和被指稱的罪犯，若可行的話，由相同性別的人員會見他們 (ii) 找出及確認獨立證人及證物 (iii) 確保有關人士的子女得到適當照顧 (iv) 詢問受害人是否想警方以刑事控罪檢控被指稱的罪犯",
    "options": [
      [
        "A",
        "只有i、ii、iii"
      ],
      [
        "B",
        "只有ii、iii"
      ],
      [
        "C",
        "只有i、ii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "34-15(21)",
    "source": "2020(2)・第28題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-029",
    "number": 1052,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據精神健康條例(第136章)警務人員可： (i) 在任何地方發現而又合理懷疑患有精神紊亂的人士扣押，並把他移往安全的地方 (ii) 該人立即需要接受照顧或控制 (iii) 警務人員可使用合理所需的武力（但不可使用手銬鏈帶）",
    "options": [
      [
        "A",
        "只有ii"
      ],
      [
        "B",
        "只有i、ii"
      ],
      [
        "C",
        "只有i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM35-12(5,6,8)",
    "source": "2020(2)・第29題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-030",
    "number": 1053,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據警察通例，路障及檢查站的正確指引包括： (i) 檢查站實際上是小型的路障不一定要使用警察車輛 (ii) 路障必須包括一輛警車和有關設備，一般的設置方式應能使駛經的車輛大幅減慢車速 (iii) 檢查站不會設置於車速限制每小時超過70公里的道路上及在一般情況下，檢查站會設置於不多於兩條行車線的次級或次要道路上",
    "options": [
      [
        "A",
        "只有ii"
      ],
      [
        "B",
        "只有i、ii"
      ],
      [
        "C",
        "只有i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO41-02",
    "source": "2020(2)・第30題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-032",
    "number": 1054,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下兩項事例中的兩位母親，根據《警務手冊》，干犯了「虐待兒童」的個案： (i) 居於公屋的單親母親交給15歲女兒港幣200元作生活費後，便離港前往內地探望朋友兩星期，把女兒獨自留在家中。 (ii) 一對夫婦於凌晨時份發生爭吵，妻子憤而帶同3歲兒子走到居住大廈的天台，用破玻璃樽割脈企圖自殺昏迷，而兒子則飢寒交迫地呆坐在身旁，弄致身體非常虛弱，直到翌日下午才被人發現。",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "21-13",
    "source": "2020(2)・第32題（原卷題號 60）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-033",
    "number": 1055,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下兩項事例中，根據《警務手冊》，「不需要」向影視及娛樂事務處申請： (i) 兩位朋友在酒吧暢飲時，打賭港幣1,000元，推測在電視直播的奧運游泳比賽中誰是冠軍 (ii) 一位經營食品公司的商人，在食品包裝盒內放置中獎標記，顧客如找到該標記即可贏取獎品",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "38-03(2,4)",
    "source": "2020(2)・第33題（原卷題號 132）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-034",
    "number": 1056,
    "chapter": "ops",
    "type": "單選題",
    "stem": "一名巡邏警員票控一位司機違反交通法例，但該司機提出爭辯並拒絕接收警員所發出的定額罰款通知書(Pol 570表格)，根據《警務手冊》，該警員應： (i) 必須將正本交予司機 (ii) 把其他副本如常送交中央交通違例檢控科處理 (iii) 在記事冊內記錄詳情",
    "options": [
      [
        "A",
        "只有i、ii"
      ],
      [
        "B",
        "只有i、iii"
      ],
      [
        "C",
        "只有ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "45-11(13)",
    "source": "2020(2)・第34題（原卷題號 150）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-035",
    "number": 1057,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《道路交通（公共服務車輛）規例》（第374D章）適用於： (i) 公共巴士、公共小巴 (ii) 的士 (iii) 出租汽車許可證經營的私家車 (iv) 專營巴士（即城巴有限公司、新世界第一巴士服務有限公司、九龍汽車有限公司及新大嶼山巴士有限公司所經營的巴士）",
    "options": [
      [
        "A",
        "只有i、ii、iii"
      ],
      [
        "B",
        "只有ii、iii、iv"
      ],
      [
        "C",
        "只有i、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM49-01(1)",
    "source": "2020(2)・第35題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-036",
    "number": 1058,
    "chapter": "law",
    "type": "單選題",
    "stem": "所有酒牌通常會施加下列條件： (i) 提供和妥善管理洗手間設施 (ii) 持牌人須親自管理處所 (iii) 處所不得用作不道德或非法用途 (iv) 不得明知而容許妓女或聲名狼藉的盜賊在處所內 (v) 不得明知而容許不良分子在處所內聚會",
    "options": [
      [
        "A",
        "只有i、ii、iii"
      ],
      [
        "B",
        "只有i、ii、iv"
      ],
      [
        "C",
        "只有iii、iv、v"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM59-08(2)",
    "source": "2020(2)・第36題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-037",
    "number": 1059,
    "chapter": "law",
    "type": "單選題",
    "stem": "警務人員就《防止殘酷對待動物條例》執行相關法例時，根據《警務手冊》，正確的指引包括： (i) 任何警務人員可無需手令而逮捕他有理由相信曾殘酷對待動物的人 (ii) 只有警長級或以上人員如有理由懷疑在任何建築物、車輛或船隻上有人正在或曾經殘酷對待動物，可進入搜查 (iii) 警務人員可以在公眾地方截停檢驗懷疑是曾受殘酷對待的動物",
    "options": [
      [
        "A",
        "只有iii"
      ],
      [
        "B",
        "只有i、ii"
      ],
      [
        "C",
        "只有i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "63-03(4)",
    "source": "2020(2)・第37題（原卷題號 186）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-038",
    "number": 1060,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據警隊條例規定： 警務人員不得成為任何職工會的會員，任何警務人員違反本條的規定，即喪失其繼續為警隊成員的資格",
    "options": [
      [
        "A",
        "警務人員不得成為任何職工會的會員，任何警務人員違反本條的規定，即喪失其繼續為警隊成員的資格"
      ],
      [
        "B",
        "警司級或以下人員不得成為任何職工會的會員，任何警務人員違反本條的規定，即喪失其繼續為警隊成員的資格"
      ],
      [
        "C",
        "警務人員獲得警務署署長批准，才可成為任何職工會的會員"
      ],
      [
        "D",
        "警務人員成為任何職工會的會員，必須於一個月內向直屬上級申報"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "Cap 232 S8",
    "source": "2020(2)・第38題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-040",
    "number": 1061,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》中有關「處理載有個人資料的保安」的指引包括： (i) 載有個人資料的文件不應帶離儲存這些文件的工作地方（包括辦公室及總務室），除非人員在執行職務時須要使用這些文件，例如把文件帶到另一警察處所出席正式會議。 (ii) 人員如須在執行職務以外的時間帶走載有個人資料的文件，必須事先獲得直屬上司（不低於督察級，或如小隊／隊的督察不在場，則不低於警署警長級）口頭批准。 (iii) 如人員須在執行職務以外的時間把列為「限閱」或「機密」的保密文件帶離工作地方，須事先獲得單位指揮官（不低於警司級）口頭批准。",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有i、ii"
      ],
      [
        "C",
        "只有ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO12-16(12,13,20)",
    "source": "2020(2)・第40題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-041",
    "number": 1062,
    "chapter": "command",
    "type": "單選題",
    "stem": "警務人員可在以下情況使用私人流動電話作公事用途： (i) 警隊人員如未獲事先批准，不准使用私人電腦或任何形式的數據儲存裝置作公事用途。遇有特別申請，須呈交警務處助理處長（資訊系統）批核。 (ii) 警隊人員可在不涉及保密資料的情況下，使用私人流動電話作形勢掌握用途，惟不准使用私人流動電話蒐集證據或記錄個人資料。 (iii) 若人員在根據《警隊條例》第10條必須或可能須採取行動的情況下，有需要讓其他警務人員掌握形勢，而當時沒有其他更方便的通訊工具可供使用，則可使用私人流動電話。 (iv) 人員在使用私人流動電話記錄任何資料作形勢掌握之用，應在目的達成後存起有關資料，以便日後作保留證據用途。",
    "options": [
      [
        "A",
        "只有ii、iii"
      ],
      [
        "B",
        "只有i、ii、iii"
      ],
      [
        "C",
        "只有ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO19-21(2k)，FPM19-21(3,4)",
    "source": "2020(2)・第41題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-042",
    "number": 1063,
    "chapter": "ops",
    "type": "單選題",
    "stem": "如市民提出要求，軍裝警務人員應出示委任證，除非： (i) 該人不是正處理案件中的相關市民 (ii) 情況不容許 (iii) 出示委任證會影響警隊行動及／或危及有關人員的安全 (iv) 要求不合理。",
    "options": [
      [
        "A",
        "只有i、iii"
      ],
      [
        "B",
        "只有i、ii、iv"
      ],
      [
        "C",
        "只有ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "20-14",
    "source": "2020(2)・第42題（原卷題號 26）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-043",
    "number": 1064,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "有關性騷擾的投訴指引，包括： (i) 有關性騷擾的投訴，應在指稱的事件發生後12個月內盡快提出 (ii) 會見人員的實任職級須最少較投訴人高一級 (iii) 投訴人提出性騷擾投訴時，須表露自己的身分",
    "options": [
      [
        "A",
        "只有ii"
      ],
      [
        "B",
        "只有i、ii"
      ],
      [
        "C",
        "只有ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM26-22(3,6)",
    "source": "2020(2)・第43題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-044",
    "number": 1065,
    "chapter": "ops",
    "type": "單選題",
    "stem": "在一般情況下，當警方歸還認領人的財物是一筆「超過港幣5000元」的現金時，根據《程序手冊》，其中一名見證人必須是「某職級或以上職級」的人員。",
    "options": [
      [
        "A",
        "警長級或以上"
      ],
      [
        "B",
        "警署警長或以上"
      ],
      [
        "C",
        "督察級或以上職級"
      ],
      [
        "D",
        "總督察或以上"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM30-06(16)",
    "source": "2020(2)・第44題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-045",
    "number": 1066,
    "chapter": "command",
    "type": "單選題",
    "stem": "警務人員可根據以下情況向傳媒披露資料： (i) 若情況嚴峻或特殊，考慮到公眾安全受到威脅 (ii) 披露資料應由主要單位指揮官授權，而所披露的資料應限於為達到拘捕疑犯的目的而必須披露的細節 (iii) 披露個人資料或有礙刑事程序的資料可能會引致循民事法律程序提出的誹謗訴訟。",
    "options": [
      [
        "A",
        "只有ii"
      ],
      [
        "B",
        "只有i、ii"
      ],
      [
        "C",
        "只有ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM39-03(10)",
    "source": "2020(2)・第45題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-046",
    "number": 1067,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《程序手冊》有關「簽發和保存記事冊」的指引，倘若人員寫滿記事冊後把它保留超過某段時間，又無合理解釋，當局會考慮採取紀律行動：",
    "options": [
      [
        "A",
        "超過30個曆日"
      ],
      [
        "B",
        "超過60個曆日"
      ],
      [
        "C",
        "超過一年"
      ],
      [
        "D",
        "超過兩年"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "53-06(20)",
    "source": "2020(2)・第46題（原卷題號 129）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-047",
    "number": 1068,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，警隊每名人員必須遵照以下各項的警隊資訊保安政策及其具體指示： (i) 取用資料政策－取用資料時要根據「按需知道」為原則。 (ii) 資料管制政策－須採取保安措施保護敏感或機密資料，例如使用警隊提供的工具進行加密，以及利用密碼保護電子檔案／數據。 (iii) 網絡保安政策－在任何情況下，人員不得把列為「限閱」或以上級別的警察資料，在沒有加密的情況下經互聯網或其他不可靠的領域傳送。",
    "options": [
      [
        "A",
        "只有i、ii"
      ],
      [
        "B",
        "只有i、iii"
      ],
      [
        "C",
        "只有ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "19-21(2)",
    "source": "2020(2)・第47題（原卷題號 25）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-048",
    "number": 1069,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據程序手冊警方檢取屬於羈留人士財物正確處理方法： (i) 如無身分證明文件，替被羈留人士拍攝即影即有照片，在照片背面記下被羈留人士的姓名、拘捕人員的姓名及警務處職員編號和報案號碼。即影即有照片須放入另一防干擾財物封套內，並在通用資訊系統羈留記錄的「被羈留人士財物」欄內列為特別項目，登記該封套和所載物品 (ii) 如發現被羈留人士財物中有美沙酮治療卡及／或任何其他醫療卡，確保取出放進另一個防干擾財物封套內，並在通用資訊系統羈留記錄的「被羈留人士財物」欄內列為特別項目，登記該封套和所載物品",
    "options": [
      [
        "A",
        "只有i"
      ],
      [
        "B",
        "只有ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM49-05(1c,e)",
    "source": "2020(2)・第48題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-049",
    "number": 1070,
    "chapter": "law",
    "type": "單選題",
    "stem": "警務人員在法庭作證時，以下為正確指引： (i) 警務人員在法庭作供時，可參閱記事冊以助記憶。至於參閱與否，完全由有關人員自行決定。為表示禮貌，在首次參閱記事冊之前，人員應先要求法庭批准 (ii) 如人員用記事冊幫助記憶，該記事冊不一定會成為呈堂證物，但法庭不可要求查閱記事冊。 (iii) 在事發時或事發後不久記憶猶新時，將各人對該事件的記憶匯集起來，記在記事冊內互簽彼此的記事冊，以表明這是真確及經同意的記錄，其後，在作證之前，各自閱讀所作的記錄，以助記憶。 (iv) 除非法庭有所指示，否則證人不得在作證後離開證人台。在步下證人台後，證人不得離開法庭，直至裁判官或主控官准許他離開。警務人員必須在其記事冊上記錄離開法庭的時間。",
    "options": [
      [
        "A",
        "只有i、iv"
      ],
      [
        "B",
        "只有i、iii、iv"
      ],
      [
        "C",
        "只有ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO45-48(1-3)，FPM53-04(1,3)",
    "source": "2020(2)・第49題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-2-050",
    "number": 1071,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《警務手冊》，當警務人員為「文盲」(不能閱讀)的證人或疑犯錄取口供時，應遵照《查問疑犯及錄取口供的規則及指示》的規定，包括： (i) 若證人或疑犯不能閱讀或拒絕閱讀口供，須有一名高級警務人員在場見證警方向該人覆讀口供及／或證明當時發生的事情 (ii) 在場高級警務人員應簽署以證明口供無訛及確認口供為其所講事實的真確記錄 (iii) 警務人員可視乎案件的複雜程度及口供作為證據的重要性，考慮向文盲的疑犯或證人以錄影會面方式錄取口供，以確保可真實地記錄錄取口供時的情況",
    "options": [
      [
        "A",
        "只有ii"
      ],
      [
        "B",
        "只有i、iii"
      ],
      [
        "C",
        "只有ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "10-07",
    "source": "2020(2)・第50題（原卷題號 11）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-001",
    "number": 1072,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名青年在公園內推倒一名女子意欲搶走她的頸鏈，女子反抗及呼叫，青年見事敗慌忙逃走，而該女子的頸鏈則幸保不失。該青年屬干犯了：",
    "options": [
      [
        "A",
        "盜竊罪"
      ],
      [
        "B",
        "企圖搶劫罪"
      ],
      [
        "C",
        "意圖搶劫而襲擊他人罪"
      ],
      [
        "D",
        "沒有干犯上述罪行"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(3)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "24-03",
    "source": "2020(3)・第1題（原卷題號 77）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-002",
    "number": 1073,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下兩項事例中，有人干犯了「入屋犯法」罪： (i) A是屋子的擁有人，他將一房間分租給B，並闖進B的房間意圖偷了一部相機 (ii) 酒店一名清潔員進入客人房間打掃期間，見到房間內有現金放於桌上，一時貪念將現金取走",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(3)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "25-05",
    "source": "2020(3)・第2題（原卷題號 82N）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-003",
    "number": 1074,
    "chapter": "law",
    "type": "單選題",
    "stem": "A以模特兒公司為名騙取他人上模特兒課堂，並遊說B介紹C前往上堂，B明知A騙取他人，但仍介紹C，及與C一同上模特兒課堂，C最後被騙取30萬上課堂，事例中有人干犯：",
    "options": [
      [
        "A",
        "A及B干犯欺詐罪"
      ],
      [
        "B",
        "A干犯了欺詐罪，B干犯了以欺騙手段取得財產罪"
      ],
      [
        "C",
        "A干犯了欺詐罪，B干犯了以欺騙手段逃避法律責任罪"
      ],
      [
        "D",
        "A干犯了以欺騙手段取得財產罪，B干犯了以欺騙手段逃避法律責任罪"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(3)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM27-5(2,11)",
    "source": "2020(3)・第3題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-004",
    "number": 1075,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下兩項事例中，有人干犯「勒索」罪： (i) 公司主管錯誤地永久刪除了公司電腦內的客戶資料，一名員工發現事件後，恫嚇該主管要求協助取得某私人會所的會員資格，才不會向經理揭發事件。 (ii) 男經理發現女店員偷去了一批貨辦，恫嚇要求該女店員與他性交，才不會把事件向警方舉報。",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "28-04",
    "source": "2020(3)・第4題（原卷題號 94）",
    "alsoFrom": [
      "2020(2)・第4題（原卷題號 94）"
    ]
  },
  {
    "id": "pdf-2020-3-005",
    "number": 1076,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下事例干犯了摧毀或損壞財產罪： (i) 甲和乙二人為同事，二人因工作問題發生糾紛後，甲在無人在公司時，將乙在電腦部分資料刪除 (ii) 一名新租客租住一個單位後，發現鄰居植物生長的樹枝令其窗戶未能開啟，租客將樹枝剪走",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(3)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM31-02(1,4,5,1A(b),6c)",
    "source": "2020(3)・第5題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-006",
    "number": 1077,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名休班警務人員，目擊一宗刑事毀壞案件發生，於是上前制止並表示自己為休班警務人員後被襲擊，令休班警員前臂骨折，該男子干犯了： (i) 襲擊或抗拒警務人員 — 警隊條例 (ii) 摧毀或損壞財產 (iii) 襲擊、抗拒及阻撓警務人員 (iv) 襲擊致造成身體傷害",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "只有 ii、iv"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(3)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2020(3)・第6題（原卷題號 3）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-007",
    "number": 1078,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名男子在不知情下購買了賊贓，但當他知道來源後，便假稱該(賊贓)物品是從總代理購來的，把賊贓出售了給女朋友。該男子干犯了：",
    "options": [
      [
        "A",
        "處理贓物"
      ],
      [
        "B",
        "以欺騙手段取得財產"
      ],
      [
        "C",
        "以欺騙手段逃避法律責任"
      ],
      [
        "D",
        "沒有干犯以上罪行"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(3)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "23-04(7,8)",
    "source": "2020(3)・第7題（原卷題號 72）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-008",
    "number": 1079,
    "chapter": "law",
    "type": "單選題",
    "stem": "《普通法》中的在公職中行為失當罪行的構成要素，除了是「公職人員」外，還包括： (i) 在執行公職期間或執行有關公職時 (ii) 蓄意或有意地 (iii) 自行作出有罪的失當行為 (vi) 有關的失當的行為即使屬於微不足道",
    "options": [
      [
        "A",
        "只有 i、ii、iii"
      ],
      [
        "B",
        "只有 i、iii、iv"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(3)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "35-09(2)",
    "source": "2020(3)・第8題（原卷題號 117）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-009",
    "number": 1080,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《火器及彈藥條例》，任何人「管有仿製火器」即屬犯罪，除非他能令裁判官信納以下的「辯護理由」： (i) 在有關時間，他的年齡在14歲以下 (ii) 他是以仿製火器的經營人或其受僱人的身分管有該等仿製火器 (iii) 他管有仿製火器的目的並不會危害公眾安寧，亦非以犯罪為目的",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(3)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "36-03(19)",
    "source": "2020(3)・第9題（原卷題號 120）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-011",
    "number": 1081,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，當警務人員接獲「綁架」的報告時，必須依照下列「首要原則」採取行動： (i) 被綁架者獲安全釋放 (ii) 尋找證人以便日後檢控 (iii) 拘捕犯案人",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(3)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "27-14(1)",
    "source": "2020(3)・第11題（原卷題號 46）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-012",
    "number": 1082,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，未經警司級或以上的人員批准，「不」得把有關自殺或企圖自殺事件的資料向下列以外的任何人士披露： (i) 提供診療或社會援助的醫生或人員 (ii) 社會福利署的職員(但須由社會福利署署長特別要求) (iii) 根據有關條例的規定，獲委派負責在其權力範圍內調查該宗意外或事件的督察(例如工業意外督察) (iv) 死者家人所委託的律師披露",
    "options": [
      [
        "A",
        "只有 i、ii、iii"
      ],
      [
        "B",
        "只有 i、iii、iv"
      ],
      [
        "C",
        "以上皆是"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(3)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "38-03(1)",
    "source": "2020(3)・第12題（原卷題號 56）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-013",
    "number": 1083,
    "chapter": "law",
    "type": "單選題",
    "stem": "警方若要引用《侵害人身罪條例》的「襲擊、抗拒或故意阻撓警務人員」罪來作出檢控，控方必須證明： (i) 受害人是警務人員，或在協助該警務人員的人士。 (ii) 當時警務人員正當執行職務。 (iii) 受害人遭受襲擊、抗拒或阻撓 (iv) 受害人必須已經表露自己警察身份",
    "options": [
      [
        "A",
        "只有 i、ii、iii"
      ],
      [
        "B",
        "只有 i、iii、iv"
      ],
      [
        "C",
        "只有 ii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(3)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "19-10",
    "source": "2020(3)・第13題（原卷題號 43）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-014",
    "number": 1084,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據警察通例，警務人員在使用手鐐鍊帶時應考慮： (i) 如要對少年或患病、受傷、年老、肢體傷殘或懷孕人士扣上手鐐鍊帶，必須審慎考慮理由是否充分。 (ii) 如使用警車運送被扣上手鐐鍊帶的人，必須安排該人坐於座位上和妥為繫上安全帶。 (iii) 如有可能，該人應由設有圍網隔板分開後座與前面車廂的警車運送和坐於後座。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 29-11(10,17)",
    "source": "2020(3)・第14題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-015",
    "number": 1085,
    "chapter": "ops",
    "type": "單選題",
    "stem": "以下事例可作出拘捕： (i) 處理「沒有獲發給公開籌款許可證而組織／參與公開籌款活動」，違例者受到警告並獲告知會被票控但仍拒絕停止該項非法籌款活動 (ii) 處理自建築物意外掉下花盆案件中，有人嚴重受傷",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(3)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM43-01(3f,)",
    "source": "2020(3)・第15題（原卷題號 55）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-016",
    "number": 1086,
    "chapter": "law",
    "type": "單選題",
    "stem": "警務人員未有搜查令或授權書搜查處所時，應： (i) 警務人員於獲得擁有人／佔用人的同意進入任何處所執行搜查後，如該擁有人／佔用人其後不同意，則警務人員須立即離開。 (ii) 如該擁有人／佔用人同意，則警務人員須把此事記錄在其記事冊內，向該人覆讀有關記項及請該人自己閱讀，並請該表示同意的人在記項旁邊簽署。 (iii) 警務人員獲擁有人／佔用人准許進入處所內作一般查問，及警務人員在進入處所時並不預期會執行搜查及搜集證據，則擁有人／佔用人不需要在人員的記事冊記項內簽署。 (iii) 若人員進入處所內向擁有人／佔用人進行查問，而其後決定執行搜查的話，則上述第 i 及 ii 段的條文適用",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 44-04(2,3)",
    "source": "2020(3)・第16題（原卷題號 66）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-017",
    "number": 1087,
    "chapter": "law",
    "type": "單選題",
    "stem": "有關「少年法庭」的描述，在本題的選擇中，「正確的」是： (i) 除非法庭特別准免，否則少年無論在任何法庭受審，他的父母或監護人在他每次出庭時亦必須出庭 (ii) 無須裁判官的特別許可，所有關心該受審少年的人士(例如他的老師或朋友)，都可以出席少年法庭 (iii) 除「殺人」罪外，如少年在少年法庭「以外」的法庭被判罪名成立，例如與成人共同被控，案件可以交由少年法庭判刑",
    "options": [
      [
        "A",
        "只有 iii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(3)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "41-02(6),41-03(2),41-06(1)",
    "source": "2020(3)・第17題（原卷題號 138）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-018",
    "number": 1088,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，犯事者通常會獲准保釋，除非是： (i) 警方根據手令拘捕犯事者，而手令中並無載明可予保釋 (ii) 犯事者干犯了兇暴性的罪行 (iii) 犯事者可能棄保潛逃 (iv) 犯事者可能干擾證人、妨礙調查工作或試圖妨礙司法公正",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii、iv"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(3)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "47-01",
    "source": "2020(3)・第18題（原卷題號 115）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-019",
    "number": 1089,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據程序手冊，被警方羈留人士在醫院及診所的保安，以下為正確指引： (i) 人員將被警方拘留人士押往醫院或診所接受檢驗或治療時，可為該人扣上手鐐或連手鐐鍊帶，但必須符合《警察通例》第29章的規定。 (ii) 被拘留人士並無被扣上連手鐐鍊帶，警長或以上職級的人員須授權押送人員攜帶連手鐐鍊帶以備不時之需。 (iii) 押送人員應在無法對被警方拘留人士保持直接而嚴密的監視（例如當該人接受檢驗、X光治療或如廁）時，才使用連手鐐鍊帶。 (iv) 在進行上述檢驗或X光治療前，如無法直接監視，押送人員應以手鐐／連手鐐鍊帶將被警方拘留人士扣在一固定物件旁，但事前須獲得主診醫生同意",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii、iv"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM49-13(2,3)",
    "source": "2020(3)・第19題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-020",
    "number": 1090,
    "chapter": "law",
    "type": "單選題",
    "stem": "成文法所載的市民一般拘捕權可應用於「可逮捕罪行」上，而「可逮捕罪行」是指： (i) 由法律訂定判處或可依法被判入獄超過12個月的罪行 (ii) 企圖犯法未遂的行為(法律訂定判處或可依法被判入獄超過12個月的罪行) (iii) 可依法被判12個月監禁 (iv) 於首次被定罪可被判監禁",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 iii、iv"
      ],
      [
        "C",
        "只有 i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(3)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "05-06(1,2)",
    "source": "2020(3)・第20題（原卷題號 4）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-021",
    "number": 1091,
    "chapter": "law",
    "type": "單選題",
    "stem": "「拘捕令」內須註明的各項資料及內容： (i) 簽發手令者的姓名或類別，通常是全港警務人員 (ii) 要拘捕的人的姓名 (iii) 拘捕該人的原因 (iv) 把該人拘捕和帶上法庭的指示",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii、iv"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "12-02(2)",
    "source": "2020(3)・第21題（原卷題號 12）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-022",
    "number": 1092,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "在本題的事例中，一名警長正安排為兩名罪案受害人拍攝傷勢照片。根據《警務手冊》，鑑證科攝影師負責拍攝罪案受害人傷勢的照片，但在拍攝時須遵守以下規定： (i) 如果受害人不省人事或無能力作決定，必須在獲得醫生同意後才可拍照。 (ii) 如果受害人是清醒的，除徵求醫生的同意外，亦須獲受害人或其監護人的同意。 (iii) 醫生必須證明受害人的病況適宜拍照，以及把傷口的紗布拆去亦無不妥。",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "13-11(1)",
    "source": "2020(3)・第22題（原卷題號 13N）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-023",
    "number": 1093,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據查問疑犯及錄取口供的規則及指示查問兒童及青少年時應盡量安排一名家長或監護人在場，除非： (i) 警方在該名兒童或青少年犯案的一刻或偶然間碰上而當場將他逮捕，需要立刻查問經過 (ii) 未能聯絡到其父母或監護人；或其父母或監護人拒絕前往警方進行會見的地方 (iii) 延遲聯絡該名兒童或青少年的父母或監護人會拖延開查問的時間，以致日後警方如試行將兒童或青少年的任何招認口供呈堂作證時，可能因延誤查問而遭受指摘 (iv) 警方在物色一名年齡在18歲或以上、與被接見人的性別相同、並非警務人員或受僱於警方的文職人員、而又會關心該名兒童或青少年的幸福的適當成人，可能遭遇困難",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii、iv"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM14-08(9)",
    "source": "2020(3)・第23題（原卷題號 18N）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-024",
    "number": 1094,
    "chapter": "ops",
    "type": "單選題",
    "stem": "內地與香港特區簽定的相互通報機制包括： (i) 觸犯刑事罪行而被香港警方、香港海關、入境事務處或廉政公署正式落案檢控 (ii) 在香港非正常死亡 (iii) 只被控未經許可而在香港入境或逗留 (iv) 只被控違反逗留條件 (v) 被捕及經查問後獲釋",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、ii、iv"
      ],
      [
        "C",
        "只有 ii、iii、v"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(3)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "21-08(14,15a-c)",
    "source": "2020(3)・第24題（原卷題號 25）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-025",
    "number": 1095,
    "chapter": "ops",
    "type": "單選題",
    "stem": "一名男子質疑警務人員正在採取的行動侵犯了他的權利，根據《警務手冊》，該人員應： (i) 向該人解釋正行使的權力及理由 (ii) 把事件記錄在自己的警察記事冊內，說明所行使權力的性質及理由 (iii) 如該人不接受解釋，則事件應視為投訴警察個案處理",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "44-06(1)",
    "source": "2020(3)・第25題（原卷題號 145）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-027",
    "number": 1096,
    "chapter": "ops",
    "type": "單選題",
    "stem": "倘若不知道或未能即時核實涉案兒童的年齡，涉嫌觸犯罪行的兒童明顯未滿10歲，人員須： (i) 如該名兒童當時是由其父母或監護人陪同，可要求其父母或監護人陪同該名兒童前往就近警署，以記錄事件的詳情。若該名父母或監護人拒絕，人員須把事件、兒童及任何陪同的父母或監護人的詳情記錄在記事冊內，並須於給予該名兒童警告後，准許他／她離開 (ii) 如該名兒童並未有其他人陪同，把他／她帶返就近警署 (iii) 如該名兒童看來需要照顧或保護，根據《程序手冊》／《警察通例》第34-05條所載的規定，把他／她帶返警署以便採取進一步行動。",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "34-18(3)",
    "source": "2020(3)・第27題（原卷題號 78N）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-028",
    "number": 1097,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據警察通例，某職級人員如對路障及檢查站安全、資源或是否需要繼續有關行動產生懷疑，便應立即通知總區指揮及控制中心當值主管，並建議採取的適當行動：",
    "options": [
      [
        "A",
        "任何警務人員"
      ],
      [
        "B",
        "警長"
      ],
      [
        "C",
        "警署警長"
      ],
      [
        "D",
        "路障主管必須先獲總區指揮及控制中心批准才可取消路障"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(3)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "41-04(8d(ii))",
    "source": "2020(3)・第28題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-029",
    "number": 1098,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據程序手冊違例泊車規例，人員應根據違例事項的嚴重程度而決定採取所需的執法行動，包括口頭上要求司機將車駛走、發出定額罰款告票或把車輛拖走。在正常情況下採取執法行動，以下為正確指引： (i) 即使司機在場，如果車輛造成嚴重阻塞或雙行泊車，人員亦須事先給予警告才可發出定額罰款告票 (ii) 即使司機在場，如該區設有適當標誌，註明違例停泊的車輛會在無需警告的情況下獲發告票，警務人員或交通督導員應立即發出定額罰款告票",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "以上皆是"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(3)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM64-04(9c,d)",
    "source": "2020(3)・第29題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-030",
    "number": 1099,
    "chapter": "law",
    "type": "單選題",
    "stem": "本題的事例中，警務人員如要進入一間懷疑有未成年少女作賣淫用途的單位調查，必須先獲得警務處處長書面授權。而根據《保護兒童及少年條例》，該授權書會發給：",
    "options": [
      [
        "A",
        "不低於警長職級的警務人員"
      ],
      [
        "B",
        "不低於警署警長職級的警務人員"
      ],
      [
        "C",
        "不低於督察級的警務人員"
      ],
      [
        "D",
        "不低於總督察級的警務人員"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(3)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "21-09",
    "source": "2020(3)・第30題（原卷題號 55）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-031",
    "number": 1100,
    "chapter": "ops",
    "type": "單選題",
    "stem": "以下收債有關的舉報會界定為「高度威脅」： (i) 該項作為本身具備性質嚴重的因素（例如：普通襲擊） (ii) 收債行動是由在澳門賭博或非法活動所引致的債項而造成的 (iii) 收債行動是由合法的債項所引致，但在尋找貸款或欠繳款項時具有隱藏和過高的收費 (iv) 接獲舉報的值日官，或總督察（刑事）／（調查），認為案件具備由刑事單位負責調查的要素",
    "options": [
      [
        "A",
        "只有 i、iv"
      ],
      [
        "B",
        "只有 i、ii、iii"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM27-17(3)",
    "source": "2020(3)・第31題",
    "alsoFrom": [
      "2021(2)・第2題"
    ]
  },
  {
    "id": "pdf-2020-3-032",
    "number": 1101,
    "chapter": "ops",
    "type": "單選題",
    "stem": "警務人員可檢驗任何正在道路上使用的車輛。但是根據《警務手冊》，他必須有理由相信該車輛符合以下規定，才可「指示有關司機把該車輛駛往指明的檢驗中心」： (i) 該車輛曾涉及一宗意外 (ii) 該車輛不宜於道路上使用 (iii) 該車輛未有展示有效的行車證 (iv) 該車輛不符合車輛廢氣排放標準",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、ii、iv"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(3)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "45-24(4,5)",
    "source": "2020(3)・第32題（原卷題號 54）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-033",
    "number": 1102,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《道路交通（泊車）規例》，在泊車處連續停泊車輛超過若干時間即屬違法：",
    "options": [
      [
        "A",
        "12小時"
      ],
      [
        "B",
        "24小時"
      ],
      [
        "C",
        "48小時"
      ],
      [
        "D",
        "72小時"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(3)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "48-03(4)",
    "source": "2020(3)・第33題（原卷題號 162）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-034",
    "number": 1103,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《交通法例》，正在道路駕駛的「司機」違反了有關「配用安全帶」的規定： (i) 貨車上一名14歲的前排座位乘客沒有穩妥繫上安全帶 (ii) 私家車內的後排座位乘客沒有穩妥繫上安全帶",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "以上皆是"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(3)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "51-04",
    "source": "2020(3)・第34題（原卷題號 167）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-035",
    "number": 1104,
    "chapter": "law",
    "type": "單選題",
    "stem": "套取指模及將指模交鑑證科正確的指引包括： (i) 警務人員可以替性別不相同的人套取指模，但應安排另一名警務人員在場見證 (ii) 電子指模須盡快及無論如何在拘捕後24小時內，透過指紋及掌紋活體掃描系統（FPLS）送交鑑證科",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(3)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO46-01,46-02",
    "source": "2020(3)・第35題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-036",
    "number": 1105,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《應課稅品（酒類）規例》，持牌人： (i) 准許18歲以下的人入場，只要該人不在處所內飲用令人醺醉的酒類 (ii) 不可僱用15歲以下的人提供服務，即使所提供的服務在處所以外地方執行",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "以上皆是"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(3)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "59-08(9)",
    "source": "2020(3)・第36題（原卷題號 185）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-037",
    "number": 1106,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下事例干犯入境條例中「攜帶身分證明文件」的規定： (i) 一個由北京來港旅客，身上無身分證明文件，但有酒店房卡 (ii) 一名15歲兒童，身上無身分證明文件，但持有學習簽證 (iii) 一名14歲兒童，身上無身分證明文件",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "以上皆是"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM53-08(4)",
    "source": "2020(3)・第37題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-039",
    "number": 1107,
    "chapter": "command",
    "type": "單選題",
    "stem": "「政治活動」定義包括： (i) 支持或參與政治團體的政治活動； (ii) 非為執行職務而公開發表政治言論（包括向傳播媒介發言）； (iii) 派發政治刊物； (iv) 為任何候選人的政治觀點或競選政綱宣傳或辯護； (v) 為政治團體拉票或助選。",
    "options": [
      [
        "A",
        "只有 iii、iv"
      ],
      [
        "B",
        "只有 i、ii、iii、iv"
      ],
      [
        "C",
        "只有 i、iii、iv、v"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 06 引言",
    "source": "2020(3)・第39題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-040",
    "number": 1108,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，警務人員除非獲得某職級人員的批准，否則不得把案件檔案或文件複印或交予任何人或非政府團體。",
    "options": [
      [
        "A",
        "總督察或以上"
      ],
      [
        "B",
        "警司或以上"
      ],
      [
        "C",
        "高級警司或以上"
      ],
      [
        "D",
        "總警司或以上"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "12-10(8)",
    "source": "2020(3)・第40題（原卷題號 12）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-041",
    "number": 1109,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《程序手冊》有關「簽發和保存記事冊」的指引，倘若人員寫滿記事冊後把它保留超過某段時間，又無合理辯解，當局會考慮採取紀律行動：",
    "options": [
      [
        "A",
        "超過30個曆日"
      ],
      [
        "B",
        "超過60個曆日"
      ],
      [
        "C",
        "超過一年"
      ],
      [
        "D",
        "超過兩年"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "53-06(20)",
    "source": "2020(3)・第41題（原卷題號 129）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-042",
    "number": 1110,
    "chapter": "command",
    "type": "單選題",
    "stem": "除非獲得某職級同意，否則不得將委員會的會議事項公開，或向新聞界或任何不受這些會議事項影響的公職人員透露。",
    "options": [
      [
        "A",
        "警務處處長"
      ],
      [
        "B",
        "警務處副處長(行動)"
      ],
      [
        "C",
        "警務處副處長(管理)"
      ],
      [
        "D",
        "任何職級都不可"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(3)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM17-04(7)",
    "source": "2020(3)・第42題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-043",
    "number": 1111,
    "chapter": "ops",
    "type": "單選題",
    "stem": "警車只可在安全及以下情況超速： (i) 情況緊急 (ii) 採取執法行動 (iii) 進行駕駛相關訓練",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "18-05(2)",
    "source": "2020(3)・第43題（原卷題號 20）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-044",
    "number": 1112,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《程序手冊》，人員在放假離港往外地旅遊前，可「自行決定」是否把委任證交給某職級人員代為保存：",
    "options": [
      [
        "A",
        "其單位指揮官(特定人員)"
      ],
      [
        "B",
        "單位輔指揮官(特定人員)"
      ],
      [
        "C",
        "小隊指揮官"
      ],
      [
        "D",
        "警長"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(3)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "20-14(17)",
    "source": "2020(3)・第44題（原卷題號 22）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-045",
    "number": 1113,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，以下事項都顯示有關人員的誠信可能受到質疑： (i) 過度賭博或其他應受斥責的原因導致無力償還債項； (ii) 調查案件期間與案件證人或疑犯發展不正當關係，如性關係/親密關係； (iii) 與刑事或與三合會有關的活動，例如參與色情活動、高利貸、勒索、販毒、非法賭博或以不法手段追收債項等",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "26-03(3)",
    "source": "2020(3)・第45題（原卷題號 34）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-046",
    "number": 1114,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《警察通例》，須密封在「貴重財物封套」內： (i) 由報案室警員在警署會面室內拾獲的一張已投注但尚未有賽果的賽馬彩票。 (ii) 由市民拾獲交給警方的一張有效的香港駕駛執照。 (iii) 由巡邏警員在街道上拾獲的一個價值港幣500元的小型照相機 (iv) 在一宗嚴重交通意外事件中，警方從昏迷了的電單車司機身上檢獲的一筆現金，合共港幣1500元。",
    "options": [
      [
        "A",
        "只有 ii、iv"
      ],
      [
        "B",
        "只有 i、ii、iv"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2020(3)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "30-03(1)",
    "source": "2020(3)・第46題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-047",
    "number": 1115,
    "chapter": "ops",
    "type": "單選題",
    "stem": "警務人員如接獲有人投訴在公眾地方拍攝外景的公司構成阻礙、發出噪音、觸犯交通規例及／或造成其他滋擾，又或遇到這些情況時，應評估當時情況，倘證實有人干犯此等罪行，便須： (i) 勸喻拍攝外景的電影公司立即停止製造阻礙、噪音或其他滋擾 (ii) 如勸喻無效，警告攝製影片的負責人，他可能因製造阻礙、噪音或其他滋擾而被票控 (iii) 如警告不能達到預期目的，應向警察公共關係科要求協助 (iv) 將事件及所採取的行動，通知警察公共關係科總警司（經辦人：總督察（影視聯絡組））",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 iii、iv"
      ],
      [
        "C",
        "只有 i、ii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2020(3)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "39-12",
    "source": "2020(3)・第47題（原卷題號 93）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-048",
    "number": 1116,
    "chapter": "command",
    "type": "單選題",
    "stem": "現役警務人員在未取得警務處處長同意前，不得擁有或管理任何形式的公共交通工具，本通例所指的公共交通工具包括： (i) 公共或私家巴士 (ii) 公共或私家小巴 (iii) 的士 (iv) 領有有效出租汽車許可證的私家車",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 iii、iv"
      ],
      [
        "C",
        "只有 i、ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "51-03(1)",
    "source": "2020(3)・第48題（原卷題號 81N）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-049",
    "number": 1117,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "警長作為一位監督人員，應確保屬下人員在使用記事冊時遵守《警察通例》的規定。為此目的，根據《警察通例》： (i) 初級警務人員在開始值班時，應向其直屬上司出示他現時所使用的記事冊。 (ii) 初級警務人員的直屬上司，應在人員當值期間至少檢查人員的記事冊一次。 (iii) 在當值完畢時向上司出示 (iv) 每星期由上司至少檢查下屬一次便可",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2020(3)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "53-02",
    "source": "2020(3)・第49題（原卷題號 82）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2020-3-050",
    "number": 1118,
    "chapter": "ops",
    "type": "單選題",
    "stem": "警務人員在錄取證人口供的指引包括： (i) 人員應盡可能將口供記錄在正式的Pol.154表格上，只有在特殊情況下才將口供記錄在警察記事冊或白紙上。 (ii) 錄取口供後，人員應向證人覆述口供，或如果證人願意，應讓證人自行閱讀。人員應請證人隨意作出修改或增刪。如該口供曾作任何修改，證人及警務人員均應在作出修改的地方旁邊簡簽 (iii) 人員亦要考慮到證人可能要離開工作崗位前來見面，以致對他人造成影響，尤其是那些服務於公用事業機構或醫院的證人。若證人在醫院工作，一般應到醫院進行會面。 (iv) 若被錄取警誡口供的疑犯或給予口供的證人是文盲，在場的高級警務人員須在疑犯面前，將所發生的事情記錄在會面紀錄上。會見人員或疑犯均不得在會面紀錄上刪塗任何文字，紀錄必須準確反映在會面時所發生的事情。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 iii、iv"
      ],
      [
        "C",
        "只有 i、ii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2020(3)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM10-05(6,9),10-06(2),10-07(1)",
    "source": "2020(3)・第50題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-001",
    "number": 1119,
    "chapter": "law",
    "type": "單選題",
    "stem": "內地與香港特區簽定的相互通報機制包括：FPM21-08(14,15a-c) (i) 觸犯刑事罪行而被香港警方、香港海關、入境事務處或廉政公署正式落案檢控 (ii) 在香港非正常死亡 (iii) 只被控未經許可而在香港入境或逗留 (iv) 只被控違反逗留條件 (v) 被捕及經查問後獲釋",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、ii、iv"
      ],
      [
        "C",
        "只有 ii、iii、v"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM21-08(14,15a-c)",
    "source": "2021(1)・第1題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-002",
    "number": 1120,
    "chapter": "law",
    "type": "單選題",
    "stem": "團體正在舉行集會，警員接報集會中有人受傷，警員協助傷者離開時，A用像筋射向警員，但最後未有射中警員，B於警員離開時用身體阻礙警員離開現場，二人干犯了：PM19-10(1)",
    "options": [
      [
        "A",
        "A干犯警隊條例，B干犯侵害人身罪條例"
      ],
      [
        "B",
        "A干犯侵害人身罪條例，B干犯警隊條例"
      ],
      [
        "C",
        "A及B干犯侵害人身罪條例"
      ],
      [
        "D",
        "A及B干犯警隊條例"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM19-10(1)",
    "source": "2021(1)・第2題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-003",
    "number": 1121,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據警察《程序手冊》，當巡邏人員接獲「綁架」的報告時，應立即：FPM27-14(3,4,5) (i) 把報案人帶到一處不受騷擾的地方，以便獲取真相 (ii) 用電話向總區指揮及控制中心報告，並留下陪伴報案人 (iii) 帶同報案人步行回署向值日官報告",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM27-14(3,4,5)",
    "source": "2021(1)・第3題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-004",
    "number": 1122,
    "chapter": "law",
    "type": "單選題",
    "stem": "利益包括：PM35-02(9) (i) 款待 (ii) 任何職位、受僱工作或合約 (iii) 免遭採取民事行動或程序， (iv) 行使或不行使任何權利、權力或職責",
    "options": [
      [
        "A",
        "i、ii、iv"
      ],
      [
        "B",
        "i、iii、iv"
      ],
      [
        "C",
        "ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM35-02(9)",
    "source": "2021(1)・第4題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-005",
    "number": 1123,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《火器及彈藥條例》，任何人「管有仿製火器」即屬犯罪，除非他能令裁判官信納以下的「辯護理由」：PM36-03(19) (i) 在有關時間，他的年齡在14歲以下 (ii) 他是以仿製火器的經營人或其受僱人的身分管有該等仿製火器 (iii) 他管有仿製火器的目的並不會危害公眾安寧，亦非以犯罪為目的",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM36-03(19)",
    "source": "2021(1)・第5題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-006",
    "number": 1124,
    "chapter": "ops",
    "type": "單選題",
    "stem": "警務人員應留意有可能因接觸屍體而染上傳染病，若懷疑死亡是由傳染病導致，或屍體已腐爛不堪，人員在接近和處理屍體時，須穿上全套保護裝備。全套保護裝備包括：FPM38-06(3) (i) Barrier Man保護衣、眼罩、手術用手套、N95口罩和塑膠鞋套。 (ii) 人員可改穿處方分發予單位的雨靴，以減低滑倒的風險 (iii) 使用雨靴後必須以消毒劑清洗",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM38-06(3)",
    "source": "2021(1)・第6題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-007",
    "number": 1125,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名男子在教導兒子時，因一時生氣將兒子玩具從家裡高空擲物掉落街，事件被鄰居看，鄰居港幣500元的報酬作為「掩口費」，向調查的警務人員隱瞞所知道的犯罪資料，屬干犯了：16-12(2)",
    "options": [
      [
        "A",
        "隱瞞罪行"
      ],
      [
        "B",
        "輔助罪犯"
      ],
      [
        "C",
        "浪費警力"
      ],
      [
        "D",
        "沒有干犯罪行"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "16-12(2)",
    "source": "2021(1)・第7題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-008",
    "number": 1126,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下事例干犯了盜竊罪：PM23-02(2,3) (i) 一職員將公司電腦賣走籌醫藥費 (ii) 一名渡海小輪的乘客，於鄰座的青年不留意時，取走了該青年的收音機拋進海裏 (iii) 一名男子在櫃員機發現5000元，相信未能找回物主，於是將5000元用作購物之用",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM23-02(2,3)",
    "source": "2021(1)・第8題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-009",
    "number": 1127,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名警員思疑太太在內地有外遇，於是向案件主管督察訛稱要調查一宗詐騙案件，獲得督察簽名後，向入境處取得太太出入境記錄，警員干犯了：PM26-07(9)",
    "options": [
      [
        "A",
        "偽造文書罪"
      ],
      [
        "B",
        "有犯罪或不誠實意圖而取用電腦"
      ],
      [
        "C",
        "以欺騙手段取得服務"
      ],
      [
        "D",
        "沒有干犯上罪行"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM26-07(9)",
    "source": "2021(1)・第9題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-013",
    "number": 1128,
    "chapter": "ops",
    "type": "單選題",
    "stem": "虐待動物人員的初步行動包括：FPM42-06(4,5,9) (i) 人員應設法找尋動物擁有人、報案人、證人、疑犯及有關動物，如該動物仍生存，可能的話，人員在香港愛護動物協會督察到場時，應視乎需要即時採取行動阻止動物再受傷害。 (ii) 調查人員及香港愛護動物協會到場前保存罪案現場及盡量減少干擾，現場人員須利用在附近可找到的物品覆蓋動物屍體，並封鎖現場。對於較大的動物，可考慮使用屍體帳篷，小心不要損毀／搞亂可能的證物。 (iii) 為舉證目的而作的屍體檢驗只在上水分區漁護署的大龍獸醫化驗所進行。為舉證目的而作的屍體檢驗只在上水分區漁護署的大龍獸醫化驗所進行。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM42-06(4,5,9)",
    "source": "2021(1)・第13題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-014",
    "number": 1129,
    "chapter": "law",
    "type": "單選題",
    "stem": "《防止賄賂條例》中「利益」價格：FPM35-02(9)",
    "options": [
      [
        "A",
        "無限"
      ],
      [
        "B",
        "500"
      ],
      [
        "C",
        "1000"
      ],
      [
        "D",
        "1500"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM35-02(9)",
    "source": "2021(1)・第14題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-015",
    "number": 1130,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《警察通例》，使用武力的「原則」包括：PGO29-01(1-3) (i) 在使用武力前必須即時發出警告 (ii) 達到目的後，須立即停止使用。 (iii) 該等武力必須在當時情況下屬合理的。 (iv) 所使用的武力必須是為達到目的而須使用的最低程度武力。",
    "options": [
      [
        "A",
        "只有 i、ii、iii"
      ],
      [
        "B",
        "只有 i、iii、iv"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO29-01(1-3)",
    "source": "2021(1)・第15題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-016",
    "number": 1131,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下事例可作出拘捕：FPM43-01(3f,j) (i) 處理「沒有獲發給公開籌款許可證而組織／參與公開籌款活動」，違例者受到警告並獲告知會被票控但仍拒絕停止該項非法籌款活動 (ii) 處理自建築物意外掉下花盆案件中，有人嚴重受傷",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM43-01(3f,j)",
    "source": "2021(1)・第16題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-017",
    "number": 1132,
    "chapter": "ops",
    "type": "單選題",
    "stem": "警務人員接獲匿名人士信件舉報一個處所內藏有毒品，應：FPM44-04(10) (i) 盡可能確定該項指稱是否屬實 (ii) 確定各入口通道及逃走途徑 (iii) 查明負責人士的身分 (iv) 確定最佳突擊時間 (v) 這些資料沒有其他由觀察及調查或警方記錄所得的事實支持，警務人員不應進入處所。",
    "options": [
      [
        "A",
        "只有 i、ii、iii"
      ],
      [
        "B",
        "只有 i、iii、iv"
      ],
      [
        "C",
        "只有 i、ii、iii、v"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM44-04(10)",
    "source": "2021(1)・第17題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-018",
    "number": 1133,
    "chapter": "ops",
    "type": "單選題",
    "stem": "除非財物已交回給被羈留人士，否則須遵照下述指示開啟被羈留人士的防干擾財物封套：PGO49-26(2) (i) 在法庭上由裁判官指令，並須被羈留人士在場； (ii) 須由案件主管親自在被羈留人士面前開啟，並有另一名警務人員在場見證。 (iii) 向被羈留人士解釋開啟財物封套的原因； (iv) 將原有封套銷毀，再將原有的物品放入一個新的防干擾財物封套內； (v) 在通用資訊系統修改資料，註明開啟封套的原因，並列明取出的物品",
    "options": [
      [
        "A",
        "只有 i、ii、iii"
      ],
      [
        "B",
        "只有 i、iii、iv"
      ],
      [
        "C",
        "只有 i、ii、iii、v"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO49-26(2)",
    "source": "2021(1)・第18題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-020",
    "number": 1134,
    "chapter": "law",
    "type": "單選題",
    "stem": "警員在一宗「搶劫」案件的審訊期間，轉述了受害人（後來不幸逝世）的一番與搶劫（並非死因）有關的說話，該番說話雖然是屬於「傳聞證據」，被控人當時亦在場親耳聽到受害人的該番說話，並有適當機會作出回應。根據警務手冊：PM43-11(6)",
    "options": [
      [
        "A",
        "絕對不會被法庭接納傳聞證供"
      ],
      [
        "B",
        "警員所引述的傳聞證供可以被法庭接納為證供"
      ],
      [
        "C",
        "如屬於受害人於案發後第一時間所作出的控訴，才會被法庭接納"
      ],
      [
        "D",
        "如證實被控人引致受害人死亡，才會被法庭接納"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM43-11(6)",
    "source": "2021(1)・第20題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-021",
    "number": 1135,
    "chapter": "law",
    "type": "單選題",
    "stem": "值日官遇有律師要求會見被扣押的人士時，根據《警務手冊》，他應該：PM14-06(9) (i) 准許其律師樓文員會見被警方扣押的人，而律師樓文員亦可為律師到訪作出安排 (ii) 當案件調查人員向在押的人錄取警誡口供時，警方不應反對其律師樓文員陪同律師一起出席。 (iii) 律師樓文員亦可向被警方扣押人士給取意見",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM14-06(9)",
    "source": "2021(1)・第21題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-022",
    "number": 1136,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，被羈留人士財物中如有超過10,000元的單一現金或價值相信超過10,000元物品，或當其財物總值超過20,000元，財物保管人員應為：FPM49-05(10)",
    "options": [
      [
        "A",
        "值日官"
      ],
      [
        "B",
        "小隊指揮官"
      ],
      [
        "C",
        "行政支援小隊指揮官"
      ],
      [
        "D",
        "行動支援小隊指揮官"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM49-05(10)",
    "source": "2021(1)・第22題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-024",
    "number": 1137,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下有關市民的一般拘捕權為正確：PM05-06 (i) 一間夜冷店舖的東主，懷疑一名男子向他兜售的一批二手無線電話是從盜竊中得來的 (ii) 一名駕駛公共巴士的司機，要求一名在巴士車廂內吸煙的男子弄熄香煙或離開巴士，但遭到拒絕 (iii) 市民作出拘捕後，為自身安全，可向該人搜身",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM05-06",
    "source": "2021(1)・第24題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-025",
    "number": 1138,
    "chapter": "law",
    "type": "單選題",
    "stem": "《警隊條例》賦予警務人員權力可以從疑犯身上收取「體內樣本」及「非體內樣本」作「染色體鑑證」之用。根據《警務手冊》，「體內樣本」的類別指：PM15-09(3,4) (i) 頭髮樣本 (ii) 牙齒印模 (iii) 血液、精液或其他組織液",
    "options": [
      [
        "A",
        "只有 iii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM15-09(3,4)",
    "source": "2021(1)・第25題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-026",
    "number": 1139,
    "chapter": "command",
    "type": "單選題",
    "stem": "下列各項牌照和許可證均由警務處處長簽發：FPM31-01(2) (i) 舞獅／舞龍／舞麒麟許可證 (ii) 按摩院牌照 (iii) 樂器許可證 (iv) 臨時酒牌",
    "options": [
      [
        "A",
        "只有 i、ii、iii"
      ],
      [
        "B",
        "只有 i、ii、iv"
      ],
      [
        "C",
        "只有 i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM31-01(2)",
    "source": "2021(1)・第26題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-028",
    "number": 1140,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "根據警察通例，路障及檢查站的正確指引包括：PGO41-02 (i) 檢查站實際上是小型的路障不一定要使用警察車輛 (ii) 路障主管人員的職級必須為警長或以上，並由最少3名警員陪同執行職務，其中1名最好是女警，另加上司機 (iii) 檢查站只會檢查站會設置於單線單程道路上",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO41-02",
    "source": "2021(1)・第28題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-029",
    "number": 1141,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，警務人員在執行交通法例時，必須公正持平，力求反映以下的「基本原則」：FPM64-01(1) (i) 減低在道路上因交通意外而導致的死亡、受傷及財產損毀的數字。 (ii) 作出票控的情況下保持交通暢順流通。 (iii) 防止及偵破交通罪案。",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "只有 i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM64-01(1)",
    "source": "2021(1)・第29題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-030",
    "number": 1142,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《賭博條例》，在本題的以下三項事例，都有人干犯了「直接或間接協助營辦、管理或控制非法賭場」的罪行：PM38-04(4) (i) 一名男子在非法賭檔內放數（經營高利貸），同時亦向賭客提供進入該賭檔的「暗號」，以換取作為在賭檔內放數的條件 (ii) 一名男子在一所非法賭檔內為賭客煮宵夜及負責清潔工作 (iii) 一名男子負責在一所非法賭檔的隔鄰單位，利用電視監察系統監視著賭檔外的情況，以便在警方掃蕩時立刻通知賭檔內的負責",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM38-04(4)",
    "source": "2021(1)・第30題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-031",
    "number": 1143,
    "chapter": "ops",
    "type": "單選題",
    "stem": "穿著制服的警務人員可要求以下任何人提供呼氣樣本，以作檢查呼氣測試：PM45-04(22) (i) 一名女子踏單車撞到路人 (ii) 一部私家車停泊於咪錶位，一名滿身酒氣的男子坐於司機位睡覺 (iii) 一名司機於道路上違反不准停車交通標誌",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM45-04(22)",
    "source": "2021(1)・第31題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-032",
    "number": 1144,
    "chapter": "law",
    "type": "單選題",
    "stem": "在《程序手冊》中對於「乞丐」有關的指引包括：FPM35-05(1-2) (i) 巡邏人員凡在街上遇見乞丐行乞，應查核其身份，以確定是否非法入境者／逾期逗留者。 (ii) 行乞視為工作，行乞的訪港旅客違反逗留條件 (iii) 而警方應向入境事務處提供包括個人資料的詳情，以防止該等人士再度來港而警方亦應向入境事務處提供包括個人資料的詳情，以防止該等人士再度來港",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM35-05(1-2)",
    "source": "2021(1)・第32題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-033",
    "number": 1145,
    "chapter": "ops",
    "type": "單選題",
    "stem": "一名警署的值日官在處理「家庭暴力」事件時，發覺投訴人的分居丈夫曾多次進入投訴人的居所並作出騷擾，違反了法庭發出並附有逮捕權書的禁制令，應：PM21-10(10,11)",
    "options": [
      [
        "A",
        "向分居丈夫發出口頭警告"
      ],
      [
        "B",
        "拘捕分居丈夫後批准他保釋外出"
      ],
      [
        "C",
        "拘捕該分居丈夫，並在翌日把他解上發出禁制令的法庭"
      ],
      [
        "D",
        "拘捕分居丈夫並解上就近的裁判法院"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM21-10(10,11)",
    "source": "2021(1)・第33題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-034",
    "number": 1146,
    "chapter": "ops",
    "type": "單選題",
    "stem": "的士司機如拾獲乘客遺留在其的士車廂內的失物時，根據《道路交通(公共服務車輛)規例》，他／她須在限時內把失物送交警署：PM49-10",
    "options": [
      [
        "A",
        "4小時內"
      ],
      [
        "B",
        "6小時內"
      ],
      [
        "C",
        "8小時內"
      ],
      [
        "D",
        "12小時內"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM49-10",
    "source": "2021(1)・第34題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-035",
    "number": 1147,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《交通法例》，正在道路駕駛的「司機」違反了有關「配用安全帶」的規定：PM51-04(1) (i) 私家小巴前排一名14歲乘客 (ii) 貨車後座乘客位 (iii) 的士前排最左乘客位 (iv) 公共小巴乘客位",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、ii、iv"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM51-04(1)",
    "source": "2021(1)・第35題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-037",
    "number": 1148,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警隊條例》，警車只可用作執行警隊職務，如在符合某些特定條件下，職務範圍也可包括：PGO18-03(1) (i) 接載至少6名警隊人員可獲准「特許缺勤」體育比賽的參賽者往返比賽的舉行場地 (ii) 在社會公益服務以外遇有緊急事故時，接載警務人員由寓所前往辦公室或案發現場或執行其他任務，事後接載該等警務人員返回寓所 (iii) 人員在各單位之間調任時運送其個人配備",
    "options": [
      [
        "A",
        "只有 iii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO18-03(1)",
    "source": "2021(1)・第37題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-038",
    "number": 1149,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "《警察通例》中有關「當值時進食茶點」的指引包括：PGO06-02(3,5,6) (i) 人員不可在當值的首個或最後一個小時內休息及進食茶點，除非獲得小隊指揮官批准 (ii) 執行流動巡邏工作的人員（包括交通部人員）欲休息及進食茶點時，流動巡邏車（電單車除外）其中一名人員必須於休息期間繼續「監聽」無線電 (iii) 在報案室當值的人員不得於報案室內進食茶，除非獲得值日官批准",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO06-02(3,5,6)",
    "source": "2021(1)・第38題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-039",
    "number": 1150,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《火器及彈藥條例》的定義，本題中所列舉以下物件屬於「槍械」：PM36-02(1) (i) 一拉力逾5公斤的弓 (ii) 一支可發射出有害液體及作為武器之用的「防狼器」 (iii) 一支槍口能量為3焦耳的「氣槍」 (iv) 手機改裝為電擊器",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM36-02(1)",
    "source": "2021(1)・第39題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-040",
    "number": 1151,
    "chapter": "ops",
    "type": "單選題",
    "stem": "警車只可在安全及以下情況超速：18-05(2) (i) 情況緊急 (ii) 採取執法行動 (iii) 進行駕駛相關訓練及表演",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "18-05(2)",
    "source": "2021(1)・第40題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-041",
    "number": 1152,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "根據《警察通例》，以下事項都顯示有關人員的誠信可能受到質疑：PGO26-03(3) (i) 過度賭博或其他應受斥責的原因導致無力償還債項； (ii) 調查案件期間與案件證人或疑犯發展不正當關係，如性關係／親密關係； (iii) 與刑事或與三合會有關的活動，例如參與色情活動、高利貸、勒索、販毒、非法賭博或以不法手段追收債項等",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO26-03(3)",
    "source": "2021(1)・第41題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-042",
    "number": 1153,
    "chapter": "ops",
    "type": "單選題",
    "stem": "警務人員如接獲有人投訴在公眾地方拍攝外景的公司構成阻礙、發出噪音、觸犯交通規例及／或造成其他滋擾，又或遇到這些情況時，應評估當時情況，倘證實有人干犯此等罪行，便須：FPM39-12(1) (i) 勸喻拍攝外景的電影公司立即停止製造阻礙、噪音或其他滋擾 (ii) 如勸喻無效，警告攝製影片的負責人，他可能因製造阻礙、噪音或其他滋擾而被票控 (iii) 如警告不能達到預期目的，應向警察公共關係科提供資料以作出票控行動",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM39-12(1)",
    "source": "2021(1)・第42題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-043",
    "number": 1154,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《程序手冊》警方應確保權利通知書，Pol. 153 表格，已發給以下人士：FPM43-14(4) (i) 一名干犯盜竊罪被捕前往醫院的人士 (ii) 前往警署協助調查並已根據《查問疑犯及錄取口供的規則及指示》被警誡的人士 (iii) 協助海關看管一名羈留人士",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(1)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM43-14(4)",
    "source": "2021(1)・第43題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-044",
    "number": 1155,
    "chapter": "command",
    "type": "單選題",
    "stem": "一名警員欲以個人名義於休班時從事外間工作賺取報酬（接受受薪職位），根據《警察通例》，他需要事先得到某職級的書面批准：PGO06-26(4)，FPM03-06(1)",
    "options": [
      [
        "A",
        "小隊指揮官"
      ],
      [
        "B",
        "警區副指揮官"
      ],
      [
        "C",
        "警區指揮官"
      ],
      [
        "D",
        "主要單位指揮官"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO06-26(4)，FPM03-06(1)",
    "source": "2021(1)・第44題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-045",
    "number": 1156,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "根據《警察通例》中有關「攜帶載有個人資料的文件」的正確指引包括：12-16(12-16) (i) 如駐守刑事單位的職務性質要求他們在執行職務以外的時間攜帶警察記事冊，應給予整體批准。 (ii) 單位指揮官（不低於警司級）如認為屬下人員參與任何其他職務而有實際需要經常在執行職務以外的時間把警察記事冊帶離工作地方，給予人員書面批准，不再須要特別許可。 (iii) 人員如須在執行職務以外的時間帶走載有個人資料的文件（例如在休班期間帶回家），必須事先獲得直屬上司（不低於警長）書面批准。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "12-16(12-16)",
    "source": "2021(1)・第45題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-046",
    "number": 1157,
    "chapter": "command",
    "type": "單選題",
    "stem": "警員於下班後，發現遺失了內含機密資料的資訊設備，根據《程序手冊》，他須盡快利用以下單位資訊通用系統製備機密的遺失報告：19-22(1)",
    "options": [
      [
        "A",
        "向所屬警區單位指揮官報告"
      ],
      [
        "B",
        "到最近的警署報告"
      ],
      [
        "C",
        "經直屬單位上級製備機密遺失報告"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "19-22(1)",
    "source": "2021(1)・第46題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-047",
    "number": 1158,
    "chapter": "ops",
    "type": "單選題",
    "stem": "以下是把檢獲貴重財物作為證物須採取的程序：PGO30-03(2,5-7) (i) 所有用作證物的貴重財物均須查核和驗證。如屬現金，則須在現場核實金額，才放進防干擾財物封套內密封。防干擾財物封套須由兩名人員簽署作實。 (ii) 在開啟防干擾財物封套時，須依照封套上「to remove contents cut along the dotted line to here」（「如要取出封套所載物品，可沿虛線剪至此處」）字樣所示，剪開封套底部。在任何情況下均不得干擾封套已密封的封口處。 (iii) 如於開啟防干擾財物封套後，內載的物品由警方保管，則須將已開啟的封套碎掉，物品再放入新的防干擾財物封套內後，並在通用資訊系統內記下新封套所載物品及該封套的獨有編號。 (iv) 防干擾財物封套由值日官與財物人員保管，只限用作妥善保存貴重財物及被羈留人士財物，未取得區指揮官或同等職級人員的批准，不得用作其他用途或供給其他人員使用。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 iii、iv"
      ],
      [
        "C",
        "只有 i、ii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO30-03(2,5-7)",
    "source": "2021(1)・第47題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-048",
    "number": 1159,
    "chapter": "ops",
    "type": "單選題",
    "stem": "一名男子向巡邏警員投訴被另一名警員搜查後，銀包內遺失500元，要求巡邏警員處理，警員應：PGO26-02(3) (i) 如須即時採取行動，人員須使用電話，向所屬的分區控制台報告投訴 (ii) 帶同投訴人前往警署 (iii) 如無須即時採取行動，回署後向值日官報告 (iv) 須告知投訴人其投訴會記錄在記事册內",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(1)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO26-02(3)",
    "source": "2021(1)・第48題（原卷題號 48a）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-049",
    "number": 1160,
    "chapter": "ops",
    "type": "單選題",
    "stem": "一名男子向巡邏警員投訴被該警員搜查後，銀包內遺失500元，要求巡邏警員處理，警員應：PGO26-02(4) (i) 如須即時採取行動，人員須使用電話，向所屬的分區控制台報告投訴 (ii) 帶同投訴人前往警署 (iii) 回答投訴人可如何投訴 (iv) 尋找獨立證人及佐證",
    "options": [
      [
        "A",
        "只有 iii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO26-02(4)",
    "source": "2021(1)・第49題（原卷題號 48b）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-050",
    "number": 1161,
    "chapter": "command",
    "type": "單選題",
    "stem": "以下三則事例中的警員，根據《警察通例》，把他私人及家庭成員的有關投資或業務，以書面向警務處處長申報：PGO51-02(2,8)，06-01(12) (i) 一名警員的太太與友人在港島區合股開設一間遊戲機中心，並已根據《遊戲機中心條例》領取牌照，但該警員並沒有從業務中取得任何利益。 (ii) 一名警員供養的母親開設了一間酒樓，而該警員並沒有從業務中取得任何利益。 (iii) 一名警員擁有一部的士連的士牌照作長線投資用途，並交由胞弟全權管理，該警員並沒有從中收取租金或任何利益。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(1)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO51-02(2,8)，06-01(12)",
    "source": "2021(1)・第50題（原卷題號 49）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-1-051",
    "number": 1162,
    "chapter": "command",
    "type": "單選題",
    "stem": "警務人員不得支持任何牌照申請，亦不得為任何申請英國國籍、護照或緊急旅遊證件的人士擔任保證人或諮詢人，除非獲得某職級的許可：06-01(10)",
    "options": [
      [
        "A",
        "主要單位指揮官"
      ],
      [
        "B",
        "單位指揮官"
      ],
      [
        "C",
        "單位副指揮官"
      ],
      [
        "D",
        "小隊指揮官"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(1)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "06-01(10)",
    "source": "2021(1)・第51題（原卷題號 50）",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-001",
    "number": 1163,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，與16歲以下的兒童會面時，指引包括： (i) 案件主管可授權批准與16歲以下的兒童或青少年會面時無父母或監護人或其他適當成人在場 (ii) 警務人員應盡量避免在學校內將16歲以下的兒童或青少年拘捕及進行查問。 (iii) 如有需要在警署拘捕一名兒童或青少年，不用即時替其錄取警誡口供，除非延遲進行便會對維持公道或造成不當的影響。",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 21-35(3,5,7)",
    "source": "2021(2)・第1題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-003",
    "number": 1164,
    "chapter": "law",
    "type": "單選題",
    "stem": "《警察通例》中有關「舉報貪污行為」的指引，包括警務人員遇到有人向他行賄並應允稍後給予利益時，須立即： (i) 向所屬單位指揮官或廉政公署舉報 (ii) 向廉政公署舉報，無須再作出任何行動 (iii) 警務人員須拘捕任何向其行賄的人，並拿走行賄物作為證物",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "只有 i、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 27-12(1-3)",
    "source": "2021(2)・第3題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-004",
    "number": 1165,
    "chapter": "law",
    "type": "單選題",
    "stem": "在下列情形襲擊或毆打行為是合法辯護理由包括： (i) 父母或監護人有權對孩童施予適當或合理的體罰 (ii) 自衛及防止罪案 (iii) 輕拍別人的膊頭，以引起其注意",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM 19-05(b,c,d)",
    "source": "2021(2)・第4題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-005",
    "number": 1166,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名媽媽因管教13歲兒子問題，將兒子趕出街上，令兒子在街流浪三天後，被社工發現，該媽媽干犯了：干犯了：",
    "options": [
      [
        "A",
        "襲擊致造成身體傷害"
      ],
      [
        "B",
        "對所看管兒童虐待或忽略罪"
      ],
      [
        "C",
        "遺棄兒童以致生命受危害"
      ],
      [
        "D",
        "沒有干犯以上罪行"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 21-13(6-8)",
    "source": "2021(2)・第5題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-006",
    "number": 1167,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名女子為了節省入場費，嘗試以欺騙手段行使一張屬於朋友的「記者證」進入馬場觀賽，她干犯了：",
    "options": [
      [
        "A",
        "不付款而離去"
      ],
      [
        "B",
        "使用虛假文書"
      ],
      [
        "C",
        "企圖以欺騙手段逃避法律責任罪"
      ],
      [
        "D",
        "企圖以欺騙手段取得服務"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "16-13(1,2),27-15(1,10)",
    "source": "2021(2)・第6題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-007",
    "number": 1168,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名青年在公園內推倒一名女子意欲搶走她的頸鏈，女子反抗及呼叫，青年見事敗慌惶逃走，而該女子的頸鏈則幸保不失。該青年屬干犯了：",
    "options": [
      [
        "A",
        "盜竊罪"
      ],
      [
        "B",
        "企圖搶劫罪"
      ],
      [
        "C",
        "意圖搶劫而襲擊他人罪"
      ],
      [
        "D",
        "沒有干犯上述罪行"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "24-03",
    "source": "2021(2)・第7題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-008",
    "number": 1169,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下事例違反國旗及國徽條例/區旗及區徽條例 (i) 一名男子在家中焚燒國旗 (ii) 一名男子在公眾場合踐踏國旗 (iii) 一名男子身穿印有國旗的T恤及短褲，手持一幅區旗在領事館門外示威叫囂反對戰爭",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 i、iii"
      ],
      [
        "D",
        "只有 ii、iii"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "原卷未標示",
    "source": "2021(2)・第8題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-009",
    "number": 1170,
    "chapter": "law",
    "type": "單選題",
    "stem": "以下兩項事例中，有人違反了有關「接受利益(行政長官許可)公告」中的規定： (i) 一名軍裝女警長的母親病逝，她的未婚夫給予她港幣30,000元作籌備喪禮的費用，並安慰她不需要償還該筆款項 (ii) 一名偵緝警長生日前夕，接受了乾女兒送贈價值港幣3,500元的公司禮券作為生日禮物 (iii) 一名軍裝警長結婚前夕，向外甥索取1,600元的禮物作為結婚禮物",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 i、iii"
      ],
      [
        "D",
        "只有 ii、iii"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM 35-03(5,9)",
    "source": "2021(2)・第9題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-011",
    "number": 1171,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《國歌條例》，以下場合須奏唱國歌： (i) 金紫荊升旗儀式 (ii) 學校運動會 (iii) 重大體育賽事",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 i、iii"
      ],
      [
        "D",
        "只有 ii、iii"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "A405",
    "source": "2021(2)・第11題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-012",
    "number": 1172,
    "chapter": "law",
    "type": "單選題",
    "stem": "十名年青人，為實現其政治主張，於是將鐵枝放入路軌，意圖破壞交通網絡，十名年青人干犯了：",
    "options": [
      [
        "A",
        "分裂國家罪"
      ],
      [
        "B",
        "顛覆國家政權罪"
      ],
      [
        "C",
        "恐怖活動罪"
      ],
      [
        "D",
        "勾結外國或者境外勢力危害國家安全罪"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "A406",
    "source": "2021(2)・第12題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-013",
    "number": 1173,
    "chapter": "ops",
    "type": "單選題",
    "stem": "「手銬鏈帶」為使用武力的一種，當中包括了押解用的「連手銬鏈帶」和「塑膠手銬」等。《警察通例》中有關使用「塑膠手銬」的指引包括： (i) 須由一名警長或以上職級的人員負責發放塑膠手銬。 (ii) 在使用塑膠手銬期間，必須指派最少兩名人員攜帶可以剪開塑膠手銬的工具。 (iii) 用過的手銬在棄掉前，須被剪為兩截或以上，並交由發放人員在發放塑膠手銬的地方集中處理。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 29-11(12-13)",
    "source": "2021(2)・第13題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-014",
    "number": 1174,
    "chapter": "ops",
    "type": "單選題",
    "stem": "如相信被捕人士是特定領事協議簽署國的外國公民，必須立即通知有關的領事館，不得延誤。以下哪個國家與中華人民共和國政府已與下述國家簽署適用於香港特別行政區的特定領事協議： (i) 馬來西亞 (ii) 澳洲 (iii) 菲律賓 (iv) 英國 (v) 俄羅斯",
    "options": [
      [
        "A",
        "i、iii、v"
      ],
      [
        "B",
        "ii、iv、v"
      ],
      [
        "C",
        "i、iii、iv、v"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 43-04(4)",
    "source": "2021(2)・第14題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-015",
    "number": 1175,
    "chapter": "ops",
    "type": "單選題",
    "stem": "查詢人員得到的回覆是「OSCAR PAPA」代碼時應採取的行動： (i) 當務之急是拘捕受查人 (ii) 查詢人員須採取必要行動拘捕受查人及防止受查人傷害他人 (iii) 完成拘捕後，查詢受查人所涉及的罪行性質，然後向受查人說明拘捕的合法及事實理由 (iv) 即時向操作員會查詢發出「OSCAR PAPA」代碼的原因",
    "options": [
      [
        "A",
        "只有 ii、iv"
      ],
      [
        "B",
        "只有 i、ii、iii"
      ],
      [
        "C",
        "只有 i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 44-03(23)",
    "source": "2021(2)・第15題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-016",
    "number": 1176,
    "chapter": "ops",
    "type": "單選題",
    "stem": "人員如透過電話要求查詢資料，操作員只在下列情況下為該人員查核資料：如透過電話要求查詢資料，操作員只在下列情況下為該人員查核資料： (i) 查詢人員與其隸屬同一單位 (ii) 查詢人員隸屬警察或總區總部的小組，並正調查操作員所屬單位的案件 (iii) 操作員駐守刑事紀錄科的查詢小組 (iv) 操作員駐守總區指揮及控制中心，而查詢人員隸屬其控制台所服務的單位",
    "options": [
      [
        "A",
        "只有 i、iv"
      ],
      [
        "B",
        "只有 i、ii、iii"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 44-03(7)",
    "source": "2021(2)・第16題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-017",
    "number": 1177,
    "chapter": "ops",
    "type": "單選題",
    "stem": "如保釋者未有依時報到，值日官須通知分區指揮官和案件主管，而案件主管須盡快： (i) 向刑事紀錄科查詢保釋者有否涉及其他未完結的案件 (ii) 確認保釋者是否因涉及其他事情而未能依時報到 (iii) 如無法找到保釋者，須盡快申請手令，將保釋者姓名列入通緝名單內 (iv) 採取其他適當的行動，以追查保釋者的下落",
    "options": [
      [
        "A",
        "只有 i、ii、iii"
      ],
      [
        "B",
        "只有 i、ii、iv"
      ],
      [
        "C",
        "只有 i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 47-02(10)",
    "source": "2021(2)・第17題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-018",
    "number": 1178,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據程序手冊，被警方拘留人士在醫院及診所的保安，以下為正確指引： (i) 人員將被警方拘留人士押往醫院或診所接受檢驗或治療時，可為該人扣上手銬或連手銬鏈帶，但必須符合《警察通例》第29章的規定。 (ii) 被拘留人士如無需扣上連手銬鏈帶，警長或以上職級的人員須授權押送人員攜帶連手銬鏈帶以備不時之需。 (iii) 押送人員應在無法對被警方拘留人士保持直接而嚴密的監視（例如當該人接受檢驗、X光治療或如廁）時，才使用連手銬鏈帶。 (iv) 在進行上述檢驗或X光治療前，如無法直接監視，押送人員應以手銬／連手銬鏈帶將被警方拘留人士扣在一個固定物件旁，但事前須獲得主診醫生同意。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii、iv"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 49-13(2,3)",
    "source": "2021(2)・第18題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-019",
    "number": 1179,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，被羈留人士財物指引包括： (i) 從被羈留人士財物中取出所有旅遊證件（如有的話），放在另一個防干擾財物封套內，並在通用資訊系統羈留記錄的「被羈留人士財物」欄內列為特別項目 (ii) 被羈留人士財物中如有超過1,000元的款項或價值超過1,000元的物品，須取出放入另一防干擾財物封套內，由助理值日官以見證人身分在通用資訊系統的Pol. 39表格上簽署。",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "以上皆是"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 49-05(1d,9)",
    "source": "2021(2)・第19題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-020",
    "number": 1180,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《警察通例》，受「特別看管」的被扣留人士的正確處理方法包括： (i) 受「特別看管」的被扣留人士須與其他被扣留人士分隔 (ii) 當其他被扣留人士被押送或押離羈留室時，不得同時把受「特別看管」的被扣留人士押離羈留室 (iii) 受「特別看管」的被扣留人士不得使用運載普通被羈留人士的車輛押送 (iv) 如擬將把受「特別看管」的被扣留人士押往法庭，值日官須在被羈留人士及押送人員離開警署前致電法庭主管，告知被押送的有關人士數目及離開警署的時間",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、ii、iv"
      ],
      [
        "C",
        "只有 i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 49-07(4-7)",
    "source": "2021(2)・第20題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-021",
    "number": 1181,
    "chapter": "ops",
    "type": "單選題",
    "stem": "在罪案發生後，處理案中財物及證物的指引包括： (i) 附於證物上的標籤不應遮蓋或干擾接受檢查的部分，如將標籤貼在水杯、瓶子等物件的底部。 (ii) 郵票無須加上記號，因為每張郵票均有獨一的編號，可記錄在記事冊內。 (iii) 如要保存股票，人員應將股票拍攝或影印下來，然後將正本退還物主，並將照片或影印本呈堂。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM 13-09(4-6)",
    "source": "2021(2)・第21題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-022",
    "number": 1182,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據程序手冊，如接獲經由第三者或傳媒轉交的照片或錄像，人員須查核以下事項，以判斷是否需要展開調查： (i) 有關資訊是否顯示有人在香港干犯罪行 (ii) 涉事車輛及證人能否確認 (iii) 有關違例事項是否性質輕微 (iv) 有關證人是否願意在有需要時出庭作證",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、ii、iv"
      ],
      [
        "C",
        "只有 i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 64-14(3)",
    "source": "2021(2)・第22題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-023",
    "number": 1183,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《警務手冊》「查問疑犯及錄取口供的規則及指示」的地位： (i) 對法庭並沒有約束力 (ii) 唯一對法庭有約束力的，是供詞必須是自願供述的 (iii) 是就警方應如何對待疑犯及被告作出一般規限 (iv) 是列明在有意將疑犯或被告所說的話用作證供時應採取的原則及程序",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、ii、iv"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM 14-03(2,3)",
    "source": "2021(2)・第23題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-024",
    "number": 1184,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《少年犯條例》，以下有關「刑事責任的年齡」的描述是正確的： (i) 只有7歲以下的兒童無須負上刑事責任 (ii) 法律訂明，10歲以下的兒童無須負上刑事責任 (iii) 法庭假定年屆10歲但未滿14歲的兒童無法構想出犯罪意圖，除非證明事實並非如此",
    "options": [
      [
        "A",
        "只有 ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM 17-08",
    "source": "2021(2)・第24題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-025",
    "number": 1185,
    "chapter": "law",
    "type": "單選題",
    "stem": "在下列案件中，法律規定「必須」有佐證，否則「不能」把被控人定罪： (i) 宣誓下作假證供及作虛陳述的罪行 (ii) 煽動罪行 (iii) 強姦罪 (iv) 猥褻侵犯罪",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、ii、iii"
      ],
      [
        "C",
        "只有 ii、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM 43-08(4-7)",
    "source": "2021(2)・第25題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-026",
    "number": 1186,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，未經某人員的書面許可，不得將警方看守的處所內的任何物品搬離，惟需用作調查火警的證物除外：",
    "options": [
      [
        "A",
        "值日官"
      ],
      [
        "B",
        "案件主管"
      ],
      [
        "C",
        "分區指揮官"
      ],
      [
        "D",
        "警區指揮官"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 25-11(5)",
    "source": "2021(2)・第26題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-027",
    "number": 1187,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據程序手冊，如物料（裝備）遺失或不足數，而須承擔責任的人員同意支付補發費用，一名實際職級較有關人員至少高一級且不低於總警司的人員，在確信事件符合以下條件後，可批准以賠款方式補發遺失或不足數的物料： (i) 並無涉及欺詐或懷疑欺詐； (ii) 遺失或不足數物料的總值不超過5萬元 (iii) 按保障公帑的職責和導致物料遺失或不足數的情況而言，由有關人員賠款以獲補發物料實屬合理。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 14-04(1)",
    "source": "2021(2)・第27題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-028",
    "number": 1188,
    "chapter": "law",
    "type": "單選題",
    "stem": "若有理由懷疑被捕人身體內腔藏毒，根據《危險藥物條例》條，特別授權下列人士，可以要求註冊醫生或護士檢查該被捕人的體腔：",
    "options": [
      [
        "A",
        "警署警長級或以上"
      ],
      [
        "B",
        "警長級或以上的警務人員"
      ],
      [
        "C",
        "總督察級或以上的警務人員"
      ],
      [
        "D",
        "被捕人士拒絕，不可向被捕人士檢查，人員應等待被捕人將毒品排出體外。"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 32-12(2)",
    "source": "2021(2)・第28題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-029",
    "number": 1189,
    "chapter": "law",
    "type": "單選題",
    "stem": "根據《家庭及同居關係暴力條例》（第189章），當申請人向區域法院或原訟法庭提出申請時，法庭可發出載有以下任何一項條文的強制令： (i) 禁制有家庭關係的另一方對申請人或與申請人同住的兒童施用暴力 (ii) 禁止有家庭關係的另一方進入申請人的居所或申請人居所的指明部分或一處指明地方 (iii) 強制令的有效期最長為12個月 (iv) 強制令有效期內均可附加速捕授權書，授權警務人員進入某處所逮捕和拘留罪犯。",
    "options": [
      [
        "A",
        "只有 i、iii"
      ],
      [
        "B",
        "只有 ii、iii、iv"
      ],
      [
        "C",
        "只有 i、ii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 34-15(64,65)",
    "source": "2021(2)・第29題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-030",
    "number": 1190,
    "chapter": "ops",
    "type": "單選題",
    "stem": "剛發生一宗械劫案件，設置在未進行風險評估的地點設置路障或檢查站，以下階級在行動期間持續進行風險評估，可取消路障：",
    "options": [
      [
        "A",
        "警長或以上"
      ],
      [
        "B",
        "警署警長或以上"
      ],
      [
        "C",
        "督察或以上"
      ],
      [
        "D",
        "總區指揮及控制中心當值主管"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 41-04(8d(ii))",
    "source": "2021(2)・第30題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-031",
    "number": 1191,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據警察《程序手冊》，休班警務人員如目睹交通違例事件認為必須檢控有關司機，應：",
    "options": [
      [
        "A",
        "把事件詳情記錄下來，然後盡快把一份簡短的口供，送交總區交通單位的交通調查組跟進"
      ],
      [
        "B",
        "截停違反交通法例的車輛，記錄違例車輛及駕駛者資料，填報交通傳票(Pol. 287)交值日官作出票控"
      ],
      [
        "C",
        "把口供及草圖等直接送交中央交通違例檢控科"
      ],
      [
        "D",
        "要求案發警區的值日官向違例司機作出檢控"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 64-02(14)",
    "source": "2021(2)・第31題",
    "alsoFrom": [
      "2020(2)・第31題（原卷題號 131）"
    ]
  },
  {
    "id": "pdf-2021-2-032",
    "number": 1192,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據警察《警務手冊》，人員親手派送傳票時，必須把傳票的正本交給受票人。如果對方拒絕接受傳票，警務人員應：",
    "options": [
      [
        "A",
        "詢問該人拒絕接收原因，並記錄在記事冊上，將傳票帶回警署"
      ],
      [
        "B",
        "將之放在該人手中或手上，任由該人容許傳票跌在地上。然後當着該人面前，填妥一份傳票派遞證明書"
      ],
      [
        "C",
        "將傳票帶回警署，再以掛號信件形式郵寄予該人"
      ],
      [
        "D",
        "將傳票帶回警署，告知案件主管，再由案件主管通知法庭決定是否須要向該人發出通緝令"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM 11-06(3)",
    "source": "2021(2)・第32題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-033",
    "number": 1193,
    "chapter": "law",
    "type": "單選題",
    "stem": "任何人明知而完全或部分依靠另一人賣淫的收入為生，即屬犯罪。以下例子中，哪項已犯此罪行： (i) 收取報酬，於賣淫場所地下睇水，有警察到場時，通知保護娼妓的人及平時為娼妓介紹人客的人。 (ii) 娼妓支付與該人共住房間的費用，為該人購買衣服食物或給予該人金錢。 (iii) 茶餐廳店員將食物售予明知為娼妓女士",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM 22-03(10,11)",
    "source": "2021(2)・第33題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-036",
    "number": 1194,
    "chapter": "law",
    "type": "單選題",
    "stem": "一名英國旅客如要在香港駕駛私家車，根據《道路交通(駕駛執照)規例》，她須符合以下的條件： (i) 年滿在本港駕駛私家車所指明的最低年齡 (ii) 必須到運輸署申請暫准駕駛執照才可駕駛 (iii) 持有有效當地(英國)駕駛執照或許可證 (iv) 於最近一次入境之日後12個月內駕駛",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、ii、iv"
      ],
      [
        "C",
        "只有 i、iii、iv"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM 47-05(1,2)",
    "source": "2021(2)・第36題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-037",
    "number": 1195,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《噪音管制條例》，除非已領有許可證，否則任何人士不得使用機動設備進行建築工程：",
    "options": [
      [
        "A",
        "只是每日1900至0700時"
      ],
      [
        "B",
        "只是在星期日及公眾假日"
      ],
      [
        "C",
        "星期一至六2300至翌日0700時以及星期日及公眾假日(全日)"
      ],
      [
        "D",
        "星期日及公眾假日(全日)，及任何其他日子的1900時至翌日0700時"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PM 55-03(4)",
    "source": "2021(2)・第37題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-038",
    "number": 1196,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "兩名警員，互相向一名警長作出瑣碎或無真憑實據的投訴，根據警察《程序手冊》，這事件可被視作一項違紀行為：",
    "options": [
      [
        "A",
        "有損良好秩序及紀律"
      ],
      [
        "B",
        "疏於職守或忽視命令"
      ],
      [
        "C",
        "其行為刻意致使公共服務聲譽受損"
      ],
      [
        "D",
        "沒有違紀行為"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 06-07(3)",
    "source": "2021(2)・第38題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-039",
    "number": 1197,
    "chapter": "command",
    "type": "單選題",
    "stem": "為改善公眾利益而向警隊提供的禮物及捐贈，則毋須根據公告申請許可。警務處處長已把批准人員接受有關禮物及捐贈的權力轉授予人事及訓練處處長及各警務處助理處長，為協助批核人員處理接受這些禮物的申請，下列準則適用： (i) 有關捐贈的事由必須光明正大，不會引起誤解 (ii) 無論警隊或政府均沒有涉及替饋贈者或任何商品作宣傳或推廣 (iii) 單一人士或機構就某項活動所作捐贈的價值不應超逾1000元。捐贈某項活動的累積捐贈價值則不應超逾3000元 (iv) 倘若捐贈屬實物，或用以購置基本物品、物料或消費品的款項，則警隊或政府均負責為此等物品的保養、更換或補充",
    "options": [
      [
        "A",
        "i、ii"
      ],
      [
        "B",
        "ii、iv"
      ],
      [
        "C",
        "i、ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 06-32(28-29)",
    "source": "2021(2)・第39題",
    "alsoFrom": [
      "2020(2)・第39題"
    ]
  },
  {
    "id": "pdf-2021-2-040",
    "number": 1198,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》人員除非為執行職務，警務人員不得與以下人士來往除非為執行職務，警務人員不得與以下人士來往： (i) 任何已知的罪犯或三合會會員 (ii) 任何已獲處長（助理處長（服務質素））通知與其交往可能會有損警務人員本身及/或警務處聲譽的人士。",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 06-01(2)",
    "source": "2021(2)・第40題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-041",
    "number": 1199,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，警務人員如被要求以私人身分出庭為某人的品行作證，須先獲某職級的批准，並且於作證時「不應穿著制服」：",
    "options": [
      [
        "A",
        "以私人身分隨時可作證"
      ],
      [
        "B",
        "獲督察或以上職級人員的批准便可"
      ],
      [
        "C",
        "主要單位指揮官"
      ],
      [
        "D",
        "任何情況下都不可以私人身分作證"
      ]
    ],
    "answer": "C",
    "explanation": "依2021(2)原卷標示答案為 C；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 06-25(3,4)",
    "source": "2021(2)・第41題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-042",
    "number": 1200,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "當「暑熱壓力指標」是「紅色」時，根據《程序手冊》，負責的警長應注意：",
    "options": [
      [
        "A",
        "正常訓練，如察覺過於艱辛，則可加以修改"
      ],
      [
        "B",
        "正常訓練，但應小心從事，如該項活動甚為艱辛或持久，則應留意暑熱壓力的跡象"
      ],
      [
        "C",
        "可以帶領隊員進行需要體能但不太艱辛的訓練，但須留意隊員是否有受暑熱壓力的跡象，並安排有足夠飲用水供應"
      ],
      [
        "D",
        "應完全避免持久及艱辛活動"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "09-13(12)",
    "source": "2021(2)・第42題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-043",
    "number": 1201,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《道路交通條例》，正用作警隊用途的車輛在「發出警報聲響示意」下，可獲被豁免交通燈號管制，而《警察通例》及《程序手冊》對「警號的使用」的指引包括有： (i) 警車上的高級警務人員在考慮有關事件的性質後，可決定應否響警號 (ii) 警號的使用程度應減至最低，但警號的頻率必須能夠對使用道路人士有警告作用 (iii) 如警車因交通擠塞而無法繼續向前行駛，則不應響警號，而車上的警務人員則應下車疏導前面的交通，使警車可繼續前行",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "D",
    "explanation": "依2021(2)原卷標示答案為 D；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 18-04(3-5)",
    "source": "2021(2)・第43題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-044",
    "number": 1202,
    "chapter": "ops",
    "type": "單選題",
    "stem": "根據《程序手冊》，警署值日官在處理醉酒的被扣留人士時，應： (i) 採取復原臥式，頭側放，以免他吸入嘔吐物 (ii) 每15分鐘視察一次，如發現情況惡化，應再行送院治療",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "以上皆是"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "20-25(4)",
    "source": "2021(2)・第44題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-045",
    "number": 1203,
    "chapter": "supervision",
    "type": "單選題",
    "stem": "有關性騷擾的投訴指引，包括： (i) 投訴人提出性騷擾投訴時，須表露自己的身分 (ii) 會見人員的實任職級須最少較投訴人高一級 (iii) 有關性騷擾的投訴，應在指稱的事件發生後24個月內盡快提出",
    "options": [
      [
        "A",
        "只有 iii"
      ],
      [
        "B",
        "只有 i、ii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 26-22(3,6)",
    "source": "2021(2)・第45題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-046",
    "number": 1204,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《程序手冊》，若情況嚴峻或特殊，考慮到公眾安全受到威脅，由以下階級授權，警務人員可向傳媒披露資料：",
    "options": [
      [
        "A",
        "主要單位指揮官"
      ],
      [
        "B",
        "單位指揮官"
      ],
      [
        "C",
        "單位副指揮官"
      ],
      [
        "D",
        "小隊指揮官"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 39-03(10)",
    "source": "2021(2)・第46題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-047",
    "number": 1205,
    "chapter": "command",
    "type": "單選題",
    "stem": "以下三則事例中的警員，根據《警察通例》，把他私人及家庭成員的有關投資或業務，以書面向警務處處長申報： (i) 一名警員的太太與友人在港島區合股開設一間遊戲機中心，並已根據《遊戲機中心條例》領取牌照，但該警員並沒有從業務中取得任何利益。 (ii) 一名警員持有股票 (iii) 一名警員擁有一部的士連的士牌照作長線投資用途，並交由胞弟全權管理。該警員並沒有從中收取租金或任何利益。",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 51-02(8),51-03(1,2)",
    "source": "2021(2)・第47題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-048",
    "number": 1206,
    "chapter": "ops",
    "type": "單選題",
    "stem": "在進入領事館館舍（包括領事館官員的住所）前，必須取得有關領事館館長的同意。以下情況除外： (i) 發生火警 (ii) 處理一宗糾紛案件",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii"
      ],
      [
        "C",
        "兩者皆是"
      ],
      [
        "D",
        "兩者皆否"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 72-17(29)",
    "source": "2021(2)・第48題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-049",
    "number": 1207,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《警察通例》，下列的規則適用於所有「營房宿舍」： (i) 不得在晚上10時至翌晨8時一段期間內玩樂器、收音機、唱機等。 (ii) 不得喝酒。 (iii) 不得讓已遭革職的警務人員內進。",
    "options": [
      [
        "A",
        "只有 i"
      ],
      [
        "B",
        "只有 ii、iii"
      ],
      [
        "C",
        "以上皆是"
      ],
      [
        "D",
        "以上皆否"
      ]
    ],
    "answer": "B",
    "explanation": "依2021(2)原卷標示答案為 B；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "PGO 61-07(2)",
    "source": "2021(2)・第49題",
    "alsoFrom": []
  },
  {
    "id": "pdf-2021-2-050",
    "number": 1208,
    "chapter": "command",
    "type": "單選題",
    "stem": "根據《程序手冊》，「展示國旗、區旗及警隊旗幟」有關規定為正確： (i) 當國旗、區旗與警隊旗幟同時懸掛，須把國旗置於中央，區旗在左，警隊旗幟在右 (ii) 當警隊旗幟與國旗和區旗同時懸掛，須把警隊旗幟最後升起，最先降下。當警隊旗幟與國旗和區旗同時懸掛，須把警隊旗幟最後升起，最先降下。 (iii) 黃色暴雨警告信號於0800時或1800時維持有效，便不須升降旗幟",
    "options": [
      [
        "A",
        "只有 i、ii"
      ],
      [
        "B",
        "只有 i、iii"
      ],
      [
        "C",
        "只有 ii、iii"
      ],
      [
        "D",
        "以上皆是"
      ]
    ],
    "answer": "A",
    "explanation": "依2021(2)原卷標示答案為 A；原始掃描未提供文字解析，請對照參考資料。",
    "reference": "FPM 72-18(8,16,17)",
    "source": "2021(2)・第50題",
    "alsoFrom": []
  }
];

export const questionBankMeta = {
  total: questionBank.length,
  importedFrom: "本地原有題庫＋2007／2016／2018／2020／2021附件掃描題及兩份掃描補充題",
  sourceNote: "已按四大範疇整理及以正規化題幹去除重複；無有效答案的來源題不納入練習。每題保留來源及同題別名，答案依原卷答案表或手寫圈選轉錄。",
} as const;
