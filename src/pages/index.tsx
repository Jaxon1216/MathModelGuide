import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

const entryRoutes = [
  {
    label: '第一步',
    title: '安装并启动 Docker',
    description:
      '安装 Docker Desktop（macOS/Windows）或 Docker Engine（Linux），验证 docker info 正常返回。',
    to: '/docs/getting-started/setup-docker',
    action: '开始',
  },
  {
    label: '第二步',
    title: '部署项目',
    description:
      '克隆项目，创建 .env.dev，执行 docker compose up -d --build 启动服务。',
    to: '/docs/getting-started/deploy',
    action: '开始',
  },
  {
    label: '第三步',
    title: '配置模型',
    description:
      '在前端 UI 填写 API Key、Model ID 等参数，或通过 .env.dev 文件批量配置。',
    to: '/docs/getting-started/configure-model',
    action: '开始',
  },
];

const readingFlow = [
  {
    label: '01 · 安装并启动 Docker',
    title: '先把运行环境装起来',
    description: '安装 Docker Desktop 或 Docker Engine，启动后验证 docker info 正常返回。',
  },
  {
    label: '02 · 部署项目',
    title: '克隆项目并启动服务',
    description: '进入项目目录，创建 .env.dev，执行 docker compose up -d --build。',
  },
  {
    label: '03 · 配置模型',
    title: '填写 Key 让项目开始工作',
    description: '在前端页面填写 API Key、Model ID 等参数，或通过 .env.dev 文件配置。',
  },
];

const checkpoints = [
  {
    title: 'Docker Desktop 已经启动',
    description: '不是只装好了，而是 `docker info` 能正常返回环境信息。',
  },
  {
    title: '你现在就在项目根目录',
    description: '当前目录至少能看到 `docker-compose.yml`、`backend`、`frontend`。',
  },
  {
    title: '你手里有可用的模型 API Key',
    description: '项目跑起来后，下一步就是填模型参数。没有 API Key，页面能开也无法真正跑任务。',
  },
];

const heroFacts = [
  {value: '3', label: '个部署步骤'},
  {value: '10', label: '个工作流阶段'},
  {value: '3', label: '篇常见问题'},
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <header className={styles.heroBanner}>
      <div className={clsx('container', styles.heroShell)}>
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>MathModelAgent Documentation</span>
          <Heading as="h1" className={styles.heroTitle}>
            MathModelAgent
            <span className={styles.heroAccent}>三步部署，把项目跑起来</span>
          </Heading>
          <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
          <p className={styles.heroDescription}>
            {siteConfig.title}
            这套文档将第一次部署分为三步：安装 Docker、部署项目、配置模型。其他问题放在常见问题中。
          </p>
          <div className={styles.heroActions}>
            <Link className={clsx('button button--primary button--lg', styles.primaryAction)} to="/docs">
              先看文档概览
            </Link>
            <Link className={clsx('button button--secondary button--lg', styles.secondaryAction)} to="/docs/getting-started/setup-docker">
              从第一步开始
            </Link>
          </div>
        </div>

        <div className={styles.heroPanel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelKicker}>按顺序往下做</span>
            <span className={styles.panelStatus}>第一次部署就按下面三步走。</span>
          </div>

          <div className={styles.metricGrid}>
            {heroFacts.map((item) => (
              <div key={item.label} className={styles.metricCard}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <div className={styles.panelRouteList}>
            {entryRoutes.map((item) => (
              <Link key={item.title} className={styles.panelRoute} to={item.to}>
                <span className={styles.panelRouteTag}>{item.label}</span>
                <strong>{item.title}</strong>
              </Link>
            ))}
          </div>

          <div className={styles.panelNote}>
            <p>先把 Docker 路线走通，其他问题统一去常见问题里查。</p>
          </div>
        </div>
      </div>
    </header>
  );
}

function EntryCard({
  label,
  title,
  description,
  to,
  action,
}: {
  label: string;
  title: string;
  description: string;
  to: string;
  action: string;
}) {
  return (
    <article className={styles.entryCard}>
      <span className={styles.entryTag}>{label}</span>
      <Heading as="h3" className={styles.cardTitle}>
        {title}
      </Heading>
      <p className={styles.cardDescription}>{description}</p>
      <Link className={styles.entryAction} to={to}>
        {action}
      </Link>
    </article>
  );
}

function WorkflowCard({label, title, description}: {label: string; title: string; description: string}) {
  return (
    <article className={styles.workflowCard}>
      <span className={styles.workflowLabel}>{label}</span>
      <Heading as="h3" className={styles.workflowTitle}>
        {title}
      </Heading>
      <p className={styles.workflowDescription}>{description}</p>
    </article>
  );
}

function CheckpointCard({title, description}: {title: string; description: string}) {
  return (
    <article className={styles.checkpointCard}>
      <Heading as="h3" className={styles.checkpointTitle}>
        {title}
      </Heading>
      <p className={styles.checkpointDescription}>{description}</p>
    </article>
  );
}

function SectionHeading({eyebrow, title, description}: {eyebrow: string; title: string; description: string}) {
  return (
    <div className={styles.sectionHeading}>
      <span className={styles.sectionEyebrow}>{eyebrow}</span>
      <Heading as="h2" className={styles.sectionTitle}>
        {title}
      </Heading>
      <p className={styles.sectionDescription}>{description}</p>
    </div>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout title="首页" description="MathModelAgent 文档站">
      <HomepageHeader />
      <main className={styles.pageMain}>
        <section className={styles.sectionBlock}>
          <div className="container">
            <SectionHeading
              eyebrow="Entry Points"
              title="第一次部署就按这三步往下做"
              description="安装 Docker → 部署项目 → 配置模型。部署之外的问题统一放进常见问题。"
            />

            <div className={styles.entryGrid}>
              {entryRoutes.map((item) => (
                <EntryCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        <section className={clsx(styles.sectionBlock, styles.editorialSection)}>
          <div className="container">
            <div className={styles.editorialLayout}>
              <div>
                <span className={styles.sectionEyebrow}>Editorial Note</span>
                <Heading as="h2" className={styles.editorialTitle}>
                  好文档不是把信息铺开，而是让人少走弯路。
                </Heading>
              </div>
              <p className={styles.editorialBody}>
                这套站点最重要的不是信息多，而是顺序清楚。第一次部署只做三件事，其他问题后置。
              </p>
            </div>
          </div>
        </section>

        <section className={styles.sectionBlock}>
          <div className="container">
            <SectionHeading
              eyebrow="Read Order"
              title="建议按这个顺序阅读"
              description="安装并启动 Docker，克隆项目并执行 docker compose up，最后配置模型 Key。"
            />

            <div className={styles.workflowGrid}>
              {readingFlow.map((item) => (
                <WorkflowCard key={item.label} {...item} />
              ))}
            </div>
          </div>
        </section>

        <section className={styles.sectionBlock}>
          <div className="container">
            <SectionHeading
              eyebrow="Before You Start"
              title="开始前先确认这三件事"
              description="这三个条件如果都满足，后面的部署与配置过程会顺很多。"
            />

            <div className={styles.checkpointGrid}>
              {checkpoints.map((item) => (
                <CheckpointCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        <section className={clsx(styles.sectionBlock, styles.ctaSection)}>
          <div className="container">
            <div className={styles.ctaPanel}>
              <div>
                <span className={styles.sectionEyebrow}>Modeling Workflow</span>
                <Heading as="h2" className={styles.ctaTitle}>
                  部署完成后，了解十步建模工作流
                </Heading>
                <p className={styles.sectionDescription}>
                  MathModelAgent 将数学建模竞赛分为 10 个阶段：题目分析 → 数据预处理 → 建模 → 敏感性分析 → 学术写作 → 构建 PDF → AI 报告 → 全文审查。
                </p>
              </div>

              <div className={styles.ctaActions}>
                <Link className={clsx('button button--primary button--lg', styles.primaryAction)} to="/docs/workflow/overview">
                  查看工作流概览
                </Link>
                <Link className={clsx('button button--secondary button--lg', styles.secondaryAction)} to="/docs/reference/algorithm-selection">
                  算法选择指南
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className={clsx(styles.sectionBlock, styles.ctaSection)}>
          <div className="container">
            <div className={styles.ctaPanel}>
              <div>
                <span className={styles.sectionEyebrow}>Start Here</span>
                <Heading as="h2" className={styles.ctaTitle}>
                  如果你现在只想做一件事，就从第一步开始，不要跳步骤。
                </Heading>
              </div>

              <div className={styles.ctaActions}>
                <Link className={clsx('button button--primary button--lg', styles.primaryAction)} to="/docs">
                  从概览开始
                </Link>
                <Link className={clsx('button button--secondary button--lg', styles.secondaryAction)} to="/docs/getting-started/setup-docker">
                  打开第一步
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
