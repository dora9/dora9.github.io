/* ==========================================================================
   DORASAN // HARMONY SPATIAL WORKSPACE 7.0 — Interactive Logic
   - 4-Space Bottom Dock Switcher (Home / Parallel Vision / Matrix / Notes)
   - Super Device Star-Ring Orbit launcher
   - Morphing SVG Hardware Silhouette Renderer by Form Factor
   - Camera Co-Engineering & Region Chronicle Shelf
   - Harmony Notes Split-Screen Blog & JSON Draft Composer
   ========================================================================== */

(() => {
  const BRAND_COLORS = {
    HUAWEI: "#cf0a2c",
    vivo: "#415fff",
    Xiaomi: "#ff6900",
    Apple: "#64748b",
    Samsung: "#1428a0",
    Sony: "#0f766e",
    HONOR: "#00b4d8",
    OPPO: "#059669",
    OnePlus: "#e11d48",
    ASUS: "#0284c7",
    SHARP: "#dc2626",
    Motorola: "#2563eb",
    FREETEL: "#ca8a04"
  };

  const FALLBACK_DEVICES = [
    { id: "samurai-rei", order: 1, rawName: "SAMURAI 麗", name: "SAMURAI 麗 (REI)", brand: "FREETEL", region: "日版", category: "スマホ", form: "phone-classic", optics: "", year: 2016, chip: "MediaTek Helio P10", display: "5.2インチ FHD IPS液晶", highlight: "フルメタルボディと独自UI「FREETEL UI」を備えた国産SIMフリー黎明期の象徴的1台。", note: "薄型アルミ筐体の質感と物理ホームボタン「FREETELボタン」が印象的なモデル。" },
    { id: "rog-phone-1", order: 2, rawName: "ROG Phone日版", name: "ROG Phone", brand: "ASUS", region: "日版", category: "スマホ", form: "phone-gaming", optics: "", year: 2018, chip: "Snapdragon 845 (2.96GHz 選別品)", display: "6.0インチ FHD+ 90Hz AMOLED", highlight: "超音波センサー「AirTriggers」や外付けAeroActive Coolerを備えた初代ゲーミングモンスター。", note: "側面USB-Cポートや攻めた背面デザインなど、ゲーミングスマホの礎を築いた初代機。" },
    { id: "iphone-11", order: 3, rawName: "iPhone 11日版", name: "iPhone 11", brand: "Apple", region: "日版", category: "スマホ", form: "phone-island", optics: "", year: 2019, chip: "Apple A13 Bionic", display: "6.1インチ Liquid Retina HD", highlight: "超広角＋広角デュアルカメラとナイトモードを初搭載したロングセラーiPhone。", note: "丸みのあるアルミフレームで握りやすく、日常使いの完成度が高かった世代。" },
    { id: "matepad-pro-108-2021", order: 4, rawName: "Huawei MatePad Pro 10.8 (2021)日版", name: "HUAWEI MatePad Pro 10.8 (2021)", brand: "HUAWEI", region: "日版", category: "タブレット", form: "tablet", optics: "", year: 2021, chip: "Snapdragon 870 / HarmonyOS 2", display: "10.8インチ WQXGA (2560×1600) IPS", highlight: "画面占有率90%の狭額縁ボディにHarman Kardonチューニングのクアッドスピーカーを搭載。", note: "日本でいち早くHarmonyOS 2の軽快なマルチウィンドウ体験に触れられたタブレット。" },
    { id: "vivo-x70-pro-plus", order: 5, rawName: "vivo X70 Pro+中国版", name: "vivo X70 Pro+", brand: "vivo", region: "中国版", category: "スマホ", form: "phone-visor", optics: "ZEISS", year: 2021, chip: "Snapdragon 888+ + vivo V1 ISP", display: "6.78インチ WQHD+ 120Hz E5 LTPO AMOLED", highlight: "ZEISS T*コーティング・ジンバル超広角・全4眼OIS・独自V1チップを搭載した名作カメラ機。", note: "セラミック窓（Ceramic Cloud Window）の背面デザインと夜景描写力で中華ハイエンド沼の象徴に。" },
    { id: "oneplus-11", order: 6, rawName: "OnePlus 11中国版", name: "OnePlus 11", brand: "OnePlus", region: "中国版", category: "スマホ", form: "phone-ring", optics: "Hasselblad", year: 2023, chip: "Snapdragon 8 Gen 2", display: "6.7インチ WQHD+ 120Hz LTPO 3.0 AMOLED", highlight: "第3世代Hasselbladカメラとアラートスライダー、大型バイブモーターを備えた王道フラッグシップ。", note: "円形ステンレスカメラモジュールと軽快な動作感、触覚フィードバックの心地よさが光る1台。" },
    { id: "xiaomi-14-pro", order: 7, rawName: "Xiaomi 14 Pro中国版", name: "Xiaomi 14 Pro", brand: "Xiaomi", region: "中国版", category: "スマホ", form: "phone-island", optics: "Leica", year: 2023, chip: "Snapdragon 8 Gen 3 / HyperOS", display: "6.73インチ 2K 120Hz 全等深マイクロクアッドカーブ OLED", highlight: "Leica Summiluxレンズ＋1024段階の無段階可変絞り（f/1.42–f/4.0）と龍晶ガラスを採用。", note: "フラットとエッジの良いとこ取りをした四辺マイクロカーブ画面の手触りが絶妙。" },
    { id: "iphone-15", order: 8, rawName: "iPhone 15日版", name: "iPhone 15", brand: "Apple", region: "日版", category: "スマホ", form: "phone-island", optics: "", year: 2023, chip: "Apple A16 Bionic", display: "6.1インチ Super Retina XDR OLED", highlight: "USB-C端子・Dynamic Island・48MPメインカメラ・カラーインフューズド背面ガラスを採用。", note: "約171gの軽さとマットな背面ガラスのさらりとした質感が魅力のスタンダード機。" },
    { id: "redmi-12", order: 9, rawName: "Xiaomi Redmi 12日版", name: "Redmi 12 5G", brand: "Xiaomi", region: "日版", category: "スマホ", form: "phone-classic", optics: "", year: 2023, chip: "Snapdragon 4 Gen 2", display: "6.8インチ FHD+ 90Hz ディスプレイ", highlight: "エントリー価格帯ながら背面ガラス仕上げとおサイフケータイ・90Hz大画面を実現。", note: "価格からは想像できない背面ガラスのクリーンな見た目で話題になった日本向け定番機。" },
    { id: "honor-200-pro", order: 10, rawName: "Honor 200 Pro中国版", name: "HONOR 200 Pro", brand: "HONOR", region: "中国版", category: "スマホ", form: "phone-classic", optics: "Studio Harcourt", year: 2024, chip: "Snapdragon 8s Gen 3", display: "6.78インチ 1.5K 120Hz クアッドカーブ OLED", highlight: "パリの名門写真館「Studio Harcourt」共同開発のAI光影ポートレートエンジンを搭載。", note: "アルクール・クラシックのモノクロ／カラーポートレート表現とMagicOSの滑らかさが個性的。" },
    { id: "galaxy-s25-ultra", order: 11, rawName: "Samsung Galaxy S25 Ultra韓版", name: "Samsung Galaxy S25 Ultra", brand: "Samsung", region: "韓版", category: "スマホ", form: "phone-classic", optics: "", year: 2025, chip: "Snapdragon 8 Elite for Galaxy", display: "6.9インチ QHD+ Dynamic AMOLED 2X (反射防止Corning Gorilla Armor 2)", highlight: "角を丸めた軽量チタンフレームにSペン・200MPメイン＋50MP超広角＋デュアル望遠を凝縮。", note: "画面の低反射コーティングとOne UIの完成度、韓国版ならではのシャッター仕様も快適。" },
    { id: "vivo-pad3", order: 12, rawName: "vivo Pad3", name: "vivo Pad3", brand: "vivo", region: "中国版", category: "タブレット", form: "tablet", optics: "", year: 2024, chip: "Snapdragon 8s Gen 3 / OriginOS HD", display: "12.1インチ 2.8K 144Hz (7:5 アスペクト比) LCD", highlight: "紙の書籍に近い7:5比率の高精細144Hz大画面と10,000mAhバッテリー、6スピーカーを搭載。", note: "OriginOSの滑らかなアニメーションが大画面タブレットでも健在で、ブラウジングに最適。" },
    { id: "aquos-r6", order: 13, rawName: "AQUOS R6日版", name: "AQUOS R6", brand: "SHARP", region: "日版", category: "スマホ", form: "phone-ring", optics: "Leica", year: 2021, chip: "Snapdragon 888", display: "6.6インチ WUXGA+ 1–240Hz Pro IGZO OLED", highlight: "Leica監修ズミクロンレンズ＆1インチ大型センサーを単眼で搭載した挑戦的カメラフォン。", note: "1インチセンサー単眼という潔い設計と大型3D超音波指紋センサー「Qualcomm 3D Sonic Max」が唯一無二。" },
    { id: "moto-g52j", order: 14, rawName: "motorola moto g52j日版", name: "motorola moto g52j 5G", brand: "Motorola", region: "日版", category: "スマホ", form: "phone-classic", optics: "", year: 2022, chip: "Snapdragon 695 5G", display: "6.8インチ FHD+ 120Hz IPS液晶", highlight: "モトローラ初の日本専売設計モデルとしてIP68防水防塵とおサイフケータイにフル対応。", note: "ピュアAndroidに近いスッキリしたUIとモトローラ独自のジェスチャー操作が使いやすい1台。" },
    { id: "huawei-p40-pro", order: 15, rawName: "Huawei P40 Pro中国版", name: "HUAWEI P40 Pro", brand: "HUAWEI", region: "中国版", category: "スマホ", form: "phone-island", optics: "Leica", year: 2020, chip: "Kirin 990 5G", display: "6.58インチ 90Hz クアッドカーブ Overflow OLED", highlight: "水面が盛り上がったような四辺曲面ディスプレイと1/1.28型RYYBセンサーLeicaカメラを搭載。", note: "手の中で溶けるようなOverflowガラスの造形美と暗所撮影性能が時代を先取りしていた名機。" },
    { id: "xperia-10-ii", order: 16, rawName: "Sony Xperia 10 II日版", name: "Sony Xperia 10 II", brand: "Sony", region: "日版", category: "スマホ", form: "phone-classic", optics: "", year: 2020, chip: "Snapdragon 665", display: "6.0インチ FHD+ 21:9 有機ELディスプレイ", highlight: "21:9ワイド有機ELと超広角・広角・望遠の3眼カメラを約151gの軽量防水ボディに凝縮。", note: "横幅69mmのスリムさと151gの圧倒的な軽さで、片手操作の快適さが際立っていたXperia。" },
    { id: "huawei-mate-40-pro", order: 17, rawName: "Huawei Mate 40 Pro中国版", name: "HUAWEI Mate 40 Pro", brand: "HUAWEI", region: "中国版", category: "スマホ", form: "phone-starring", optics: "Leica", year: 2020, chip: "Kirin 9000 5G", display: "6.76インチ 90Hz 88°ホライゾンディスプレイ OLED", highlight: "5nm世代Kirin 9000と象徴的な「Space Ring（星環）」カメラデザインを採用した伝説的Mate。", note: "後のHarmonyOSデザインにも通じるシンメトリーな星環リングと圧倒的なビルドクオリティの傑作。" },
    { id: "huawei-mate-70-air", order: 18, rawName: "Huawei Mate 70 Air中国版", name: "HUAWEI Mate 70 Air", brand: "HUAWEI", region: "中国版", category: "スマホ", form: "phone-starring", optics: "XMAGE", year: 2025, chip: "Kirin 9020 / HarmonyOS", display: "7.0インチ 120Hz 大画面 OLED", highlight: "厚さわずか6.6mmの超薄型ボディに7インチ大画面と6,500mAhシリコンカーボンバッテリーを両立。", note: "7インチ級の迫力と6.6mmの薄さ、さらに大容量電池まで詰め込んだHUAWEIの実装技術が光る1台。" },
    { id: "freebuds-pro-4", order: 19, rawName: "Huawei FreeBuds Pro 4日版", name: "HUAWEI FreeBuds Pro 4", brand: "HUAWEI", region: "日版", category: "オーディオ", form: "audio", optics: "", year: 2025, chip: "Kirin A2 / HUAWEI SOUND", display: "デュアルドライバー (11mmダイナミック＋平面振動板)", highlight: "「HUAWEI SOUND」ブランドを初冠したフラッグシップTWS。騒音下でもクリアなAI通話ノイキャンを搭載。", note: "弦楽器のモチーフをあしらったセラミック調デザインと、繊細な高域表現が魅力のイヤホン。" },
    { id: "galaxy-z-flip4", order: 20, rawName: "Samsung Galaxy Z Flip4日版", name: "Samsung Galaxy Z Flip4", brand: "Samsung", region: "日版", category: "折りたたみ", form: "fold-flip", optics: "", year: 2022, chip: "Snapdragon 8+ Gen 1", display: "6.7インチ FHD+ 120Hz Dynamic AMOLED 2X + 1.9インチカバー画面", highlight: "折りたたむと手のひらに収まる縦折りクラムシェル。角度を自在に保てるフレックスモード対応。", note: "ポケットにすっと収まるサイズ感と、机に置いてそのまま撮れる縦折りならではの体験が新鮮。" },
    { id: "vivo-x-fold5", order: 21, rawName: "vivo X Fold5中国版", name: "vivo X Fold5", brand: "vivo", region: "中国版", category: "折りたたみ", form: "fold-book", optics: "ZEISS", year: 2025, chip: "Snapdragon 8 Gen 3", display: "8.03インチ 120Hz LTPO 内側画面 + 6.53インチ 外側画面", highlight: "約217g・展開時4.3mmの超薄型軽量筐体に6,000mAh BlueVoltバッテリーとZEISSトリプルカメラを搭載。", note: "ストレート機のハイエンドと変わらない重さで横折り大画面とZEISS望遠を持ち歩ける快適さ。" },
    { id: "iphone-16", order: 22, rawName: "iPhone 16日版", name: "iPhone 16", brand: "Apple", region: "日版", category: "スマホ", form: "phone-classic", optics: "", year: 2024, chip: "Apple A18", display: "6.1インチ Super Retina XDR OLED", highlight: "A18チップに加え、アクションボタンと感圧・スライド対応「カメラコントロール」を新搭載。", note: "空間写真・ビデオ撮影に対応した縦並びカメラデザインと軽快なパフォーマンスが好バランス。" },
    { id: "xperia-5-iv", order: 23, rawName: "Sony Xperia 5 IV日版", name: "Sony Xperia 5 IV", brand: "Sony", region: "日版", category: "スマホ", form: "phone-classic", optics: "ZEISS", year: 2022, chip: "Snapdragon 8 Gen 1", display: "6.1インチ FHD+ 120Hz 21:9 HDR 有機EL", highlight: "横幅67mmのコンパクト筐体に5,000mAh電池・ワイヤレス充電・全画角リアルタイム瞳AFを搭載。", note: "フラットなマットガラス筐体と物理シャッターボタン、イヤホンジャックまで揃った凝縮Xperia。" },
    { id: "huawei-mate-80-pro", order: 24, rawName: "Huawei Mate 80 Pro 中国版", name: "HUAWEI Mate 80 Pro", brand: "HUAWEI", region: "中国版", category: "スマホ", form: "phone-starring", optics: "XMAGE", year: 2025, chip: "Kirin 9030 / HarmonyOS 7 対応", display: "超高輝度 2層LTPO OLED / 第2世代 Kunlun Glass", highlight: "第2世代紅楓（Maple Leaf）原色イメージング・可変絞りRYYBカメラ・NearLink対応の純正鴻蒙フラッグシップ。", note: "HarmonyOS 7の沉浸光感UIとNearLink連携をフルに味わえる、現在の鴻蒙エコシステムの中核モデル。" },
    { id: "freebuds-pro-5", order: 25, rawName: "Huawei FreeBuds Pro 5日版", name: "HUAWEI FreeBuds Pro 5", brand: "HUAWEI", region: "日版", category: "オーディオ", form: "audio", optics: "", year: 2026, chip: "NearLink Audio (星閃オーディオ) 対応チップ", display: "次世代デュアルドライバー＋ルームオーディオ機能", highlight: "次世代近距離無線「NearLink Audio（星閃）」によるロスレス・超低遅延伝送に対応した最新TWS。", note: "Mate 80シリーズとのNearLink接続による圧倒的な音の密度と空間オーディオ進化を体感できる1台。" },
    { id: "xiaomi-17-ultra", order: 26, rawName: "Xiaomi 17 Ultra日版", name: "Xiaomi 17 Ultra", brand: "Xiaomi", region: "日版", category: "スマホ", form: "phone-ring", optics: "Leica", year: 2026, chip: "Snapdragon 8 Elite Gen 5", display: "6.9インチ 2K 120Hz 超高輝度 LTPO AMOLED", highlight: "Leica 1インチLOFIC超高ダイナミックメイン＋2億画素 75–100mm 可変式連続光学ズーム望遠を搭載。", note: "75〜100mmを光学的に連続ズームできる2億画素ライカ望遠がスマホカメラの常識を塗り替えた1台。" },
    { id: "oppo-find-x9", order: 27, rawName: "Oppo Find X9日版", name: "OPPO Find X9", brand: "OPPO", region: "日版", category: "スマホ", form: "phone-ring", optics: "Hasselblad", year: 2025, chip: "MediaTek Dimensity 9500 / ColorOS", display: "120Hz 高輝度フラット AMOLED", highlight: "Hasselbladマスターカメラシステムと驚異の7,025mAh大容量バッテリー、IP68/IP69防水防塵を凝縮。", note: "コンパクトで扱いやすいサイズ感に7,000mAh超のスタミナとハッセルブラッドの色味を両立。" },
    { id: "vivo-x-fold6", order: 28, rawName: "vivo X Fold6中国版", name: "vivo X Fold6", brand: "vivo", region: "中国版", category: "折りたたみ", form: "fold-book", optics: "ZEISS", year: 2026, chip: "次世代 Snapdragon 8 フラッグシップ / OriginOS", display: "大画面 LTPO 内側折りたたみ AMOLED + 高精細カバー画面", highlight: "折りたたみながら2億画素ZEISSカメラを搭載し、200mm外付けテレコンバーター装着にも対応。", note: "「折りたたみはカメラが妥協点」という定説を覆す2億画素＋テレコン対応の最新フォルダブル。" }
  ];

  const FALLBACK_POSTS = [
    {
      slug: "welcome-harmony-log",
      title: "備忘録を開設しました（ブログ準備中）",
      date: "2026-12-26",
      category: "お知らせ",
      status: "sample",
      readTime: "2 min",
      excerpt: "HarmonyOS 7の「スーパーデバイス星環」と「平行視界（2画面見開き）」をベースにした個人サイトを作りました。",
      body: [
        "どらさんの個人プロフィール＆ガジェットアーカイブへようこそ！",
        "よくある縦スクロール型のテンプレートではなく、HarmonyOS 7のタブレットや折りたたみ端末でおなじみの「スーパーデバイス星環」「平行視界（左右2ペイン見開き）」「下部Dock切り替え」を取り入れた独自設計にしています。",
        "### 今後の記事について",
        "今後、触ってきた機種の振り返りやHarmonyOS 7・NearLinkオーディオの雑記などを `data/posts.json` に少しずつ書き足していく予定です。右上の「＋ 新規メモ試作・JSON出力」から、ブラウザ上で記事プレビューとJSON作成も試せます。"
      ]
    }
  ];

  const state = {
    space: "home",
    devices: FALLBACK_DEVICES,
    posts: FALLBACK_POSTS,
    pvCat: "all",
    pvReg: "all",
    pvBrand: "all",
    pvQuery: "",
    pvFiltered: [],
    selectedDeviceId: "huawei-mate-80-pro",
    matrixLens: "all",
    selectedNoteIdx: 0,
    isComposingNote: false,
    theme: "light",
    mood: "starry"
  };

  const root = document.documentElement;

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("hosToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2300);
  }

  // Theme & Mood
  function initTheme() {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    state.theme = prefersDark ? "dark" : "light";
    try {
      const saved = JSON.parse(localStorage.getItem("dorasan_spatial_v2") || "{}");
      if (saved.theme) state.theme = saved.theme;
      if (saved.mood) state.mood = saved.mood;
    } catch (_) {}
    applyAppearance();
  }

  function applyAppearance() {
    root.setAttribute("data-theme", state.theme);
    root.setAttribute("data-mood", state.mood);
    const icon = document.getElementById("themeToggleIcon");
    const txt = document.getElementById("themeToggleText");
    if (icon && txt) {
      icon.textContent = state.theme === "dark" ? "☀" : "☾";
      txt.textContent = state.theme === "dark" ? "ライト" : "ダーク";
    }
    document.querySelectorAll("[data-set-mood]").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-set-mood") === state.mood);
    });
    try {
      localStorage.setItem("dorasan_spatial_v2", JSON.stringify({ theme: state.theme, mood: state.mood }));
    } catch (_) {}
  }

  // Clock
  function tickClock() {
    const el = document.getElementById("statusClock");
    if (!el) return;
    const d = new Date();
    el.textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  // Point-Light tracking on .hos-window
  function bindPointLight() {
    let raf = null;
    document.addEventListener("pointermove", (e) => {
      const win = e.target.closest(".hos-window");
      if (!win || raf) return;
      raf = requestAnimationFrame(() => {
        const r = win.getBoundingClientRect();
        win.style.setProperty("--px", `${(e.clientX - r.left).toFixed(1)}px`);
        win.style.setProperty("--py", `${(e.clientY - r.top).toFixed(1)}px`);
        raf = null;
      });
    }, { passive: true });
  }

  // Switch Dock Workspace
  function switchSpace(space, opts = {}) {
    state.space = space;
    document.querySelectorAll(".workspace-view").forEach((v) => {
      v.classList.toggle("is-active", v.id === `view-${space}`);
    });
    document.querySelectorAll(".dock-item").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-dock") === space);
    });
    if (!opts.skipScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // Dynamic Morphing SVG Hardware Silhouette by Form Factor
  function renderHardwareSvg(d) {
    const accent = BRAND_COLORS[d.brand] || "var(--accent)";
    switch (d.form) {
      case "phone-starring":
        // HUAWEI Mate Star-Ring (星環) Iconic Back Silhouette
        return `
          <svg viewBox="0 0 120 160" fill="none">
            <rect x="24" y="8" width="72" height="144" rx="14" stroke="currentColor" stroke-width="2.6" fill="currentColor" fill-opacity="0.04"/>
            <circle cx="60" cy="54" r="23" stroke="${accent}" stroke-width="3.2"/>
            <circle cx="60" cy="54" r="13" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.55"/>
            <circle cx="52" cy="46" r="3.2" fill="currentColor" fill-opacity="0.7"/>
            <circle cx="68" cy="46" r="3.2" fill="currentColor" fill-opacity="0.7"/>
            <circle cx="52" cy="62" r="3.2" fill="currentColor" fill-opacity="0.7"/>
            <circle cx="68" cy="62" r="3.2" fill="currentColor" fill-opacity="0.7"/>
            <rect x="52" y="132" width="16" height="2.4" rx="1.2" fill="${accent}"/>
          </svg>`;
      case "fold-book":
        // Unfolded Book-Style Dual-Screen Foldable (vivo X Fold5 / Fold6)
        return `
          <svg viewBox="0 0 140 160" fill="none">
            <rect x="12" y="18" width="116" height="124" rx="12" stroke="currentColor" stroke-width="2.6" fill="currentColor" fill-opacity="0.04"/>
            <line x1="70" y1="20" x2="70" y2="140" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3" stroke-opacity="0.45"/>
            <circle cx="99" cy="54" r="18" stroke="${accent}" stroke-width="2.8"/>
            <circle cx="99" cy="54" r="6" fill="${accent}" fill-opacity="0.35"/>
            <rect x="24" y="34" width="34" height="4" rx="2" fill="currentColor" fill-opacity="0.35"/>
            <rect x="24" y="44" width="24" height="4" rx="2" fill="currentColor" fill-opacity="0.22"/>
          </svg>`;
      case "fold-flip":
        // Clamshell Vertical Flip Foldable (Galaxy Z Flip4)
        return `
          <svg viewBox="0 0 120 160" fill="none">
            <rect x="26" y="8" width="68" height="144" rx="14" stroke="currentColor" stroke-width="2.6" fill="currentColor" fill-opacity="0.04"/>
            <line x1="27" y1="80" x2="93" y2="80" stroke="${accent}" stroke-width="2" stroke-dasharray="4 3"/>
            <rect x="52" y="22" width="32" height="24" rx="6" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="1.8"/>
            <circle cx="39" cy="27" r="4.2" stroke="currentColor" stroke-width="2"/>
            <circle cx="39" cy="39" r="4.2" stroke="currentColor" stroke-width="2"/>
          </svg>`;
      case "tablet":
        // Bezelless Landscape Harmony Tablet (MatePad Pro / vivo Pad3)
        return `
          <svg viewBox="0 0 150 140" fill="none">
            <rect x="10" y="22" width="130" height="96" rx="11" stroke="currentColor" stroke-width="2.6" fill="currentColor" fill-opacity="0.04"/>
            <rect x="17" y="29" width="116" height="82" rx="6" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.3"/>
            <rect x="48" y="14" width="54" height="4" rx="2" fill="${accent}"/>
            <circle cx="75" cy="103" r="2" fill="${accent}"/>
          </svg>`;
      case "audio":
        // Pebble TWS Charging Case + NearLink Acoustic Waves (FreeBuds Pro 4 / 5)
        return `
          <svg viewBox="0 0 130 150" fill="none">
            <rect x="26" y="40" width="78" height="88" rx="36" stroke="currentColor" stroke-width="2.6" fill="currentColor" fill-opacity="0.04"/>
            <line x1="28" y1="74" x2="102" y2="74" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.45"/>
            <rect x="52" y="84" width="26" height="10" rx="5" stroke="${accent}" stroke-width="2"/>
            <path d="M44 26a30 30 0 0 1 42 0" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M52 33a18 18 0 0 1 26 0" stroke="${accent}" stroke-width="2.2" stroke-linecap="round" stroke-opacity="0.65"/>
          </svg>`;
      case "phone-ring":
        // Large Circular Camera Ring Flagship (Xiaomi 17 Ultra / OPPO Find X9 / OnePlus 11 / AQUOS R6)
        return `
          <svg viewBox="0 0 120 160" fill="none">
            <rect x="24" y="8" width="72" height="144" rx="14" stroke="currentColor" stroke-width="2.6" fill="currentColor" fill-opacity="0.04"/>
            <circle cx="60" cy="52" r="24" stroke="${accent}" stroke-width="3" fill="${accent}" fill-opacity="0.08"/>
            <circle cx="60" cy="52" r="10" stroke="currentColor" stroke-width="2"/>
            <circle cx="71" cy="41" r="3" fill="${accent}"/>
          </svg>`;
      case "phone-visor":
        // Ceramic Cloud Window Visor (vivo X70 Pro+)
        return `
          <svg viewBox="0 0 120 160" fill="none">
            <rect x="24" y="8" width="72" height="144" rx="14" stroke="currentColor" stroke-width="2.6" fill="currentColor" fill-opacity="0.04"/>
            <rect x="31" y="18" width="58" height="46" rx="9" stroke="${accent}" stroke-width="2.4" fill="${accent}" fill-opacity="0.09"/>
            <circle cx="44" cy="31" r="5" stroke="currentColor" stroke-width="1.8"/>
            <circle cx="44" cy="48" r="5" stroke="currentColor" stroke-width="1.8"/>
            <rect x="68" y="26" width="12" height="6" rx="2" fill="${accent}"/>
          </svg>`;
      case "phone-gaming":
        // ROG Angular Gaming Phone Back
        return `
          <svg viewBox="0 0 120 160" fill="none">
            <rect x="24" y="8" width="72" height="144" rx="11" stroke="currentColor" stroke-width="2.6" fill="currentColor" fill-opacity="0.04"/>
            <path d="M34 32 L54 22 L86 44 L86 96 L42 126" stroke="${accent}" stroke-width="2.2" stroke-opacity="0.8"/>
            <polygon points="56,68 70,62 66,78" fill="${accent}"/>
          </svg>`;
      case "phone-island":
        // Corner Rounded Camera Island (iPhone 11 / 15 / Xiaomi 14 Pro / P40 Pro)
        return `
          <svg viewBox="0 0 120 160" fill="none">
            <rect x="24" y="8" width="72" height="144" rx="15" stroke="currentColor" stroke-width="2.6" fill="currentColor" fill-opacity="0.04"/>
            <rect x="32" y="17" width="30" height="34" rx="9" stroke="${accent}" stroke-width="2.4" fill="${accent}" fill-opacity="0.08"/>
            <circle cx="41" cy="27" r="4.2" stroke="currentColor" stroke-width="1.8"/>
            <circle cx="41" cy="41" r="4.2" stroke="currentColor" stroke-width="1.8"/>
            <circle cx="53" cy="34" r="3.6" fill="${accent}" fill-opacity="0.6"/>
          </svg>`;
      default:
        // Clean Vertical Lens Array (Galaxy S25 Ultra / Xperia / SAMURAI 麗 / iPhone 16)
        return `
          <svg viewBox="0 0 120 160" fill="none">
            <rect x="24" y="8" width="72" height="144" rx="13" stroke="currentColor" stroke-width="2.6" fill="currentColor" fill-opacity="0.04"/>
            <circle cx="40" cy="26" r="5" stroke="${accent}" stroke-width="2.4"/>
            <circle cx="40" cy="41" r="5" stroke="${accent}" stroke-width="2.4"/>
            <circle cx="40" cy="56" r="5" stroke="currentColor" stroke-width="2" stroke-opacity="0.6"/>
          </svg>`;
    }
  }

  // Parallel Vision Filtering & Rendering
  function renderParallelVision() {
    const q = state.pvQuery.trim().toLowerCase();
    const list = state.devices.filter((d) => {
      if (state.pvCat !== "all" && d.category !== state.pvCat) return false;
      if (state.pvReg === "overseas") {
        if (d.region !== "中国版" && d.region !== "韓版") return false;
      } else if (state.pvReg !== "all" && d.region !== state.pvReg) {
        return false;
      }
      if (state.pvBrand !== "all" && d.brand !== state.pvBrand) return false;
      if (q) {
        const hay = `${d.name} ${d.rawName} ${d.brand} ${d.region} ${d.category} ${d.optics} ${d.chip} ${d.highlight} ${d.note} ${d.year}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    state.pvFiltered = list;

    const badge = document.getElementById("pvCountBadge");
    if (badge) badge.textContent = `${list.length} / ${state.devices.length}台`;

    const brandRow = document.getElementById("pvActiveBrandRow");
    const brandTxt = document.getElementById("pvActiveBrandText");
    if (brandRow && brandTxt) {
      if (state.pvBrand !== "all") {
        brandRow.style.display = "flex";
        brandTxt.textContent = `メーカー絞り込み: ${state.pvBrand}`;
      } else {
        brandRow.style.display = "none";
      }
    }

    const listEl = document.getElementById("pvDeviceList");
    if (!listEl) return;

    if (!list.length) {
      listEl.innerHTML = `<div style="padding:28px 14px;text-align:center;color:var(--ink-3);font-size:13px;">一致する端末がありません</div>`;
      document.getElementById("pvDetailContent").innerHTML = `<div style="padding:40px;text-align:center;color:var(--ink-3);">左の条件を変更してください</div>`;
      document.getElementById("pvIndexIndicator").textContent = "0 / 0";
      return;
    }

    if (!list.some((d) => d.id === state.selectedDeviceId)) {
      state.selectedDeviceId = list[0].id;
    }

    listEl.innerHTML = list.map((d) => {
      const color = BRAND_COLORS[d.brand] || "#0a59f7";
      const active = d.id === state.selectedDeviceId;
      const imgSrc = d.image || `./images/devices/${d.id}.webp`;
      return `
        <button type="button" class="pv-item ${active ? "is-selected" : ""}" data-select-id="${esc(d.id)}" role="option" aria-selected="${active}">
          <div class="pv-item-left">
            <img class="pv-item-thumb" src="${esc(imgSrc)}" alt="" loading="lazy" />
            <div class="pv-item-main">
              <div class="pv-item-brand">
                <span style="width:7px;height:7px;border-radius:50%;background:${color};display:inline-block;"></span>
                <span>${esc(d.brand)} ・ ${d.year}</span>
                ${d.optics ? `<span style="color:var(--accent-strong);">・${esc(d.optics)}</span>` : ""}
              </div>
              <div class="pv-item-name">${esc(d.name)}</div>
            </div>
          </div>
          <span class="region-tag" data-reg="${esc(d.region)}">${esc(d.region)}</span>
        </button>
      `;
    }).join("");

    renderParallelDetail();
  }

  function renderParallelDetail() {
    const list = state.pvFiltered;
    const idx = list.findIndex((d) => d.id === state.selectedDeviceId);
    if (idx === -1) return;
    const d = list[idx];
    const imgSrc = d.image || `./images/devices/${d.id}.webp`;

    document.getElementById("pvIndexIndicator").textContent = `${idx + 1} / ${list.length}`;

    document.getElementById("pvDetailContent").innerHTML = `
      <div class="detail-stage-top">
        <div class="silhouette-pod" data-zoom-src="${esc(imgSrc)}" data-zoom-alt="${esc(d.name)}" title="タップで実機写真を拡大">
          <img class="device-real-photo" src="${esc(imgSrc)}" alt="${esc(d.name)}" />
        </div>
        <div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:7px;">
            <span class="region-tag" data-reg="${esc(d.region)}">${esc(d.region)}</span>
            <span class="nearlink-badge">${esc(d.category)}</span>
            ${d.optics ? `<span class="optics-pill">◎ ${esc(d.optics)} Optics</span>` : ""}
          </div>
          <h2 class="detail-title">${esc(d.name)}</h2>
          <p class="detail-rawname">リスト表記：${esc(d.rawName)}</p>
          <p class="detail-highlight">${esc(d.highlight)}</p>
        </div>
      </div>

      <div class="detail-specs-grid" style="margin-top:20px;">
        <div class="spec-box">
          <div class="spec-box-k">メーカー / 世代</div>
          <div class="spec-box-v">${esc(d.brand)}（${d.year}年）</div>
        </div>
        <div class="spec-box">
          <div class="spec-box-k">チップセット / 基盤</div>
          <div class="spec-box-v">${esc(d.chip)}</div>
        </div>
        <div class="spec-box" style="grid-column:1 / -1;">
          <div class="spec-box-k">ディスプレイ / ドライバー構成</div>
          <div class="spec-box-v">${esc(d.display)}</div>
        </div>
      </div>

      <div class="dorasan-memo" style="margin-top:14px;">
        <strong style="color:var(--ink-1);">メモ：</strong> ${esc(d.note)}
      </div>
    `;

    // Graceful fallback to SVG silhouette if a future device lacks an image file
    const pod = document.querySelector("#pvDetailContent .silhouette-pod");
    const imgEl = pod?.querySelector("img.device-real-photo");
    if (imgEl) {
      imgEl.addEventListener("error", () => {
        pod.removeAttribute("data-zoom-src");
        pod.innerHTML = renderHardwareSvg(d);
      }, { once: true });
    }
  }

  // Space 3: Year × Camera Optics Shelf Matrix
  function renderMatrixShelf() {
    const years = [...new Set(state.devices.map((d) => d.year))].sort((a, b) => b - a);
    const lens = state.matrixLens;

    const matchesLens = (d) => {
      if (lens === "all") return true;
      if (lens.startsWith("optics:")) return d.optics === lens.slice(7);
      if (lens.startsWith("region:")) return d.region === lens.slice(7);
      return true;
    };

    const container = document.getElementById("matrixShelfContainer");
    if (!container) return;

    container.innerHTML = years.map((yr) => {
      const items = state.devices.filter((d) => d.year === yr);
      const badges = items.map((d) => {
        const hit = matchesLens(d);
        const cls = lens === "all" ? "" : (hit ? "is-lit" : "is-dimmed");
        const imgSrc = d.image || `./images/devices/${d.id}.webp`;
        return `
          <button type="button" class="hw-badge ${cls}" data-matrix-open="${esc(d.id)}">
            <img class="hw-mini-thumb" src="${esc(imgSrc)}" alt="" loading="lazy" />
            <span>${esc(d.name)}</span>
            <span class="region-tag" data-reg="${esc(d.region)}">${esc(d.region)}</span>
            ${d.optics ? `<span class="hw-optics-tag">${esc(d.optics)}</span>` : ""}
          </button>
        `;
      }).join("");

      return `
        <div class="shelf-row">
          <div class="shelf-year">${yr}</div>
          <div class="shelf-badges">${badges}</div>
        </div>
      `;
    }).join("");
  }

  // Space 4: Harmony Notes Split-Screen Blog
  function renderNotes() {
    const listWrap = document.getElementById("notesListWrap");
    const paper = document.getElementById("notesPaperPane");
    if (!listWrap || !paper) return;

    listWrap.innerHTML = state.posts.map((p, idx) => `
      <button type="button" class="notes-entry-btn ${!state.isComposingNote && state.selectedNoteIdx === idx ? "is-active" : ""}" data-note-idx="${idx}">
        <div style="font-size:12px;color:var(--ink-3);display:flex;justify-content:space-between;">
          <span>${esc(p.category || "メモ")}</span>
          <span>${esc(p.date)}</span>
        </div>
        <div style="font-size:14px;font-weight:750;margin-top:4px;">${esc(p.title)}</div>
      </button>
    `).join("");

    if (state.isComposingNote) {
      const today = new Date().toISOString().slice(0, 10);
      paper.innerHTML = `
        <div class="optics-pill">新規メモ試作（JSON生成ツール）</div>
        <h2>新しい記事を書いてプレビュー</h2>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <input id="noteTitleIn" type="text" placeholder="タイトル（例：HUAWEI Mate 80 Pro を触って驚いたこと）" style="padding:10px 14px;border-radius:14px;border:1px solid var(--line-soft);background:var(--surface-card);color:var(--ink-1);font-family:inherit;font-size:14px;" />
          <input id="noteCatIn" type="text" value="ガジェット雑記" style="padding:9px 14px;border-radius:14px;border:1px solid var(--line-soft);background:var(--surface-card);color:var(--ink-1);font-family:inherit;font-size:13px;" />
          <textarea id="noteBodyIn" rows="7" placeholder="本文を入力（改行ごとに段落、先頭に ### を付けると見出しになります）" style="padding:12px 14px;border-radius:14px;border:1px solid var(--line-soft);background:var(--surface-card);color:var(--ink-1);font-family:inherit;font-size:13.5px;resize:vertical;"></textarea>
          <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;">
            <button type="button" id="cancelComposeBtn" class="hos-btn">キャンセル</button>
            <button type="button" id="copyNoteJsonBtn" class="hos-btn">data/posts.json 用にコピー</button>
            <button type="button" id="applyNotePreviewBtn" class="hos-btn is-accent">備忘録にプレビュー追加</button>
          </div>
        </div>
      `;

      const buildPost = () => {
        const title = document.getElementById("noteTitleIn").value.trim() || "無題のメモ";
        const category = document.getElementById("noteCatIn").value.trim() || "雑記";
        const raw = document.getElementById("noteBodyIn").value.trim() || "ここに本文が入ります。";
        const body = raw.split(/\n+/).map((s) => s.trim()).filter(Boolean);
        return {
          slug: `note-${Date.now()}`,
          title,
          date: today,
          category,
          status: "published",
          readTime: "2 min",
          excerpt: body[0].replace(/^###\s*/, "").slice(0, 90),
          body
        };
      };

      document.getElementById("cancelComposeBtn").addEventListener("click", () => {
        state.isComposingNote = false;
        renderNotes();
      });
      document.getElementById("copyNoteJsonBtn").addEventListener("click", () => {
        navigator.clipboard?.writeText(JSON.stringify(buildPost(), null, 2));
        toast("記事用JSONをクリップボードにコピーしました");
      });
      document.getElementById("applyNotePreviewBtn").addEventListener("click", () => {
        state.posts.unshift(buildPost());
        state.isComposingNote = false;
        state.selectedNoteIdx = 0;
        renderNotes();
        toast("備忘録にプレビュー記事を追加しました");
      });
      return;
    }

    const post = state.posts[state.selectedNoteIdx] || state.posts[0];
    if (!post) return;

    const bodyHtml = (post.body || []).map((line) =>
      line.startsWith("### ")
        ? `<h3>${esc(line.slice(4))}</h3>`
        : `<p>${esc(line)}</p>`
    ).join("");

    paper.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;">
        <span class="optics-pill">${post.status === "sample" ? "サンプルメモ" : esc(post.category)}</span>
        <span style="font-size:12.5px;color:var(--ink-3);">${esc(post.date)}</span>
      </div>
      <h2>${esc(post.title)}</h2>
      ${bodyHtml}
    `;
  }

  // Open specific device in Parallel Vision
  function jumpToDevice(deviceId) {
    state.pvCat = "all";
    state.pvReg = "all";
    state.pvBrand = "all";
    state.pvQuery = "";
    const input = document.getElementById("pvSearchInput");
    if (input) input.value = "";
    syncPvTabs();
    state.selectedDeviceId = deviceId;
    renderParallelVision();
    document.getElementById("parallelContainer")?.classList.add("mobile-detail-open");
    switchSpace("devices");
  }

  function syncPvTabs() {
    document.querySelectorAll("#pvCatTabs .pv-tab").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-pv-cat") === state.pvCat);
    });
    document.querySelectorAll("#pvRegTabs .pv-tab").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-pv-reg") === state.pvReg);
    });
  }

  function bindEvents() {
    // Dock navigation
    document.querySelectorAll("[data-dock]").forEach((btn) => {
      btn.addEventListener("click", () => switchSpace(btn.getAttribute("data-dock")));
    });

    // Home space jump buttons
    document.querySelectorAll("[data-goto-space]").forEach((btn) => {
      btn.addEventListener("click", () => switchSpace(btn.getAttribute("data-goto-space")));
    });

    // Theme & Color Mood
    document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyAppearance();
    });
    document.querySelectorAll("[data-set-mood]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mood = btn.getAttribute("data-set-mood");
        applyAppearance();
      });
    });

    // Discord ID Copy
    document.getElementById("copyDiscordBtn")?.addEventListener("click", () => {
      navigator.clipboard?.writeText("291597670764642306");
      toast("Discord ID (291597670764642306) をコピーしました");
    });

    // Avatar & Real Device Photo click-to-zoom lightbox
    const lightbox = document.getElementById("avatarLightbox");
    const lightboxImg = document.getElementById("lightboxMainImg");
    const lightboxCap = document.getElementById("lightboxCaption");
    function openLightbox(src, alt, caption = "") {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = src;
      lightboxImg.alt = alt || "";
      if (lightboxCap) {
        lightboxCap.textContent = caption;
        lightboxCap.style.display = caption ? "block" : "none";
      }
      lightbox.classList.add("is-open");
    }
    document.getElementById("avatarZoomBtn")?.addEventListener("click", () => {
      openLightbox("./avatar.jpg", "どらさんのアイコン（全体）", "どらさん");
    });
    document.getElementById("pvDetailContent")?.addEventListener("click", (e) => {
      const pod = e.target.closest(".silhouette-pod[data-zoom-src]");
      if (!pod) return;
      openLightbox(pod.getAttribute("data-zoom-src"), pod.getAttribute("data-zoom-alt"), pod.getAttribute("data-zoom-alt"));
    });
    document.getElementById("closeAvatarLightboxBtn")?.addEventListener("click", () => {
      lightbox?.classList.remove("is-open");
    });
    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.classList.remove("is-open");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lightbox?.classList.remove("is-open");
    });

    // Super Device Orbit manufacturer bubbles (delegated)
    document.getElementById("orbitNodesLayer")?.addEventListener("click", (e) => {
      const node = e.target.closest("[data-orbit-brand]");
      if (!node) return;
      const brand = node.getAttribute("data-orbit-brand");
      const count = node.getAttribute("data-orbit-count");
      state.pvBrand = brand;
      state.pvCat = "all";
      state.pvReg = "all";
      state.pvQuery = "";
      const input = document.getElementById("pvSearchInput");
      if (input) input.value = "";
      syncPvTabs();
      renderParallelVision();
      document.getElementById("parallelContainer")?.classList.remove("mobile-detail-open");
      switchSpace("devices");
      toast(`スーパーデバイス連携：${brand}（${count}台）を表示中`);
    });

    // Milestone pickup cards
    document.querySelectorAll("[data-pick-id]").forEach((card) => {
      card.addEventListener("click", () => jumpToDevice(card.getAttribute("data-pick-id")));
    });

    // Parallel Vision Controls
    document.getElementById("pvSearchInput")?.addEventListener("input", (e) => {
      state.pvQuery = e.target.value;
      renderParallelVision();
    });

    document.getElementById("pvCatTabs")?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-pv-cat]");
      if (!b) return;
      state.pvCat = b.getAttribute("data-pv-cat");
      syncPvTabs();
      renderParallelVision();
    });

    document.getElementById("pvRegTabs")?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-pv-reg]");
      if (!b) return;
      state.pvReg = b.getAttribute("data-pv-reg");
      syncPvTabs();
      renderParallelVision();
    });

    document.getElementById("pvClearBrandBtn")?.addEventListener("click", () => {
      state.pvBrand = "all";
      renderParallelVision();
    });

    document.getElementById("pvDeviceList")?.addEventListener("click", (e) => {
      const item = e.target.closest("[data-select-id]");
      if (!item) return;
      state.selectedDeviceId = item.getAttribute("data-select-id");
      renderParallelVision();
      document.getElementById("parallelContainer")?.classList.add("mobile-detail-open");
    });

    document.getElementById("pvMobileBackBtn")?.addEventListener("click", () => {
      document.getElementById("parallelContainer")?.classList.remove("mobile-detail-open");
    });

    const stepDevice = (delta) => {
      const list = state.pvFiltered;
      if (!list.length) return;
      const cur = Math.max(0, list.findIndex((d) => d.id === state.selectedDeviceId));
      const next = (cur + delta + list.length) % list.length;
      state.selectedDeviceId = list[next].id;
      renderParallelVision();
    };

    document.getElementById("pvPrevBtn")?.addEventListener("click", () => stepDevice(-1));
    document.getElementById("pvNextBtn")?.addEventListener("click", () => stepDevice(1));

    // Keyboard Up/Down inside Parallel Vision
    document.addEventListener("keydown", (e) => {
      if (state.space !== "devices") return;
      if (document.activeElement?.tagName === "INPUT") return;
      if (e.key === "ArrowDown") { e.preventDefault(); stepDevice(1); }
      if (e.key === "ArrowUp") { e.preventDefault(); stepDevice(-1); }
    });

    // Matrix Shelf Controls
    document.getElementById("matrixLensBar")?.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-lens]");
      if (!chip) return;
      state.matrixLens = chip.getAttribute("data-lens");
      document.querySelectorAll("#matrixLensBar .lens-chip").forEach((c) => c.classList.toggle("is-active", c === chip));
      renderMatrixShelf();
    });

    document.getElementById("matrixShelfContainer")?.addEventListener("click", (e) => {
      const badge = e.target.closest("[data-matrix-open]");
      if (!badge) return;
      jumpToDevice(badge.getAttribute("data-matrix-open"));
    });

    // Notes Controls
    document.getElementById("notesListWrap")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-note-idx]");
      if (!btn) return;
      state.isComposingNote = false;
      state.selectedNoteIdx = Number(btn.getAttribute("data-note-idx"));
      renderNotes();
    });

    document.getElementById("newNoteDraftBtn")?.addEventListener("click", () => {
      state.isComposingNote = true;
      renderNotes();
    });
  }

  // Render Super Device Star-Ring Orbit grouped by Manufacturer (2 concentric rings)
  function renderBrandOrbit() {
    const layer = document.getElementById("orbitNodesLayer");
    if (!layer) return;

    const counts = {};
    state.devices.forEach((d) => {
      counts[d.brand] = (counts[d.brand] || 0) + 1;
    });

    const brands = Object.entries(counts)
      .map(([brand, count]) => ({ brand, count, color: BRAND_COLORS[brand] || "#0a59f7" }))
      .sort((a, b) => b.count - a.count || a.brand.localeCompare(b.brand));

    const coreSub = document.getElementById("orbitCoreCount");
    if (coreSub) coreSub.textContent = `${brands.length}社・${state.devices.length}台`;

    // Top 5 manufacturers on inner orbit; remaining manufacturers on outer orbit
    const innerCount = Math.min(5, brands.length);
    const inner = brands.slice(0, innerCount);
    const outer = brands.slice(innerCount);

    const makeNode = (item, xPct, yPct, isInner) => `
      <button type="button"
        class="orbit-node ${isInner ? "is-inner" : ""}"
        style="left:${xPct.toFixed(2)}%;top:${yPct.toFixed(2)}%;"
        data-orbit-brand="${esc(item.brand)}"
        data-orbit-count="${item.count}"
        title="${esc(item.brand)}: ${item.count}機種">
        <span class="orbit-node-dot" style="background:${item.color};"></span>
        <span class="orbit-node-label">${esc(item.brand)}</span>
        <span class="orbit-node-count">${item.count}</span>
      </button>
    `;

    const innerHtml = inner.map((item, idx) => {
      const rad = ((-90 + idx * (360 / inner.length)) * Math.PI) / 180;
      const x = 50 + 23 * Math.cos(rad);
      const y = 50 + 23.5 * Math.sin(rad);
      return makeNode(item, x, y, true);
    }).join("");

    const outerHtml = outer.map((item, idx) => {
      const rad = ((-67.5 + idx * (360 / Math.max(1, outer.length))) * Math.PI) / 180;
      const x = 50 + 38.5 * Math.cos(rad);
      const y = 50 + 41.5 * Math.sin(rad);
      return makeNode(item, x, y, false);
    }).join("");

    layer.innerHTML = innerHtml + outerHtml;
  }

  async function loadJson() {
    try {
      const [dRes, pRes] = await Promise.all([
        fetch("./data/devices.json"),
        fetch("./data/posts.json")
      ]);
      if (dRes.ok) state.devices = await dRes.json();
      if (pRes.ok) state.posts = await pRes.json();
    } catch (_) {}
    renderBrandOrbit();
    renderParallelVision();
    renderMatrixShelf();
    renderNotes();
  }

  initTheme();
  tickClock();
  setInterval(tickClock, 15000);
  bindPointLight();
  bindEvents();
  loadJson();
})();
