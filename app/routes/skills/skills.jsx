import usesBackgroundPlaceholder from '~/assets/uses-background-placeholder.jpg';
import usesBackground from '~/assets/uses-background.mp4';
import { Footer } from '~/components/footer';
import { Link } from '~/components/link';
import { List, ListItem } from '~/components/list';
import { Table, TableBody, TableCell, TableHeadCell, TableRow } from '~/components/table';
import {
  ProjectBackground,
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from '~/layouts/project';
import { baseMeta } from '~/utils/meta';
import styles from './skills.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Skills',
    description: 'A list of software, tools, and technologies I use to do my thing',
  });
};

const SkillsSection = ({ heading, children }) => (
  <ProjectSection padding="none" className={styles.section}>
    <ProjectSectionContent>
      <ProjectTextRow width="m">
        <ProjectSectionHeading>{heading}</ProjectSectionHeading>
        <ProjectSectionText as="div">
          <List>{children}</List>
        </ProjectSectionText>
      </ProjectTextRow>
    </ProjectSectionContent>
  </ProjectSection>
);

export const Skills = () => {
  return (
    <>
      <ProjectContainer className={styles.skills}>
        <ProjectBackground
          src={usesBackground}
          placeholder={usesBackgroundPlaceholder}
          opacity={0.7}
        />
        <ProjectHeader
          title="Skills"
          description="A somewhat comprehensive list of softwares, tools, apps, hardware, and more that I use on a daily basis to code and build things. And yeah, that is a Johnny Mnemonic GIF in the background."
        />
        <SkillsSection heading="Backend - Engineering">
          <ListItem>
            I know my way around a few programming languages, but I primarily use{' '}
            <Link href="https://kotlinlang.org/">Kotlin</Link>,{' '}
            <Link href="https://www.java.com/">Java</Link>,{' '}
            <Link href="https://www.typescriptlang.org/">TypeScript</Link>,{' '}
            <Link href="https://www.python.org/">Python</Link>,{' '}
            <Link href="https://go.dev/">Go</Link> and{' '}
            <Link href="https://isocpp.org/">C++</Link>.
          </ListItem>
          <ListItem>
            Most of my services are built with{' '}
            <Link href="https://spring.io/projects/spring-boot">Spring Boot</Link> and{' '}
            <Link href="https://nestjs.com/">NestJS</Link> on{' '}
            <Link href="https://nodejs.org/">Node.js</Link>. For smaller APIs I reach for{' '}
            <Link href="https://expressjs.com/">Express.js</Link> or{' '}
            <Link href="https://fastapi.tiangolo.com/">FastAPI</Link>. I’ve also led a
            rewrite of a Go microservice to NestJS that cut our feature development time
            by 35%.
          </ListItem>
          <ListItem>
            My services talk to each other over REST and{' '}
            <Link href="https://grpc.io/">gRPC</Link>. At Kubota I built gRPC streaming
            endpoints that carry real time vehicle telemetry between microservices.
          </ListItem>
          <ListItem>
            For payments I use <Link href="https://stripe.com/">Stripe</Link>: checkout
            sessions, webhooks with retry handling, idempotency keys and Redis locks, so a
            flaky network never bills anyone twice.
          </ListItem>
          <ListItem>
            I’ve built auth that holds up when things go wrong, like an{' '}
            <Link href="https://oauth.net/2/">OAuth 2.0</Link> framework with Redis
            caching and exponential back off, and a custom{' '}
            <Link href="https://konghq.com/">Kong</Link> plugin in Go for single sign on.
            I also work with{' '}
            <Link href="https://learn.microsoft.com/en-us/azure/active-directory-b2c/overview">
              Azure AD B2C
            </Link>{' '}
            for sign up and SSO.
          </ListItem>
          <ListItem>
            I test with <Link href="https://jestjs.io/">Jest</Link>, poke at APIs with{' '}
            <Link href="https://www.postman.com/">Postman</Link>, and ship through CI/CD
            pipelines on{' '}
            <Link href="https://github.com/features/actions">GitHub Actions</Link> and{' '}
            <Link href="https://www.atlassian.com/software/bitbucket/features/pipelines">
              Bitbucket Pipelines
            </Link>
            . When something is boring and repetitive I automate it, like a{' '}
            <Link href="https://pptr.dev/">Puppeteer</Link> script that saved 40+ hours of
            manual data entry every month.
          </ListItem>
        </SkillsSection>
        <SkillsSection heading="Data - Messaging">
          <ListItem>
            I use <Link href="https://kafka.apache.org/">Apache Kafka</Link> as the data
            backbone for most of my systems, from change data capture to event replay and
            high throughput ingestion. It’s a great way to decouple services and scale
            them independently. I’ve run a pipeline ingesting 100M+ events a month, with
            batch consumers and bulk writes that made database writes 5x faster.
          </ListItem>
          <ListItem>
            For background jobs I use <Link href="https://bullmq.io/">BullMQ</Link>, and
            for pushing live updates to users I use WebSockets and{' '}
            <Link href="https://socket.io/">Socket.IO</Link>.
          </ListItem>
          <ListItem>
            I use <Link href="https://www.mysql.com/">MySQL</Link> and{' '}
            <Link href="https://www.postgresql.org/">PostgreSQL</Link> when I need to
            ensure data integrity, and{' '}
            <Link href="https://www.mongodb.com/atlas">MongoDB Atlas</Link> when I need a
            flexible schema, including its tiered storage and vector search. When the data
            is really a graph, I use <Link href="https://neo4j.com/">Neo4j</Link>. And
            when I need speed, I reach for <Link href="https://redis.io/">Redis</Link>.
            It’s like the sports car of databases!
          </ListItem>
          <ListItem>
            I spend a lot of time making slow things fast: composite indexes, query
            rewrites, caching and hot, warm and cold storage tiers. One report
            optimisation at Ford cut database CPU by 25% and server costs by 20%.
          </ListItem>
        </SkillsSection>
        <SkillsSection heading="Observability - Reliability">
          <ListItem>
            I care a lot about knowing what’s happening in production. I use{' '}
            <Link href="https://newrelic.com/">New Relic</Link> APM,{' '}
            <Link href="https://opentelemetry.io/">OpenTelemetry</Link> and{' '}
            <Link href="https://www.datadoghq.com/">Datadog</Link> for tracing, and{' '}
            <Link href="https://prometheus.io/">Prometheus</Link> and{' '}
            <Link href="https://grafana.com/">Grafana</Link> for metrics and dashboards.
          </ListItem>
          <ListItem>
            I add structured JSON logs with correlation IDs to my services, so I can
            follow a single request from start to finish.
          </ListItem>
          <ListItem>
            I set up the alerts that matter: synthetic monitors on critical endpoints,
            Kafka consumer lag dashboards, and log based Slack alerts when a payment job
            fails.
          </ListItem>
          <ListItem>
            For reliability I lean on circuit breakers, retries with back off, fault
            isolation and clear SLOs. That’s how we kept revenue critical EV charging
            services at 99.99% uptime at Ford.
          </ListItem>
        </SkillsSection>
        <SkillsSection heading="Cloud - Infrastructure">
          <ListItem>
            At work I run{' '}
            <Link href="https://docs.docker.com/engine/swarm/">Docker Swarm</Link> on{' '}
            <Link href="https://azure.microsoft.com/">Azure</Link> VMs, provisioned with{' '}
            <Link href="https://www.terraform.io/">Terraform</Link> and managed with{' '}
            <Link href="https://www.portainer.io/">Portainer</Link>. For reverse proxies I
            use <Link href="https://www.nginx.com/">Nginx</Link> and{' '}
            <Link href="https://traefik.io/">Traefik</Link>.
          </ListItem>
          <ListItem>
            I use <Link href="https://www.docker.com/">Docker</Link> for everything,
            including local development and debugging, and I’ve worked a lot with{' '}
            <Link href="https://kubernetes.io/">Kubernetes</Link> and{' '}
            <Link href="https://aws.amazon.com/">AWS</Link> (EC2, ECS, Elastic Beanstalk,
            S3, ELB, SQS, Lambda etc.).
          </ListItem>
          <ListItem>
            For my own projects and client sites I deploy to{' '}
            <Link href="https://pages.cloudflare.com/">Cloudflare Pages</Link>,{' '}
            <Link href="https://www.netlify.com/">Netlify</Link>,{' '}
            <Link href="https://vercel.com/">Vercel</Link> and{' '}
            <Link href="https://render.com/">Render</Link>, usually with separate dev and
            production environments.
          </ListItem>
        </SkillsSection>
        <SkillsSection heading="AI - ML">
          <ListItem>
            I’ve shipped a production RAG chatbot that answers questions straight from
            company documentation, using LLMs and a vector database.
          </ListItem>
          <ListItem>
            I work with LLMs, AI agents and the{' '}
            <Link href="https://modelcontextprotocol.io/">Model Context Protocol</Link>,
            using <Link href="https://www.langchain.com/">LangChain</Link> and vector
            databases, and I’ve fine tuned LLMs as well.
          </ListItem>
          <ListItem>
            To really understand what happens underneath, I built{' '}
            <Link href="https://github.com/manik-dhanjal/skynet">Skynet</Link>, a neural
            network engine from scratch in Python and{' '}
            <Link href="https://numpy.org/">NumPy</Link> with its own forward pass,
            backpropagation and gradient descent. For everything else I use{' '}
            <Link href="https://pytorch.org/">PyTorch</Link> and{' '}
            <Link href="https://scikit-learn.org/">scikit-learn</Link>.
          </ListItem>
          <ListItem>
            I’m also doing research on optimizing the{' '}
            <Link href="https://en.wikipedia.org/wiki/Byte_pair_encoding">BPE</Link>{' '}
            algorithm for efficient pre-tokenization to enable better text representation
            of languages other than English. I’m excited to see where this research takes
            me and how it can contribute to the field of AI and LLMs.
          </ListItem>
        </SkillsSection>
        <SkillsSection heading="Frontend - UI/UX">
          <ListItem>
            <Link href="https://reactjs.org/">React</Link> and{' '}
            <Link href="https://angular.io/">Angular</Link> are my front end Javascript
            libraries of choice. The atomic component mental model is the first thing that
            truly made sense to me as an engineer. I also use{' '}
            <Link href="https://reactnative.dev/">React Native</Link> for mobile app
            development.
          </ListItem>
          <ListItem>
            These days I build websites with{' '}
            <Link href="https://nextjs.org/">Next.js</Link>,{' '}
            <Link href="https://remix.run/">Remix</Link> and{' '}
            <Link href="https://www.gatsbyjs.com/">Gatsby</Link>, and dashboards with{' '}
            <Link href="https://vitejs.dev/">Vite</Link> and{' '}
            <Link href="https://tanstack.com/query">TanStack Query</Link>.
          </ListItem>
          <ListItem>
            I care about speed and SEO: static generation, image optimisation and
            structured data. Moving a blog to Gatsby once cut its page load time by 43%.
          </ListItem>
          <ListItem>
            For 3D effects and image shaders I use{' '}
            <Link href="https://threejs.org/">three.js</Link>. It has a bit of a learning
            curve but you can do some really powerful stuff with it.
          </ListItem>
          <ListItem>
            For adding Styles I’ve used{' '}
            <Link href="https://tailwindcss.com/">Tailwind CSS</Link> and{' '}
            <Link href="https://mui.com/">Material UI</Link>. They help me build
            responsive and visually appealing interfaces quickly. I also use{' '}
            <Link href="https://styled-components.com/">Styled Components</Link> for
            styling my React components and{' '}
            <Link href="https://sass-lang.com/">Sass</Link> for writing more maintainable
            and modular CSS.
          </ListItem>
          <ListItem>
            I’m familiar with tools like <Link href="https://graphql.org/">GraphQL</Link>,{' '}
            <Link href="https://firebase.google.com/">Firebase</Link>,{' '}
            <Link href="https://webrtc.org/">WebRTC</Link>,{' '}
            <Link href="https://wordpress.org/">WordPress</Link>, and{' '}
            <Link href="https://www.shopify.com/">Shopify</Link>. They are great for
            building specific use cases and I’ve used them in various projects.
          </ListItem>
          <ListItem>
            <Link href="https://www.figma.com">Figma</Link> is my primary tool for UI
            design these days. Made the switch from AdobeXD in 2022 and haven’t looked
            back.
          </ListItem>
        </SkillsSection>
        <SkillsSection heading="Hardware - Tinkering">
          <ListItem>
            Outside work I’ve started building with{' '}
            <Link href="https://www.espressif.com/en/products/socs/esp32-s3">
              ESP32-S3
            </Link>{' '}
            boards, I2S microphones and amplifiers, and a soldering iron. Right now I’m
            building an LLM powered voice assistant and a WiFi music player. I write about
            it on my <Link href="/life/teaching-an-esp32-to-talk">life page</Link>.
          </ListItem>
        </SkillsSection>
        <SkillsSection heading="Problem Solving">
          <ListItem>
            I’ve enjoyed competitive programming for years on{' '}
            <Link href="https://leetcode.com/">LeetCode</Link>,{' '}
            <Link href="https://codeforces.com/">Codeforces</Link>,{' '}
            <Link href="https://atcoder.jp/">AtCoder</Link>,{' '}
            <Link href="https://www.codechef.com/">CodeChef</Link> and{' '}
            <Link href="https://www.hackerrank.com/">HackerRank</Link>. I’ve solved 300+
            problems, I have 5 stars in Java on HackerRank, and I ranked 4th in my
            institute on <Link href="https://www.geeksforgeeks.org/">GeeksforGeeks</Link>.
          </ListItem>
        </SkillsSection>
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow stretch width="m">
              <ProjectSectionHeading>System</ProjectSectionHeading>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableHeadCell>Laptop</TableHeadCell>
                    <TableCell>Macbook Pro 14″</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Operating system</TableHeadCell>
                    <TableCell>MacOS</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Browser</TableHeadCell>
                    <TableCell>Chrome/Firefox</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Monitors</TableHeadCell>
                    <TableCell>2 - Dell UltraSharp 24" Monitors</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Keyboard</TableHeadCell>
                    <TableCell>Logitech MX keys S</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Mouse</TableHeadCell>
                    <TableCell>Logitech MX Master 3</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHeadCell>Headphones</TableHeadCell>
                    <TableCell>Sony XM5/Apple Airpods</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </>
  );
};
