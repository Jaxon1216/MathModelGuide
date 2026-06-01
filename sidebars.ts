import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',
    {
      type: 'category',
      label: '快速开始',
      items: [
        'getting-started/install-docker',
        'getting-started/dev-containers',
        'getting-started/without-docker',
        'getting-started/env-config',
      ],
    },
    {
      type: 'category',
      label: '建模工作流',
      items: [
        'workflow/overview',
        'workflow/problem-analyze',
        'workflow/algorithm-selection',
        'workflow/data-preprocess',
        'workflow/modeling',
        'workflow/sensitivity',
        'workflow/writing',
        'workflow/typst-build',
        'workflow/ai-report',
        'workflow/review',
      ],
    },
    {
      type: 'category',
      label: 'IDE 配置',
      items: [
        'ide-guide/cursor',
        'ide-guide/claude-code',
        'ide-guide/vscode',
        'ide-guide/gemini-cli',
      ],
    },
    {
      type: 'category',
      label: '模板',
      items: [
        'templates/typst',
        'templates/latex',
      ],
    },
    'faq',
    'contributing',
  ],
};

export default sidebars;
