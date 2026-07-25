export const siteConfig = {
  name: "Serita Hirokazu",
  title: "AIシステム開発 / データ自動化エンジニア",
  description: "芹田博和のポートフォリオサイト",
  accentColor: "#1d4ed8",
  social: {
    email: "hirokazuse@gmail.com",
    linkedin: "https://linkedin.com/in/hirokazuse",
    twitter: "https://x.com/hirokazuse",
    github: "https://github.com/hirokazuse",
  },
  aboutMe:
    "OpenAI等のAPIを活用した社内ツール開発、RAG（検索拡張生成）による高精度チャットボット構築、およびPlaywrightを用いたWebスクレイピングによるデータ収集・分析の自動化を得意としています。技術的な実装だけでなく、運用のAPIコスト削減やセキュリティ対策、ビジネスのROI最大化まで考慮した開発をご提案します。",
  skills: [
    "TypeScript",
    "Python",
    "React",
    "Next.js",
    "Node.js",
    "Playwright",
    "OpenAI API",
    "RAG",
    "Docker",
  ],
  projects: [
    {
      name: "【最適化シミュレーター】LCC最安ルートプランナー & 運賃計算ツール",
      description:
        "複数の格安航空会社（LCC）の路線網、フライトスケジュール、および燃油サーチャージ等の変動コストを網羅的に解析し、目的地までの最安・最短ルートおよび総コストを即座に試算するシミュレーションシステム。",
      image: "/img/lcc-route-planner.png",
      highlights: [
        "大量のリクエストや複雑な乗り継ぎアルゴリズムの軽量化",
        "各航空会社の最新運賃データや手数料体系の正確なマッピング",
      ],
      impact:
        "従来、複数サイトを目視で往復して30分以上かかっていた最適なフライトルートの選定・コスト合算業務をわずか10秒に短縮",
      techStack: ["Node.js", "Express", "TypeScript"],
      skills: ["Node.js", "TypeScript", "Express"],
      link: "https://github.com/hirokazuse",
    },
    {
      name: "【OpenAI×RAG】社内マニュアル特化型・高精度検索チャットボット",
      description:
        "大量の社内PDF・Wordドキュメントから、ハルシネーション（嘘）を極限まで排除して根拠付きで回答を生成するWebアプリケーション。",
      highlights: [
        "意味のまとまりごとのチャンク化による精度向上",
        "会話履歴の要約によるトークンコスト35%削減",
        "プロンプトインジェクション防御",
      ],
      techStack: ["Python", "Streamlit", "LangChain", "OpenAI API", "Chroma"],
      skills: ["Python", "LangChain", "OpenAI API", "RAG"],
      link: "https://github.com/hirokazuse",
    },
    {
      name: "【データ自動化】競合サイト価格自動スクレイピング＆AI市場分析レポート生成ツール",
      description:
        "指定したWebページから毎日自動で価格・在庫データを収集・集計し、その変動理由の予測から自社が取るべき戦略までをAIが自動レポート化するシステム。",
      highlights: [
        "ヘッドレスブラウザ制御の最適化による動的サイトへのスクレイピング耐性",
        "確定データ（Pandas集計値）連携によるAIの数値間違い完全防止",
      ],
      techStack: [
        "Python",
        "Playwright",
        "Pandas",
        "OpenAI API",
        "Google Spreadsheet API",
      ],
      skills: ["Python", "Playwright", "OpenAI API", "Data Pipeline"],
      link: "https://github.com/hirokazuse",
    },
    {
      name: "【物販支援】Amazon×Shopee/eBay 無在庫転売 粗利一括判定・マーケットリサーチツール",
      description:
        "AmazonのCSVデータから仕入れ原価とShopee・eBay販売時の手数料を差し引き、粗利率30%以上の商品を一括判定するリサーチ支援ツール。外部ツールへのワンクリック連携で商品調査を効率化。",
      highlights: [
        "手数料・料率はUI上で編集可能にし、コード変更なしで市場ごとの料率変動に対応",
        "ASINの正規表現抽出、Keepa・ERESA・オークファン等の外部リサーチツールへワンクリック連携",
        "期待粗利/月・競合最安値との比較指標を追加し、商品の優先順位付けを支援",
      ],
      techStack: ["JavaScript", "Node.js", "Python", "Streamlit"],
      skills: ["JavaScript", "Node.js", "Python"],
      link: "https://github.com/hirokazuse/profit-screener",
    },
    {
      name: "AI Chat Hub Engine",
      description:
        "PlaywrightベースのマルチAI Connectorエンジン。ChatGPT/Claudeのブラウザ操作を一元管理し、REST APIで制御。ロックファイル競合対策やセッション管理を実装。",
      link: "https://github.com/hirokazuse",
      skills: ["Node.js", "Playwright", "Express"],
    },
    {
      name: "LoopAI Console",
      description:
        "マルチAI Connectorを統制御するWeb UI。v2 API対応、チャット履歴管理、Checkpoint/Rewind、Forward機能を実装。",
      link: "https://github.com/hirokazuse",
      skills: ["React", "Next.js", "TypeScript"],
    },
    {
      name: "AI共通ナレッジベース",
      description:
        "複数AI（ChatGPT/Claude/Gemini）間で共有するための共通知識ベース。Obsidian + GitHubで構成し、context.mdで一元管理。",
      link: "https://github.com/hirokazuse/obsidian",
      skills: ["Obsidian", "Markdown", "GitHub"],
    },
  ],
  experience: [
    {
      company: "フリーランス",
      title: "AIシステム開発 / データ自動化エンジニア",
      dateRange: "2023 - 現在",
      bullets: [
        "OpenAI APIを活用した社内ツール開発・業務自動化",
        "RAG構成の高精度チャットボット構築",
        "PlaywrightによるWebスクレイピング自動化",
        "LINE公式アカウント・問い合わせ自動化システム構築",
      ],
    },
  ],
  education: [],
};
