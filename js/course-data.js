/* ==========================================================================
   第 2 門課《交通法令》課程資料檔 (course-data.js)
   --------------------------------------------------------------------------
   ⭐ 維護指南：
   - 之後若立法院修法，只需要修改本檔案裡的文字或數字，完全不用碰 HTML / CSS / 引擎！
   - 原始 PPTX 的「紅色字體重點」統一以 <span class="red-key">...</span> 標示。
   - 與第 1 課重疊／已修法項目已同步為 2026 最新標準，方便講師簡短帶過。
   ========================================================================== */

window.COURSE_DATA = {
  meta: {
    badge: "道安講習｜第 2 門課（50 分鐘）",
    title: "交通法令實戰防雷攻略",
    durationMinutes: 50,
    steps: [
      { id: "step1", label: "1. 開場掃雷", time: "4分" },
      { id: "step2", label: "2. 法規與處罰", time: "10分" },
      { id: "step3", label: "3. 舉發與記點", time: "12分" },
      { id: "step4", label: "4. 馬路大法官", time: "12分" },
      { id: "step5", label: "5. 荷包翻牌賽", time: "12分" }
    ]
  },

  /* ==================== 互動 D：講師破冰快閃提問卡 ==================== */
  icebreakers: [
    {
      q: "🙋 現場舉手調查：這輩子曾經「被檢舉達人拍過」的請舉手！",
      tip: "💡 講師順勢接話：別氣！等等第 3 關教你「7 天過期、6 分鐘限開 1 張」的防連爆保護傘，至少不會被連轟 5 張！"
    },
    {
      q: "💰 考考大家：猜猜看今天全場「罰單金額最高」的是哪一項違規？（提示：9 萬元！）",
      tip: "💡 講師揭曉：大貨車看到地磅直接衝過去「逃磅」罰 9 萬、闖鐵路平交道最高也是 9 萬！"
    },
    {
      q: "🚗 誠實舉手：轉彎或換車道時，曾經「方向燈只閃 2 下就關掉」的請舉手！",
      tip: "💡 講師提醒：法規規定方向燈要打到「完成轉彎或變換車道」才能關，閃兩下就關最容易收到 1,200 元紀念照！"
    },
    {
      q: "🚑 突襲快問：後面救護車鳴笛狂叫，如果不讓道，除了罰 3,600 元還會怎樣？",
      tip: "💡 講師揭曉：直接「吊銷駕照」要重考！不是吊扣喔，千萬別跟救命車搶那 3 秒鐘！"
    },
    {
      q: "⛰️ 風景題：開車上合歡山在狹窄山路會車，一邊山壁、一邊懸崖，誰該讓誰？",
      tip: "💡 講師笑點：靠山壁的要讓靠外緣（懸崖）的先過，因為外緣再退一步就要起飛了！"
    },
    {
      q: "🅿️ 日常題：路邊臨停買杯飲料，離路邊最遠不能超過幾公分？併排停車罰多少？",
      tip: "💡 講師口訣：汽車臨停 ≤ 60cm、停車與機車 ≤ 40cm；併排停車直接重罰 2,400 元，飲料瞬間變超貴！"
    },
    {
      q: "💥 實戰題：馬路上發生小擦撞「沒人受傷、車還能開」，應該死守原地還是快移車？",
      tip: "💡 講師口訣：沒人傷→手機拍照標繪輪胎後「快移走」（不移擋路罰 600–1,800）；有人傷才不可任意移動！"
    },
    {
      q: "🪪 駕照保命題：1 年內違規記點集滿 6 點時，現在新制可以自費上課幾次、最多抵幾點？",
      tip: "💡 講師揭曉：新制放寬為 1 年可自費上課 2 次，每次抵 2 點、最多抵 4 點，幫駕照補血別滿 12 點！"
    }
  ],

  /* ==================== 新關卡 2：法規架構與處罰體系（14 張手繪圖） ==================== */
  lawFramework: {
    arch: [
      { title: "一、道路交通法規的法律依據與層級架構", ref: "憲法→法律→命令", image: "assets/step2_arch1_hierarchy.webp" },
      { title: "二、四大道路交通法規的功能與分工", ref: "四大法規總覽", image: "assets/step2_arch2_fourlaws.webp" },
      { title: "三、我國交通法規之架構（母法與子法）", ref: "道交條例母法", image: "assets/step2_arch3_structure.webp" },
      { title: "四、交通法規對交通安全維護規範總覽", ref: "三大維護面向", image: "assets/step2_arch4_overview.webp" }
    ],
    safe: [
      { title: "一、行政管理（非路上行駛）六大規範", ref: "行政管理 ①–⑥", image: "assets/step2_safe1_admin.webp" },
      { title: "二、道路上行駛：駕駛人管理（一）", ref: "駕駛人管理 ①–⑥", image: "assets/step2_safe2_driver1.webp" },
      { title: "三、道路上行駛：駕駛人管理（二）", ref: "駕駛人管理 ⑦–⑫", image: "assets/step2_safe3_driver2.webp" },
      { title: "四、道路上行駛：駕駛人管理（三）", ref: "駕駛人管理 ⑬–⑲", image: "assets/step2_safe4_driver3.webp" },
      { title: "五、行政處分相關內容（一）", ref: "陳述／裁決／執行", image: "assets/step2_safe5_penalty1.webp" },
      { title: "六、行政處分相關內容（二）＆115/6/30 新制", ref: "記點／吊銷／重考", image: "assets/step2_safe6_penalty2.webp" }
    ],
    punish: [
      { title: "一、違規處罰對象（7 大對象不只駕駛人！）", ref: "處罰對象 ①–⑦", image: "assets/step2_punish1_targets.webp" },
      { title: "二、違規處罰種類（一）：罰鍰與駕照效力", ref: "處罰種類 ①–④", image: "assets/step2_punish2_types1.webp" },
      { title: "三、違規處罰種類（二）：牌照、記點與講習", ref: "處罰種類 ⑤–⑨", image: "assets/step2_punish3_types2.webp" },
      { title: "四、違規處罰種類（三）：扣留、移置、沒入等", ref: "處罰種類 ⑩–⑮", image: "assets/step2_punish4_types3.webp" }
    ]
  },

  /* ==================== 互動 A：STEP 2 處罰名詞 3 題閃電盲猜 ==================== */
  punishMiniQuiz: [
    {
      q: "⚡ 盲猜 1：駕照被「吊扣」vs. 被「吊銷」，哪一種期滿後不用重考就能領回？",
      opts: ["A. 吊扣（暫時停用，期滿領回）", "B. 吊銷（取消資格，要重考）", "C. 兩個都要重考"],
      ans: 0,
      explain: "✅ 正解 A！<strong>吊扣</strong>＝暫時放假，期滿可領回；<strong>吊銷／註銷</strong>＝駕照直接失效，須符合禁考期限才能重新考領！"
    },
    {
      q: "⚡ 盲猜 2：車子被「扣留」、「移置」、「沒入」，哪一種車子會直接歸國庫、再也領不回來？",
      opts: ["A. 扣留車輛", "B. 將車移置（拖吊）", "C. 沒入車輛"],
      ans: 2,
      explain: "✅ 正解 C！<strong>扣留</strong>是暫時保管（鑑定等）、<strong>移置</strong>是違停拖吊可領回、<strong>沒入</strong>則是依法剝奪所有權（拍賣或銷毀），愛車真的掰掰！"
    },
    {
      q: "⚡ 盲猜 3：交通罰單只會罰「開車或騎車的人」嗎？行人、車主或未成年人的爸媽會被罰嗎？",
      opts: ["A. 只罰當下開車的人", "B. 都會！共有 7 大處罰對象（含車主、行人、法定代理人）"],
      ans: 1,
      explain: "✅ 正解 B！違規處罰對象共有 <strong>7 大類</strong>：車主逾期未驗車罰車主、行人闖紅燈罰行人、未成年人翹課講習還會罰法定代理人！"
    }
  ],

  /* ==================== 關卡 1：第 1 課已掃雷快速帶過牆 ==================== */
  recapItems: [
    {
      id: "fake-plate",
      title: "假車牌／無牌行駛",
      tag: "第1課已詳述",
      short: "車主固定重罰 72,000 元＋扣車，偽造他車牌或累犯直接沒入。",
      detail: "📌 條例 §12（已接軌 114/5/28 新制）：使用偽變造牌照車主重罰 72,000 元，明知仍開的駕駛罰 36,000 元；拼裝車、報廢車、偽造他車牌或 10 年內再犯直接<span class='red-key'>沒入車輛</span>。<div class='humor-note'>💬 講師一句帶過：上網買一張 3,000 元假車牌，換一張 72,000 元罰單＋車子被壓扁，這投資報酬率比買到地雷股還慘！</div>"
    },
    {
      id: "unlicensed",
      title: "無照駕駛（汽機／大車）",
      tag: "已同步 2026 新制",
      short: "機車 1.8–3.6 萬、汽車 3.6–6 萬、大車各 4–8 萬，當場扣車！",
      detail: "📌 條例 §21、§21-1（已從舊簡報 6千–2.4萬 升級為 2026 新制）：<span class='red-key'>未領有駕照</span>、駕照<span class='red-key'>吊扣／吊銷／註銷期間</span>駕車都算無照！10 年累犯無上限並當場拖吊扣車；未滿 18 歲並通知<span class='red-key'>法定代理人或監護人</span>。<div class='humor-note'>💬 講師一句帶過：駕照被吊扣時騎車去巷口買鹹酥雞，鹹酥雞 80 元，代價最高 36,000 元外加直接吊銷駕照！</div>"
    },
    {
      id: "elderly-license",
      title: "高齡換照＆職業駕照",
      tag: "已同步 2026 新制",
      short: "高齡下修 70 歲（第1課已講），本課重點看「職業駕照審驗」。",
      detail: "📌 道安 §52、§54、條例 §26：普通駕照高齡換照 2026 年起下修至 70 歲；本課補充<strong>職業駕照</strong>：每 3 年須體檢審驗（60 歲以上每年審驗），<span class='red-key'>逾期 1 年以上逕行註銷</span>，但可申請<span class='red-key'>換發同等車類普通駕照</span>；大型車職照最高 68 歲、小型車最高 70 歲。亦可依道安 §76-1 自願改領較低等級駕照。<div class='humor-note'>💬 補充小提醒：領普通照跑去開營業車或以駕駛為職業（§22），罰 1,800–3,600 元並禁止駕駛喔！</div>"
    },
    {
      id: "phone",
      title: "行駛中手持手機／吸菸",
      tag: "已同步 2026 新制",
      short: "汽車滑手機 3,000 元、機車滑手機與吸菸 2026 均為 1,200 元。",
      detail: "📌 道安 §90、條例 §31-1（已從舊簡報機車 1,000 同步為 2026 新制 1,200）：禁止操作觀看娛樂顯示設備、手持<span class='red-key'>行動裝置</span>撥接通話或數據通訊。停等紅燈也算「行駛道路中」！<div class='humor-note'>💬 講師一句帶過：紅燈 60 秒回一個「貼圖」，這張貼圖比 LINE 商城貴了 1,200 倍！</div>"
    },
    {
      id: "dui",
      title: "酒毒駕＋隱藏版連坐",
      tag: "第1課已詳述＋補亮點",
      short: "吐氣 0.15 行政罰、0.25 刑法公共危險；補講「酒精鎖代吹」與「3 倍賠償」。",
      detail: "📌 條例 §35、§35-1、§35-2：吐氣 0.15mg/L 或<span class='red-key'>血液 0.03%</span>即違規；達 0.25mg/L 或<span class='red-key'>血液 0.05%</span>移送刑法（3 年以下／30 萬罰金），<span class='red-key'>同車滿 18 歲乘客</span>連坐罰 6千–1.5萬。<br>🔥 <strong>本課獨家補兩刀</strong>：① <span class='red-key'>代他人吹酒精鎖</span>者罰 <span class='red-key'>6,000～12,000 元</span>！② <span class='red-key'>汽車運輸業職業駕駛</span>酒毒駕致損害，法院可判業者 <span class='red-key'>3 倍以下懲罰性損害賠償金</span>（請求權知悉起 <span class='red-key'>2 年</span>消滅）。<div class='humor-note'>💬 幽默點評：別幫朋友代吹酒精鎖，吹一口氣直接噴掉一萬二，比買肺活量訓練器還貴！</div>"
    },
    {
      id: "pedestrian",
      title: "未停讓行人＆視障者",
      tag: "已同步 2025 新制",
      short: "未停讓最高 6,000；致輕傷 1.8 萬起、重傷死亡 3.6 萬＋吊銷。",
      detail: "📌 條例 §44（已同步 2025/06/30 新制）：行近斑馬線<span class='red-key'>不暫停讓行人先行</span>罰 <span class='red-key'>1,200～6,000 元</span>；若遇到攜帶白手杖或導盲犬之<span class='red-key'>視覺功能障礙者不暫停讓</span>，加重罰 <span class='red-key'>2,400～7,200 元</span>！致人輕傷起罰 18,000 元並<span class='red-key'>吊扣駕照 1 年</span>，致<span class='red-key'>重傷或死亡</span>罰 36,000 元並<span class='red-key'>吊銷駕照</span>。<div class='humor-note'>💬 講師一句帶過：看到白手杖與導盲犬請直接停好停滿，導盲犬很可愛，但這張罰單一點都不可愛！</div>"
    }
  ],

  /* ==================== 關卡 2：舉發、違規記點、救濟與牌照駕照 ==================== */
  step2ReportCards: [
    {
      title: "一、誰開罰？誰可以陳述？",
      ref: "條例 §8",
      image: "assets/step2_card1_agency.webp",
      body: "第 12～68 條由<span class='red-key'>公路主管機關</span>（監理所／裁決所）處罰；第 69～84 條（慢車、行人、道路障礙）由<span class='red-key'>警察機關</span>處罰。裁決前應<span class='red-key'>給予違規行為人陳述</span>之機會。",
      humor: "💡 交通法規目的只有一句紅字核心：維護<span class='red-key'>交通管理、交通秩序、交通安全</span>，最終就是<span class='red-key'>保護自己與家人的安全</span>！"
    },
    {
      title: "二、民眾檢舉 3 大黃金數字",
      ref: "條例 §7-1",
      image: "assets/step2_card2_report.webp",
      body: "民眾檢舉須<span class='red-key'>敘明違規事實並檢具證據資料</span>，但<span class='red-key'>行為終了日起逾 7 日不予舉發</span>。<br>檢舉同一車同一違規，相隔<span class='red-key'>未逾 6 分鐘</span>且<span class='red-key'>未經過 1 個路口以上</span>，以<span class='red-key'>舉發 1 次為限</span>。",
      humor: "💬 俗稱「魔人防連爆條款」：7 天內有效，同一路段 6 分鐘內沒過路口，不會讓你連收 5 張一模一樣的單！"
    },
    {
      title: "三、逕行舉發＆測速照相牌距離",
      ref: "條例 §7-2",
      image: "assets/step2_card3_direct.webp",
      body: "<span class='red-key'>當場不能或不宜攔截</span>者得<span class='red-key'>逕行舉發</span>（如<span class='red-key'>闖紅燈</span>、搶越<span class='red-key'>行人穿越道</span>、不避讓<span class='red-key'>消防／救護／警備車警號</span>、學校<span class='red-key'>導護人員簽證檢舉</span>、科學儀器拍照）。<br>📸 測速警告標誌：<span class='red-key'>一般道路 100～300 公尺</span>、<span class='red-key'>高／快速公路 300～1,000 公尺</span>前須明顯標示！",
      humor: "💬 看到三角「前有測速照相」牌子別以為是裝飾品，它就是在合法距離內給你最後一次踩煞車的機會！"
    },
    {
      title: "四、連續舉發＆不來上講習下場",
      ref: "條例 §85-1、§24",
      image: "assets/step2_card4_continuous.webp",
      body: "🔹 <strong>連續舉發</strong>：超速或高快違規，相距<span class='red-key'> 6 公里</span>、相隔<span class='red-key'> 6 分鐘</span>或經過<span class='red-key'> 1 個路口</span>以上得<span class='red-key'>連續舉發</span>（隧道內不限）；違停人不在場<span class='red-key'>每逾 2 小時</span>開一張！<br>🔹 <strong>翹課道安講習</strong>：<span class='red-key'>不依規定接受講習</span>罰 <span class='red-key'>1,800 元</span>；再通知<span class='red-key'>逾期 6 個月仍不參加</span>，<span class='red-key'>吊扣駕照／牌照 6 個月</span>！<span class='red-key'>1 年內再犯</span>須<span class='red-key'>增加講習時數</span>。",
      humor: "💬 恭喜各位今天有乖乖坐在這裡！翹課不只多罰 1,800，拖滿半年駕照直接放假 6 個月！"
    }
  ],

  pointsViolations: [
    { name: "闖紅燈（條例 §53）", pts: 3 },
    { name: "未停讓行人（條例 §44）", pts: 3 },
    { name: "高快速公路違規變換車道（§33）", pts: 2 },
    { name: "無號誌「停」標誌未停車再開（§45）", pts: 1 },
    { name: "紅燈右轉（條例 §53）", pts: 1 },
    { name: "轉彎未打方向燈（條例 §42）", pts: 1 }
  ],

  step2RemedyCards: [
    {
      title: "一、收到罰單不服？把握「30 天逃生門」",
      ref: "條例 §9、§87、行訴 §235",
      image: "assets/step2_remedy1_30days.webp",
      body: "接獲通知單 <span class='red-key'>30 日內</span>可繳納結案；<span class='red-key'>不服舉發</span>應於 <span class='red-key'>30 日內向處罰機關陳述意見</span>（逾期未繳未陳述將逕行裁決）。<br>若<span class='red-key'>不服裁決</span>，應於裁決書送達 <span class='red-key'>30 日不變期間內</span>向<span class='red-key'>高等行政法院地方行政訴訟庭提起行政訴訟</span>；簡易訴訟<span class='red-key'>第二審裁判不得上訴</span>。",
      humor: "💬 口訣「兩個 30 天」：申訴 30 天、告官 30 天，過期連包青天都救不了你！"
    },
    {
      title: "二、裝死不繳罰單／不繳駕照的下場",
      ref: "條例 §9-1、§65",
      image: "assets/step2_remedy2_unpaid.webp",
      body: "辦理<span class='red-key'>車輛過戶、停復駛、換發牌照或駕照</span>前，須<span class='red-key'>繳清</span>未結案罰鍰。<br>裁決確定仍不繳：<span class='red-key'>罰鍰不繳納</span>移送<span class='red-key'>強制執行</span>（直接扣薪／扣帳戶）；<span class='red-key'>處分吊扣</span>不依限繳送，吊扣期間<span class='red-key'>加倍處分</span>，再不繳直接<span class='red-key'>吊銷</span>！",
      humor: "💬 罰單不會放久了自動過期，只會長大變胖，最後還會找行政執行署來敲你銀行帳戶的門！"
    },
    {
      title: "三、車輛定檢／臨檢／車況顯有危險",
      ref: "條例 §17、§18、§19、§20",
      image: "assets/step2_remedy3_inspect.webp",
      body: "🔹 <strong>逾期定檢（§17）</strong>：罰 900–1,800；<span class='red-key'>逾期 1 個月吊扣牌照</span>、<span class='red-key'>逾期 6 個月註銷牌照</span>；驗不過 <span class='red-key'>1 個月內未覆驗</span>亦吊扣。<br>🔹 <strong>重大改裝／撞毀修復（§18）</strong>：未申請<span class='red-key'>臨時檢驗</span>罰 2,400–9,600，1 年 2 次<span class='red-key'>吊扣牌照 3 個月</span>，3 年吊扣 2 次再犯<span class='red-key'>吊銷牌照</span>。<br>🔹 <strong>煞車／方向盤／車門損壞顯有危險（§19, §20）</strong>：罰 1,800–3,600，<span class='red-key'>扣留牌照</span>修復檢驗，不堪用<span class='red-key'>責令報廢</span>。",
      humor: "💬 驗車日別忘了！拖超過 6 個月牌照被註銷，再開上路直接變「無牌駕駛」重罰加扣車！"
    },
    {
      title: "四、刑責直接「加重二分之一」的 10 大紅線",
      ref: "條例 §86",
      image: "assets/step2_remedy4_penalty.webp",
      body: "肇事致人傷亡負刑責時，有下列情形<span class='red-key'>加重其刑至二分之一</span>：① 無照 ② 吊扣／銷期間駕車 ③ <span class='red-key'>酒醉駕車</span> ④ <span class='red-key'>毒駕</span> ⑤ <span class='red-key'>行駛人行道或斑馬線不讓行人</span> ⑥ <span class='red-key'>超速 40 公里以上</span> ⑦ <span class='red-key'>惡意逼車</span> ⑧ <span class='red-key'>車道驟停煞車</span> ⑨ <span class='red-key'>2 輛以上競駛競技</span> ⑩ <span class='red-key'>連續闖紅燈併超速</span>（外加 2026 新制：學校／醫院未減速致傷亡）。",
      humor: "💬 法官判刑本來已經夠重，踩到這 10 條直接幫你開 1.5 倍刑期加速卡！"
    }
  ],

  /* ==================== 關卡 3：馬路大法官 6 大互動 SVG 判案場 ==================== */
  judgeCases: [
    {
      id: "intersection",
      tab: "案 1｜無號誌路口",
      savedAmount: 1800,
      title: "【案情一】紅綠燈沒亮！白車與藍車在無號誌路口狹路相逢",
      question: "路口沒有紅綠燈，兩邊車道數一樣，兩台車都是「直行車」：左方的藍車 vs. 右方的白車，誰該先讓誰？",
      options: [
        "A. 誰車比較貴、誰按喇叭比較大聲就先走",
        "B. 左方車應暫停，讓右方車先行",
        "C. 右方車應暫停，讓左方車先行"
      ],
      correctIndex: 1,
      stamp: "左讓右！",
      verdictImage: "assets/step3_judge1_extra_guide.webp",
      verdict: "⚖️ <strong>道安 §102 無號誌路口 4 層黃金排序</strong>：<br>1️⃣ <span class='red-key'>支線道車</span>讓<span class='red-key'>幹線道車</span>（看到「停」字／閃紅燈未停讓，條例 §45 罰 1,200–1,800 記 1 點）<br>2️⃣ <span class='red-key'>少線道車</span>讓<span class='red-key'>多線道車</span><br>3️⃣ <span class='red-key'>轉彎車</span>讓<span class='red-key'>直行車</span><br>4️⃣ 同為直行或轉彎：<span class='red-key'>左方車</span>暫停讓<span class='red-key'>右方車</span>先行！<br>👮 加碼提醒：現場若有交警指揮與紅綠燈不同，<span class='red-key'>以交通指揮人員之指揮為準</span>！",
      humor: "💬 記憶口訣：「支讓幹、少讓多、轉讓直、左讓右」——台灣是左駕，右邊來車距離駕駛座遠、視角寬，左讓右比較不會直接撞進你車門！",
      svgType: "intersection"
    },
    {
      id: "mountain",
      tab: "案 2｜山路狹坡會車",
      savedAmount: 1800,
      title: "【案情二】合歡山狹窄山路會車：靠山壁 vs. 靠懸崖外緣",
      question: "兩台車在狹窄山路對向會車，A 車靠著堅固的山壁，B 車輪胎旁邊就是萬丈深淵（道路外緣），誰該禮讓誰？",
      options: [
        "A. 靠山壁的 A 車，應讓道路外緣的 B 車優先通過",
        "B. 靠外緣的 B 車，應讓靠山壁的 A 車優先通過",
        "C. 誰先開到誰先過，不用讓"
      ],
      correctIndex: 0,
      stamp: "靠山讓外緣！",
      verdictImage: "assets/step3_judge2_mountain.webp",
      verdict: "⚖️ <strong>條例 §46 違規會車（罰 600～1,800 元）</strong>：<br>1️⃣ 山路會車：<strong>靠山壁車輛</strong>應讓<strong>道路外緣車</strong>優先通過。<br>2️⃣ 峻狹坡路：<strong>下坡車</strong>應讓<strong>上坡車</strong>先行（但若下坡車已駛至中途，坡下的上坡車應禮讓）。",
      humor: "💬 幽默點評：靠懸崖的那台車再往外退一步就要「起飛」了！讓一下靠外緣的車，功德無量也省得一起上社會新聞！",
      svgType: "mountain"
    },
    {
      id: "roundabout",
      tab: "案 3｜圓環＆二縮一",
      savedAmount: 1800,
      title: "【案情三】無號誌圓環與車道縮減：誰才是大老？",
      question: "準備進入無號誌多車道圓環，以及遇到「同向二車道縮減成一車道（無直行車道）」時，正確禮讓原則是？",
      options: [
        "A. 剛要衝進圓環的車最大，環內車要煞車讓我",
        "B. 讓「已進入圓環」及「內側車道」車輛先行；二縮一時外車道讓內車道",
        "C. 油門踩到底比心臟大顆"
      ],
      correctIndex: 1,
      stamp: "讓環內＆內側！",
      verdictImage: "assets/step3_judge3_roundabout.webp",
      verdict: "⚖️ <strong>道安 §102 圓環與匯流路權</strong>：<br>1️⃣ 無號誌圓環：應<span class='red-key'>讓已進入圓環車道之車輛</span>先行；多車道圓環應<span class='red-key'>讓內側車道之車輛</span>先行。<br>2️⃣ 同向二縮一：應讓<span class='red-key'>直行車道之車輛先行</span>；無直行車道者，<span class='red-key'>外車道之車輛</span>應<span class='red-key'>讓內車道之車輛</span>先行（塞車時採拉鍊式逐車輪流）。",
      humor: "💬 塞車匯流請記得「拉鍊式輪流」——你一台、我一台，別像搶週年慶福袋一樣硬插！",
      svgType: "roundabout"
    },
    {
      id: "turn",
      tab: "案 4｜分隔島轉彎＆打燈",
      savedAmount: 3600,
      title: "【案情四】快慢車道鬼切轉彎＋方向燈閃兩下就關掉？",
      question: "設有快慢車道分隔島的道路，想右轉卻在快車道直接右切，或轉彎前方向燈只閃 2 秒就切掉，算違規嗎？",
      options: [
        "A. 不算，我都有閃一下燈示意了，後車自己要看",
        "B. 雙重違規！快車道禁右轉、慢車道禁左轉，且方向燈要打到「完成轉彎／變換車道」",
        "C. 只有高速公路才要全程打燈，市區不用"
      ],
      correctIndex: 1,
      stamp: "打燈要全程！",
      verdictImage: "assets/step3_judge4_turn.webp",
      verdict: "⚖️ <strong>道安 §91、§102、條例 §42、§48</strong>：<br>1️⃣ 轉彎應於<span class='red-key'>距路口 30 公尺前顯示方向燈</span>（慢車道右轉於 <span class='red-key'>30～60 公尺</span>換入慢車道），且<span class='red-key'>應顯示至完成轉彎或變換車道之行為</span>！未依規定一般道路罰 1,200–3,600、高快罰 3,000–6,000。<br>2️⃣ 有分隔島：<span class='red-key'>慢車道不得左轉、快車道不得右轉</span>；對向左右轉進同一車道時，<span class='red-key'>右轉車應讓左轉車</span>先行；進雙車道則<span class='red-key'>右轉進外側、左轉進內側</span>。<br>3️⃣ 左轉須到路口中心，<span class='red-key'>不得占用來車道搶先左轉</span>（切西瓜）；直行車不得<span class='red-key'>佔用左／右轉專用道</span>。",
      humor: "💬 方向燈不是許願燈！閃一下就關掉、或是車頭已經轉過去了才打燈，檢舉達人最愛這種「事後諸葛燈」！",
      svgType: "turn"
    },
    {
      id: "ambulance",
      tab: "案 5｜避讓緊急車輛",
      savedAmount: 3600,
      title: "【案情五】後面救護車鳴笛狂叫，前方紅燈我到底要不要讓？",
      question: "聽到消防車、救護車、警備車警號，如果假裝沒聽到、不立即避讓，最嚴重的行政處罰是什麼？",
      options: [
        "A. 頂多勸導或罰 600 元吧",
        "B. 罰 3,600 元，而且直接「吊銷駕照」！",
        "C. 只要我停在紅燈前沒動就不算違規"
      ],
      correctIndex: 1,
      stamp: "直接吊銷駕照！",
      verdictImage: "assets/step3_judge5_ambulance.webp",
      verdict: "⚖️ <strong>條例 §45 阻礙執行緊急任務</strong>：<br>聞消防車、救護車、警備車、工程救險車、毒化災應變車警號不立即避讓者，處 <span class='red-key'>3,600 元罰鍰，並吊銷駕照</span>！<br>若因此致人死傷者，重罰 <span class='red-key'>6,000～90,000 元罰鍰，並吊銷駕照</span>！（因避讓救護車不得已越線／闖紅燈可申訴免罰）",
      humor: "💬 聽清楚囉！不是吊「扣」，是直接吊「銷」要重考！你讓出來的那 3 秒，可能就是救回一條人命的黃金時間！",
      svgType: "ambulance"
    },
    {
      id: "door",
      tab: "案 6｜兩段式開車門",
      savedAmount: 4800,
      title: "【案情六】搭計程車到站，乘客沒看後方直接「霸氣開門」撞倒騎士！",
      question: "計程車司機下車前已口頭提醒「請看後方、兩段式開門」，但後座乘客還是隨手推門撞飛機車騎士，這張 2,400～4,800 元罰單開給誰？",
      options: [
        "A. 司機最倒楣，一律罰駕駛人",
        "B. 司機已盡告知義務，改處罰「該名乘客」",
        "C. 機車騎士自己騎太快，互不開罰"
      ],
      correctIndex: 1,
      stamp: "罰乘客本人！",
      verdictImage: "assets/step3_judge6_door.webp",
      verdict: "⚖️ <strong>道安 §112、條例 §56-1 兩段式開車門</strong>：<br>1️⃣ 停妥後由右側開關門（單行道左側停車由左側），確認安全再微開 15 公分回頭看。<br>2️⃣ 未依規定開關門肇事罰 <strong>2,400～4,800 元</strong>（外加過失傷害刑責與民事賠償！）。<br>3️⃣ 計程車／租賃車代僱駕駛<strong>已盡告知義務</strong>，乘客仍違規肇事者，<strong>處罰該乘客</strong>！",
      humor: "💬 記得「荷蘭式開門法」：用離車門較遠的那隻手開門，身體會自然轉頭看後方，順手救了騎士也救了自己的年終獎金！",
      svgType: "door"
    }
  ],

  /* ==================== 關卡 4：荷包失血 3D 翻牌賽 ==================== */
  flipCards: [
    {
      cat: "highway",
      catLabel: "高快速公路",
      title: "🐢 國道內車道「當自家客廳」慢開",
      teaser: "我開在最內側車道慢慢欣賞風景，後面大排長龍也不讓，罰多少？",
      fine: "罰 6,000～12,000 元！",
      savedAmount: 12000,
      frontImage: "assets/step4_flip1_front.webp",
      backImage: "assets/step4_flip1_back.webp",
      ans: "條例 §33：內車道應為超車道，超車後有安全距離未駛回原車道致堵塞者，罰 <strong>6,000～12,000 元</strong>（比一般高快違規 3,000–6,000 直接翻倍！）。另遇濃霧大雨能見度低，時速應低於 40 公里或暫停路肩開危險燈。",
      humor: "超車道不是「定速巡航VIP專屬道」，請把龜速留在公園散步用！"
    },
    {
      cat: "load",
      catLabel: "裝載與安全",
      title: "⚖️ 貨車看到地磅「直接衝過去」逃磅",
      teaser: "載太重怕被罰，乾脆裝沒看到地磅站直接開走，會比較省錢嗎？",
      fine: "罰 90,000 元＋強制過磅！",
      savedAmount: 90000,
      frontImage: "assets/step4_flip2_front.webp",
      backImage: "assets/step4_flip2_back.webp",
      ans: "條例 §29-2：行經地磅 5 公里內不依指示過磅，直接重罰 <strong>9 萬元</strong>並強制過磅！一般超重起罰 1 萬，再依超載公噸累進加罰（10 噸內每噸+1千、10–20 噸+2千、20–30 噸+3千、逾 30 噸每噸+5千）；致傷吊扣 1 年、致重傷死亡吊銷。",
      humor: "想省 1 萬多超重費，結果逃磅直接送一張 9 萬大紅包，數學老師看了都想哭！"
    },
    {
      cat: "load",
      catLabel: "裝載與安全",
      title: "📦 貨車超長／飛散掉落＆機車載物極限",
      teaser: "貨物沒綁緊掉在路上，或機車後座載超高超寬，罰多少？",
      fine: "汽車罰 3,000～18,000 元",
      savedAmount: 18000,
      frontImage: "assets/step4_flip3_front.webp",
      backImage: "assets/step4_flip3_back.webp",
      ans: "條例 §29、§30：貨物<span class='red-key'>超長超寬超高</span>、<span class='red-key'>滲漏、飛散、脫落、掉落、氣味惡臭</span>、未帶<span class='red-key'>臨時通行證</span>、車廂外載客，罰 3,000～18,000 並<span class='red-key'>責令改正／禁止通行</span>。<br>📏 尺寸記一下：小客車後置放架後伸≤50cm；貨車高≤4m（小貨2.85m）、後伸≤車長30%掛紅旗/紅燈；<strong>機車載物</strong>：重機≤80kg、高不過肩、寬過把手≤10cm、後輪軸後伸≤50cm（違規罰 300–600）。",
      humor: "馬路上突然飛出一張床墊或一桶油漆，後面騎士真的會以為自己在玩瑪利歐賽車！"
    },
    {
      cat: "load",
      catLabel: "裝載與安全",
      title: "🪢 後座沒繫安全帶＆獨留小孩在車上",
      teaser: "後座乘客死不繫安全帶，或臨停買咖啡把 5 歲小孩留車上 5 分鐘？",
      fine: "國道 3,000–6,000｜獨留兒童 3,000＋3h講習",
      savedAmount: 6000,
      frontImage: "assets/step4_flip4_front.webp",
      backImage: "assets/step4_flip4_back.webp",
      ans: "條例 §31：一般道路未<span class='red-key'>繫安全帶</span>罰 <span class='red-key'>1,500 元</span>，<span class='red-key'>高／快速公路罰 3,000～6,000 元</span>（營業大客／計程車已盡告知義務，<span class='red-key'>改罰該乘客</span>）。<br>👶 4 歲且 18kg 以下未坐安全椅罰 1,500–3,000；<strong>6 歲以下兒童獨留車內罰 3,000 元＋強制 3 小時道安講習</strong>！機車未戴安全帽罰 500。",
      humor: "大太陽底下悶車內幾分鐘就可能熱衰竭，買杯咖啡只要帶小孩一起下車，省 3,000 又少坐 3 小時！"
    },
    {
      cat: "highway",
      catLabel: "高快速公路",
      title: "🔥 危險駕駛、逼車、驟停、拆消音器",
      teaser: "超速 40 公里以上、半路急煞教訓後車、或拔消音器炸街？",
      fine: "罰 6,000～36,000＋吊扣牌照 6 個月！",
      savedAmount: 36000,
      frontImage: "assets/step4_flip5_front.webp",
      backImage: "assets/step4_flip5_back.webp",
      ans: "條例 §43：蛇行、超速 40km、逼車、驟停、拆消音器、高快逆向倒車，罰 <span class='red-key'>6,000～36,000 元</span>並<span class='red-key'>吊扣牌照 6 個月</span>！<span class='red-key'>2 輛以上競駛</span>重罰 <span class='red-key'>3 萬～9 萬元並吊銷駕照</span>；吊扣牌照後再犯直接<span class='red-key'>沒入車輛</span>！噪音 1 年再犯<span class='red-key'>吊扣駕照 6 個月</span>。",
      humor: "半夜炸街以為自己很帥，其實整條巷子都在幫你許願吊扣牌照 6 個月！"
    },
    {
      cat: "highway",
      catLabel: "高快速公路",
      title: "💡 頭燈／霧燈亂開＆無標誌道路速限",
      teaser: "大晴天開超亮霧燈、遠光燈閃瞎對向？巷子裡沒速限牌能開多快？",
      fine: "燈光違規 1,200–3,600（國道 3,000–6,000）",
      savedAmount: 3600,
      frontImage: "assets/step4_flip6_front.webp",
      backImage: "assets/step4_flip6_back.webp",
      ans: "道安 §109：夜間、隧道、調撥車道、雨霧應開頭燈；<strong>非遇雨霧不得開霧燈</strong>；夜間會車或同向前車 100m 內應切近光燈。<br>🏎️ 無速限標誌（道安 §93）：一般 <strong>50</strong>、快慢分隔慢車道 <strong>40</strong>、無車道分向線道路 <strong>30</strong>！超速一般罰 1,200–2,400。連續駕車逾 8 小時（§34）罰 1,200–2,400。",
      humor: "沒起霧卻把前後霧燈全開，後方駕駛的眼睛已經快被你照出 X 光片了！"
    },
    {
      cat: "parking",
      catLabel: "停車平交道與肇事",
      title: "🚦 闖紅燈 vs. 闖「輕軌／捷運路口」",
      teaser: "高雄輕軌、淡海輕軌路口闖紅燈，罰鍰跟一般路口一樣嗎？",
      fine: "輕軌路口直接「加倍罰」最高 10,800！",
      savedAmount: 10800,
      frontImage: "assets/step4_flip7_front.webp",
      backImage: "assets/step4_flip7_back.webp",
      ans: "條例 §53、§53-1：一般闖紅燈罰 1,800–5,400（<span class='red-key'>記 3 點</span>），但大眾捷運系統路口直接加倍罰 <span class='red-key'>3,600～10,800 元</span>！紅燈右轉一般 600–1,800，捷運路口 <span class='red-key'>1,200～3,600 元</span>（<span class='red-key'>記 1 點</span>）。且遇紅燈塞車<span class='red-key'>應在停止線前暫停，不得在淨空路口處堵死</span>！",
      humor: "跟輕軌搶道不只罰鍰加倍，撞下去維修費更是天價，千萬別拿愛車跟軌道硬碰硬！"
    },
    {
      cat: "parking",
      catLabel: "停車平交道與肇事",
      title: "🚂 鐵路平交道「搶快衝過去」",
      teaser: "遮斷器剛響鈴還沒全放下，加速衝過去應該來得及吧？",
      fine: "罰 15,000～90,000＋吊扣駕照 1 年！",
      savedAmount: 90000,
      frontImage: "assets/step4_flip8_front.webp",
      backImage: "assets/step4_flip8_back.webp",
      ans: "道安 §104、條例 §54：見平交道標誌應<span class='red-key'>停、看、聽</span>並<span class='red-key'>減速至時速 15 公里以下</span>，確認前車駛離有空間再過。闖越或在平交道超車、迴車、倒車、臨停，重罰 <strong>1.5 萬～9 萬元＋吊扣駕照 1 年</strong>；肇事直接吊銷<strong>終身不得考領</strong>！",
      humor: "火車煞車距離要好幾百公尺，平交道搶快 3 秒，可能直接錯過這輩子！"
    },
    {
      cat: "parking",
      catLabel: "停車平交道與肇事",
      title: "🏃 遇警察攔檢加速逃逸／衝撞員警",
      teaser: "違規被警察吹哨攔停，心虛油門一催直接溜走？",
      fine: "逃逸 1–3 萬＋吊扣 6 月｜傷警 9–15 萬＋吊銷！",
      savedAmount: 30000,
      frontImage: "assets/step4_flip9_front.webp",
      backImage: "assets/step4_flip9_back.webp",
      ans: "條例 §60：違規<span class='red-key'>不聽制止或拒停逃逸</span>，除原違規照罰外，加罰 1 萬～3 萬＋吊扣駕照 6 月；5 年內 2 次罰 <span class='red-key'>3 萬＋吊扣 1 年</span>（無照逃逸罰 1.5 萬–4.5 萬）。<br>條例 §61：<span class='red-key'>抗拒／逃逸致傷亡</span>或<span class='red-key'>撞傷執勤員警</span>，罰 9 萬～15 萬＋吊銷駕照，5 年 2 次罰 <span class='red-key'>15 萬</span>＋道安講習！",
      humor: "跑得過一時，跑不過滿街的監視器跟車牌辨識，乖乖停下來荷包反而最省！"
    },
    {
      cat: "parking",
      catLabel: "停車平交道與肇事",
      title: "💥 車禍發生後：車子到底能不能移？",
      teaser: "發生小擦撞怕塞車，趕快把車移到路邊？還是都不要動？",
      fine: "看「有沒有人受傷」決定！",
      savedAmount: 9000,
      frontImage: "assets/step4_flip10_front.webp",
      backImage: "assets/step4_flip10_back.webp",
      ans: "條例 §62：<br>✅ <strong>無人傷亡＋車還能開</strong>：先拍照／粉筆標繪輪胎位置，再儘速移置路邊（不移阻礙交通罰 600–1,800；逃逸吊扣 1–3 月）。<br>🚨 <strong>有人受傷或死亡</strong>：<strong>不可任意移動現場痕跡</strong>，須立即救護＋報警（違規罰 3,000–9,000；除非傷者輕傷且雙方均同意標繪移置）。致傷肇逃<strong>吊銷駕照</strong>、致重傷死亡肇逃<strong>終身不得考領</strong>！",
      humor: "口訣超好記：「沒人傷→拍完照快移走；有人傷→救人報警別亂移；不管哪種→千萬別落跑！」"
    }
  ],

  /* ==================== 關卡 5：壓軸 8 題快問快答 ==================== */
  quizQuestions: [
    {
      q: "1. 路邊檢舉達人拍到你違規，但忙到第 10 天才想到要上傳檢舉，警察會開單嗎？",
      opts: [
        "A. 會，只要影片清楚，1 年內都能開單",
        "B. 不會！行為終了日起逾 7 日之民眾檢舉，不予舉發",
        "C. 要看檢舉人心情"
      ],
      ans: 1,
      explain: "✅ 正解 B（條例 §7-1）！民眾檢舉有 <span class='red-key'>逾 7 日不予舉發</span> 的期限，且同一違規相隔<span class='red-key'>未逾 6 分鐘</span>且<span class='red-key'>未經 1 個路口</span>以舉發 1 次為限。"
    },
    {
      q: "2. 收到罰單覺得被冤枉想申訴（陳述意見），最晚要在收到單子幾天內提出？",
      opts: [
        "A. 7 天內",
        "B. 15 天內",
        "C. 30 天內"
      ],
      ans: 2,
      explain: "✅ 正解 C（條例 §9、§87）！收紅單不服舉發 <span class='red-key'>30 日內陳述意見</span>；收裁決書不服也是 <span class='red-key'>30 日不變期間內</span>提起行政訴訟！"
    },
    {
      q: "3. 小明 1 年內已經被記了 6 點違規點數，他怕滿 12 點被吊扣駕照，請問他依現行新制可以怎麼「補血」？",
      opts: [
        "A. 申請自費參加道安講習，每次扣抵 2 點（1 年可上課 2 次，最多抵 4 點）",
        "B. 把駕照借給朋友藏起來就不會被記點",
        "C. 沒辦法補血，只能等明年"
      ],
      ans: 0,
      explain: "✅ 正解 A（條例 §63 新制）！1 年內記點<span class='red-key'>達 6 點</span>，可申請<span class='red-key'>自費道安講習扣抵 2 點</span>（新制放寬為 <strong>1 年可上課 2 次，最多抵扣 4 點</strong>）。滿 <span class='red-key'>12 點吊扣 2 個月</span>，2 年吊扣 2 次再記點就<span class='red-key'>吊銷</span>！"
    },
    {
      q: "4. 聽到救護車警號在後面狂鳴笛，如果堅持不讓道，最重會面臨什麼行政處分？",
      opts: [
        "A. 罰 1,200 元＋記 1 點",
        "B. 罰 3,600 元＋直接吊銷駕照！",
        "C. 罰 3,600 元＋吊扣駕照 1 個月"
      ],
      ans: 1,
      explain: "✅ 正解 B（條例 §45）！不避讓緊急車輛就是 <span class='red-key'>3,600 元並吊銷駕照</span>（致死傷罰 6,000～90,000 並吊銷），千萬別跟救命車搶道！"
    },
    {
      q: "5. 無號誌路口沒有幹支線標誌、車道數相同，兩車都是直行車，請問誰要讓誰？",
      opts: [
        "A. 右方車讓左方車",
        "B. 左方車應暫停讓右方車先行",
        "C. 車體大的先走"
      ],
      ans: 1,
      explain: "✅ 正解 B（道安 §102）！口訣「支讓幹 → 少讓多 → 轉讓直 → <span class='red-key'>左讓右</span>」；山路會車則是「下坡讓上坡、靠山壁讓外緣」！"
    },
    {
      q: "6. 變換車道或轉彎時，方向燈要打多久才不會被開「未依規定使用燈光」？",
      opts: [
        "A. 閃 3 下就能關掉",
        "B. 距路口 30 公尺前打燈，並一路顯示至「完成轉彎或變換車道」",
        "C. 轉到一半再打也可以"
      ],
      ans: 1,
      explain: "✅ 正解 B（道安 §91、§102）！方向燈<span class='red-key'>應顯示至完成轉彎或變換車道之行為</span>，別再閃兩下就關掉送分給檢舉魔人了！"
    },
    {
      q: "7. 關於路邊臨時停車，下列哪一項「距離或例外」說法是正確的？",
      opts: [
        "A. 消防栓 10 公尺內禁臨停、公車站 5 公尺內禁臨停",
        "B. 併排停車最重只罰 1,200 元",
        "C. 接送未滿 7 歲兒童或行動不便者上下車，臨停不受 3 分鐘限制"
      ],
      ans: 2,
      explain: "✅ 正解 C（道安 §111、條例 §55、§56）！路口／公車站是 <strong>10m</strong>、消防栓是 <strong>5m</strong>、併排停車重罰 <strong>2,400 元</strong>；只有接送未滿 7 歲兒童或行動不便者上下車不受 3 分鐘限制（仍不可停在禁臨停區喔）！"
    },
    {
      q: "8. 發生「無人受傷、車還能開」的輕微擦撞，最正確的處理順序是？",
      opts: [
        "A. 為了保護證據，不管後方塞爆 3 公里都要死守原地不移車",
        "B. 趕快用手機拍照／標繪輪胎位置後，儘速將車移置不妨礙交通處",
        "C. 覺得沒事直接開走，事後再說"
      ],
      ans: 1,
      explain: "✅ 正解 B（條例 §62）！無人傷亡＋車能開卻不標繪移置阻礙交通，罰 600–1,800 元；但若是<strong>有人受傷</strong>，就絕不可任意移動現場，要先救護並報警！"
    }
  ],

  mantras: [
    {
      title: "口訣 1｜路權四層＋山路外緣",
      desc: "無號誌「支讓幹、少讓多、轉讓直、左讓右」；山路「靠山讓外緣」；聽見救護車立刻讓，別讓駕照直接被吊銷！"
    },
    {
      title: "口訣 2｜紅單救命數字「7-6-30-12」",
      desc: "民眾檢舉逾 7 天無效、同違規 6 分鐘 1 路口限開 1 張；收單不服 30 天內申訴；1 年記 6 點快自費講習抵 2 點（1 年可 2 次最多抵 4 點），別滿 12 點！"
    },
    {
      title: "口訣 3｜日常防單「全程打燈、兩段開門、10-5-60-40」",
      desc: "方向燈打到轉完、開門回頭兩段式；臨停記住路口公車站 10m、消防栓 5m、臨停離邊 60cm／停車 40cm、絕不併排！"
    }
  ],

  /* ==================== 📖 完整紅字條文速查庫（涵蓋原 PPTX 壹～捌章） ==================== */
  statuteArchive: [
    {
      chapter: "壹～貳、前言與法規架構",
      ref: "PPTX P.4–10",
      text: "道路交通法規目的在加強<span class='red-key'>交通管理</span>、維護<span class='red-key'>交通秩序</span>、確保<span class='red-key'>交通安全</span>，規範<span class='red-key'>用路人</span>與<span class='red-key'>行車</span>秩序，最終<span class='red-key'>保護自己與家人的安全</span>。架構分為：行政管理（<span class='red-key'>道路區分、車輛檢驗、牌照管理、駕照管理、道路障礙、通知處理程序</span>）、行駛管理（<span class='red-key'>民眾檢舉、速度、行動電話、酒後駕車、危險駕駛、汽車裝載、優先權認知</span>）、行政處分（<span class='red-key'>陳述意見、逕行裁決、不依裁決、違規記點累計吊扣吊銷、終身不得考領重考</span>）。"
    },
    {
      chapter: "參、處罰機關、檢舉、逕行與連續舉發",
      ref: "條例 §7-1、§7-2、§8、§85-1",
      text: "§8：12–68條由<span class='red-key'>公路主管機關</span>處罰、69–84條由<span class='red-key'>警察機關</span>處罰，裁決前應<span class='red-key'>給予陳述機會</span>。<br>§7-1：民眾檢舉<span class='red-key'>逾 7 日不予舉發</span>；相隔<span class='red-key'>未逾 6 分鐘</span>且<span class='red-key'>未經 1 個路口以上</span>以<span class='red-key'>舉發 1 次為限</span>。<br>§7-2：科學儀器測速，<span class='red-key'>一般道路 100～300 公尺</span>、<span class='red-key'>高／快速公路 300～1,000 公尺</span>前應明顯標示。<br>§85-1：超速／高快違規相距<span class='red-key'> 6 公里</span>、相隔<span class='red-key'> 6 分鐘</span>或經<span class='red-key'> 1 路口</span>以上得<span class='red-key'>連續舉發</span>；違停不在場<span class='red-key'>每逾 2 小時</span>連續舉發。"
    },
    {
      chapter: "參、道安講習、救濟、記點、吊銷重考與加刑",
      ref: "條例 §9、§9-1、§24、§63、§65、§67、§86、§87",
      text: "§24：<span class='red-key'>不依規定接受講習</span>罰 <span class='red-key'>1,800 元</span>，再通知<span class='red-key'>逾期 6 個月仍不參加</span><span class='red-key'>吊扣駕照／牌照 6 個月</span>；<span class='red-key'>1 年內再犯</span>須<span class='red-key'>增加時數</span>。<br>§9 / §87：收通知單 <span class='red-key'>30 日內陳述意見</span>；不服裁決 <span class='red-key'>30 日不變期間</span>提行政訴訟；簡易二審<span class='red-key'>不得上訴</span>。<br>§65：<span class='red-key'>吊扣不繳加倍處分</span>再不繳<span class='red-key'>吊銷</span>；<span class='red-key'>罰鍰不繳移送強制執行</span>。<br>§63：<span class='red-key'>1 年內達 12 點吊扣 2 個月</span>；<span class='red-key'>2 年吊扣 2 次再記點吊銷</span>；<span class='red-key'>1 年達 6 點</span>得<span class='red-key'>自費講習扣抵 2 點</span>（新制放寬為 1 年限 2 次、最多抵扣 4 點）。<br>§67 / §67-1：吊銷不得考領累計達 <span class='red-key'>6 年以上終身不得考領</span>；符合條件滿 12年(死亡)／10年(重傷)／8年(受傷)／6年(其他)得申請重考。<br>§86：酒毒駕、斑馬線不讓行人、超速 40km、逼車、驟停、競駛、連續闖紅燈併超速等 10 款肇事致傷亡，<span class='red-key'>加重其刑至二分之一</span>。"
    },
    {
      chapter: "肆～伍、牌照檢驗與駕照管理",
      ref: "條例 §17–§22、§26、道安 §52–§54、§76-1",
      text: "§17：逾期定檢<span class='red-key'>逾 1 個月吊扣牌照</span>、<span class='red-key'>逾 6 個月註銷牌照</span>；驗不過 <span class='red-key'>1 個月內未覆驗</span>亦吊扣。<br>§18：<span class='red-key'>重要設備變更</span>或<span class='red-key'>重大損壞修復</span>未申請<span class='red-key'>臨時檢驗</span>罰 2,400–9,600，1 年 2 次<span class='red-key'>吊扣牌照 3 月</span>，3 年吊扣 2 次再犯<span class='red-key'>吊銷牌照</span>。<br>§19 / §20：<span class='red-key'>煞車、方向盤</span>不完妥或車體損壞<span class='red-key'>顯有危險</span>罰 1,800–3,600，<span class='red-key'>扣留牌照</span>修復檢驗，不堪用<span class='red-key'>責令報廢</span>。<br>§22：普通照開營業車、越級騎普通重機／輕機、駕照過期罰 <span class='red-key'>1,800～3,600 元</span>；越級騎<span class='red-key'>大型重機</span>罰 <span class='red-key'>6,000 元</span>。<br>§26：職業駕照未依限<span class='red-key'>審驗</span>罰 300–600，<span class='red-key'>逾期 1 年逕行註銷</span>，得申請<span class='red-key'>換發同等車類普通駕照</span>。"
    },
    {
      chapter: "陸、汽車裝載、超重、安全帶與兒童",
      ref: "條例 §29、§29-2、§30、§31、道安 §77–§79、§88",
      text: "§29 / §30：<span class='red-key'>超長寬高</span>、未領<span class='red-key'>臨時通行證</span>、未掛危險標識、貨物<span class='red-key'>滲漏飛散脫落掉落惡臭</span>、載客超額、車廂外載客，罰 3,000–18,000 並<span class='red-key'>責令改正／禁止通行</span>。<br>§29-2：超重起罰 1 萬並按噸累進；行經地磅 5 公里內逃磅罰 9 萬元。<br>§31：一般道路未<span class='red-key'>繫安全帶</span>罰 <span class='red-key'>1,500 元</span>、<span class='red-key'>高快速公路罰 3,000～6,000 元</span>（營業大客／計程車已告知，<span class='red-key'>罰乘客</span>）。幼童（4 歲且 18kg 以下）未坐安全椅罰 1,500–3,000；獨留 6 歲以下兒童車內罰 3,000＋3h 講習。"
    },
    {
      chapter: "柒、行駛管理（燈光、速限、危駕、路權、臨停、肇事）",
      ref: "條例 §33–§62、道安 §91–§112",
      text: "§42 / 道安 §91：轉彎變換車道打燈<span class='red-key'>應顯示至完成行為</span>（一般罰 1,200–3,600、高快罰 3,000–6,000）。<br>§43：蛇行、超速 40km、逼車、驟停、噪音罰 <span class='red-key'>6,000～36,000</span>＋<span class='red-key'>吊扣牌照 6 月</span>；<span class='red-key'>2 輛以上競駛</span>罰 <span class='red-key'>3–9 萬＋吊銷駕照</span>；再犯<span class='red-key'>沒入車輛</span>。<br>§45：不避讓救護／消防／警備車罰 <span class='red-key'>3,600 並吊銷駕照</span>（致死傷罰 <span class='red-key'>6,000–90,000 並吊銷</span>）。<br>道安 §102：無號誌<span class='red-key'>支讓幹→少讓多→轉讓直→左讓右</span>；二縮一<span class='red-key'>外讓內</span>；圓環<span class='red-key'>讓環內與內側</span>；<span class='red-key'>30 公尺前打燈</span>；有分隔島<span class='red-key'>慢車道禁左轉、快車道禁右轉</span>；對向進同道<span class='red-key'>右轉讓左轉</span>。<br>§53 / §54：闖紅燈<span class='red-key'>記 3 點</span>（捷運路口加倍）；平交道<span class='red-key'>停看聽＋減速 15 公里以下</span>，闖越 1.5–9 萬＋吊扣 1 年。<br>§55 / §56 / §56-1：路口公車站 10m、消防栓 5m、臨停離邊 60cm／停車 40cm、併排 2,400；兩段式開門肇事 2,400–4,800（告知後罰乘客）。<br>§62：無人傷標繪移置；有人傷不可任意移動須救護報警；肇逃吊銷／終身。"
    }
  ]
};
