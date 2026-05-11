import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'MathModelWorkspace',
  tagline: 'AI 原生数学建模工作空间',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://mathmodelworkspace.dev',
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
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'MMW',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: '文档',
        },
        {
          href: 'https://github.com/your-org/mathmodelworkspace',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            {label: '快速开始', to: '/docs/intro'},
            {label: '工作流', to: '/docs/workflow/overview'},
            {label: 'CLI 参考', to: '/docs/cli-reference'},
          ],
        },
        {
          title: '指南',
          items: [
            {label: 'Skills 手册', to: '/docs/workflow/overview'},
            {label: 'Typst 模板', to: '/docs/templates/typst'},
            {label: 'FAQ', to: '/docs/faq'},
          ],
        },
        {
          title: '更多',
          items: [
            {label: 'GitHub', href: 'https://github.com/your-org/mathmodelworkspace'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} MathModelWorkspace. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'python', 'json', 'latex'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
