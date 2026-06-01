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
          id: 'getting-started/install-docker',
          label: '第一步：下载 Docker',
        },
        {
          type: 'doc',
          id: 'getting-started/start-docker',
          label: '第二步：运行 Docker',
        },
        {
          type: 'doc',
          id: 'getting-started/docker-deploy',
          label: '第三步：进入项目并运行 Compose',
        },
        {
          type: 'doc',
          id: 'getting-started/fill-key',
          label: '第四步：填写 Key',
        },
        {
          type: 'doc',
          id: 'getting-started/env-config',
          label: '环境变量配置（可选）',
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
