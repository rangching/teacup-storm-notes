// ============================================================
//  課程內容：《茶杯裡的風暴：從日常微觀、藍色海洋引擎到 AI 時代的物理課》EP1–EP10
//  欄位說明見 ~/.claude/skills/learning-series-pipeline/references/site_build.md
//  數學式用 KaTeX：行內 $...$，獨立 $$...$$。含反斜線的字串用 R`...`（String.raw）。
// ============================================================
const R = String.raw;

window.SERIES = {
  title: "茶杯裡的風暴：從日常微觀、藍色海洋引擎到 AI 時代的物理課",
  short: "茶杯裡的風暴",
  brand: "茶杯裡的風暴<span class=\"long\"> 學習網頁</span>",
  storeKey: "teacup-storm",
  heroTitle: "從一杯熱茶出發，<span class=\"hl\">看懂海洋與 AI 背後的物理</span>",
  lead: "十集由淺入深：先看懂茶杯裡的物理，再走到海洋與 AI。",
  tagline: "用氣體、浮力、擴散、波動與旋轉，把茶杯、海洋和 AI 接成一條線",
  license: "© 2026 茶杯裡的風暴：從日常微觀、藍色海洋引擎到 AI 時代的物理課。文字與圖表保留所有權利，引用請註明出處與網址。",
  contact: "對內容有疑問或發現錯誤，歡迎到 YouTube 影片下方留言。",
  disclaimer: "本系列為物理科普，不是醫療、工程或氣候政策的專業建議。涉及熱水、微波爐、強力磁鐵或海邊活動的小實驗，請在大人陪同、注意燙傷與安全的前提下進行。科學前沿（例如大西洋翻轉環流是否會崩潰）仍有爭論，本系列只呈現已查證的研究結果與它們的不確定性。",
  footer: "本系列為原創書稿改寫，靈感來源為 Helen Czerski 的《Storm in a Teacup》與《The Blue Machine》，未使用原書文字與圖片。",
  heroLabel: "系列主視覺：一杯熱茶的熱量如何一路連到海洋與 AI",
  description: "《茶杯裡的風暴：從日常微觀、藍色海洋引擎到 AI 時代的物理課》學習網頁：先答三題、看動畫、動手算、再答一次，十集從爆米花與茶杯一路學到海洋、氣候與 AI。",
  refs: [
    {
      "label": "Lam 等人（2023），Learning skillful medium-range global weather forecasting，Science",
      "url": "https://doi.org/10.1126/science.adi2336"
    },
    {
      "label": "Bi 等人（2023），Accurate medium-range global weather forecasting with 3D neural networks，Nature",
      "url": "https://doi.org/10.1038/s41586-023-06185-3"
    },
    {
      "label": "Price 等人（2024），Probabilistic weather forecasting with machine learning，Nature",
      "url": "https://doi.org/10.1038/s41586-024-08252-9"
    },
    {
      "label": "Kochkov 等人（2024），Neural general circulation models for weather and climate，Nature",
      "url": "https://doi.org/10.1038/s41586-024-07744-y"
    },
    {
      "label": "von Schuckmann 等人（2023），Heat stored in the Earth system 1960–2020: where does the energy go?，Earth System Science Data",
      "url": "https://doi.org/10.5194/essd-15-1675-2023"
    },
    {
      "label": "Pan 等人（2026），Ocean Heat Content Sets Another Record in 2025，Advances in Atmospheric Sciences",
      "url": "https://doi.org/10.1007/s00376-026-5876-0"
    },
    {
      "label": "IEA（2025），Energy and AI / Liquid Cooling Efficiency in Data Centres",
      "url": "https://www.iea.org/reports/energy-and-ai"
    },
    {
      "label": "Yu 等人（2024），Abyssal marine tectonics from the SWOT mission，Science",
      "url": "https://doi.org/10.1126/science.ads4472"
    },
    {
      "label": "Morrow 等人（2019），Global Observations of Fine-Scale Ocean Surface Topography With the Surface Water and Ocean Topography (SWOT) Mission，Frontiers in Marine Science",
      "url": "https://doi.org/10.3389/fmars.2019.00232"
    },
    {
      "label": "Mercier 等人（2011），Resurrecting dead-water phenomenon，Nonlinear Processes in Geophysics",
      "url": "https://doi.org/10.5194/npg-18-193-2011"
    },
    {
      "label": "Otosaka 等人（2023），Mass balance of the Greenland and Antarctic ice sheets from 1992 to 2020，Earth System Science Data",
      "url": "https://doi.org/10.5194/essd-15-1597-2023"
    },
    {
      "label": "Deike（2022），Mass Transfer at the Ocean–Atmosphere Interface: The Role of Wave Breaking, Droplets, and Bubbles，Annual Review of Fluid Mechanics",
      "url": "https://doi.org/10.1146/annurev-fluid-030121-014132"
    },
    {
      "label": "Al-Lashi 等人（2016），Automated Processing of Oceanic Bubble Images for Measuring Bubble Size Distributions underneath Breaking Waves，Journal of Atmospheric and Oceanic Technology",
      "url": "https://doi.org/10.1175/jtech-d-15-0222.1"
    },
    {
      "label": "Raissi 等人（2019），Physics-informed neural networks: A deep learning framework for solving forward and inverse problems involving nonlinear partial differential equations，Journal of Computational Physics",
      "url": "https://doi.org/10.1016/j.jcp.2018.10.045"
    },
    {
      "label": "Deegan 等人（1997），Capillary flow as the cause of ring stains from dried liquid drops，Nature",
      "url": "https://doi.org/10.1038/39827"
    },
    {
      "label": "Berut 等人（2012），Experimental verification of Landauer's principle linking information and thermodynamics，Nature",
      "url": "https://doi.org/10.1038/nature10872"
    },
    {
      "label": "Ho 等人（2020），Denoising Diffusion Probabilistic Models，NeurIPS / arXiv",
      "url": "https://doi.org/10.48550/arxiv.2006.11239"
    },
    {
      "label": "Sohl-Dickstein 等人（2015），Deep Unsupervised Learning using Nonequilibrium Thermodynamics，ICML / arXiv",
      "url": "https://doi.org/10.48550/arxiv.1503.03585"
    },
    {
      "label": "Abramson 等人（2024），Accurate structure prediction of biomolecular interactions with AlphaFold 3，Nature",
      "url": "https://doi.org/10.1038/s41586-024-07487-w"
    },
    {
      "label": "Cheng 等人（2025），Record High Temperatures in the Ocean in 2024，Advances in Atmospheric Sciences",
      "url": "https://doi.org/10.1007/s00376-025-4541-3"
    },
    {
      "label": "Sharma 等人（2024），Contextual and combinatorial structure in sperm whale vocalisations，Nature Communications",
      "url": "https://doi.org/10.1038/s41467-024-47221-8"
    },
    {
      "label": "Sladen 等人（2019），Distributed sensing of earthquakes and ocean-solid Earth interactions on seafloor telecom cables，Nature Communications",
      "url": "https://doi.org/10.1038/s41467-019-13793-z"
    },
    {
      "label": "Duarte 等人（2021），The soundscape of the Anthropocene ocean，Science",
      "url": "https://doi.org/10.1126/science.aba4658"
    },
    {
      "label": "Zeeshan 等人（2021），The Analysis of Tuned Mass Dampers of Taipei 101 Tower，International Journal of Sciences and Emerging Technologies",
      "url": "https://doi.org/10.56536/ijset.v1i1.4"
    },
    {
      "label": "Merchant 等人（2023），Scaling deep learning for materials discovery，Nature",
      "url": "https://doi.org/10.1038/s41586-023-06735-9"
    },
    {
      "label": "Zeni 等人（2025），A generative model for inorganic materials design，Nature",
      "url": "https://doi.org/10.1038/s41586-025-08628-5"
    },
    {
      "label": "Purich 等人（2023），Record low Antarctic sea ice coverage indicates a new sea ice state，Communications Earth & Environment",
      "url": "https://doi.org/10.1038/s43247-023-00961-9"
    },
    {
      "label": "Feely 等人（2011），Ocean Acidification: The Other CO2 Problem，Limnology and Oceanography e-Lectures",
      "url": "https://doi.org/10.4319/lol.2011.rfeely_sdoney.5"
    },
    {
      "label": "Li 等人（2021），Fourier Neural Operator for Parametric Partial Differential Equations，ICLR / arXiv",
      "url": "https://doi.org/10.48550/arxiv.2010.08895"
    },
    {
      "label": "Ditlevsen 等人（2023），Warning of a forthcoming collapse of the Atlantic meridional overturning circulation，Nature Communications",
      "url": "https://doi.org/10.1038/s41467-023-39810-w"
    },
    {
      "label": "van Westen 等人（2024），Physics-based early warning signal shows that AMOC is on tipping course，Science Advances",
      "url": "https://doi.org/10.1126/sciadv.adk1189"
    },
    {
      "label": "Terhaar 等人（2025），Atlantic overturning inferred from air-sea heat fluxes indicates no decline since the 1960s，Nature Communications",
      "url": "https://doi.org/10.1038/s41467-024-55297-5"
    },
    {
      "label": "Nan 等人（2015），Kuroshio intrusion into the South China Sea: A review，Progress in Oceanography",
      "url": "https://doi.org/10.1016/j.pocean.2014.05.012"
    },
    {
      "label": "Roemmich 等人（2019），On the Future of Argo: A Global, Full-Depth, Multi-Disciplinary Array，Frontiers in Marine Science",
      "url": "https://doi.org/10.3389/fmars.2019.00439"
    },
    {
      "label": "Goforth 等人（2025），Learned magnetic map cues and two mechanisms of magnetoreception in turtles，Nature",
      "url": "https://doi.org/10.1038/s41586-024-08554-y"
    },
    {
      "label": "Kazazis 等人（2024），Extreme ultraviolet lithography，Nature Reviews Methods Primers",
      "url": "https://doi.org/10.1038/s43586-024-00361-z"
    },
    {
      "label": "IEA（2025），Batteries and Secure Energy Transitions & Global Storage Tracking",
      "url": "https://www.iea.org/reports/batteries-and-secure-energy-transitions"
    },
    {
      "label": "Bauer 等人（2021），A digital twin of Earth for the green transition，Nature Climate Change",
      "url": "https://doi.org/10.1038/s41558-021-00986-y"
    },
    {
      "label": "Frolicher 等人（2018），Marine heatwaves under global warming，Nature",
      "url": "https://doi.org/10.1038/s41586-018-0383-9"
    },
    {
      "label": "WMO（2025），State of the Global Climate 2024 / 2025 Updates",
      "url": "https://wmo.int/publication-series/state-of-global-climate"
    },
    {
      "label": "European Commission / ECMWF（2024），Destination Earth (DestinE) Initial Operational Launch (June 2024)",
      "url": "https://destine.ecmwf.int/"
    },
    {
      "label": "Karniadakis 等人（2021），Physics-informed machine learning，Nature Reviews Physics",
      "url": "https://doi.org/10.1038/s42254-021-00314-5"
    },
    {
      "label": "Rolnick 等人（2022），Tackling Climate Change with Machine Learning，ACM Computing Surveys",
      "url": "https://doi.org/10.1145/3485128"
    },
    {
      "label": "United Nations (DOALOS)（2026），Agreement under UNCLOS on the Conservation and Sustainable Use of Marine Biological Diversity of Areas beyond National Jurisdiction (BBNJ / High Seas Treaty)",
      "url": "https://www.un.org/bbnjagreement/"
    }
  ],
  phases: [
    { id: 1, name: "第一階段｜茶杯裡的物理", range: "EP1–EP4", desc: "從爆米花、氣泡水、咖啡漬與冷泡茶出發，認識氣體、浮力、表面張力與擴散，並看見它們在海洋與 AI 裡的影子。" },
    { id: 2, name: "第二階段｜藍色機器的引擎", range: "EP5–EP8", desc: "波動、原子與相變、旋轉、電磁：把廚房裡的小現象，接到湧浪、海冰、黑潮、地磁與晶片製造。" },
    { id: 3, name: "第三階段｜系統與 AI 時代", range: "EP9–EP10", desc: "把人體、海洋與城市看成三套生命支持系統，再回到茶杯，學會判斷 AI 與預測的邊界。" }
  ],
  routeIntro: "建議照 EP1 到 EP10 的順序學：每一集都先從一個你在廚房或街頭看得到的小現象開始，再放大到海洋，最後接到 2026 年的 AI 與觀測技術。每集先寫前測，再看影片，接著動手算練習，最後用後測對照自己的改變。公式看不懂時，先讀筆記裡的直覺說明，再回頭看式子。",
  beforeTitle: "開始之前",
  before: [
    { h: "需要準備什麼", b: "<p>不需要物理背景，會用計算機、懂比例與科學記號就能開始。練習題的數字都會在題目或提示裡給齊，用手機計算機即可。每集筆記裡有一個「回家試試看」的小實驗，用到熱水、微波爐或磁鐵時，請注意安全。</p>" },
    { h: "會用到的小工具", b: "<ul><li><b>科學記號（EP1、EP4、EP8）</b>：1.37×10²¹ 就是 1.37 後面接 21 位數。</li><li><b>平方與平方根（EP4、EP5）</b>：擴散時間和距離的平方有關，水波速度和波長的平方根有關，計算機的 x² 與 √ 鍵就夠用。</li><li><b>絕對溫度 K（EP1、EP4）</b>：K = °C + 273.15，算氣體壓力或體積的比值時要用 K。</li><li><b>單位換算（EP5、EP7）</b>：1 m/s = 3.6 km/h；1 天 = 86,400 秒；1 ZJ = 10²¹ J。</li><li><b>組合數（EP4）</b>：C(10,5) 讀作「10 取 5」，意思是 10 枚硬幣裡挑 5 枚朝上的挑法有幾種。</li><li><b>階乘 n!（EP4）</b>：10! = 10×9×8×…×1；C(10,5) = 10! ÷ (5! × 5!)，計算機多半有 n! 鍵。</li><li><b>ln 與 xʸ（EP4、EP9）</b>：ln 是自然對數鍵，ln 2 ≈ 0.6931；xʸ 鍵用來算 1.065³ 這類連乘。</li><li><b>波長與頻率（EP5、EP8）</b>：波長是相鄰兩個波峰的距離，頻率是每秒經過幾個波峰，波速 = f × λ。</li><li><b>電子伏特 eV（EP8）</b>：1 eV 是一個電子經 1 V 加速得到的能量，約 1.602×10⁻¹⁹ J；光子能量 E = hc/λ，波長越短能量越高。</li><li><b>千分率與單位前綴（EP5、EP6、EP8）</b>：‰ 是千分之一，35‰ ＝ 3.5%；k＝千、M＝百萬、G＝十億，所以 2.45 GHz ＝ 2.45×10⁹ Hz。</li><li><b>密度（EP2、EP6）</b>：密度 = 質量 ÷ 體積，水約 1 g/cm³ = 1,000 kg/m³。</li></ul>" },
    { h: "關於本系列", b: "<p>本系列由使用者原創書稿改寫。靈感來源是 Helen Czerski 的《Storm in a Teacup》與《The Blue Machine》，內容是重新構思的原創版本，沒有使用原書的文字與圖片。數據與研究結果只取自已逐筆查證的文獻，文末有各集的參考文獻。</p>" }
  ]
};

window.UNITS = [
  // ---------------------------------------------------------- EP1
  {
    no: 1, id: "u01", phase: 1, tier: "Tier 1｜生活直覺與隱喻",
    title: "爆米花與熱引擎：從氣體分子到海洋熱庫",
    hook: "為什麼爆米花鍋蓋底下會炸開，而地球多出來的熱，九成都沉進了海裡？",
    goals: ["能用絕對溫度與定容條件，估算密封乾空氣罐的壓力倍數，並說明玉米粒壓力遠高於此是因為水汽化", "能用質量與比熱容，說明海洋為什麼是地球熱量的主要儲存庫", "能說出 GraphCast 等 AI 氣象模型學的是什麼，以及它們為什麼需要散熱"],
    tags: "氣體動力論、查理定律、比熱容、海洋熱含量、GraphCast",
    status: "planned", estDur: "約 15 分", segWord: "小節",
    sections: [
      { t: 0, title: "鍋蓋底下的小爆炸：玉米粒是一個壓力艙" },
      { t: 110, title: "氣體是一場永不停歇的彈珠風暴" },
      { t: 220, title: "壓力、體積與溫度：波以耳與查理" },
      { t: 330, title: "把亂撞變成推力：蒸汽機、火箭與焚風" },
      { t: 440, title: "海洋才是地球的熱庫" },
      { t: 550, title: "颱風：橫跨上千公里的熱機" },
      { t: 660, title: "2026 的 AI 氣象預報與它的熱代價" }
    ],
    formula: R`PV=nRT,\qquad \tfrac12 m\overline{v^{2}}=\tfrac32 k_BT,\qquad Q=m\,c\,\Delta T`,
    pre: [
      { q: "爆米花的玉米粒為什麼會「波」的一聲炸開？裡面到底發生了什麼？", a: "玉米粒約 13%–14% 是水，外殼像密封艙。加熱時水變成高壓過熱蒸氣，壓力升到約 9–10 個大氣壓、溫度約 180 °C 時，外殼撐不住而炸開。" },
      { q: "空氣和海水都能吸熱，為什麼氣候變遷多出來的熱量，大部分跑進了海洋？", a: "海洋質量約是大氣的 270 倍，水的比熱容又約是空氣的四倍，所以海洋能儲存的熱遠多於大氣。研究估計 1971–2020 年多出來的熱約 89% 進了海洋，大氣只有約 1%–2%。" },
      { q: "AI 能在一分鐘內算出十天後的全球天氣，它真的比物理方程式更懂天氣嗎？", a: "不是更懂，而是從幾十年的歷史資料裡學到大氣演變的規律。GraphCast 用過去資料訓練，預報速度極快；但 AI 晶片本身也要散熱，算力有熱代價。" }
    ],
    terms: [
      { zh: "氣體常數與波茲曼常數", en: "R and k_B", m: "", d: "n 是氣體的莫耳數（1 莫耳約 6.02×10²³ 個分子）；R ≈ 8.314 J/(mol·K) 是每莫耳的氣體常數；k_B ≈ 1.381×10⁻²³ J/K 是每一個分子的對應常數，R = N_A × k_B。" },
      { zh: "氣體動力論", en: "Kinetic theory of gases", m: "", d: "把氣體看成大量不停亂撞的分子；壓力是無數次撞擊牆壁的平均結果。" },
      { zh: "絕對溫度", en: "Absolute temperature", m: "T", d: "以克耳文（K）計的溫度，K = °C + 273.15；氣體定律的比值要用它算。" },
      { zh: "比熱容", en: "Specific heat capacity", m: "c", d: "讓 1 公斤物質升高 1 °C 要吸收的熱量；水約 4,184 J/(kg·K)，乾燥空氣約 1,005。" },
      { zh: "潛熱", en: "Latent heat", m: "", d: "物質換相（例如水變水蒸氣）時吸收或放出的熱，過程中溫度不變。" },
      { zh: "海洋熱含量", en: "Ocean Heat Content, OHC", m: "OHC", d: "海水（常以上層 2,000 公尺計）儲存的熱量總和，是地球熱不平衡最穩定的指標。" },
      { zh: "圖神經網路", en: "Graph Neural Network, GNN", m: "", d: "在「點與線」組成的網路上學習的 AI；GraphCast 把地球表面切成圖，學習天氣怎麼演變。" }
    ],
    practice: {
      intro: "用書稿與文獻裡的數字動手算。需要的常數都寫在題目裡。",
      items: [
        { q: "一個只裝乾空氣的密封罐，從 25 °C 加熱到 175 °C，假設體積不變、空氣量不變，壓力約變成原來的幾倍？（溫度要換成 K）", a: 1.5, tol: 0.03, hint: "定容時壓力和絕對溫度成正比：P₂/P₁ = T₂/T₁，T = °C + 273.15。", explain: "T₁ = 25 + 273.15 = 298.15 K，T₂ = 175 + 273.15 = 448.15 K。P₂/P₁ = 448.15 ÷ 298.15 ≈ 1.50。這是乾空氣的理想氣體估算；玉米粒內的壓力遠高於此，因為裡面的水會汽化，氣體的量大增，水在 175–180 °C 的飽和蒸氣壓就已約 9–10 個大氣壓（Antoine 式估算：175 °C 約 8.8 atm，180 °C 約 9.8 atm）。" },
        { q: "海水總質量約 1.37×10²¹ kg，大氣總質量約 5.15×10¹⁸ kg。海水質量是大氣的幾倍？", a: 266, tol: 4, hint: "兩個質量相除：1.37×10²¹ ÷ 5.15×10¹⁸。", explain: "1.37×10²¹ ÷ 5.15×10¹⁸ ≈ 266，書稿概括為「將近兩百七十倍」。" },
        { q: "再把比熱容放進來：海水約 3,990 J/(kg·K)，乾燥空氣約 1,005 J/(kg·K)。升高 1 °C 時，全海洋比整個大氣能多儲存幾倍的熱？（熱容量 = 質量 × 比熱容）", a: 1056, tol: 15, hint: "分別算 m × c，再相除。海水：1.37×10²¹ × 3,990；大氣：5.15×10¹⁸ × 1,005。", explain: "海洋熱容量 ≈ 1.37×10²¹ × 3,990 ≈ 5.47×10²⁴ J/K，大氣 ≈ 5.15×10¹⁸ × 1,005 ≈ 5.18×10²¹ J/K，相除約 1,056 倍，也就是說海洋的熱容量大約是大氣的一千倍。" },
        { q: "2025 年海洋上層 2,000 公尺熱含量比 2024 年增加約 23 ZJ；人類一年的一次能源消耗約 0.592 ZJ（592 EJ）。這一年海洋多出來的熱，相當於人類幾年的總能耗？", a: 38.9, tol: 0.5, hint: "23 ÷ 0.592。", explain: "23 ZJ ÷ 0.592 ZJ ≈ 38.9，約 39 年。注意 23 ± 8 ZJ 本身有不確定度，範圍約 25–52 年，這個倍數只是量級。" }
      ]
    },
    notes: [
      { h: "壓力是無數次撞擊的平均", b: "<p>氣體由大量快速亂撞的分子組成。25 °C 的氮氣分子均方根速率約每秒 515 公尺（平均速率約 475 公尺）；每秒有 10²³ 級數的分子撞擊每平方公分的牆面，這些微小的反彈力平均下來就是我們量到的壓力。溫度固定時壓縮體積，撞牆更頻繁，壓力變大（波以耳）；體積固定時溫度上升，分子撞得更快更用力，壓力也變大（查理、蓋-呂薩克）。</p>" },
      { h: "爆米花、電鍋、壓力鍋是同一件事", b: "<p>玉米粒約 13%–14% 是水，外殼把水鎖住，溫度一路升過 100 °C，壓力升到約 9–10 個大氣壓才炸開。電鍋靠外鍋的水沸騰維持 100 °C 附近，水燒乾才升溫斷電；壓力鍋把蒸氣鎖住，把沸點推高到約 120 °C。三者都是「壓力與沸點」的故事。</p>" },
      { h: "為什麼海洋是主引擎", b: R`<p>海洋質量約是大氣的 270 倍，水的比熱容又約是空氣的四倍，所以相同的 1 °C，海洋能裝下的熱遠多於大氣。熱量公式是 $Q=mc\Delta T$。von Schuckmann 等人（2023）估計，1971–2020 年地球多出來的熱約 89% 進了海洋（氣候公報常概括為約九成），大氣只有約 1%–2%。</p>` },
      { h: "颱風是一台熱機", b: "<p>颱風的熱源是 28 °C 以上的暖海水，冷源是約十五公里高的對流層頂。海水蒸發提供燃料，氣壓梯度做功產生強風。空氣每升溫 1 °C，飽和水蒸氣含量約增加 6–7%（15–28 °C 時約 6.0–6.6%），暖海加上更濕的空氣，是颱風能量充足的原因。</p>" },
      { h: "AI 學的是規律，不是方程式", b: "<p>GraphCast（Lam 等人，2023）用歷史再分析資料訓練圖神經網路，在單一 TPU 上不到一分鐘就算完全球十天預報；GenCast（2024）用擴散模型做機率集合預報；NeuralGCM（2024）則保留可微分的物理核心，只讓神經網路學次網格過程。AI 晶片的熱通量已達每平方公分 40–100 W 以上，液冷是目前的散熱方向。</p>" },
      { h: "回家試試看", b: "<p>瓶中蛋實驗：倒少量熱水搖晃預熱玻璃瓶後倒出（小心燙傷），立刻把剝殼水煮蛋放在瓶口，看十幾秒內蛋被推進瓶子。沒有真空吸力，是瓶內空氣冷卻、壓力下降後，外面約 101.3 kPa 的大氣把蛋推進去。</p>" },
      { h: "一句話記住", b: "<p>壓力是分子撞擊的平均；海洋質量大、比熱容大，所以是地球熱量最大的儲藏室；AI 氣象模型學的是歷史規律，而且算力本身也在發熱。</p>" }
    ],
    quiz: [
      { q: "只裝乾空氣的密封罐從 25 °C 加熱到 175 °C，體積不變。內部壓力大約變成原來的幾倍？", o: ["約 0.7 倍", "約 1.5 倍", "約 3 倍", "約 7 倍"], a: 1, w: "要用絕對溫度：(175 + 273.15) ÷ (25 + 273.15) ≈ 1.50 倍。直接拿 175 ÷ 25 ＝ 7 是常見錯誤。（真正的玉米粒因水汽化，壓力可達約 9–10 個大氣壓，遠高於乾空氣的 1.5 倍。）" },
      { q: "電鍋內鍋的溫度要等到什麼時候才會突破 100 °C？", o: ["一按下開關就會", "外鍋的液態水燒乾以後", "內鍋的米煮熟以後", "水開始冒泡以後"], a: 1, w: "只要外鍋還有液態水，沸騰吸收的潛熱就把溫度釘在約 100 °C；水乾了才繼續升溫，雙金屬片彈起斷電。" },
      { q: "von Schuckmann 等人（2023）的結果中，1971–2020 年多出來的熱，大氣大約分到多少？", o: ["約 89%", "約 50%", "約 1%–2%", "約 20%"], a: 2, w: "海洋約 89%，陸地約 5%–6%，冰約 4%，大氣只有約 1%–2%。" },
      { q: "GraphCast 的主要做法是什麼？", o: ["把方程式換成更快的計算機", "用圖神經網路從歷史再分析資料學習天氣演變", "只用衛星照片估計天氣", "每次都重新求解 Navier-Stokes 方程式"], a: 1, w: "GraphCast 把地球表面表示成圖，用 ERA5 歷史再分析資料訓練，在單一 TPU 上不到一分鐘算出十天預報。" },
      { q: "空氣每升溫 1 °C，飽和水蒸氣含量大約增加多少？", o: ["約 0.7%", "約 70%", "約 6–7%", "約 17%"], a: 2, w: "克勞修斯—克拉佩龍關係：每升溫 1 °C，飽和水蒸氣含量約增加 6–7%（15–28 °C 時約 6.0–6.6%）。" },
      { q: "對於 AI 晶片的熱，下面哪一項說法符合本集內容？", o: ["AI 不需要散熱，因為它只是軟體", "晶片熱通量可達每平方公分 40–100 W 以上，需要液冷等方式散熱", "液冷會讓資料中心耗電增加一倍", "AI 預報比數值預報省下全部能源"], a: 1, w: "本集說明晶片熱通量可達每平方公分 40–100 W 以上，需要液冷等方式散熱；IEA（2025）評估先進液冷可降低資料中心總能耗約 10%–21%，並非讓耗電增加一倍。AI 預報很快，但算力本身有熱代價。" }
    ],
    refs: [
    {
      "label": "Lam 等人（2023），Learning skillful medium-range global weather forecasting，Science",
      "url": "https://doi.org/10.1126/science.adi2336"
    },
    {
      "label": "Bi 等人（2023），Accurate medium-range global weather forecasting with 3D neural networks，Nature",
      "url": "https://doi.org/10.1038/s41586-023-06185-3"
    },
    {
      "label": "Price 等人（2024），Probabilistic weather forecasting with machine learning，Nature",
      "url": "https://doi.org/10.1038/s41586-024-08252-9"
    },
    {
      "label": "Kochkov 等人（2024），Neural general circulation models for weather and climate，Nature",
      "url": "https://doi.org/10.1038/s41586-024-07744-y"
    },
    {
      "label": "von Schuckmann 等人（2023），Heat stored in the Earth system 1960–2020: where does the energy go?，Earth System Science Data",
      "url": "https://doi.org/10.5194/essd-15-1675-2023"
    },
    {
      "label": "Pan 等人（2026），Ocean Heat Content Sets Another Record in 2025，Advances in Atmospheric Sciences",
      "url": "https://doi.org/10.1007/s00376-026-5876-0"
    },
    {
      "label": "IEA（2025），Energy and AI / Liquid Cooling Efficiency in Data Centres",
      "url": "https://www.iea.org/reports/energy-and-ai"
    }
  ],
    next: "EP2 浮力與傾斜的海面：為什麼葡萄乾會在氣泡水裡上上下下，連海面也不是平的？"
  },
  // ---------------------------------------------------------- EP2
  {
    no: 2, id: "u02", phase: 1, tier: "Tier 1｜生活直覺與隱喻",
    title: "浮力與傾斜的海面：從跳舞的珍珠到海底山脈",
    hook: "為什麼氣泡水裡的葡萄乾會一直上下浮沉，連海面也會被海底山脈拉得傾斜？",
    goals: ["能用平均密度說明物體上浮與下沉，並算出冰山露出水面的比例", "能說明大氣壓為什麼最多只能撐起約 10.3 公尺的水柱", "能說出 SWOT 衛星怎麼利用海面高度反推海底山脈"],
    tags: "浮力、密度、水壓、大地水準面、潮汐、SWOT",
    status: "planned", estDur: "約 15 分", segWord: "小節",
    sections: [
      { t: 0, title: "氣泡杯裡的垂直電梯" },
      { t: 110, title: "浮力就是排開的水的重量" },
      { t: 220, title: "十公尺的吸管：水壓的重量" },
      { t: 330, title: "海面其實不是平的：大地水準面與海山" },
      { t: 440, title: "死水之謎：密度分層的海" },
      { t: 550, title: "月亮的牽引：每天晚五十分鐘的潮" },
      { t: 660, title: "SWOT 與 AI：從太空看穿四公里深的海" }
    ],
    formula: R`F_b=\rho_{\text{fluid}}\,g\,V_{\text{displaced}},\qquad P=\rho g h,\qquad \frac{V_{\text{submerged}}}{V}=\frac{\rho_{\text{ice}}}{\rho_{\text{sea}}}`,
    pre: [
      { q: "葡萄乾丟進氣泡水，為什麼先沉下去、之後又浮上來、再沉下去？", a: "葡萄乾的密度約 1.1–1.2 g/cm³，比水重，所以先沉。氣泡附著後，整體排開的水變多，平均密度降到 1.00 g/cm³ 以下就上浮；氣泡在液面破掉，密度回升又下沉。" },
      { q: "用吸管喝飲料時，是你把飲料「吸」上來的嗎？吸管最長能多長？", a: "不是吸力，是大氣壓把飲料壓進你降低壓力的口中。海平面大氣壓最多只能撐起約 10.3 公尺高的水柱，所以再長的吸管也喝不到更高的水。" },
      { q: "海面是平的嗎？海底的山會不會讓海面隆起？", a: "不是平的。海底山脈的岩石密度約 2,700–3,000 kg/m³，比海水重，重力較強，會把海水吸過來，讓海面出現幾十公分到公尺等級的起伏，衛星可以反推海底地形。" }
    ],
    terms: [
      { zh: "浮力", en: "Buoyancy", m: R`F_b`, d: "流體對物體向上的力，大小等於物體排開的流體的重量（阿基米德原理）。" },
      { zh: "平均密度", en: "Average density", m: R`\rho`, d: "整體質量除以整體體積；比周圍流體輕就浮，比周圍重就沉。" },
      { zh: "大地水準面", en: "Geoid", m: "", d: "只受重力影響、不受風與潮汐干擾時，海面會形成的等位面；它並不是平的。" },
      { zh: "溫躍層", en: "Thermocline", m: "", d: "海洋中溫度隨深度快速下降的一層，把溫暖的表層與冰冷的深海隔開。" },
      { zh: "透光層", en: "Euphotic zone", m: "", d: "陽光能支持光合作用的最上層，約 200 公尺以內；浮游植物集中在這裡。" },
      { zh: "SWOT", en: "Surface Water and Ocean Topography", m: "", d: "NASA 與 CNES 在 2022 年底發射的衛星，用寬幅雷達干涉儀測量海面與陸地水面高度。" }
    ],
    practice: {
      intro: "用書稿裡的密度與壓力數字動手算。g 取 9.8 m/s²。",
      items: [
        { q: "冰的密度約 917 kg/m³，海水約 1,025 kg/m³。漂浮的冰山約有百分之幾的體積在水面下？", a: 89.5, tol: 0.5, hint: "漂浮時，水下體積比例 = 冰密度 ÷ 海水密度。", explain: "浮力等於冰山自身重量：ρ_sea × V_水下 = ρ_ice × V，所以 V_水下/V = 917 ÷ 1,025 ≈ 0.895，約 89.5%，書稿概括為「約 90%」。" },
        { q: "大氣壓 101,325 Pa，水密度 1,000 kg/m³，g = 9.8 m/s²。大氣壓最多能撐起多高的水柱（公尺）？", a: 10.34, tol: 0.1, hint: "P = ρgh，所以 h = P ÷ (ρg)。", explain: "h = 101,325 ÷ (1,000 × 9.8) ≈ 10.34 m，也就是書稿說的「約 10.3 公尺」。吸管再長，也喝不到比這更高的水。" },
        { q: "葡萄乾密度約 1.15 g/cm³，體積 1 cm³。要讓「葡萄乾＋氣泡」的平均密度降到 1.00 g/cm³，至少要附著多少 cm³ 的氣泡？（氣泡質量忽略不計）", a: 0.15, tol: 0.01, hint: "總質量不變 1.15 g，平均密度 = 1.15 ÷ 總體積，要小於等於 1.00。", explain: "總質量 1.15 g，平均密度要 ≤ 1.00 g/cm³，總體積至少 1.15 cm³，所以氣泡至少 1.15 − 1.00 = 0.15 cm³。氣泡附著越多就越容易上浮。" },
        { q: "高潮平均每 12 小時 25 分出現一次。一天兩次高潮共 24 小時 50 分，所以同一次高潮每天會比前一天晚幾分鐘？", a: 50, tol: 1, hint: "兩次高潮的總時間減去 24 小時。", explain: "2 × (12 小時 25 分) = 24 小時 50 分，比 24 小時多 50 分鐘，所以高潮每天晚約 50 分鐘（多出的時間是月球在公轉軌道上往前跑的距離）。" }
      ]
    },
    notes: [
      { h: "浮或沉，看平均密度", b: "<p>物體比周圍流體重就沉，輕就浮。葡萄乾本體密度約 1.1–1.2 g/cm³，比水重，所以先沉；附上二氧化碳氣泡後，總重量幾乎沒變，排開的水重卻變多，平均密度降到 1.00 g/cm³ 以下就浮上去；氣泡在液面破掉，密度回升又沉下去。魚鰾與潛艇也是用同樣的方法調整密度。</p>" },
      { h: "冰山為什麼九成在水下", b: R`<p>冰山漂浮時浮力等於自身重量，所以水下體積比例等於密度比：$\dfrac{V_{\text{submerged}}}{V}=\dfrac{\rho_{\text{ice}}}{\rho_{\text{sea}}}=\dfrac{917}{1025}\approx 0.895$，約 90% 的體積在水面下。</p>` },
      { h: "水壓的重量", b: R`<p>水壓 $P=\rho g h$。海平面大氣壓約 101.3 kPa，最多撐起約 10.3 公尺的水柱，所以抽水機、吸管都有一個高度上限。潛水時每多潛下約 10 公尺，就要多承受約一個大氣壓的水壓。</p>` },
      { h: "海面不是平的", b: "<p>海底山脈的玄武岩密度約 2,700–3,000 kg/m³，是海水（約 1,025）的將近三倍，額外的質量讓重力稍強，海水被吸過去，海面在山上方微微隆起。衛星測量這些海面起伏，反推海底地形。1893 年 Nansen 的船在喀拉海被「死水」拖住，是另一種密度分層的證據：淡水蓋在鹹水上，船會激發內波而被拖慢（Mercier 等人，2011 重現了這個現象）。</p>" },
      { h: "SWOT 與 AI 濾波", b: "<p>Yu 等人（2024）發現，僅用 SWOT 約一年的寬幅雷達資料，就產出超越過去 30 年傳統單點測高衛星的全球海洋重力場，解析度推進到約 8 公里。海面高度是多種物理訊號疊在一起的結果，傳統低通濾波會把 8 公里級的海山邊緣一起抹掉，所以近年的做法是用帶有物理約束的 AI 分開不同訊號。</p>" },
      { h: "回家試試看", b: "<p>在透明杯裡倒冰無糖氣泡水，投入幾顆皺皮葡萄乾（或小粉圓），觀察三分鐘內它們升降幾次。想想：氣泡附著與破裂時，平均密度分別怎麼變？另一個小實驗：在盛滿水的杯子裡放冰塊，標記水位，等冰融化，看水位有沒有變（EP6 會解釋）。</p>" },
      { h: "一句話記住", b: "<p>浮或沉只看平均密度；水壓隨深度增加；海面是被重力塑形的曲面，衛星看海面的起伏就能反推海底山脈。</p>" }
    ],
    quiz: [
      { q: "葡萄乾在氣泡水裡浮上去的原因是？", o: ["氣泡把葡萄乾推上去", "氣泡附著使平均密度降到水以下", "葡萄乾吸了氣泡水變輕", "水的密度變大了"], a: 1, w: "氣泡讓排開的水變多而總質量幾乎不變，平均密度低於 1.00 g/cm³，浮力大於重力。" },
      { q: "大氣壓力最多能撐起約多高的水柱？", o: ["約 1 公尺", "約 3.3 公尺", "約 10.3 公尺", "約 100 公尺"], a: 2, w: "101.3 kPa ÷ (1,000 kg/m³ × 9.8 m/s²) ≈ 10.3 m。" },
      { q: "冰山漂浮時，約有多少體積在水面下？", o: ["約 10%", "約 50%", "約 70%", "約 90%"], a: 3, w: "冰密度約 917 kg/m³，海水約 1,025 kg/m³，比值約 0.895，約 90% 在水下。" },
      { q: "為什麼海底山脈上方的海面會稍微隆起？", o: ["山脈把水頂高了", "山脈岩石密度大、重力稍強，把海水吸過去", "山脈會發熱讓海水膨脹", "海面隆起是衛星的誤差"], a: 1, w: "岩石密度約 2,700–3,000 kg/m³，是海水的將近三倍，額外質量增加局部重力，海水被吸向山上方。" },
      { q: "Yu 等人（2024）的 SWOT 研究最重要的成果是？", o: ["發現海底沒有山脈", "僅憑一年資料產出的海洋重力場，解析度優於過去 30 年傳統測高資料", "證明月亮不影響潮汐", "發明了新的水壓公式"], a: 1, w: "他們用約一年的寬幅雷達資料，把全球海洋重力場與海底地形的解析度推進到約 8 公里，揭示大量先前未知的海底丘陵與海山。" }
    ],
    refs: [
    {
      "label": "Yu 等人（2024），Abyssal marine tectonics from the SWOT mission，Science",
      "url": "https://doi.org/10.1126/science.ads4472"
    },
    {
      "label": "Morrow 等人（2019），Global Observations of Fine-Scale Ocean Surface Topography With the Surface Water and Ocean Topography (SWOT) Mission，Frontiers in Marine Science",
      "url": "https://doi.org/10.3389/fmars.2019.00232"
    },
    {
      "label": "Mercier 等人（2011），Resurrecting dead-water phenomenon，Nonlinear Processes in Geophysics",
      "url": "https://doi.org/10.5194/npg-18-193-2011"
    },
    {
      "label": "Otosaka 等人（2023），Mass balance of the Greenland and Antarctic ice sheets from 1992 to 2020，Earth System Science Data",
      "url": "https://doi.org/10.5194/essd-15-1597-2023"
    }
  ],
    next: "EP3 表面張力與微世界：為什麼咖啡乾掉會留下一圈深色邊？碎浪裡的氣泡又藏著什麼？"
  },
  // ---------------------------------------------------------- EP3
  {
    no: 3, id: "u03", phase: 1, tier: "Tier 1｜生活直覺與隱喻",
    title: "表面張力與微世界：咖啡漬環、碎浪氣泡與物理資訊神經網路",
    hook: "為什麼咖啡乾掉會留下一圈深色邊，而海面上的碎浪氣泡正在幫海洋呼吸？",
    goals: ["能用「表面積與體積的比值正比於 1/L」解釋尺度縮小後表面效應變強", "能算出一公升空氣碎成微氣泡後，接觸面積增加多少", "能說出雷諾數是什麼，以及微藻眼中的水為什麼像糖漿"],
    tags: "表面張力、咖啡漬環、毛細現象、雷諾數、海洋微層、PINNs",
    status: "planned", estDur: "約 15 分", segWord: "小節",
    sections: [
      { t: 0, title: "桌上的深色邊框：咖啡漬環" },
      { t: 110, title: "尺度倒轉：為什麼小東西由表面說了算" },
      { t: 220, title: "水面上的鋼索：表面張力與 Agnes Pockels" },
      { t: 330, title: "毛細爬坡與晶圓上的水膜" },
      { t: 440, title: "雷諾數：微藻眼中的水像糖漿" },
      { t: 550, title: "海洋微層與碎浪氣泡" },
      { t: 660, title: "2026：氣泡影像與物理資訊神經網路" }
    ],
    formula: R`\frac{A}{V}\propto\frac{1}{L},\qquad \text{Re}=\frac{\rho v L}{\mu},\qquad \lambda_{\text{medium}}=\frac{\lambda_0}{n}`,
    pre: [
      { q: "一滴咖啡在桌上乾掉，為什麼邊緣特別深，中間反而淡？", a: "液滴邊緣被「釘」在桌面上，邊緣蒸發比較快，於是有一股向外的補償流把咖啡微粒一路推到邊緣沉積成環（Deegan 等人，1997）。" },
      { q: "同樣一公升的空氣，變成一顆大氣泡，和變成幾十億顆小氣泡，哪一種和水的接觸面積大？大多少？", a: "小氣泡大很多。尺寸縮小，單位體積的表面積正比於 1/L，碎成幾十微米的小氣泡，總接觸面積可以增加數百到數千倍。" },
      { q: "細菌和微藻在水裡游泳，感覺和我們在水裡游泳一樣嗎？", a: "不一樣。微藻的雷諾數約 10⁻⁴，慣性完全不重要，水對它來說像黏稠的糖漿；人游泳的雷諾數約 10⁶，慣性主導。" }
    ],
    terms: [
      { zh: "波長", en: "Wavelength", m: R`\lambda`, d: "波在一個週期內前進的距離，也就是相鄰兩個波峰的間距；光、微波、水波都有波長（EP5 會再深入）。" },
      { zh: "折射率", en: "Refractive index", m: "n", d: "光在真空中的速度除以在該介質中的速度；水約 1.33–1.44，光進入介質後頻率不變、速度變慢，所以波長變成 λ₀ ÷ n。" },
      { zh: "黏度", en: "Viscosity", m: R`\mu`, d: "流體抵抗流動的程度，單位 Pa·s；水約 1×10⁻³ Pa·s，蜂蜜約是它的幾千倍。" },
      { zh: "表面張力", en: "Surface tension", m: R`\sigma`, d: "液體表面像一層繃緊的膜；20 °C 的水約 0.0728 N/m，來自氫鍵網路。" },
      { zh: "毛細現象", en: "Capillary action", m: "", d: "液體在細縫中自己爬升或被吸入的現象，縫越細爬得越高。" },
      { zh: "雷諾數", en: "Reynolds number", m: R`\text{Re}`, d: "慣性力與黏滯力的比值；數值小代表黏滯主導，數值大代表慣性主導。" },
      { zh: "海洋表面微層", en: "Sea-surface microlayer", m: "", d: "海洋與大氣之間厚度約數十到數百微米的極薄介面，所有氣體與熱的交換都得穿過它。" },
      { zh: "圖形倒塌", en: "Pattern collapse", m: "", d: "晶圓乾燥時，溝槽間水膜的毛細拉力把細小的矽結構扯彎黏死的現象。" },
      { zh: "物理資訊神經網路", en: "Physics-informed neural network, PINN", m: "PINN", d: "把偏微分方程的殘差放進損失函數的神經網路，不需要大量標註資料就能求解流體問題。" }
    ],
    practice: {
      intro: "用書稿的標度律與數字動手算。",
      items: [
        { q: "一個物體的尺寸縮小 10 倍，它的「表面積 ÷ 體積」變成原來的幾倍？", a: 10, tol: 0.1, hint: "表面積正比於 L²，體積正比於 L³，所以兩者相除正比於 1/L。", explain: "表面積縮小 100 倍、體積縮小 1,000 倍，相除後比值變成原來的 10 倍，也就是 A/V ∝ 1/L。" },
        { q: "1 公升（1,000 cm³）空氣若聚成一顆球形大氣泡，表面積約 484 cm²。若碎成直徑 50 μm（0.005 cm）的小球形氣泡，總表面積是多少 m²？（球形：A/V = 6/d）", a: 120, tol: 1, hint: "總表面積 = (6/d) × 總體積 = 6 × 1,000 cm³ ÷ 0.005 cm，再把 cm² 換成 m²（1 m² = 10,000 cm²）。", explain: "總表面積 = 6 × 1,000 ÷ 0.005 = 1,200,000 cm² = 120 m²，是單顆大氣泡 484 cm² 的約 2,480 倍，符合書稿「數百至數千倍」。" },
        { q: "浸潤式微影用水膜填在鏡頭與晶圓之間，水的折射率約 1.44。193 nm 的深紫外光在水中的波長是多少 nm？", a: 134, tol: 1, hint: "介質中的波長 = 真空波長 ÷ 折射率。", explain: "193 ÷ 1.44 ≈ 134 nm。波長縮短，能做出更細的線寬，這就是「水」在晶圓廠裡的用途。" },
        { q: "微藻直徑約 10 μm、游速約 10 μm/s，水的密度 1,000 kg/m³、黏度 1×10⁻³ Pa·s。雷諾數是 10 的負幾次方？（只填正整數，例如填 3 代表 10⁻³）", a: 4, tol: 0.1, hint: "Re = ρvL/μ，把長度與速度換成公尺（10 μm = 10⁻⁵ m）。", explain: "Re = 1,000 × 10⁻⁵ × 10⁻⁵ ÷ 10⁻³ = 10⁻⁴，所以是 10 的負 4 次方，填 4：慣性完全不重要，微藻眼中的水像糖漿。" }
      ]
    },
    notes: [
      { h: "尺度倒轉：小東西由表面說了算", b: "<p>尺寸縮小 10 倍，體積（決定質量與重力）縮小 1,000 倍，表面積只縮小 100 倍，所以單位體積分到的表面積變成 10 倍，正比於 1/L。小到某個程度，表面效應（表面張力、毛細力）會壓過重力，這就是水黽能站在水上、紙巾能吸水的原因。</p>" },
      { h: "咖啡漬環", b: "<p>Deegan 等人（1997）解釋了咖啡漬環：液滴邊緣的接觸線被釘住，邊緣蒸發最快，液滴內部必須補水到邊緣，於是形成向外的毛細流，把懸浮的咖啡微粒推到邊緣沉積成環。加一點洗碗精改變表面張力梯度，會引發回流（Marangoni 流），環就變淡。</p>" },
      { h: "水之所以有高表面張力", b: "<p>水在 20 °C 時表面張力約 0.0728 N/m，來自氫鍵網路。Agnes Pockels 在家中廚房用簡單器具量出表面張力的規律，1891 年寫信給瑞利勳爵，瑞利立刻安排翻譯並推薦刊登在《Nature》。</p>" },
      { h: "雷諾數：你眼中的水，不是微藻眼中的水", b: R`<p>雷諾數 $\text{Re}=\rho v L/\mu$ 是慣性力與黏滯力的比值。游泳的人約 $10^{6}$，茶匙攪拌約 $10^{4}$，水黽與碎浪氣泡約 $10^{2}$，微藻只有約 $10^{-4}$。在 $10^{-4}$ 的世界，慣性歸零，水流只取決於當下的幾何位移，與快慢無關；Purcell 的「扇貝定理」說的就是這種世界裡來回對稱的動作游不動。</p>` },
      { h: "海洋微層與碎浪氣泡", b: "<p>海洋與大氣之間是一層厚度約數十到數百微米的表面微層，所有熱、水氣與二氧化碳的交換都得穿過它。風一強，碎浪把空氣撕成大量微氣泡，氣液接觸面積暴增，Deike（2022）回顧了這些氣泡與飛沫如何主導氣體與海鹽氣膠的傳輸。Al-Lashi 等人（2016，含 Helen Czerski）發展了氣泡光學影像自動辨識法，量碎浪下方氣泡的粒徑分布。</p>" },
      { h: "PINNs：把物理放進損失函數", b: "<p>Raissi 等人（2019）提出 PINNs，把 Navier-Stokes 等偏微分方程的殘差放進損失函數，無需大量標註資料就能求解與反演流體問題。碎浪、微層這類尺度跨越極大的問題，是它想解的下一類難題。</p>" },
      { h: "回家試試看", b: "<p>在白色瓷盤滴一小滴咖啡，另一滴加極少量洗碗精，風乾後用手機微距比較邊緣。想想：兩者的環為什麼不一樣？</p>" },
      { h: "一句話記住", b: "<p>小東西由表面說了算：表面積與體積的比值正比於 1/L；雷諾數告訴你，你眼中的水和微藻眼中的水是兩個世界。</p>" }
    ],
    quiz: [
      { q: "咖啡漬環形成的主要原因是？", o: ["咖啡微粒比水重，沉到邊緣", "邊緣蒸發較快，向外的補償流把微粒帶到邊緣", "杯底溫度比邊緣高", "咖啡的顏色在邊緣變深"], a: 1, w: "Deegan 等人（1997）指出：接觸線被釘住，邊緣蒸發率較高，驅動向外的毛細補償流，把微粒推到邊緣。" },
      { q: "把一個物體縮小 10 倍，單位體積的表面積會怎麼變？", o: ["縮小 10 倍", "增加 10 倍", "不變", "增加 100 倍"], a: 1, w: "A/V ∝ 1/L：尺寸縮小 10 倍，比值變成 10 倍。" },
      { q: "微藻所處的雷諾數量級約是？", o: ["約 10⁶", "約 10⁴", "約 10²", "約 10⁻⁴"], a: 3, w: "微藻的雷諾數約 10⁻⁴，黏滯力遠大於慣性力，水像糖漿。" },
      { q: "為什麼一公升空氣碎成微氣泡後，對海洋很重要？", o: ["氣泡變得更重", "氣液接觸總面積暴增，氣體交換更快", "氣泡不再破裂", "氣泡會讓海水變甜"], a: 1, w: "碎浪把空氣撕成大量幾十微米的氣泡，接觸面積增加數百到數千倍，主導海氣之間的氣體傳輸。" },
      { q: "PINNs 的核心想法是什麼？", o: ["用更大的資料集訓練", "把偏微分方程的殘差放進損失函數", "用圖片取代方程式", "讓神經網路自己發明新物理"], a: 1, w: "PINNs 讓神經網路在訓練時同時滿足物理方程式，所以不需要龐大的標註資料。" }
    ],
    refs: [
    {
      "label": "Deegan 等人（1997），Capillary flow as the cause of ring stains from dried liquid drops，Nature",
      "url": "https://doi.org/10.1038/39827"
    },
    {
      "label": "Deike（2022），Mass Transfer at the Ocean–Atmosphere Interface: The Role of Wave Breaking, Droplets, and Bubbles，Annual Review of Fluid Mechanics",
      "url": "https://doi.org/10.1146/annurev-fluid-030121-014132"
    },
    {
      "label": "Al-Lashi 等人（2016），Automated Processing of Oceanic Bubble Images for Measuring Bubble Size Distributions underneath Breaking Waves，Journal of Atmospheric and Oceanic Technology",
      "url": "https://doi.org/10.1175/jtech-d-15-0222.1"
    },
    {
      "label": "Raissi 等人（2019），Physics-informed neural networks: A deep learning framework for solving forward and inverse problems involving nonlinear partial differential equations，Journal of Computational Physics",
      "url": "https://doi.org/10.1016/j.jcp.2018.10.045"
    }
  ],
    next: "EP4 時間的箭頭：為什麼熱茶會變涼、冷泡茶要等八小時，而 AI 繪圖模型為什麼先加雜訊？"
  },
  // ---------------------------------------------------------- EP4
  {
    no: 4, id: "u04", phase: 1, tier: "Tier 1｜生活直覺與隱喻",
    title: "時間的箭頭：冷泡茶、熱不平衡與擴散模型",
    hook: "為什麼熱茶只會變涼，冷泡茶要等八小時，而 AI 畫圖要先把圖片加滿雜訊？",
    goals: ["能用硬幣的組合數，說明為什麼混亂的狀態「人多勢眾」", "能用 t ≈ L²/D 估算擴散所需時間，並比較不同尺度", "能說出蘭道爾極限與擴散模型各自借用了哪一段熱力學"],
    tags: "熵、時間的箭頭、擴散、L²/D、蘭道爾原理、擴散模型",
    status: "planned", estDur: "約 15 分", segWord: "小節",
    sections: [
      { t: 0, title: "熱茶會變涼，冷茶不會自己變熱" },
      { t: 110, title: "冷泡茶的八小時：擴散很慢" },
      { t: 220, title: "10 枚與 100 枚硬幣：混亂只是人多勢眾" },
      { t: 330, title: "距離平方的暴政：L² 除以 D" },
      { t: 440, title: "為什麼需要血管，大洋需要洋流" },
      { t: 550, title: "深海熱泉與 2024 年的海洋高熱" },
      { t: 660, title: "蘭道爾極限與擴散模型" }
    ],
    formula: R`t\sim\frac{L^{2}}{D},\qquad S=k_B\ln W,\qquad E_{\min}=k_BT\ln 2`,
    pre: [
      { q: "熱茶放著會變涼；有沒有可能它自己從 25 °C 變回 85 °C？這違反能量守恆嗎？", a: "不違反能量守恆，但機率小到近乎不可能。熱能從茶杯自動集中，對應的微觀狀態遠比均勻分散少，這就是熱力學第二定律與時間的箭頭。" },
      { q: "熱沖茶 3 分鐘，冷泡茶要 8 小時，為什麼差這麼多？", a: "冷水中的分子動能低，擴散係數小，而且冷水瓶內幾乎沒有對流。冷泡全靠擴散，所以慢了約 160 倍。" },
      { q: "AI 畫圖模型為什麼要先「加雜訊」再學著去掉？這和物理有關嗎？", a: "有關。擴散模型借用了非平衡熱力學：先把有序資料逐步擴散成高斯雜訊（接近最大熵），再訓練網路學會逆向去噪，從雜訊生成資料。" }
    ],
    terms: [
      { zh: "熵", en: "Entropy", m: R`S=k_B\ln W`, d: "衡量某個宏觀狀態對應多少種微觀排列 W；排列越多，熵越大，也越容易發生。" },
      { zh: "時間的箭頭", en: "Arrow of time", m: "", d: "孤立系統的熵傾向增加，使時間有「前後」方向；愛丁頓在 1927 年取了這個名字。" },
      { zh: "擴散係數", en: "Diffusion coefficient", m: "D", d: "描述分子散開快慢的常數，單位 m²/s；溫度越高、分子越小，D 越大。" },
      { zh: "擴散標度律", en: "Diffusion scaling", m: R`t\sim L^{2}/D`, d: "擴散走完距離 L 所需的時間與 L² 成正比，距離放大 10 倍，時間放大 100 倍。" },
      { zh: "蘭道爾原理", en: "Landauer's principle", m: R`k_BT\ln 2`, d: "抹除 1 位元資訊至少要向環境散出 k_BT ln 2 的熱；Bérut 等人（2012）用雷射光鑷實驗驗證。" },
      { zh: "擴散模型", en: "Diffusion model", m: "", d: "先逐步加雜訊把資料擴散成高斯雜訊，再學逆向去噪的生成式 AI；DDPM、GenCast、AlphaFold 3 都用這個架構。" }
    ],
    practice: {
      intro: "用書稿的數字動手算。1 年取 3.156×10⁷ 秒。",
      items: [
        { q: "熱沖茶要 3 分鐘，冷泡茶要 8 小時。冷泡的時間是熱沖的幾倍？", a: 160, tol: 1, hint: "把 8 小時換成分鐘再相除。", explain: "8 小時 = 480 分鐘，480 ÷ 3 = 160 倍。冷泡茶不攪拌，全靠擴散，所以慢得多。" },
        { q: "10 枚硬幣中，恰好 5 枚正面朝上的排法有幾種？（組合數 C(10,5)）", a: 252, tol: 0.5, hint: "C(10,5) = 10! ÷ (5! × 5!)。", explain: "C(10,5) = 3,628,800 ÷ (120 × 120) = 252。全部正面朝上只有 1 種，所以「五五開」的狀態是它的 252 倍。" },
        { q: "氧氣在水中的 D 約 2×10⁻⁹ m²/s。只靠擴散走 L = 4 公尺（一頭鯨魚的身長）要多久？以年為單位，用 t = L²/D。", a: 253, tol: 3, hint: "t = L² ÷ D，先得到秒，再除以 3.156×10⁷ 換成年。", explain: "t = 4² ÷ (2×10⁻⁹) = 8×10⁹ 秒，再 ÷ 3.156×10⁷ ≈ 253 年，符合書稿「幾十年到超過兩百年」，所以大動物需要血管與心臟。" },
        { q: "溫度 300 K 時，抹除 1 位元資訊至少耗散 k_BT ln 2。k_B = 1.381×10⁻²³ J/K，求這個值，以 zJ（仄焦，1 zJ = 10⁻²¹ J）為單位。", a: 2.87, tol: 0.02, hint: "k_B × 300 × ln 2，ln 2 ≈ 0.6931。", explain: "1.381×10⁻²³ × 300 × 0.6931 ≈ 2.87×10⁻²¹ J。這是理論下限，實際資料中心的廢熱比它高好幾個數量級。" }
      ]
    },
    notes: [
      { h: "不違反能量守恆，只是機率太小", b: "<p>熱茶從 85 °C 降到 25 °C，能量沒有消失，只是分散進房間。反過來讓熱能自動集中回茶杯，並不違反能量守恆，而是對應的微觀排列少到幾乎不會發生。第二定律是統計規律，不是額外的力。</p>" },
      { h: "硬幣與「人多勢眾」", b: R`<p>10 枚硬幣全部正面朝上只有 1 種排法，恰好五正五反有 $\binom{10}{5}=252$ 種；100 枚硬幣五五開約 $10^{29}$ 種，從宇宙大爆炸每秒搖一次到今天也只有不到 $10^{18}$ 次。一杯 250 毫升的茶有約 $8\times10^{24}$ 顆水分子，狀態差距更是天文數字。這就是「混亂只是人多勢眾」。</p>` },
      { h: "擴散標度律：距離平方的暴政", b: R`<p>隨機漫步走 N 步，淨距離只正比於 $\sqrt N$，所以擴散時間 $t\sim L^{2}/D$。距離變 10 倍，時間變 100 倍。1 微米的細胞膜只要 0.5 毫秒；1–2 公分的茶杯靠熱擴散要十幾分鐘到近一小時；4 公尺的鯨魚靠擴散要兩百多年；4,000 公尺的深海更不可能，所以身體需要血管，大洋需要洋流。</p>` },
      { h: "藍色機器永不完工", b: "<p>地球一邊吸收太陽的低熵光，一邊向約 2.7 K 的深空輻射紅外線，這個「流」讓海洋與生命維持秩序。1977 年發現的深海熱泉就是一個例子；Cheng 等人（2025）記錄 2024 年上層 2,000 公尺海洋熱含量再破紀錄，顯示熱不平衡仍在累積。</p>" },
      { h: "從熱力學到擴散模型", b: R`<p>Bérut 等人（2012）證實蘭道爾原理：抹除 1 bit 至少耗散 $k_BT\ln2$（300 K 約 $2.87\times10^{-21}$ J）。Sohl-Dickstein 等人（2015）把非平衡擴散與時間反演搬進深度學習，Ho 等人（2020）的 DDPM 讓它成為標準：順向加噪到最大熵的高斯雜訊，再學逆向去噪。AlphaFold 3（2024）用同一套架構預測蛋白質與小分子的三維結構。</p>` },
      { h: "回家試試看", b: "<p>兩個透明杯各放等量茶包，分別倒入冰水與約 85 °C 的熱水（小心燙傷），不要攪拌，每分鐘拍照記錄茶色擴散半徑。想想：溫度如何改變 D？攪拌又改變了什麼？</p>" },
      { h: "一句話記住", b: R`<p>擴散時間 $t\sim L^2/D$，距離一變大就慢得不得了；時間的箭頭不是額外的力，而是「混亂的排法比整齊多太多」。</p>` }
    ],
    quiz: [
      { q: "10 枚硬幣中，五正五反共有幾種排法？", o: ["10 種", "25 種", "252 種", "1,024 種"], a: 2, w: "C(10,5) = 252，全正面只有 1 種。" },
      { q: "擴散距離放大 10 倍，所需時間約放大多少倍？", o: ["10 倍", "100 倍", "1,000 倍", "不變"], a: 1, w: "t ~ L²/D，距離放大 10 倍，時間放大 10² = 100 倍。" },
      { q: "為什麼冷泡茶要等好幾小時？", o: ["冷水不能溶解茶", "冷水中分子擴散慢，又幾乎沒有對流", "茶葉被冰凍", "水變得更重"], a: 1, w: "水溫低，擴散係數小；均勻 4 °C 的瓶中熱對流也幾乎停擺，只能靠擴散。" },
      { q: "蘭道爾原理說的是什麼？", o: ["資訊不能被複製", "抹除 1 位元資訊至少向環境散出 k_BT ln 2 的熱", "電腦運算不需要能量", "熵永遠不會增加"], a: 1, w: "Bérut 等人（2012）用雷射光鑷在實驗中驗證了這個下限。" },
      { q: "擴散模型（如 DDPM）的基本流程是？", o: ["先去噪再加噪", "順向逐步加噪成高斯雜訊，再學逆向去噪", "直接複製訓練資料", "只靠規則生成圖片"], a: 1, w: "順向把資料擴散成接近最大熵的高斯雜訊，再訓練網路預測並減掉雜訊。" }
    ],
    refs: [
    {
      "label": "Berut 等人（2012），Experimental verification of Landauer's principle linking information and thermodynamics，Nature",
      "url": "https://doi.org/10.1038/nature10872"
    },
    {
      "label": "Ho 等人（2020），Denoising Diffusion Probabilistic Models，NeurIPS / arXiv",
      "url": "https://doi.org/10.48550/arxiv.2006.11239"
    },
    {
      "label": "Sohl-Dickstein 等人（2015），Deep Unsupervised Learning using Nonequilibrium Thermodynamics，ICML / arXiv",
      "url": "https://doi.org/10.48550/arxiv.1503.03585"
    },
    {
      "label": "Abramson 等人（2024），Accurate structure prediction of biomolecular interactions with AlphaFold 3，Nature",
      "url": "https://doi.org/10.1038/s41586-024-07487-w"
    },
    {
      "label": "Cheng 等人（2025），Record High Temperatures in the Ocean in 2024，Advances in Atmospheric Sciences",
      "url": "https://doi.org/10.1007/s00376-025-4541-3"
    }
  ],
    next: "EP5 興風作浪：為什麼遠方颱風在天空放晴時就能被浪看出來？"
  },
  // ---------------------------------------------------------- EP5
  {
    no: 5, id: "u05", phase: 2, tier: "Tier 2｜跨尺度類比",
    title: "興風作浪：湧浪、深海聲道與聽見鯨魚的 AI",
    hook: "為什麼海浪看得到遠方颱風，海底電纜能當地震計，AI 還能聽出鯨魚的「字母」？",
    goals: ["能用 c = fλ 從微波爐熱點間距算出光速近似值，並用淺水波公式估算海嘯速度（淺水波速只看水深，與波長無關）", "能說出深海聲道（SOFAR）為什麼存在，並解釋聲波為何能傳得極遠", "能分辨 Project CETI 與 DAS 各自在聽什麼：前者聽抹香鯨的咔嗒聲，後者把海底光纖當感測器記錄地震與海況訊號"],
    tags: "波動、頻散、微波、台北 101、SOFAR 聲道、Project CETI、DAS",
    status: "planned", estDur: "約 15 分", segWord: "小節",
    sections: [
      { t: 0, title: "七星潭的碎浪：波動只送能量" },
      { t: 110, title: "頻散：長波先到，颱風先報訊" },
      { t: 220, title: "微波爐、Wi-Fi 與波長" },
      { t: 330, title: "台北 101：以波制波的阻尼器" },
      { t: 440, title: "海水裡的電磁盲區與 SOFAR 聲道" },
      { t: 550, title: "CETI 與海底光纖：AI 聽海" },
      { t: 660, title: "銅線的頻寬牆與矽光子" }
    ],
    formula: R`c=f\lambda,\qquad v_{\text{deep}}\propto\sqrt{\lambda},\qquad v_{\text{shallow}}=\sqrt{g\,h}`,
    pre: [
      { q: "海浪一波波打上岸，遠方的海水真的跟著跑過來了嗎？", a: "沒有。波動傳遞的是能量與資訊，水分子只在原地畫圈，像海鳥隨波峰波谷上下起伏而不前進。" },
      { q: "微波爐裡加熱不均勻，兩個最燙的熱點相距約 6 公分，這能算出什麼？", a: "熱點間距約半個波長，所以波長約 12 公分，再乘以 2.45 GHz 的頻率，就是光速的近似值，約 3×10⁸ m/s。" },
      { q: "為什麼鯨魚的叫聲能傳過整個海洋，電磁波（例如 Wi-Fi 與 GPS）卻進不了海？", a: "海水導電，高頻電磁波在水中衰減極快；聲波是壓力波，在深海約 1,500 m/s 且損耗小，加上約 1,000 公尺深的聲速極小值層把聲音鎖住，可以傳很遠。" }
    ],
    terms: [
      { zh: "頻散", en: "Dispersion", m: "", d: "不同波長的波以不同速度前進；深水波波長越長走得越快。" },
      { zh: "駐波", en: "Standing wave", m: "", d: "波來回反射後形成的固定波腹與波節；微波爐裡相鄰熱點相距約半個波長。" },
      { zh: "調諧質量阻尼器", en: "Tuned mass damper, TMD", m: "TMD", d: "與結構共振反相擺動的大質量，台北 101 的 660 公噸鋼球就是它。" },
      { zh: "深海聲道", en: "SOFAR channel", m: "", d: "約 1,000 公尺深處的聲速極小值層，把聲波折射回聲道中心，使低頻聲音傳得極遠。" },
      { zh: "分散式聲學感測", en: "Distributed acoustic sensing, DAS", m: "DAS", d: "利用光纖中的散射光量測沿線的微小形變，把光纖變成高密度感測陣列。" },
      { zh: "音位字母表", en: "Phonetic alphabet (CETI)", m: "", d: "Project CETI 在抹香鯨咔嗒聲中發現的節奏、速度、裝飾音與彈性拍組合結構。" }
    ],
    practice: {
      intro: "用書稿的數字動手算。重力加速度取 9.8 m/s²。",
      items: [
        { q: "微波爐 2.45 GHz，兩個相鄰熱點相距 6.1 cm（半個波長）。用 c = fλ 估算的光速是多少千公里／秒？（1 千公里／秒 = 10⁶ m/s）", a: 299, tol: 3, hint: "波長 = 2 × 熱點間距，再乘以頻率 2.45×10⁹ Hz。", explain: "λ = 2 × 0.061 = 0.122 m，c = 2.45×10⁹ × 0.122 ≈ 2.99×10⁸ m/s ＝ 299 千公里／秒，已經很接近真實的光速。" },
        { q: "Wi-Fi 5 GHz 的波長是多少 cm？（光速取 3.0×10⁸ m/s）", a: 6, tol: 0.1, hint: "λ = c ÷ f，再換成公分。", explain: "λ = 3.0×10⁸ ÷ 5×10⁹ = 0.06 m = 6 cm。2.4 GHz 則是 12.5 cm；波長有幾公分到十幾公分，才能繞過牆與門縫。" },
        { q: "海嘯是淺水波，波速 v = √(g h)。在 4,000 公尺深的大洋，海嘯速度約是多少 km/h？", a: 713, tol: 5, hint: "先算 √(9.8 × 4,000) 得 m/s，再乘 3.6 換成 km/h。", explain: "v = √(9.8 × 4,000) ≈ 198 m/s，× 3.6 ≈ 713 km/h，和噴射客機相近，所以海嘯在外海悄悄但很快。" },
        { q: "聲音在深海以約 1,500 m/s 傳遞（簡化為固定速度）。傳過 1,000 公里需要幾分鐘？", a: 11.1, tol: 0.1, hint: "時間 = 距離 ÷ 速度，先把 1,000 km 換成公尺，再把秒換成分鐘。", explain: "t = 1,000,000 m ÷ 1,500 m/s ≈ 667 s ≈ 11.1 分鐘。深海聲道讓低頻聲音在這種距離上損耗很小。" }
      ]
    },
    notes: [
      { h: "波動送能量，不搬水", b: "<p>海浪經過時，海鳥隨波峰波谷上下，卻留在原地。水分子在原地畫圈。波有橫波（光、吉他弦）與縱波（聲音），表面重力波混合了兩者的運動。</p>" },
      { h: "頻散：長湧浪提早報訊", b: R`<p>在深水中，水波速度與波長的平方根成正比，$v\propto\sqrt{\lambda}$。遠方颱風製造的長波先到，所以東海岸居民在天空放晴時，看到整齊的長湧浪，就知道外海有颱風。當水深小於約波長的 1/20（$h<\lambda/20$）時，變成淺水波 $v=\sqrt{gh}$，海嘯波長動輒一百至兩百公里，整個大洋對它來說都是淺水。</p>` },
      { h: "微波爐、Wi-Fi 與 c = fλ", b: R`<p>微波爐 2.45 GHz，波長約 12.2 公分，熱點間距約 6 公分；Wi-Fi 是 2.4 GHz 與 5 GHz，波長約 12.5 與 6 公分，所以能繞過牆與門縫。電磁波與光速的關係是 $c=f\lambda$。</p>` },
      { h: "台北 101 的反相共振", b: "<p>87 至 92 樓之間懸吊一顆約 660 公噸的鋼球，鋼纜與油壓調到接近大樓的自然擺動頻率。大樓往右搖，鋼球因慣性落後，反向擺動時抵消一部分能量，等於替大樓裝了「物理消音耳機」（Zeeshan 等人，2021 分析）。</p>" },
      { h: "深海聲道與 AI 聽海", b: "<p>海水裡藍綠光最多穿透約 200 公尺，電磁波幾乎傳不進去，所以海洋生物與人類都用聲音。約 1,000 公尺深處有聲速極小值層，聲波被折射回這一層，低頻聲音傳得極遠。Sharma 等人（2024）用機器學習分析抹香鯨的咔嗒聲，發現類似音位字母表的組合結構；Sladen 等人（2019）用水深逾兩公里的海底電信光纖做分散式聲波感測（DAS），把光纖變成記錄地震與海洋—固體地球交互作用訊號的感測陣列；Duarte 等人（2021）則提醒人類噪音正壓縮海洋生物的聽覺空間。</p>" },
      { h: "回家試試看", b: "<p>在微波爐裡放一塊平放的起司片（移除轉盤），只加熱 15–20 秒就停，不要過熱；量兩個融化熱點的距離，乘以 2 再乘 2.45 GHz，算算看你得到的光速。</p>" },
      { h: "一句話記住", b: "<p>波只送能量，不送水；波的速度由介質決定（淺水波只看水深），波長則決定它能穿過什麼；海水擋住電磁波，卻替聲音留了一條深海聲道。</p>" }
    ],
    quiz: [
      { q: "微波爐的頻率 2.45 GHz 對應的波長大約是？", o: ["約 12 公分", "約 12 公尺", "約 12 毫米", "約 12 奈米"], a: 0, w: "λ = c/f = 3×10⁸ ÷ 2.45×10⁹ ≈ 12.2 cm。" },
      { q: "深水波的速度與波長有什麼關係？", o: ["波長越短越快", "與波長無關", "與波長平方根成正比，長波較快", "與波長成反比"], a: 2, w: "深水波是頻散的，v ∝ √λ，所以長湧浪先到。" },
      { q: "要讓阻尼器有效抵銷大樓的搖晃，它的擺動應該怎麼調？", o: ["擺動頻率接近大樓自己的搖晃頻率，且約與大樓反相（方向相反）", "擺動頻率越高越好", "完全不要動，靠重量壓住", "頻率要和大樓差很多，才不會互相干擾"], a: 0, w: "阻尼器的作用是共振吸能：調諧到接近大樓的自然頻率，阻尼器才會被大樓帶動共振，並以約反相的方向擺動，把能量吸走，方向相反才能抵銷（台北 101 的金色鋼球約 660 公噸，Zeeshan 等人，2021）。" },
      { q: "約 1,000 公尺深處聲速最小。從這一層出發、往上或往下傳的聲波，會怎麼彎折？", o: ["偏向聲速較慢的一側，因此被拉回這一層", "偏向聲速較快的一側，因此飛離這一層", "不會彎折，一律直線前進", "全部被海水吸收"], a: 0, w: "聲波朝聲速較慢的方向折射，所以離開極小值層的聲波會被折回，困在聲道裡傳得極遠。" },
      { q: "Project CETI 分析的是？", o: ["海豚的吹哨", "抹香鯨的咔嗒聲", "藍鯨的低頻歌", "海鳥的叫聲"], a: 1, w: "Sharma 等人（2024）在東加勒比海抹香鯨的咔嗒聲中發現節奏、速度、裝飾音與彈性拍的組合結構。" }
    ],
    refs: [
    {
      "label": "Sharma 等人（2024），Contextual and combinatorial structure in sperm whale vocalisations，Nature Communications",
      "url": "https://doi.org/10.1038/s41467-024-47221-8"
    },
    {
      "label": "Sladen 等人（2019），Distributed sensing of earthquakes and ocean-solid Earth interactions on seafloor telecom cables，Nature Communications",
      "url": "https://doi.org/10.1038/s41467-019-13793-z"
    },
    {
      "label": "Duarte 等人（2021），The soundscape of the Anthropocene ocean，Science",
      "url": "https://doi.org/10.1126/science.aba4658"
    },
    {
      "label": "Zeeshan 等人（2021），The Analysis of Tuned Mass Dampers of Taipei 101 Tower，International Journal of Sciences and Emerging Technologies",
      "url": "https://doi.org/10.56536/ijset.v1i1.4"
    }
  ],
    next: "EP6 原子、冰與鹽：鴨子為什麼站在冰水裡不怕冷？海冰排出的鹽又去了哪裡？"
  },
  // ---------------------------------------------------------- EP6
  {
    no: 6, id: "u06", phase: 2, tier: "Tier 2｜跨尺度類比",
    title: "原子、冰與鹽：鴨腳逆流、海冰排鹽與 AI 找新晶體",
    hook: "為什麼鴨子站在冰水裡不怕冷，而海冰長出來的時候會把鹽「擠」出去？",
    goals: ["能用逆流熱交換說明動靜脈緊鄰如何把熱留在身體裡", "能用潛熱與密度算冰融化吸多少熱、冰結成後體積增加多少", "能說明海冰排鹽如何讓表層水變重而下沉，以及 GNoME 與 MatterGen 各做什麼"],
    tags: "逆流熱交換、氫鍵、潛熱、冰浮力、海冰排鹽、海洋酸化、GNoME",
    status: "planned", estDur: "約 15 分", segWord: "小節",
    sections: [
      { t: 0, title: "鴨腳為什麼不怕冰水：逆流熱交換" },
      { t: 110, title: "食鹽、蔗糖與布朗運動" },
      { t: 220, title: "冰為什麼浮在水上：氫鍵的六角晶格" },
      { t: 330, title: "融化的帳本：潛熱" },
      { t: 440, title: "海冰排鹽：下沉的鹽水瀑布" },
      { t: 550, title: "海水變酸：碳酸鈣的代價" },
      { t: 660, title: "南極海冰新狀態與 AI 找新晶體" }
    ],
    formula: R`Q=m\,L_f,\qquad \frac{V_{\text{ice}}}{V_{\text{water}}}=\frac{\rho_{\text{water}}}{\rho_{\text{ice}}}\approx1.09,`,
    pre: [
      { q: "鴨子站在 4 °C 的冰水裡，腳掌沒有厚脂肪，為什麼體溫不會被帶走？", a: "動脈與靜脈緊貼、血流方向相反：下行的熱動脈血把熱預先交給回程的冷靜脈血，到腳掌時只比冰水高 1–2 °C，靜脈血回到軀幹時已被預熱到接近 38 °C。" },
      { q: "杯子裡的冰塊融化後，水位會上升、下降還是不變？", a: "不變。漂浮的冰塊排開的水重等於自身重量，融化後的水體積剛好填滿原本水下的空間；但陸地冰蓋融化會讓海平面上升。" },
      { q: "海冰是鹹的嗎？海冰結成時，底下的海水會怎樣？", a: "海冰的晶格排斥鹽，結冰時把鹽離子擠進底下海水，使這層水既冷又特別鹹，密度變大而下沉，推動全球溫鹽環流。" }
    ],
    terms: [
      { zh: "pH", en: "pH", m: R`\text{pH}=-\log_{10}[\text{H}^+]`, d: "氫離子濃度的對數標度；pH 每下降 1，氫離子濃度變成 10 倍，下降 0.1 約增加 26%。" },
      { zh: "逆流熱交換", en: "Countercurrent heat exchange", m: "", d: "兩條方向相反的流體相鄰，熱從一條傳到另一條，使熱留在身體內。" },
      { zh: "氫鍵", en: "Hydrogen bond", m: "", d: "水分子之間帶方向性的弱連結；結冰時搭成開放的六角結構。" },
      { zh: "融化潛熱", en: "Latent heat of fusion", m: R`L_f`, d: "每公克 0 °C 的冰融成 0 °C 的水要吸收約 334 J，過程中溫度不變。" },
      { zh: "布朗運動", en: "Brownian motion", m: "", d: "微米粒子被無數水分子不對稱撞擊而抖動；愛因斯坦在 1905 年用統計力學解釋。" },
      { zh: "排鹽作用", en: "Brine rejection", m: "", d: "海水結冰時鹽離子被排出，使冰下水層更鹹、更重而下沉。" },
      { zh: "文石飽和度", en: "Aragonite saturation", m: "", d: "海水中碳酸鈣（文石）形成的難易程度；酸化降低它，使生物更難造殼。" }
    ],
    practice: {
      intro: "用書稿與文獻的數字動手算。",
      items: [
        { q: "20 g、0 °C 的冰融化成 0 °C 的水，融化潛熱約 334 J/g，要吸收多少焦耳？", a: 6680, tol: 1, hint: "Q = m × L_f。", explain: "Q = 20 × 334 = 6,680 J。這些熱不是用來升溫，而是用來拆掉晶格，所以冰在融化過程中溫度死守 0 °C。" },
        { q: "水結冰後密度降到約 0.917 g/cm³。1 公升水結成冰，體積增加百分之幾？", a: 9.05, tol: 0.1, hint: "冰的體積 = 質量 ÷ 0.917，和原本的 1.00 比較。", explain: "同樣質量，體積與密度成反比：1 ÷ 0.917 ≈ 1.0905，所以增加約 9.05%，書稿概括為「約 9%」。" },
        { q: "水溫 4 °C，動脈血 40 °C 進入腳。若逆流交換後血到腳蹼時只比冰水高 1.5 °C（約 5.5 °C），動脈血在途中交出了可交出溫差 36 °C 的百分之幾？", a: 95.8, tol: 0.3, hint: "(40 − 5.5) ÷ (40 − 4)。", explain: "(40 − 5.5) ÷ 36 = 34.5 ÷ 36 ≈ 0.958，約 95.8%，所以腳掌幾乎沒有熱往外洩。這裡的 1.5 °C 取書稿「高 1–2 °C」的中間值。" },
        { q: "海水鹽度約 35‰（千分之 35）。1 m³ 海水質量約 1,025 kg，含鹽約多少公斤？", a: 35.9, tol: 0.2, hint: "1,025 × 0.035。", explain: "1,025 × 0.035 ≈ 35.9 kg。海水結冰時這些鹽被排進冰下的水層，使它變重而下沉。" },
        { q: "海水 pH 下降 0.1，氫離子濃度增加百分之幾？（濃度 ∝ 10^(−pH)）", a: 25.9, tol: 0.2, hint: "10^0.1 − 1。", explain: "10^0.1 ≈ 1.259，所以氫離子濃度增加約 25.9%。pH 看起來變化很小，化學上卻是不小的改變，也使碳酸鈣殼更難形成。" }
      ]
    },
    notes: [
      { h: "逆流熱交換：不讓熱跑到腳底", b: "<p>鴨子核心體溫約 40 °C。動脈與靜脈緊貼，方向相反，熱量沿著血管間幾微米的薄壁橫向傳遞：下行的動脈血邊走邊把熱交給回程靜脈血，到腳蹼時只比水溫高 1–2 °C，靜脈血回到軀幹時已預熱到接近 38 °C。這是少數以幾何結構取代厚脂肪的保暖方式。</p>" },
      { h: "冰為什麼浮：氫鍵與六角晶格", b: R`<p>水分子約 104.5° 的夾角使氧端帶微負電、氫端帶微正電。降溫到接近 0 °C 時氫鍵的方向性接管，分子搭成開放的六角晶格，冰比液態水體積約大 9%，密度約 0.917 g/cm³，所以浮。漂浮的冰排開的水重等於自身重量，融化後水位不變，因此浮冰融化不直接推升海平面，陸地冰蓋融化才會。</p>` },
      { h: "潛熱：融化的帳本", b: "<p>碎冰加熱到 0 °C 後溫度停住，直到最後一粒冰融化。每公克 0 °C 的冰融成水吸收約 334 J，這就是為什麼冰飲能長時間維持低溫。</p>" },
      { h: "海冰排鹽與溫鹽環流", b: "<p>海水含約千分之 35 的鹽，凝固點約 −1.8 °C。結冰時水分子扣進純水晶格，鹽被排到冰下水層，使它同時又冷又鹹、密度最大，沉入深海，成為全球溫鹽環流的推手。南森的「前進號」在 1893 年被擠壓的海冰抬升，說明冰與鹽的力量。</p>" },
      { h: "海水變酸", b: "<p>Feely 等人（2011）解釋：海水吸收二氧化碳形成碳酸，消耗碳酸根離子，降低文石飽和度，使貝類與珊瑚更難造碳酸鈣殼。</p>" },
      { h: "南極海冰新狀態與 AI 晶體探索", b: "<p>Purich 與 Doddridge（2023）指出 2023 年南極海冰破紀錄驟降與次表層暖水上湧密切相關，可能進入新的狀態。Merchant 等人（2023）的 GNoME 用圖神經網路發現數十萬種穩定的新晶體候選，已有數百種在實驗室合成驗證；Zeni 等人（2025）的 MatterGen 用擴散模型依目標性質反向生成晶體結構。前者像繪製晶體海圖，後者像依目標造船。</p>" },
      { h: "回家試試看", b: "<p>在透明杯放幾顆冰塊，加水到杯緣齊平，用奇異筆標記水位，等冰融化。看水位有沒有變？再想想：北極浮冰融化與格陵蘭陸冰融化對海平面的差別。</p>" },
      { h: "一句話記住", b: "<p>熱量能被血管幾何留住，冰因氫鍵而浮，海冰結成時擠出的鹽讓海水下沉；AI 加速的是「找晶體」，不是取代物理。</p>" }
    ],
    quiz: [
      { q: "鴨腳不被凍傷的關鍵是？", o: ["腳底有厚脂肪", "動靜脈緊鄰且血流反向，逆流熱交換", "腳掌不會流血", "鴨子不怕冷"], a: 1, w: "逆流熱交換讓動脈血在到腳前就把熱交給靜脈血，腳掌只比水溫高 1–2 °C。" },
      { q: "冰融化時為什麼溫度停在 0 °C？", o: ["冰不吸熱", "吸收的熱用來拆晶格，這部分叫潛熱", "溫度計壞了", "水吸熱時沒有任何變化"], a: 1, w: "約 334 J/g 的融化潛熱用來撬開晶格，所以溫度不變。" },
      { q: "水結成冰，體積約增加多少？", o: ["約 0.9%", "約 9%", "約 19%", "約 90%"], a: 1, w: "冰密度約 0.917 g/cm³，體積約比液態水大 9%。" },
      { q: "海冰結成時排出的鹽會使冰下水層怎樣？", o: ["更輕而上浮", "密度不變", "更重而下沉", "立刻消失"], a: 2, w: "水層既冷又特別鹹，密度最大，下沉啟動溫鹽環流。" },
      { q: "GNoME 與 MatterGen 的差別是？", o: ["兩者都是氣象模型", "GNoME 大規模探索穩定晶體候選；MatterGen 依目標性質生成晶體", "兩者都在預測海冰", "MatterGen 只能做影像分類"], a: 1, w: "GNoME 用圖神經網路探索相空間；MatterGen 用擴散模型依目標磁學、電學或力學性質反向生成結構。" }
    ],
    refs: [
    {
      "label": "Merchant 等人（2023），Scaling deep learning for materials discovery，Nature",
      "url": "https://doi.org/10.1038/s41586-023-06735-9"
    },
    {
      "label": "Zeni 等人（2025），A generative model for inorganic materials design，Nature",
      "url": "https://doi.org/10.1038/s41586-025-08628-5"
    },
    {
      "label": "Purich 等人（2023），Record low Antarctic sea ice coverage indicates a new sea ice state，Communications Earth & Environment",
      "url": "https://doi.org/10.1038/s43247-023-00961-9"
    },
    {
      "label": "Feely 等人（2011），Ocean Acidification: The Other CO2 Problem，Limnology and Oceanography e-Lectures",
      "url": "https://doi.org/10.4319/lol.2011.rfeely_sdoney.5"
    }
  ],
    next: "EP7 旋轉：為什麼茶葉總往杯中心跑？地球自轉又怎麼造出黑潮？"
  },
  // ---------------------------------------------------------- EP7
  {
    no: 7, id: "u07", phase: 2, tier: "Tier 2｜跨尺度類比",
    title: "旋轉：茶葉悖論、科氏力、黑潮與洋流預警",
    hook: "為什麼茶葉會往杯子中央聚集，而馬桶漩渦其實和地球自轉沒什麼關係？",
    goals: ["能用羅士比數判斷科氏力對某個流動重不重要", "能說明二次流如何把茶葉推向杯底中心", "能分辨 AMOC 研究中的主流共識與仍有爭論的部分，並說出 FNO 在做什麼"],
    tags: "二次流、科氏力、羅士比數、黑潮、AMOC、傅立葉神經算子",
    status: "planned", estDur: "約 15 分", segWord: "小節",
    sections: [
      { t: 0, title: "茶葉悖論：為什麼往中心跑" },
      { t: 110, title: "旋轉的規則：離心分離與衛星" },
      { t: 220, title: "科氏力的舞台門檻：別冤枉馬桶" },
      { t: 330, title: "羅士比數：自轉有沒有機會累積" },
      { t: 440, title: "β 效應與西邊界流：黑潮" },
      { t: 550, title: "AMOC：警訊、反論與不確定性" },
      { t: 660, title: "傅立葉神經算子：頻域裡的洋流" }
    ],
    formula: R`\text{Ro}=\frac{U}{fL},\qquad f=2\Omega\sin\varphi,\qquad v_{\text{orbit}}\approx7.9\ \text{km/s}`,
    pre: [
      { q: "攪拌杯中的茶，茶葉會被甩到杯壁還是聚到中央？為什麼？", a: "聚到杯底中央。杯底摩擦力讓底層水變慢，離心作用變小，向內的壓力梯度占上風，產生沿杯底往中心匯集的二次流（愛因斯坦在 1926 年就研究過這個「茶葉悖論」）。" },
      { q: "北半球馬桶排水一定是逆時針嗎？和地球自轉有關嗎？", a: "不一定，也幾乎無關。洗手台的羅士比數高達約 2.8×10⁴，科氏力遠小於其他力；方向主要由水槽形狀和殘餘擾動決定。" },
      { q: "「大西洋洋流即將崩盤」的新聞標題，科學界的共識是什麼？", a: "主流共識認為 21 世紀 AMOC 很可能減弱，但本世紀是否會突然崩潰存在高度不確定性，研究結果甚至互相矛盾。" }
    ],
    terms: [
      { zh: "二次流", en: "Secondary flow", m: "", d: "主流之外、由邊界摩擦引起的次要環流；茶杯底層的向心流就是二次流。" },
      { zh: "科氏力", en: "Coriolis effect", m: "f", d: "在旋轉參考系中觀察到的偏轉；f = 2Ωsinφ（Ω 是地球自轉角速度，φ 是緯度），赤道為零，往高緯度愈強。" },
      { zh: "羅士比數", en: "Rossby number", m: R`\text{Ro}`, d: "慣性力與科氏力的比值 U/(fL)；遠小於 1 時自轉主導，遠大於 1 時自轉無關。" },
      { zh: "艾克曼傳輸", en: "Ekman transport", m: "", d: "風推動表層海水時，科氏力使淨輸送偏向風向右側（北半球）。" },
      { zh: "西邊界流", en: "Western boundary current", m: "", d: "大洋西邊又窄又快的強流，例如黑潮；由風場與 β 效應共同造成。" },
      { zh: "傅立葉神經算子", en: "Fourier Neural Operator, FNO", m: "FNO", d: "在頻域學習偏微分方程解算子的神經網路，具解析度不變性。" }
    ],
    practice: {
      intro: "用書稿與文獻的數字動手算。",
      items: [
        { q: "洗手台排水：U = 0.5 m/s，L = 0.3 m，台灣緯度 f ≈ 6×10⁻⁵ s⁻¹。羅士比數 Ro = U/(fL) 是多少？（取整數，約略即可）", a: 27778, tol: 300, hint: "Ro = 0.5 ÷ (6×10⁻⁵ × 0.3)。", explain: "分母 = 6×10⁻⁵ × 0.3 = 1.8×10⁻⁵，Ro = 0.5 ÷ 1.8×10⁻⁵ ≈ 27,778（約 2.8×10⁴），遠大於 1，所以科氏力對洗手台完全不重要，不用冤枉地球自轉。" },
        { q: "赤道周長約 40,000 km，地球 24 小時自轉一圈，站在赤道的人往東跑的速度約是多少 km/h？", a: 1667, tol: 5, hint: "周長 ÷ 24 小時。", explain: "40,000 ÷ 24 ≈ 1,667 km/h，書稿概括為「約 1,670 公里」。往北走的空氣保留較快的東向動量，所以會偏向東。" },
        { q: "衛星以 7.9 km/s 水平飛行。飛 8 km 的這段時間內，重力把它往下拉多少公尺？（g = 9.8，h = ½gt²，t 先用 8,000 ÷ 7,900 算）", a: 5.03, tol: 0.05, hint: "t = 8,000 ÷ 7,900，再用 ½ × 9.8 × t²。", explain: "t ≈ 1.013 s，h ≈ ½ × 9.8 × 1.013² ≈ 5.03 m。每飛 8 公里就往下掉約 5 公尺，剛好和地球表面彎下去的幅度相同，所以它「不斷墜落卻錯過地面」。" },
        { q: "黑潮主流流速約 1.2 m/s，一天（86,400 秒）能流多遠，單位公里？", a: 103.7, tol: 0.2, hint: "1.2 × 86,400 ÷ 1,000。", explain: "1.2 × 86,400 = 103,680 m ≈ 103.7 km。黑潮寬約一百公里、流速 1–1.5 m/s 以上，每秒搬運數千萬立方公尺的水。" }
      ]
    },
    notes: [
      { h: "茶葉悖論：二次流", b: "<p>用湯匙攪拌後，水在杯壁邊攀升，水面變成中間凹、外緣高的拋物面，杯緣底下的壓力較大；主體水域裡向內的壓力梯度力剛好當向心力。但杯底摩擦讓底層水變慢，壓力梯度占上風，水在杯底沿著底面向中心匯集，把茶葉帶往中央。</p>" },
      { h: "旋轉的規則", b: "<p>離心分離（脫水機、離心機）把密度差放大成快速分離；衛星以約 7.9 km/s 水平飛行，每飛 8 公里就往下掉約 5 公尺，剛好跟地球彎曲相抵，所以不斷墜落卻錯過地面。地球自轉把赤道甩胖，赤道半徑比極半徑多約 21 公里。</p>" },
      { h: "科氏力的舞台門檻", b: R`<p>用羅士比數 $\text{Ro}=U/(fL)$ 判斷：台灣緯度 $f\approx6\times10^{-5}\,\text{s}^{-1}$，洗手台 $\text{Ro}\approx2.8\times10^{4}$，科氏力完全無關；颱風與中尺度渦旋 $\text{Ro}\approx0.1$–$1$；大洋副熱帶環流約 $10^{-2}$，自轉統治一切。</p>` },
      { h: "黑潮：太平洋西邊的高速公路", b: "<p>風推動表層海水，科氏力使淨輸送偏向右側（艾克曼傳輸）。科氏力隨緯度增加（β 效應），Stommel（1948）證明大洋環流的西邊會變成又窄又快的強流。黑潮寬約一百公里、流速 1–1.5 m/s 以上；Nan 等人（2015）綜述了它流經台灣東側與呂宋海峽時的擺盪、渦旋脫落與入侵南海。</p>" },
      { h: "AMOC：三篇研究怎麼並讀", b: "<p>Ditlevsen 與 Ditlevsen（2023）以統計預警訊號推論 AMOC 在本世紀中葉前後可能面臨臨界轉變，但方法引發辯論；van Westen 等人（2024）在耦合氣候模式中找到一個物理早期預警訊號（34°S 淡水傳輸最小值）；Terhaar 等人（2025）用海氣熱通量約束，發現 1963–2017 年 26.5°N 的十年平均 AMOC 沒有統計上顯著下降。直接測量（RAPID 陣列）只有約二十年。主流共識仍是 21 世紀 AMOC 很可能減弱，但突然崩潰的時間點高度不確定。</p>" },
      { h: "FNO：在頻域學洋流", b: "<p>Li 等人（2021）的傅立葉神經算子在頻域學習 PDE 的解算子，具解析度不變性，把 Navier-Stokes 渦旋模擬提速到傳統求解器的千倍級。洋流與渦旋在頻域能拆成大尺度波與中尺度渦旋波模，FNO 直接學這些波模。</p>" },
      { h: "回家試試看", b: "<p>在透明平底杯裡放溫開水與一小撮茶末，用湯匙畫圈攪拌後抽出，從上方與側面觀察茶葉最後停在哪裡，並嘗試用「底層摩擦」解釋。</p>" },
      { h: "一句話記住", b: "<p>旋轉會製造二次流；科氏力重不重要，看羅士比數；AMOC 的科學共識是「很可能減弱」，但「何時、是否崩潰」仍不確定。</p>" }
    ],
    quiz: [
      { q: "茶葉最後聚集在杯底哪裡？", o: ["杯壁邊", "杯底中央", "水面", "杯緣上方"], a: 1, w: "二次流沿杯底向中心匯集，把茶葉推往中央。" },
      { q: "赤道的地球自轉線速度約是多少？", o: ["約 167 km/h", "約 1,670 km/h", "約 16,700 km/h", "約 16.7 km/h"], a: 1, w: "約 40,000 km ÷ 24 h ≈ 1,670 km/h。" },
      { q: "羅士比數遠大於 1 代表？", o: ["科氏力主導", "科氏力可忽略，自轉影響很小", "沒有流動", "一定是颱風"], a: 1, w: "Ro = U/(fL) 大，代表慣性遠大於科氏力，洗手台排水就是這種情況。" },
      { q: "Terhaar 等人（2025）的主要發現是？", o: ["AMOC 已經崩潰", "1963–2017 年 26.5°N 十年平均 AMOC 沒有統計顯著下降", "AMOC 一定會在 2030 年停止", "洋流與氣候無關"], a: 1, w: "但他們強調這不代表未來高排放下 AMOC 不會減弱。" },
      { q: "FNO 的特色是？", o: ["只能在固定解析度使用", "在頻域學習解算子，具解析度不變性", "只能用於圖像分類", "完全不需要資料"], a: 1, w: "Li 等人（2021）的 FNO 把 Navier-Stokes 模擬提速到千倍級別。" }
    ],
    refs: [
    {
      "label": "Li 等人（2021），Fourier Neural Operator for Parametric Partial Differential Equations，ICLR / arXiv",
      "url": "https://doi.org/10.48550/arxiv.2010.08895"
    },
    {
      "label": "Ditlevsen 等人（2023），Warning of a forthcoming collapse of the Atlantic meridional overturning circulation，Nature Communications",
      "url": "https://doi.org/10.1038/s41467-023-39810-w"
    },
    {
      "label": "van Westen 等人（2024），Physics-based early warning signal shows that AMOC is on tipping course，Science Advances",
      "url": "https://doi.org/10.1126/sciadv.adk1189"
    },
    {
      "label": "Terhaar 等人（2025），Atlantic overturning inferred from air-sea heat fluxes indicates no decline since the 1960s，Nature Communications",
      "url": "https://doi.org/10.1038/s41467-024-55297-5"
    },
    {
      "label": "Nan 等人（2015），Kuroshio intrusion into the South China Sea: A review，Progress in Oceanography",
      "url": "https://doi.org/10.1016/j.pocean.2014.05.012"
    }
  ],
    next: "EP8 電磁：為什麼烏龜用地磁導航？13.5 奈米的光怎麼刻出晶片？"
  },
  // ---------------------------------------------------------- EP8
  {
    no: 8, id: "u08", phase: 2, tier: "Tier 2｜跨尺度類比",
    title: "電磁：觸控與磁生電、地磁、Argo 浮標與極紫外光",
    hook: "為什麼海龜靠地磁回家，台灣的電網要升到 34.5 萬伏特，晶片廠又為什麼用 13.5 奈米的光？",
    goals: ["能用法拉第感應說明發電機與變壓器為什麼要用交流電", "能用 E = hc/λ 算出 13.5 奈米極紫外光的光子能量", "能說出 Argo 浮標怎麼測海洋、赤蠵龜怎麼用兩套磁感測，以及電池儲能的最新變化"],
    tags: "電磁感應、電容式觸控、馬克士威方程組、地磁、赤蠵龜、Argo、EUV、鋰電池",
    status: "planned", estDur: "約 15 分", segWord: "小節",
    sections: [
      { t: 0, title: "磁性收納袋與毛衣上的微型閃電" },
      { t: 110, title: "電熱水壺、電容式觸控與磁生電" },
      { t: 220, title: "60 Hz 與 34.5 萬伏特：台灣電網" },
      { t: 330, title: "地核發電機與海龜的兩套磁感測" },
      { t: 440, title: "Argo：四千具浮標量海洋" },
      { t: 550, title: "13.5 奈米：極紫外光與晶片微影" },
      { t: 660, title: "2025：電池儲能翻轉了原書判斷" }
    ],
    formula: R`\mathcal{E}=-\frac{d\Phi_B}{dt},\qquad c=f\lambda,\qquad E_{\text{photon}}=\frac{hc}{\lambda}`,
    pre: [
      { q: "為什麼發電廠送電要先升壓到幾十萬伏特，到你家才降成 110 V？", a: "傳輸電流愈小，線路發熱損失愈低；變壓器靠交流電變化的磁通量運作，可以把電壓升高、降低。台電先升到 345 kV 長途輸電，再一級級降壓。" },
      { q: "赤蠵龜在沒有地標的大洋裡怎麼找到回家的路？", a: "它能學習特定覓食區的地磁特徵，形成「地磁地圖」，另外還有「地磁羅盤」；2025 年的實驗結果支持這兩套感測依賴不同的物理機制。" },
      { q: "手機晶片的線寬只有幾奈米，用的光波長要比線寬更短才行嗎？", a: "光的波長與可刻出的最小線寬有關，所以先進製程把光縮短到 13.5 奈米的極紫外光，並用多層反射鏡與真空光路控制。" }
    ],
    terms: [
      { zh: "光子與電子伏特", en: "Photon and eV", m: R`E=hc/\lambda`, d: "光是一顆顆能量包，每一顆叫光子；波長越短，單顆光子能量越大。eV（電子伏特）是原子尺度的能量單位，1 eV ≈ 1.602×10⁻¹⁹ J，13.5 奈米光子約 92 eV。" },
      { zh: "電磁感應", en: "Electromagnetic induction", m: R`\mathcal{E}=-d\Phi_B/dt`, d: "穿過線圈的磁通量改變時，線圈中會產生電壓；靜止的磁鐵不會。公式的 d/dt 讀作「每單位時間的變化量」，Φ_B 是磁通量。" },
      { zh: "電容式觸控", en: "Capacitive touch", m: "", d: "手機螢幕的電極網格形成電場；手指是導體，靠近會改變該處的電容，晶片偵測到變化就知道觸碰位置。屬於電場，不是電磁感應。" },
      { zh: "馬克士威方程組", en: "Maxwell's equations", m: "", d: "把電、磁、光統一成四條方程式；60 Hz 的電、Wi-Fi 與極紫外光都是同一種電磁波。" },
      { zh: "地磁發電機", en: "Geodynamo", m: "", d: "地核導電液態鐵的對流加上自轉，自行維持地球磁場。" },
      { zh: "Argo 浮標", en: "Argo float", m: "", d: "自治剖面浮標，每十天下潛到約 2,000 公尺再浮上來傳回溫鹽資料；全球約 4,000 具。" },
      { zh: "極紫外光", en: "Extreme ultraviolet, EUV", m: R`\lambda=13.5\,\text{nm}`, d: "由錫電漿產生的 13.5 奈米光，用於先進晶片微影；空氣會吸收它，所以光路在真空中。" },
      { zh: "磷酸鐵鋰電池", en: "LFP battery", m: "LFP", d: "電網儲能的主流化學體系；2025 年單年新增約 108 GW 電網電池儲能。" }
    ],
    practice: {
      intro: "用書稿與文獻的數字動手算。h·c = 1,239.84 eV·nm。",
      items: [
        { q: "13.5 奈米極紫外光子的能量是多少 eV？（E = hc/λ，hc = 1,239.84 eV·nm）", a: 91.8, tol: 0.3, hint: "1,239.84 ÷ 13.5。", explain: "1,239.84 ÷ 13.5 ≈ 91.8 eV，書稿概括為約 92 eV。這麼高的能量幾乎被所有物質吸收，所以光路要在真空中，並用多層反射鏡而非透鏡。" },
        { q: "台電先把電壓升到 345 kV，再降到家用 110 V。電壓大約降了幾倍？", a: 3136, tol: 5, hint: "345,000 ÷ 110。", explain: "345,000 ÷ 110 ≈ 3,136 倍。變壓器靠線圈匝數比做到這件事，這也是為什麼要用交流電。" },
        { q: "一台 3,300 W 的電器接 220 V 專用迴路，電流是多少安培？（P = V × I）", a: 15, tol: 0.1, hint: "I = P ÷ V。", explain: "I = 3,300 ÷ 220 = 15 A。若改接 110 V 電流會是 30 A，所以高功率電器用 220 V。" },
        { q: "60 Hz 交流電的週期是多少毫秒？", a: 16.67, tol: 0.05, hint: "週期 = 1 ÷ 頻率，再換成毫秒。", explain: "1 ÷ 60 ≈ 0.01667 s = 16.67 ms。電網每秒來回 60 次；頻率若明顯偏離額定值，對頻率敏感的設備就可能出問題，所以電網要把頻率維持在很窄的範圍內。" },
        { q: "約 4,000 具 Argo 浮標，每具每 10 天傳回 1 條剖面。一年約有多少萬條剖面？（1 年 365 天）", a: 14.6, tol: 0.1, hint: "4,000 × 365 ÷ 10，再除以 10,000。", explain: "4,000 × 36.5 = 146,000 條，約 14.6 萬條。每具浮標能工作四到五年、傳回超過 150 條剖面，所以全球海洋熱含量才能被持續追蹤。" }
      ]
    },
    notes: [
      { h: "磁生電與電生磁", b: R`<p>Oersted 在 1820 年發現通電導線會讓指南針偏轉；法拉第在 1831 年發現，靜止磁鐵放在線圈旁什麼也不會發生，只有「穿過線圈的磁通量改變」才產生電壓：$\mathcal{E}=-d\Phi_B/dt$。發電機、變壓器、無線充電與電磁爐都是這個原理的應用；手機觸控螢幕則是電容式（電場）：手指靠近會改變電極之間的電容，和磁通量無關。</p>` },
      { h: "台灣電網：60 Hz 與 345 kV", b: "<p>台灣插座 110 V，冷氣與高功率電器接 220 V。發電後先升壓到 345 kV 長途輸電，再由變電所與街角變壓器降壓。馬克士威在 1860 年代把電、磁統一成四條方程式，預言電磁波：60 Hz 的電、Wi-Fi、陽光與極紫外光是同一家族。</p>" },
      { h: "地磁與海龜", b: "<p>地核的液態鐵對流加上自轉，自行維持地磁場（地磁發電機）。地表磁場只有 25–65 微特斯拉，卻因強度與傾角的緯度差異而成為導航線索。Goforth 等人（2025）的研究顯示赤蠵龜能學習覓食區的地磁特徵（地磁地圖，依賴磁鐵礦類力學感測），並有另一套依賴自由基對化學的地磁羅盤，兩者是不同的物理機制。</p>" },
      { h: "Argo：量海洋的四千具浮標", b: "<p>Roemmich 等人（2019）回顧了約 4,000 具 Argo 浮標，用鋰電池帶動小型液壓泵調整浮力（EP2 的阿基米德原理），每十天下潛到約 2,000 公尺，再浮上來用衛星回傳溫鹽資料；新一代 Deep Argo 能潛到 6,000 公尺，BGC-Argo 還能測含氧量。EP1 的海洋熱含量紀錄靠它們支撐。</p>" },
      { h: "13.5 奈米的極紫外光", b: "<p>Kazazis 等人（2024）的綜述說明：以雷射擊錫液滴產生電漿，輻射出 13.5 奈米光子；矽／鉬多層鏡在這個波長反射率最高，能相長干涉。13.5 奈米光子約 92 eV，幾乎所有物質都吸收，所以光路必須在真空中。晶片閘極只要不到 1 V，就能在不到 2 奈米的空間造成每公尺數億伏特的強電場。</p>" },
      { h: "電池儲能的實證翻轉", b: "<p>IEA（2025）資料顯示，過去十年鋰電池組成本約下降 90%，LFP 電池包均價跌破每度電 100 美元；2025 年全球新增電池儲能約 108 GW，累計容量較 2021 年擴張逾 10 倍。LFP 擅長秒級調頻與 2–8 小時日夜調節，但連續一週陰雨無風的長時間缺口，仍需要其他方案。</p>" },
      { h: "回家試試看", b: "<p>先讓一顆非磁性螺帽穿過金屬（鋁或銅）管，再讓一顆釹磁鐵穿過塑膠管，最後讓釹磁鐵穿過金屬管，比較下落時間。強力釹磁鐵請遠離電子儀器與幼兒，也小心夾手。</p>" },
      { h: "一句話記住", b: R`<p>磁通量一變就產生電，$\mathcal{E}=-d\Phi_B/dt$；從 60 Hz 的電到 13.5 奈米的光，都是同一套電磁規則。</p>` }
    ],
    quiz: [
      { q: "法拉第感應的條件是？", o: ["線圈旁有磁鐵", "穿過線圈的磁通量發生改變", "線圈很大", "線圈通電"], a: 1, w: "靜止的磁鐵不會產生電壓，只有磁通量改變才會。" },
      { q: "手機觸控螢幕偵測手指的原理是？", o: ["手指改變穿過線圈的磁通量", "手指靠近電極改變電容（電場）", "手指的體溫加熱感測器", "手指的重量壓扁彈簧"], a: 1, w: "手機用電容式觸控：手指是導體，靠近電極會改變電容。這是電場效應，不是電磁感應。" },
      { q: "台電長途輸電先升壓到多少？", o: ["110 V", "220 V", "34.5 kV", "345 kV"], a: 3, w: "先升壓到 345 kV 長途輸電，再逐級降壓到 110 V。" },
      { q: "赤蠵龜的「地磁地圖」與「地磁羅盤」是什麼關係？", o: ["同一個感測器的兩個名字", "兩套依賴不同物理機制的感測", "只在夜間才有效", "完全沒有證據"], a: 1, w: "Goforth 等人（2025）：地磁地圖依賴磁鐵礦類力學感測，地磁羅盤依賴自由基對化學感測。" },
      { q: "為什麼極紫外光的光路要在真空中？", o: ["因為真空比較亮", "因為幾乎所有物質（包括空氣）都強烈吸收 13.5 奈米光子", "因為真空能放大光", "因為晶片怕空氣"], a: 1, w: "13.5 奈米光子能量約 92 eV，會被固體、液體與氣體強烈吸收。" },
      { q: "IEA（2025）資料中，2025 年單年全球新增電池儲能約多少？", o: ["約 1.08 GW", "約 10.8 GW", "約 108 GW", "約 1,080 GW"], a: 2, w: "約 108 GW，LFP 電池包均價也跌破每度電 100 美元。" }
    ],
    refs: [
    {
      "label": "Roemmich 等人（2019），On the Future of Argo: A Global, Full-Depth, Multi-Disciplinary Array，Frontiers in Marine Science",
      "url": "https://doi.org/10.3389/fmars.2019.00439"
    },
    {
      "label": "Goforth 等人（2025），Learned magnetic map cues and two mechanisms of magnetoreception in turtles，Nature",
      "url": "https://doi.org/10.1038/s41586-024-08554-y"
    },
    {
      "label": "Kazazis 等人（2024），Extreme ultraviolet lithography，Nature Reviews Methods Primers",
      "url": "https://doi.org/10.1038/s43586-024-00361-z"
    },
    {
      "label": "IEA（2025），Batteries and Secure Energy Transitions & Global Storage Tracking",
      "url": "https://www.iea.org/reports/batteries-and-secure-energy-transitions"
    }
  ],
    next: "EP9 三重生命系統：人體、海洋與城市，為什麼要一起看？"
  },
  // ---------------------------------------------------------- EP9
  {
    no: 9, id: "u09", phase: 3, tier: "Tier 3｜系統思考與判斷",
    title: "三重生命系統：人體、海洋與城市的數位孿生",
    hook: "你的身體、地球的海洋和城市的管線，為什麼服從同一套物理？AI 能替地球做心電圖嗎？",
    goals: ["能算出人體靠蒸發散熱要多少水，並說明潮濕時為什麼散熱失效", "能用約 1.065 的升溫倍率（每 1 °C 約 6–7%）算出升溫幾度時飽和水蒸氣增加多少", "能說明數位孿生地球與傳統氣候模式的差別，以及它的能與不能"],
    tags: "耗散結構、熱調節、行星能量收支、海洋熱浪、數位孿生、DestinE",
    status: "planned", estDur: "約 15 分", segWord: "小節",
    sections: [
      { t: 0, title: "夜風裡的三重奇蹟" },
      { t: 110, title: "第一套系統：37 兆個細胞的邊界與熱調節" },
      { t: 220, title: "汗水、濕度與濕球溫度" },
      { t: 330, title: "第二套系統：卡門線內的藍色機器" },
      { t: 440, title: "三個回饋：冰、水氣與海洋熱浪" },
      { t: 550, title: "第三套系統：水、電、冷與光纖的城市" },
      { t: 660, title: "地球數位孿生與它的限制" }
    ],
    formula: R`P_{\text{heat}}=P_{\text{loss}},\qquad Q_{\text{evap}}=m\,L_v,\qquad \frac{e_s(T+\Delta T)}{e_s(T)}\approx1.065^{\Delta T}`,
    pre: [
      { q: "人體安靜坐著像一顆幾瓦的燈泡？汗水怎麼幫你散熱？", a: "安靜坐著約 80–100 瓦；汗水在皮膚蒸發，每公克水蒸發約帶走 2,400 焦耳的汽化潛熱，散熱效率遠高於單純的乾熱傳導。" },
      { q: "颱風剛走、相對濕度超過 95% 時，為什麼特別悶熱、也特別危險？", a: "空氣中水蒸氣已很多，汗蒸發慢得近乎停擺，熱排不出去。環境濕球溫度逼近人體散熱極限時，身體可能熱衰竭。" },
      { q: "「數位孿生地球」是把地球複製成電腦裡的一個模型嗎？", a: "不只是模型：它把公里級高解析度物理模擬、機器學習與即時觀測資料結合（資料同化），用來評估極端天氣與氣候調適政策；它仍受模型與資料限制。" }
    ],
    terms: [
      { zh: "耗散結構", en: "Dissipative structure", m: "", d: "必須持續吃進低熵能量、排出廢熱才能維持秩序的系統，例如細胞與生命。" },
      { zh: "汽化潛熱", en: "Latent heat of vaporization", m: R`L_v`, d: "每公克水蒸發約吸收 2,400 J，是汗水散熱的主角。" },
      { zh: "濕球溫度", en: "Wet-bulb temperature", m: "", d: "同時反映溫度與濕度的指標；長期高於約 31 °C 時，人體散熱可能出現困難。" },
      { zh: "冰雪反照率回饋", en: "Ice-albedo feedback", m: "", d: "海冰退縮露出深色海水，吸熱更多，使暖化加速。" },
      { zh: "海洋熱浪", en: "Marine heatwave", m: "", d: "海水異常暖的持續事件；Frölicher 等人（2018）顯示其日數在暖化下大幅增加。" },
      { zh: "數位孿生地球", en: "Digital Twin of Earth", m: "", d: "把高解析度模擬、機器學習與即時觀測結合的地球系統；歐盟 DestinE 在 2024 年 6 月啟動第一階段。" }
    ],
    practice: {
      intro: "用書稿的數字動手算。",
      items: [
        { q: "人體產熱約 100 W，若全靠汗水蒸發散熱，汽化潛熱取 2,400 J/g，每小時要蒸發多少克的水？", a: 150, tol: 1, hint: "100 W × 3,600 s = 360,000 J，再除以 2,400 J/g。", explain: "360,000 ÷ 2,400 = 150 g。高濕度下蒸發受阻，就算流再多汗，這 150 g 的散熱也做不到。" },
        { q: "空氣每升溫 1 °C，飽和水蒸氣量約增加 6.5%。升溫 3 °C，約增加百分之幾？（複利：1.065³）", a: 20.8, tol: 0.3, hint: "1.065³ − 1，再乘 100。", explain: "1.065³ ≈ 1.208，增加約 20.8%，所以暖化使颱風與豪雨的水氣燃料大幅增加。" },
        { q: "太陽到地球約 1.5 億公里，光速取 3×10⁵ km/s。太陽光到地球要幾分鐘？", a: 8.33, tol: 0.05, hint: "距離 ÷ 光速得秒，再除以 60。", explain: "1.5×10⁸ ÷ 3×10⁵ = 500 s ≈ 8.33 分鐘。我們看見的太陽，是 8 分多鐘前的樣子，也是地球一切能量的來源。" },
        { q: "WMO 指出 2024 年全球均溫比工業化前高 1.55 °C，但數十年長期平均約高 1.3 °C。單年超出長期平均多少 °C？", a: 0.25, tol: 0.01, hint: "1.55 − 1.3。", explain: "1.55 − 1.3 = 0.25 °C。這提醒我們：單一年份跨過 1.5 °C 門檻，不等於「長期暖化已達 1.5 °C」，但趨勢斜率仍然明確。" }
      ]
    },
    notes: [
      { h: "三套系統同一組物理", b: "<p>你的身體（約 37 兆個細胞，約 1–2 公尺）、藍色地球（直徑約 12,740 公里，被約 100 公里卡門線內的大氣與平均近 4 公里的海水包住）、城市（水、電、冷、光纖）看起來尺度差數百萬倍，卻共用 EP1–EP8 的物理：邊界、擴散、潛熱、對流、波與電磁。</p>" },
      { h: "身體是耗散結構", b: "<p>細胞膜厚度不到一張保鮮膜，靠分子極性劃出邊界；氧氣靠擴散只能走微米（EP4），所以需要血管與肺泡。安靜時像 80–100 瓦的燈泡，產熱靠汗水蒸發散出。核心體溫上升 4–5 °C，蛋白質就會變性；高濕度使蒸發停擺，所以要警戒濕球溫度。</p>" },
      { h: "行星的能量收支與三個回饋", b: R`<p>太陽表面約 5,500 °C，短波可見光穿過大氣，進入佔地表約 71% 的海洋；地球再以長波紅外線輻射回太空。三個回饋：冰雪反照率回饋；水氣正回饋（每升溫 1 °C，飽和水蒸氣約增 6–7%，約為 $1.065^{\Delta T}$）；海洋熱浪的非線性放大（Frölicher 等人，2018）。WMO（2025）：2024 年是 175 年器測史上最暖年（1.55 ± 0.13 °C），2015–2025 是最暖的 11 年；近二十年海洋暖化速率已達 1960–2005 年的兩倍以上。</p>` },
      { h: "城市是寄生的巨人", b: "<p>水靠重力與水壓差（EP2）送進大樓；110 V、60 Hz 的電靠電磁感應（EP8）；冷氣與冰箱靠相變潛熱搬熱（EP6），但依熱力學第二定律（EP4）必須把更多廢熱丟到室外；手機訊號最後靠海底光纖（EP5）連出台灣。</p>" },
      { h: "地球數位孿生", b: "<p>Bauer 等人（2021）提出歐洲 Destination Earth 的願景：公里級解析度加上物理模擬、機器學習與觀測資料同化。DestinE 在 2024 年 6 月 10 日於芬蘭 LUMI 超級電腦啟動第一階段，提供極端天氣與氣候調適兩套系統。傳統氣候模式的網格約 50–100 公里，數位孿生要縮到公里級；但它仍受模型與觀測資料限制，結果要附上不確定性。</p>" },
      { h: "回家試試看", b: "<p>用紫高麗菜葉泡熱水取汁（約 10 分鐘），分裝兩杯，一杯滴檸檬汁，一杯加少許小蘇打，觀察顏色變化。想想：海水 pH 只下降 0.1，氫離子濃度就增加約 26%，為什麼生物會有感？</p>" },
      { h: "一句話記住", b: "<p>身體、海洋、城市是三套靠持續輸入低熵能量維持秩序的系統；數位孿生是更清楚的鏡子，不是水晶球。</p>" }
    ],
    quiz: [
      { q: "每公克水蒸發約吸收多少熱？", o: ["約 24 J", "約 240 J", "約 2,400 J", "約 24,000 J"], a: 2, w: "汽化潛熱約 2,400 J/g，是汗水散熱的主力。" },
      { q: "高濕度環境危險的主要原因是？", o: ["空氣更重", "汗水蒸發慢，熱排不出去", "水蒸氣會使皮膚發熱", "高濕度時溫度一定很高"], a: 1, w: "水氣飽和時蒸發停擺，濕球溫度長期高於約 31 °C 時人體可能熱衰竭。" },
      { q: "空氣每升溫 1 °C，飽和水蒸氣量約增加多少？", o: ["約 0.7%", "約 6–7%", "約 27%", "約 70%"], a: 1, w: "約 6–7%，這是水氣正回饋的基礎。" },
      { q: "為什麼 DestinE 這類高解析度數位孿生需要 LUMI 這樣的超級電腦？", o: ["格點切得越細，計算量越大，而且算力本身也有能源與熱的代價", "因為超級電腦比較便宜", "因為完全不需要觀測資料", "因為只用來儲存影片"], a: 0, w: "高解析度模擬計算量龐大；DestinE 於 2024 年 6 月 10 日啟動第一階段，部署在芬蘭 LUMI 超級電腦。" },
      { q: "關於數位孿生地球，下列何者符合本集內容？", o: ["它能精確預言每一場颱風", "它結合高解析度模擬、機器學習與觀測資料，但仍有不確定性", "它不需要觀測資料", "它只用來畫地圖"], a: 1, w: "它是工具，不是水晶球；結果仍受模型與資料限制。" }
    ],
    refs: [
    {
      "label": "Bauer 等人（2021），A digital twin of Earth for the green transition，Nature Climate Change",
      "url": "https://doi.org/10.1038/s41558-021-00986-y"
    },
    {
      "label": "Frolicher 等人（2018），Marine heatwaves under global warming，Nature",
      "url": "https://doi.org/10.1038/s41586-018-0383-9"
    },
    {
      "label": "WMO（2025），State of the Global Climate 2024 / 2025 Updates",
      "url": "https://wmo.int/publication-series/state-of-global-climate"
    },
    {
      "label": "European Commission / ECMWF（2024），Destination Earth (DestinE) Initial Operational Launch (June 2024)",
      "url": "https://destine.ecmwf.int/"
    }
  ],
    next: "EP10 茶杯、藍色機器與 AI：怎麼在不確定的時代保持科學謙卑？"
  },
  // ---------------------------------------------------------- EP10
  {
    no: 10, id: "u10", phase: 3, tier: "Tier 3｜系統思考與判斷",
    title: "茶杯、藍色機器與 AI：科學謙卑與行動",
    hook: "AI 能預報天氣、設計晶體，我們還需要懂物理嗎？怎麼判斷一個預測值不值得信？",
    goals: ["能用守恆律、尺度適用、分布外推、不確定性揭露四道門檢驗一個 AI 預測", "能算出一個估計值的相對不確定度，並說明為什麼要把不確定性寫出來", "能設計一個從茶杯到海洋尺度的小觀察，並說出自己的行動清單"],
    tags: "科學機器學習、科學謙卑、不確定性、公海條約、公民科學、微實驗",
    status: "planned", estDur: "約 15 分", segWord: "小節",
    sections: [
      { t: 0, title: "不理解，就不會在乎" },
      { t: 110, title: "AI 是望遠鏡，不是水晶球" },
      { t: 220, title: "四道門：怎麼檢驗一個 AI 預測" },
      { t: 330, title: "海洋的熱慣性" },
      { t: 440, title: "公海條約：制度的轉折" },
      { t: 550, title: "公民科學與四個行動" },
      { t: 660, title: "回到陽台手心的那杯茶" }
    ],
    formula: R`\text{相對不確定度}=\frac{\delta x}{x},\qquad \Delta T=\frac{Q}{m\,c},\qquad \text{物理約束}\;+\;\text{資料}\Rightarrow\text{可信的外推}`,
    pre: [
      { q: "一個 AI 模型在過去十年資料上準確率很高，就能放心用來預測沒見過的極端情況嗎？", a: "不一定。若新情況超出訓練資料的範圍（分布外），純資料模型可能失效；加入守恆律等物理約束能改善外推能力。" },
      { q: "為什麼科學家會把「23 ± 8 ZJ」連同 ± 8 一起寫出來？", a: "因為 ± 8 就是這個估計的不確定度。誠實揭露不確定性，才能讓別人判斷這個數字能不能用、能用到什麼程度。" },
      { q: "我只是一般人，能為海洋與氣候做什麼？", a: "可以先做四件事：每週十分鐘無螢幕物理觀察、參與公民科學、把「海洋帳單」放進消費與能源選擇、對任何宣稱絕對確定的預言追問守恆律、尺度與不確定性。" }
    ],
    terms: [
      { zh: "科學機器學習", en: "Scientific machine learning, SciML", m: "", d: "把守恆律、對稱性與微分方程等物理知識編進學習架構的 AI，改善外推。" },
      { zh: "分布外推", en: "Out-of-distribution extrapolation", m: "", d: "模型遇到訓練資料中沒有出現過的條件時的表現，是純資料 AI 的主要弱點。" },
      { zh: "科學謙卑", en: "Scientific humility", m: "", d: "承認自己不知道的範圍，並用實證與不確定性揭露來行動的態度。" },
      { zh: "熱慣性", en: "Thermal inertia", m: "", d: "海洋質量大、比熱容大，使地球的升溫與降溫都很慢；今天的減排，效果要多年後才完整出現。" },
      { zh: "公海條約", en: "BBNJ Agreement", m: "", d: "聯合國公海條約，2026 年 1 月 17 日生效，首次建立具法律約束力的公海保護區與遺傳資源治理架構。" },
      { zh: "公民科學", en: "Citizen science", m: "", d: "一般人參與資料收集與觀察，例如淨灘登錄、潮間帶生物拍照上傳。" }
    ],
    practice: {
      intro: "用書稿、附錄與文獻的數字動手算。",
      items: [
        { q: "2025 年海洋上層 2,000 公尺熱含量增加約 23 ± 8 ZJ。相對不確定度是百分之幾？", a: 34.8, tol: 0.2, hint: "8 ÷ 23 × 100。", explain: "8 ÷ 23 ≈ 0.348，約 34.8%。這個數字提醒我們：23 ZJ 是一個範圍，不是一個精準點；誠實寫出 ± 8，是科學謙卑的一部分。" },
        { q: "公海條約在 2025 年 9 月 19 日跨過 60 國批准門檻，依約 120 天後生效。生效日是 2026 年 1 月幾日？", a: 17, tol: 0, hint: "9 月剩 11 天、10 月 31 天、11 月 30 天、12 月 31 天，加起來 103 天，再往後數。", explain: "9/19 起算 120 天：9 月 11 天、10 月 31 天、11 月 30 天、12 月 31 天共 103 天，再加 17 天，生效日是 2026 年 1 月 17 日。" },
        { q: "粗估：若把 23 ZJ 的熱平均分給全海洋（質量 1.37×10²¹ kg，比熱容 3,990 J/(kg·K)），平均升溫約多少毫度？（1 毫度 = 0.001 °C）", a: 4.21, tol: 0.05, hint: "ΔT = Q ÷ (m × c)，Q = 23×10²¹ J。", explain: "ΔT = 23×10²¹ ÷ (1.37×10²¹ × 3,990) ≈ 0.0042 °C ＝ 4.21 毫度。看起來很小，但這是一年的增量，也是熱慣性的證據：小溫差背後是巨量的能量。這只是全海洋平均的粗估，實際熱量集中在上層。" },
        { q: "附錄微實驗：漂浮的 20 g 冰塊融化後，杯中的水面體積變化是多少 cm³？（水密度 1 g/cm³）", a: 0, tol: 0.01, hint: "冰排開的水重 = 冰自身重量；融化後水的體積 = 20 cm³。", explain: "冰排開 20 g 的水，也就是 20 cm³；融成水也是 20 cm³，剛好填滿，水位變化為 0。這就是為什麼浮冰融化不直接推升海平面，而陸地冰蓋會。" }
      ]
    },
    notes: [
      { h: "你無法保護不理解的事物", b: "<p>海洋覆蓋地表 71%，平均深度將近 4 公里，吸收了多數多餘的熱，我們卻很少看它：全球海洋有逾九成體積終年在永夜裡。第一步是把茶杯的直覺接到海洋與行星，並在 AI 浪潮中保持自己的判斷。</p>" },
      { h: "AI 是望遠鏡，不是水晶球", b: "<p>學徒背了一萬次「水到 100 °C 冒泡」，卻沒見過「0.67 大氣壓」或「兩倍氣壓」的邊界條件，就會猜錯。Karniadakis 等人（2021）的物理資訊機器學習綜述指出：把守恆律、對稱性與微分方程編進架構，可以改善純資料模型在分布外的外推失效。EP1 的 NeuralGCM 就是例子。Rolnick 等人（2022）也提醒：AI 是增強工程與科學的工具，不能取代減碳政策。</p>" },
      { h: "四道門：檢驗一個 AI 預測", b: "<ol><li><b>守恆律檢驗</b>：能量、質量、動量有沒有守恆？</li><li><b>尺度適用性</b>：這個模型是在什麼尺度訓練的？</li><li><b>分布外推風險</b>：現在的情況在訓練資料裡出現過嗎？</li><li><b>不確定性揭露</b>：結果有沒有附上範圍與不確定度？</li></ol>" },
      { h: "海洋熱慣性與公海條約", b: "<p>海洋是一座總質量約 1.37×10²¹ kg 的熱飛輪：1971–2020 年多出的熱約 89% 進海洋，2025 年上層 2,000 公尺熱含量連續第九年創高，今天的減排要多年後效果才完整出現。2026 年 1 月 17 日生效的公海條約，首次建立具法律約束力的公海保護區與遺傳資源治理架構，首屆締約方大會預定 2027 年 1 月在紐約舉行。</p>" },
      { h: "公民科學與行動清單", b: "<ul><li><b>第一</b>：每週十分鐘無螢幕物理觀察（看沖茶的對流、車窗水滴、海邊湧浪與碎浪）。</li><li><b>第二</b>：參與在地公民科學，例如淨灘登錄、潮間帶生物拍照上傳。</li><li><b>第三</b>：把「海洋帳單」放進消費與能源選擇。</li><li><b>第四</b>：對宣稱「絕對確定」的預言，追問它遵守守恆律嗎、尺度適用嗎、有揭露不確定性嗎。</li></ul>" },
      { h: "回家試試看：十個微實驗", b: "<p>附錄收錄十個對應各集的安全微實驗：瓶中蛋、葡萄乾跳舞、咖啡漬環、冷熱泡茶、微波爐熱點、冰塊融化水位、茶葉悖論、磁鐵穿金屬管、紫高麗菜酸鹼，以及最後的尺度觀察日記。熱水、微波爐與強力磁鐵項目，請務必注意安全並由大人陪同。</p>" },
      { h: "一句話記住", b: "<p>理解才會在乎；AI 是望遠鏡，要用守恆律、尺度、分布外推與不確定性四道門檢驗；科學謙卑是一種可實踐的行動。</p>" }
    ],
    quiz: [
      { q: "物理資訊機器學習的目的是？", o: ["讓模型更大", "把物理先驗編進模型，改善分布外的外推", "取代所有實驗", "只用於影像辨識"], a: 1, w: "Karniadakis 等人（2021）：編入守恆律、對稱性與微分方程，改善純資料模型外推失效的問題。" },
      { q: "「23 ± 8 ZJ」中的 ± 8 代表什麼？", o: ["計算失誤", "估計的不確定度", "單位", "年份"], a: 1, w: "這是不確定性揭露的例子，讓使用者知道這個數字的可信範圍。" },
      { q: "某個 AI 模型只用 1980–2000 年的資料訓練，現在被拿來預報明年的極端高溫。依「四道門」，最該先警覺的是哪一道？", o: ["守恆律檢驗", "尺度適用性", "分布外推風險", "不確定性揭露"], a: 2, w: "現在的氣候比訓練期暖得多，屬於訓練資料沒出現過的情況，也就是分布外推風險；其他三道門也要查，但這個情境最直接踩到第三道門。" },
      { q: "你想親手驗證「漂浮冰塊融化後杯中水位會不會變」，下列哪個小觀察設計最合理？", o: ["杯中放水與冰塊，在杯外貼膠帶標記水位，融化後比對，並重複做幾次", "只憑感覺猜，不記錄", "用熱水讓冰塊瞬間融化，不標記水位", "改量水溫，不看水位"], a: 0, w: "好的小觀察要有可比對的標記並重複記錄；結果是水位不變（冰排開的水重等於自身重量），這也說明浮冰融化不直接推升海平面。" },
      { q: "Rolnick 等人（2022）對 AI 與氣候的定位是？", o: ["AI 能取代減碳政策", "AI 是增強工程與科學的工具，不取代減碳", "AI 對氣候毫無用處", "AI 不需要資料"], a: 1, w: "他們強調 AI 是工具，用於電力預測、氣候模擬、生態監測與材料設計等。" }
    ],
    refs: [
    {
      "label": "Karniadakis 等人（2021），Physics-informed machine learning，Nature Reviews Physics",
      "url": "https://doi.org/10.1038/s42254-021-00314-5"
    },
    {
      "label": "Rolnick 等人（2022），Tackling Climate Change with Machine Learning，ACM Computing Surveys",
      "url": "https://doi.org/10.1145/3485128"
    },
    {
      "label": "United Nations (DOALOS)（2026），Agreement under UNCLOS on the Conservation and Sustainable Use of Marine Biological Diversity of Areas beyond National Jurisdiction (BBNJ / High Seas Treaty)",
      "url": "https://www.un.org/bbnjagreement/"
    },
    {
      "label": "Pan 等人（2026），Ocean Heat Content Sets Another Record in 2025，Advances in Atmospheric Sciences",
      "url": "https://doi.org/10.1007/s00376-026-5876-0"
    }
  ],
    next: "系列完結：回到你自己的茶杯，選一個尺度，寫下一則一週觀察日記。"
  }
];
