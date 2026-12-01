export const siteConfig = {
  name: "じむらくラボ（H.S）",
  title: "業務システムエンジニア｜販売管理 × EC出品の自動化",
  description:
    "EC出品の自動入力から小さく始めたい方へ。販売管理がわかるシステム屋です。",
  accentColor: "#2F7D6D",
  icon: "/jimuraku_icon.png",
  consultLink: {
    label: "ココナラで相談する",
    url: "https://coconala.com/users/4318552",
  },
  social: {
    github: "https://github.com/hirokazuse",
  } as {
    email?: string;
    linkedin?: string;
    twitter?: string;
    github?: string;
  },
  aboutMe:
    "業務システム開発（販売管理・生産管理）を約10年担当し、要件定義から設計・開発・運用まで経験。その後、個人事業で仕入れ・販売・EC出品に携わり、「使う側」の立場で業務を見てきました。現在はNext.js・Supabase・Dockerで業務システムを企画から本番運用まで一人で担当しています。「入力する人が楽になるか」を基準に、小さく作って一緒に育てる進め方を大切にしています。",
  skills: [
    "C#",
    "VB.NET",
    "SQL Server",
    "PostgreSQL",
    "Supabase",
    "Next.js",
    "TypeScript",
    "Python (FastAPI)",
    "Google Apps Script",
    "Docker",
    "Git",
  ],
  projects: [
    {
      name: "eBay出品チェックツール listing-checker",
      description:
        "Geminiが出力した英文をTitle・Description・Item Specificsに分け、ルール違反（cm/inchの不足、Brand表記、MPNなど）を赤で表示するツール。",
      skills: ["HTML", "JavaScript"],
    },
    {
      name: "就職支援サービスの求人検索・求職者管理Webシステム",
      description:
        "求人検索と求職者管理を行うWebシステム。要件定義から本番運用まで単独で担当。",
      skills: ["Next.js", "Supabase", "Docker", "Ubuntu Server"],
    },
    {
      name: "予約・集計システム",
      description: "予約と集計を行うシステムのチーム開発。",
      skills: ["Python", "FastAPI", "MySQL", "Docker Compose"],
    },
    {
      name: "LCC Route Planner",
      description:
        "LCC（格安航空会社）を組み合わせた周遊ルートをAIで検索し、旅程の編集や入力内容の保存ができるWebアプリ。カードの海外手数料と為替レートを含めた国別サイトの運賃比較や、予約サイト（Skyscanner・Kiwi.com）へのリンクにも対応。",
      image: "/img/lcc-route-planner.svg",
      link: "https://lcc-route-planner.vercel.app",
      skills: ["HTML", "JavaScript", "MapLibre GL JS", "Vercel Functions", "Groq API", "ExchangeRate-API"],
    },
  ] as {
    name: string;
    description: string;
    skills?: string[];
    link?: string;
    image?: string;
    highlights?: string[];
    impact?: string;
    period?: string;
    price?: string;
  }[],
  experience: [
    {
      title: "小売業向け販売管理システムのアドオン開発",
      dateRange: "2009年1月〜2011年10月",
      bullets: ["サブリーダー"],
    },
    {
      title: "銀行・公共サービス関連のアドオン開発",
      dateRange: "2008年3月〜2008年12月",
      bullets: [],
    },
    {
      title: "小売業 社内情報システム部｜販売管理システムのリプレースと運用",
      dateRange: "2004年9月〜2008年2月",
      bullets: ["サブリーダー"],
    },
    {
      title: "食品業界向け生産管理システムの開発",
      dateRange: "2003年4月〜2004年1月",
      bullets: [],
    },
  ] as {
    title: string;
    company?: string;
    dateRange: string;
    bullets: string[];
  }[],
  education: [
    {
      degree: "情報系専門学校 卒業",
      achievements: [
        "基本情報技術者",
        "初級システムアドミニストレータ",
        "オラクルマスターシルバー",
      ],
    },
  ] as {
    degree: string;
    school?: string;
    dateRange?: string;
    achievements: string[];
  }[],
};
