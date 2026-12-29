/**
 * プロフィール・連絡先・関連リンクのデータ
 * 文章やリンクを変更したい場合は、このファイルだけを編集してください。
 */
const PROFILE_DATA = {
  portrait: "images/portrait.jpg",
  kosenLogo: "images/kosen_logo.jpg",

  ui: {
    ja: {
      pageTitle: "新井 隆永 | Takahisa ARAI — Official Profile",
      toastCopied: "コピーしました",
      toastSchool: "学校メールアドレスをコピーしました",
      toastPersonal: "個人メールアドレスをコピーしました",
      secContactLabel: "2. Contact & SNS",
      secContactSub: "連絡先・SNS",
      secLinksLabel: "3. Official Links",
      secLinksSub: "関連資料",
      secActLabel: "4. Activities & Challenges",
      secActSub: "活動・挑戦",
      footer: "© 2026 Takahisa ARAI. All rights reserved."
    },
    en: {
      pageTitle: "Takahisa ARAI — Official Profile",
      toastCopied: "Copied to clipboard",
      toastSchool: "School email copied",
      toastPersonal: "Personal email copied",
      secContactLabel: "2. Contact & SNS",
      secContactSub: "Get in Touch",
      secLinksLabel: "3. Official Links",
      secLinksSub: "Links & Accounts",
      secActLabel: "4. Activities & Challenges",
      secActSub: "Projects & Experiences",
      footer: "© 2026 Takahisa ARAI. All rights reserved."
    }
  },

  hero: {
    ja: {
      dept: "電気電子工学科",
      name: "新井 隆永",
      nameSub: "Takahisa ARAI",
      orgTop: "独立行政法人国立高等専門学校機構",
      orgMain: "鈴鹿工業高等専門学校",
      bio: "鈴鹿工業高等専門学校 電気電子工学科在学中。「挑戦が経験となり、その自信が次の挑戦を生む」という好循環を原動力に活動しています。高専での工学の学びをベースに、AIを活用したアプリ開発や国内外での多様な出会いを通じて領域にとらわれない挑戦を継続中。"
    },
    en: {
      dept: "Dept. of Electrical & Electronic Engineering",
      name: "Takahisa ARAI",
      nameSub: "新井 隆永",
      orgTop: "National Institute of Technology",
      orgMain: "Suzuka College",
      bio: "Student in the Department of Electrical and Electronic Engineering at National Institute of Technology, Suzuka College. Driven by a positive cycle where challenges build experience and confidence fuels the next challenge. Combining engineering fundamentals with AI app development and international experiences across diverse fields."
    }
  },

  contacts: {
    instagram: {
      handle: "@arai_4263",
      url: "https://www.instagram.com/arai_4263/"
    },
    github: {
      handle: "@arai4263",
      url: "https://github.com/arai4263"
    },
    linkedin: {
      handle: { ja: "新井 隆永", en: "Takahisa ARAI" },
      url: "https://jp.linkedin.com/in/%E9%9A%86%E6%B0%B8-%E6%96%B0%E4%BA%95-41117a451"
    },
    line: {
      handle: { ja: "友だち追加", en: "Add Friend" },
      url: "https://line.me/ti/p/-QYu5c_f1E"
    },
    schoolEmail: {
      label: { ja: "学校メール", en: "School Email" },
      address: "r06e02@suzuka.kosen-ac.jp"
    },
    personalEmail: {
      label: { ja: "個人メール", en: "Personal Email" },
      address: "ta.arai1401@gmail.com"
    }
  },

  officialLinks: [
    {
      url: "https://www.suzuka-ct.ac.jp/",
      image: "images/kosen_logo.jpg",
      imageAlt: "Suzuka KOSEN",
      iconType: "image",
      theme: "kosen",
      top: { ja: "National Institute of Technology", en: "National Institute of Technology" },
      title: { ja: "鈴鹿工業高等専門学校 公式サイト", en: "Suzuka College Official Website" }
    },
    {
      url: "https://tobe-lab-jp.github.io/web/index.html",
      image: "images/tobelab_logo.png",
      imageAlt: "とびらぼ",
      iconType: "image",
      theme: "purple",
      top: { ja: "Global Student Community", en: "Global Student Community" },
      title: { ja: "とびらぼ 公式サイト", en: "To be. Lab Official Website" }
    },
    {
      url: "https://www.instagram.com/otagei_suzuka/",
      iconType: "instagram",
      theme: "pink",
      top: { ja: "Official Instagram (@otagei_suzuka)", en: "Official Instagram (@otagei_suzuka)" },
      title: { ja: "鈴鹿高専 ヲタ芸チーム 公式アカウント", en: "Suzuka KOSEN Wotagei Team Official Account" }
    }
  ]
};
