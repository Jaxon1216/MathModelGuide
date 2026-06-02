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

  onBrokenLinks: 'throw',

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
          title: '快速开始',
          items: [
            {label: '安装并启动 Docker', to: '/docs/getting-started/setup-docker'},
            {label: '部署项目', to: '/docs/getting-started/deploy'},
            {label: '配置模型', to: '/docs/getting-started/configure-model'},
          ],
        },
        {
          title: '建模工作流',
          items: [
            {label: '工作流概览', to: '/docs/workflow/overview'},
            {label: '算法选择决策指南', to: '/docs/reference/algorithm-selection'},
            {label: 'Typst 模板', to: '/docs/reference/typst-template'},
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
