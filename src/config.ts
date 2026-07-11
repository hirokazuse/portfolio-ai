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
