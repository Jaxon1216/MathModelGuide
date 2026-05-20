import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'MathModelAgent Docs',
  tagline: 'MathModelAgent 的部署、配置与使用文档',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'http://localhost:3003',
  baseUrl: '/',

  onBrokenLinks: 'warn',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        path: 'mathmodelagent',
        routeBasePath: 'docs',
        sidebarPath: './sidebars.mathmodelagent.ts',
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'MathModelAgent',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'mathModelAgentSidebar',
          position: 'left',
          label: '文档',
        },
        {
          href: 'https://github.com/jihe520/MathModelAgent',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '项目说明',
          items: [
            {label: '文档概览', to: '/docs'},
            {label: '授权说明', to: '/docs/project/license'},
          ],
        },
        {
          title: '快速开始',
          items: [
            {label: '第一步：下载 Docker', to: '/docs/getting-started/install-docker'},
            {label: '第二步：运行 Docker', to: '/docs/getting-started/start-docker'},
            {label: '第三步：运行 Compose', to: '/docs/getting-started/docker-deploy'},
            {label: '第四步：填写 Key', to: '/docs/getting-started/fill-key'},
          ],
        },
        {
          title: '常见问题',
          items: [
            {label: '模型配置详细说明', to: '/docs/faq/model-config'},
            {label: '最大聊天次数怎么改', to: '/docs/faq/max-chat-turns'},
            {label: 'Docker 镜像拉不下来怎么办', to: '/docs/faq/docker-pull-failed'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} MathModelAgent Docs. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.vsDark,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['bash', 'python', 'json', 'latex'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
