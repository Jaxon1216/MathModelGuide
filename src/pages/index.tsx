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
    title: '先下载 Docker',
    description:
      '第一次部署不要先研究模型参数，先把 Docker 装好。对 macOS、Windows、Linux 来说，这都是最省事的入口。',
    to: '/docs/getting-started/install-docker',
    action: '看第一步',
  },
  {
    label: '第二步',
    title: '确认 Docker 真在运行',
    description:
      '应用装好了还不够，真正的标准是 `docker info` 能正常返回。先把 Docker 自己跑通，再进项目。',
    to: '/docs/getting-started/start-docker',
    action: '看第二步',
  },
  {
    label: '第三步',
    title: '进入项目并运行 Compose',
    description:
      '等 Docker 可用后，再进入项目目录执行 `docker compose up -d --build`，把前端、后端和 Redis 一次性拉起来。',
    to: '/docs/getting-started/docker-deploy',
    action: '看第三步',
  },
  {
    label: '第四步',
    title: '页面打开后再填写 Key',
    description:
      '页面能打开以后，最后再去填 `API Type`、`API Key`、`Model ID` 这些字段。到这一步，项目才算真的能用。',
    to: '/docs/getting-started/fill-key',
    action: '看第四步',
  },
];

const readingFlow = [
  {
    label: '01 · 先装 Docker',
    title: '先把运行环境装起来',
    description: '第一次部署先把 Docker 装好，不要一上来就研究模型参数，顺序错了只会让问题越看越乱。',
  },
  {
    label: '02 · 再确认 Docker 可用',
    title: '标准不是装完，而是 `docker info` 正常',
    description: '应用装上了不等于 Docker 已经真的跑起来。第二步的目标只有一个：确保 Docker daemon 可以正常工作。',
  },
  {
    label: '03 · 进入项目跑 Compose',
    title: '把前后端和 Redis 一次拉起来',
    description: '只有当前三项服务都起来了，浏览器里能打开前端页面，你才有必要继续看 Key 怎么填。',
  },
  {
    label: '04 · 最后填 Key',
    title: '让项目真正开始工作',
    description: '服务起来以后，再去填 `API Key`、`Model ID` 和可选的 `Base URL`。部署问题和模型配置问题不要混着排查。',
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
  {value: '4', label: '个部署步骤'},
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
            <span className={styles.heroAccent}>先把它跑起来，再慢慢配细节</span>
          </Heading>
          <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
          <p className={styles.heroDescription}>
            {siteConfig.title}
            这套文档现在不再让你先自己判断入口，而是把第一次部署压成四步：下载 Docker、运行 Docker、进入项目跑 compose、最后填写 key。其他问题统一放到常见问题里。
          </p>
          <div className={styles.heroActions}>
            <Link className={clsx('button button--primary button--lg', styles.primaryAction)} to="/docs">
              先看文档概览
            </Link>
            <Link className={clsx('button button--secondary button--lg', styles.secondaryAction)} to="/docs/getting-started/install-docker">
              从第一步开始
            </Link>
          </div>
        </div>

        <div className={styles.heroPanel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelKicker}>按顺序往下做</span>
            <span className={styles.panelStatus}>第一次部署就按下面四步走，不要来回跳。</span>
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
              title="第一次部署就按这四步往下做"
              description="现在不再把快速开始和各种问题混在一起。先把四步做完，部署之外的问题统一放进常见问题。"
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
                这套站点现在最重要的事情不是“信息更多”，而是顺序更清楚。第一次部署只做四件事，其他问题全部后置。
              </p>
            </div>
          </div>
        </section>

        <section className={styles.sectionBlock}>
          <div className="container">
            <SectionHeading
              eyebrow="Read Order"
              title="建议按这个顺序阅读"
              description="先装 Docker，再确认 Docker 可用，再跑 Compose，最后填 Key。不要把部署和配置混在一起处理。"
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
                <Link className={clsx('button button--secondary button--lg', styles.secondaryAction)} to="/docs/getting-started/install-docker">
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
