import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  mathModelAgentSidebar: [
    {
      type: 'category',
      label: '项目说明',
      items: [
        'intro',
        'project/license',
        'project/contributing',
      ],
    },
    {
      type: 'category',
      label: '快速开始',
      collapsed: false,
      items: [
        {
          type: 'doc',
          id: 'getting-started/setup-docker',
          label: '安装并启动 Docker',
        },
        {
          type: 'doc',
          id: 'getting-started/deploy',
          label: '部署项目',
        },
        {
          type: 'doc',
          id: 'getting-started/configure-model',
          label: '配置模型',
        },
      ],
    },
    {
      type: 'category',
      label: '建模工作流',
      items: [
        {
          type: 'doc',
          id: 'workflow/overview',
          label: '工作流概览',
        },
        {
          type: 'doc',
          id: 'workflow/problem-analyze',
          label: 'Step 1: 题目分析',
        },
        {
          type: 'doc',
          id: 'workflow/data-preprocess',
          label: 'Step 2: 数据预处理',
        },
        {
          type: 'doc',
          id: 'workflow/modeling',
          label: 'Step 3-5: 建模',
        },
        {
          type: 'doc',
          id: 'workflow/sensitivity',
          label: 'Step 6: 敏感性分析',
        },
        {
          type: 'doc',
          id: 'workflow/writing',
          label: 'Step 7: 学术写作',
        },
        {
          type: 'doc',
          id: 'workflow/typst-build',
          label: 'Step 8: 构建 PDF',
        },
        {
          type: 'doc',
          id: 'workflow/ai-report',
          label: 'Step 9: AI 报告',
        },
        {
          type: 'doc',
          id: 'workflow/review',
          label: 'Step 10: 全文审查',
        },
      ],
    },
    {
      type: 'category',
      label: '参考资料',
      items: [
        {
          type: 'doc',
          id: 'reference/algorithm-selection',
          label: '算法选择决策指南',
        },
        {
          type: 'doc',
          id: 'reference/typst-template',
          label: 'Typst 模板',
        },
        {
          type: 'doc',
          id: 'reference/latex-template',
          label: 'LaTeX 模板（可选）',
        },
      ],
    },
    {
      type: 'category',
      label: '常见问题',
      items: [
        {
          type: 'doc',
          id: 'faq/model-config',
          label: '模型配置详细说明',
        },
        {
          type: 'doc',
          id: 'faq/max-chat-turns',
          label: '最大聊天次数怎么改',
        },
        {
          type: 'doc',
          id: 'faq/docker-pull-failed',
          label: 'Docker 镜像拉不下来怎么办',
        },
      ],
    },
  ],
};

export default sidebars;
