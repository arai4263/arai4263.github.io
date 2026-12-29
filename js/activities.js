/**
 * 「4. 活動・挑戦」のデータ一覧
 * 新しい活動を追加・編集したい場合は、この配列にオブジェクトを追加／変更してください。
 * - theme: "amber" | "kosen" | "emerald" | "sky" | "indigo" | "rose" | "orange" | "teal" | "purple"
 * - imageFit: "cover"（写真向け） | "contain"（ロゴ向け）
 * - linkUrl: クリックで外部サイトへ飛ばしたい場合のみ指定
 */
const ACTIVITIES_DATA = [
  {
    id: "wotagei",
    theme: "amber",
    hoverTheme: "pink",
    image: "images/wotagei.jpg",
    imageAlt: { ja: "鈴鹿高専 ヲタ芸チーム", en: "Suzuka KOSEN Wotagei Team" },
    imageBg: "bg-slate-900",
    imageFit: "cover",
    linkUrl: "https://www.instagram.com/otagei_suzuka/",
    linkBadge: { ja: "@otagei_suzuka ↗", en: "@otagei_suzuka ↗" },
    date: { ja: "令和6年4月〜現在", en: "Apr 2024 – Present" },
    category: { ja: "パフォーマンス・課外活動", en: "Performance & Extracurricular" },
    title: {
      ja: "鈴鹿高専 ヲタ芸チームでのパフォーマンス活動",
      en: "Suzuka KOSEN Wotagei Team"
    },
    description: {
      ja: "高専入学後より継続して活動。鈴鹿高専祭などの学内ステージで、サイリウムを用いた光と動きのフォーメーション・パフォーマンスを披露し、チームでの表現力や一体感を磨いています。",
      en: "Active since entering Suzuka College. Performing synchronized light-stick formations at campus stages such as the Suzuka KOSEN Festival, honing team expression and unity."
    }
  },
  {
    id: "bizcon2025",
    theme: "kosen",
    image: "images/bizcon.jpg",
    imageAlt: { ja: "高専ビジネスコンテスト2025", en: "KOSEN Business Contest 2025" },
    imageFit: "cover",
    date: { ja: "令和7年12月20日", en: "Dec 20, 2025" },
    category: { ja: "ビジネスコンテスト", en: "Business Contest" },
    title: {
      ja: "高専ビジネスコンテスト2025 in 鈴鹿高専",
      en: "KOSEN Business Contest 2025 in Suzuka"
    },
    description: {
      ja: "チーム「YAT.jp」として出場し、「Mobaba-Link」を提案。モバイルバッテリーを監視するバンドを用いてモバイルバッテリーの保護を目指すビジネスモデルを構築しました。",
      en: "Competed as Team \"YAT.jp\", pitching \"Mobaba-Link\" — a business model aimed at protecting mobile batteries using a monitoring band."
    }
  },
  {
    id: "thailand",
    theme: "emerald",
    image: "images/thailand.jpg",
    imageAlt: { ja: "タイ渡航", en: "Thailand Trip" },
    imageFit: "cover",
    date: { ja: "令和8年2月22日〜2月25日", en: "Feb 22 – Feb 25, 2026" },
    category: { ja: "海外渡航・フィールドワーク", en: "Overseas Fieldwork" },
    title: {
      ja: "タイ渡航（バンコク・アユタヤ）",
      en: "Thailand Trip (Bangkok & Ayutthaya)"
    },
    description: {
      ja: "バンコクおよびアユタヤを訪問。異文化環境での実地体験を通じて、グローバルな視野とコミュニケーションの柔軟性を養いました。",
      en: "Visited Bangkok and Ayutthaya to broaden global perspectives and cross-cultural communication skills through hands-on fieldwork."
    }
  },
  {
    id: "globalcamp",
    theme: "sky",
    image: "images/globalcamp.jpg",
    imageAlt: { ja: "Global Camp in 仙台高専", en: "Global Camp in Sendai KOSEN" },
    imageFit: "cover",
    date: { ja: "令和8年5月1日〜5月6日", en: "May 1 – May 6, 2026" },
    category: { ja: "国際ハッカソン・アプリ開発", en: "International Hackathon & App Dev" },
    title: {
      ja: "Global Camp in 仙台高専",
      en: "Global Camp in Sendai KOSEN"
    },
    description: {
      ja: "チーム「Eco 5」として食品ロス削減を目指すスマート冷蔵庫システム「Eco Reizoh」を開発。カメラ文字認識を用いた賞味期限スキャンアプリを制作し、Flutterを用いたアプリ開発を習得しました。",
      en: "Developed \"Eco Reizoh\", a smart refrigerator system to reduce food waste, as Team \"Eco 5\". Built an expiration-date scanner app using camera OCR and gained practical skills in Flutter app development."
    }
  },
  {
    id: "penang",
    theme: "indigo",
    image: "images/penang.jpg",
    imageAlt: { ja: "マレーシア・ペナン海外研修", en: "Malaysia Penang Overseas Training" },
    imageFit: "cover",
    date: { ja: "令和8年8月16日〜8月29日", en: "Aug 16 – Aug 29, 2026" },
    category: { ja: "海外研修・国際協働", en: "Overseas Training & Collaboration" },
    title: {
      ja: "マレーシア・ペナン海外研修（TUT ペナン研修 2026）",
      en: "Malaysia Penang Overseas Training (TUT Penang Program 2026)"
    },
    description: {
      ja: "豊橋技術科学大学主催の研修に参加。USMでのハッカソンや多国籍チームでの協働課題、現地での英語プレゼンテーションに取り組みました。",
      en: "Joined the program hosted by Toyohashi University of Technology, participating in a hackathon at USM, multinational team projects, and English presentations."
    }
  },
  {
    id: "gcon2026",
    theme: "rose",
    hoverTheme: "rose",
    image: "images/gcon.jpg",
    imageAlt: { ja: "高専GCON2026 公開授業", en: "KOSEN GCON2026 Open Class" },
    imageFit: "cover",
    linkUrl: "https://arai4263.github.io/ishizumi_app/",
    linkBadge: { ja: "Webアプリを試す ↗", en: "Try Web App ↗" },
    date: { ja: "令和8年10月4日", en: "Oct 4, 2026" },
    category: { ja: "高専GCON2026・公開授業", en: "KOSEN GCON2026 · Open Class" },
    title: {
      ja: "高専GCON2026 公開授業「石積みワークショップ」",
      en: "KOSEN GCON2026 Open Class: Dry-Stone Walling Workshop"
    },
    description: {
      ja: "日本の伝統技術「空石積み」の継承と環境価値の発信をテーマに高専GCON2026へ挑戦。自作アプリも用いた小中学生向け体験ワークショップの運営をおこない、デジタルとアナログを両立した新たな伝統文化・技術継承モデルを開発。",
      en: "Challenged KOSEN GCON2026 with the theme of preserving Japan's traditional dry-stone walling (\"Karaishizumi\") and promoting its environmental value. Organized hands-on workshops for elementary and junior high students using a custom app, creating a hybrid digital-analog model for heritage preservation."
    }
  },
  {
    id: "bazaar2026",
    theme: "orange",
    image: "images/bazaar.jpg",
    imageAlt: { ja: "鈴鹿高専祭 卓球部バザー順番待ちシステム", en: "Suzuka KOSEN Festival Table Tennis Bazaar Queue System" },
    imageFit: "cover",
    date: { ja: "令和8年10月31日〜11月1日", en: "Oct 31 – Nov 1, 2026" },
    category: { ja: "実行委員・アプリ開発", en: "Festival Committee & App Dev" },
    title: {
      ja: "鈴鹿高専祭 卓球部バザー順番待ちシステム",
      en: "Suzuka KOSEN Festival Table Tennis Bazaar Queue System"
    },
    description: {
      ja: "バザー実行委員として運営に携わる一方、卓球部の肉まん模擬店向けにお客さんのスマホを番号札にする順番待ちシステム（Flutter Web＋Firebase）を開発・導入しました。200人のお客さんに利用してもらい、待ち時間の目安表示や調理状況のリアルタイム管理でスムーズな運営を実現しました。",
      en: "Served on the bazaar executive committee while developing and deploying a Flutter Web + Firebase queue system that turns customers' smartphones into digital numbering tickets for the table tennis club steamed bun booth. Used by 200 visitors, providing real-time wait-time estimates and order tracking for smooth booth operations."
    }
  },
  {
    id: "dormfes2026",
    theme: "teal",
    hoverTheme: "teal",
    image: "images/mirai_draw.jpg",
    imageAlt: { ja: "青峰寮祭 抽選会システム", en: "Seihoryo Dormitory Festival Lottery Systems" },
    imageBg: "bg-slate-50 dark:bg-slate-800",
    imageFit: "cover",
    linkUrl: "https://github.com/arai4263/lottery-web",
    linkBadge: { ja: "GitHub ↗", en: "GitHub ↗" },
    date: { ja: "令和8年12月16日", en: "Dec 16, 2026" },
    category: { ja: "寮祭システム開発・運用", en: "Dorm Festival Systems & Web App Dev" },
    title: {
      ja: "鈴鹿高専 青峰寮祭 抽選会システム",
      en: "Suzuka KOSEN Seihoryo Dormitory Festival Lottery Systems"
    },
    description: {
      ja: "青峰寮祭向けに2種類の抽選会システムを開発・運用しました。通常の抽選システムに加えて、参加者が自分のスマホから三択投票に参加し、会場スクリーンとリアルタイムに連動するWebアプリを制作。180人に同時に楽しんでもらいました。",
      en: "Developed and operated two lottery systems for the Seihoryo Dormitory Festival: a standard live draw system and a 3-choice voting web app synced in real time with participants' smartphones and the venue screen, enjoyed simultaneously by 180 people."
    }
  },
  {
    id: "tobelab",
    theme: "purple",
    hoverTheme: "purple",
    image: "images/tobelab_logo.png",
    imageAlt: { ja: "とびらぼ", en: "To be. Lab" },
    imageBg: "bg-white dark:bg-slate-800",
    imageFit: "contain",
    linkUrl: "https://tobe-lab-jp.github.io/web/index.html",
    linkBadge: { ja: "公式サイト ↗", en: "Official Site ↗" },
    date: { ja: "令和8年10月〜現在", en: "Oct 2026 – Present" },
    category: { ja: "国際コミュニティ・渉外＆技術支援", en: "Global Community · PR & Tech Support" },
    title: {
      ja: "コミュニティ「とびらぼ」での活動",
      en: "Activities at \"To be. Lab\""
    },
    description: {
      ja: "海外で学ぶ派遣留学生が中心となり、それぞれの専門性と経験を活かして日本の研究や文化を発信するコミュニティ「とびらぼ」に、コアメンバー（渉外＆技術）として参画。「日本と世界で、出会いの場を開く。」という理念のもと、ヨーロッパ（スイス・ドイツ）を拠点とした「トビタテ！シンポジウム」の開催や広報・Webサイト管理・技術サポートを通じて、組織の情報発信と技術基盤の両面から活動を支えています。",
      en: "Serving as a core member (External Relations & Tech) of To be. Lab, a community led by Japanese students studying abroad to share Japanese research and culture through their diverse expertise. Under the philosophy of \"opening spaces for encounters between Japan and the world,\" supporting the organization's outreach and technical foundation—including the Tobitate! Symposium in Europe (Switzerland and Germany), PR, website management, and technical support."
    }
  }
];
