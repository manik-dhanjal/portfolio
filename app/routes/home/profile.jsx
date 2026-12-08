import profileImgLarge from '~/assets/profile-large.jpg';
import profileImgPlaceholder from '~/assets/profile-placeholder.jpg';
import profileImg from '~/assets/profile.jpg';
import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Image } from '~/components/image';
import { Link } from '~/components/link';
import { List, ListItem } from '~/components/list';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { Fragment, useState } from 'react';
import { classes, media } from '~/utils/style';
import katakana from './katakana.svg';
import waheguru from './waheguru-90.svg';
import styles from './profile.module.css';
import myProfile from '~/assets/my-profile.jpeg';

const Highlight = ({ children }) => (
  <strong className={styles.highlight}>{children}</strong>
);

const ProfileText = ({ visible, titleId }) => (
  <Fragment>
    <Heading className={styles.title} data-visible={visible} level={3} id={titleId}>
      <DecoderText text="Hi there" start={visible} delay={500} />
    </Heading>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I’m Manik Dhanjal, a Technical Manager on the telematics platform at{' '}
      <Link href="https://www.escortskubota.com">Escorts Kubota</Link>, where I’m also the
      only engineer from our shared services team on the myKubota and Autosteer platforms.
      Before that I spent two and a half years at{' '}
      <Link href="https://www.ford.com">Ford</Link> building their EV charging platform. I
      love the hard parts of backend work: distributed systems, payments that can never
      charge anyone twice, and observability that tells me what broke before a customer
      does.
    </Text>
    <Text
      className={classes(styles.description, styles.lead)}
      data-visible={visible}
      size="l"
      as="p"
    >
      A few of the hardest things I’ve built:
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="div">
      <List className={styles.highlights}>
        <ListItem>
          <Highlight>Charging Console</Highlight> at Ford, a Kafka based change data
          capture and event replay platform that ingests{' '}
          <Highlight>100M+ events a month</Highlight> and cut L3 incident resolution from{' '}
          <Highlight>weeks to hours</Highlight>.
        </ListItem>
        <ListItem>
          Moved Ford’s charging data ingestion from HTTPS to Kafka for{' '}
          <Highlight>6x the throughput</Highlight>, and designed the circuit breakers that
          kept revenue critical charging services at <Highlight>99.99% uptime</Highlight>.
        </ListItem>
        <ListItem>
          Hot, warm and cold storage tiers on MongoDB Atlas with S3 archival:{' '}
          <Highlight>35% faster reads, 80% faster writes</Highlight> and 15% lower storage
          costs.
        </ListItem>
        <ListItem>
          <Highlight>Subscription checkout for myKubota</Highlight>, live and taking
          payments in the US and Canada, plus <Highlight>6x faster</Highlight> page loads
          as our user sessions grew.
        </ListItem>
        <ListItem>
          The <Highlight>Autosteer purchase flow</Highlight> end to end, from Stripe
          checkout to Hexagon NovAtel activation, with Redis locks and idempotency guards
          so a flaky network never bills anyone twice.
        </ListItem>
        <ListItem>
          A <Highlight>production RAG chatbot</Highlight> at Ford that answers EV fleet
          charging questions straight from our documentation.
        </ListItem>
      </List>
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      Before Ford I built government web apps and games at 2626 Creative Studio used by{' '}
      <Highlight>10,000+ people a month</Highlight>, and Poshan Gyan, India’s first
      nutrition multimedia repository, which crossed 2,400 users in its first month. If
      you’re curious about the tools I use, check out my{' '}
      <Link href="/skills">skills page</Link>.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      In my spare time I like to pamper my bike, go for long rides, tinker with ESP32
      boards and hang out with my dog. I write about that side of my life on my{' '}
      <Link href="/life">life page</Link>. I’m always down for hearing about new projects,
      so feel free to drop me a line.
    </Text>
  </Fragment>
);

export const Profile = ({ id, visible, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;

  return (
    <Section
      className={styles.profile}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible || focused} timeout={0}>
        {({ visible, nodeRef }) => (
          <div className={styles.content} ref={nodeRef}>
            <div className={styles.column}>
              <ProfileText visible={visible} titleId={titleId} />
              <Button
                secondary
                className={styles.button}
                data-visible={visible}
                href="/contact"
                icon="send"
              >
                Send me a message
              </Button>
            </div>
            <div className={styles.column}>
              <div className={styles.tag} aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={!visible}
                  collapseDelay={1000}
                />
                <div className={styles.tagText} data-visible={visible}>
                  About me
                </div>
              </div>
              <div className={styles.image}>
                <Image
                  reveal
                  delay={100}
                  placeholder={profileImgPlaceholder}
                  srcSet={`${myProfile} 480w, ${myProfile} 960w`}
                  width={960}
                  height={1280}
                  sizes={`(max-width: ${media.mobile}px) 100vw, 480px`}
                  alt="Me smiling like a goofball in hills of wayanad"
                />
                <svg className={styles.svg} data-visible={visible}>
                  <use href={`${waheguru}#waheguru-profile`} />
                </svg>
              </div>
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
};
