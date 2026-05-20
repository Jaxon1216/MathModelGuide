import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  mathModelAgentSidebar: [
    {
      type: 'category',
      label: '项目说明',
      items: [
        'intro',
        'project/license',
      ],
    },
    {
      type: 'category',
      label: '快速开始',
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
