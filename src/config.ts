export const siteConfig = {
  name: "芹田博和",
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
      name: "【OpenAI×RAG】社内マニュアル特化型・高精度検索チャットボット",
      description:
        "大量の社内PDF・Wordドキュメントから、ハルシネーション（嘘）を極限まで排除して根拠付きで回答を生成するWebアプリケーション。",
      highlights: [
        "意味のまとまりごとのチャンク化による精度向上",
        "会話履歴の要約によるトークンコスト35%削減",
        "システムプロンプト制御によるプロンプトインジェクション防御",
      ],
      impact:
        "社内規約の検索・確認時間を15分から1分未満に短縮（約93%の業務削減）",
      techStack: ["Python", "Streamlit", "LangChain", "OpenAI API", "Chroma"],
      skills: ["Python", "LangChain", "OpenAI API", "RAG"],
      period: "約3週間",
      price: "個別見積もり",
      link: "https://github.com/hirokazuse",
    },
    {
      name:
        "【データ自動化】競合サイト価格自動スクレイピング＆AI市場分析レポート生成ツール",
      description:
        "指定したWebページから毎日自動で価格・在庫データを収集・集計し、その変動理由の予測から自社が取るべき戦略までをAIが自動レポート化するシステム。",
      highlights: [
        "ヘッドレスブラウザ制御の最適化による動的サイトへのスクレイピング耐性",
        "Pandas側での数値差分集計後のLLM連携による数値間違いの完全防止",
        "変動率5%以上の重要データのみを抽出することによるAPIコストの最小化",
      ],
      impact:
        "毎日2時間（月60時間）の競合サイト目視リサーチおよびデータ入力作業を完全自動（0時間）にシフト",
      techStack: [
        "Python",
        "Playwright",
        "Pandas",
        "OpenAI API",
        "Google Spreadsheet API",
      ],
      skills: ["Python", "Playwright", "OpenAI API", "Data Pipeline"],
      period: "約2〜3週間",
      price: "個別見積もり",
      link: "https://github.com/hirokazuse",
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
