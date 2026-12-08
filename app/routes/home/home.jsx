import mountainDesign from '~/assets/mountain-design-desktop.jpg';
import mountainDesignLarge from '~/assets/mountain-design-desktop-large.jpg';
import mountainDesignPlaceholder from '~/assets/mountain-design-desktop-placeholder.jpg';
import vishwakarmaHome from '~/assets/vishwakarma-mobile-home.jpg';
import vishwakarmaHomeLarge from '~/assets/vishwakarma-mobile-home-large.jpg';
import vishwakarmaHomePlaceholder from '~/assets/vishwakarma-mobile-home-placeholder.jpg';
import vishwakarmaProducts from '~/assets/vishwakarma-mobile-products.jpg';
import vishwakarmaProductsLarge from '~/assets/vishwakarma-mobile-products-large.jpg';
import vishwakarmaProductsPlaceholder from '~/assets/vishwakarma-mobile-products-placeholder.jpg';
import shaliniNarayanan from '~/assets/shalini-narayanan-desktop.jpg';
import shaliniNarayananLarge from '~/assets/shalini-narayanan-desktop-large.jpg';
import shaliniNarayananPlaceholder from '~/assets/shalini-narayanan-desktop-placeholder.jpg';
import shopManagement from '~/assets/shop-management-system-desktop.jpg';
import shopManagementLarge from '~/assets/shop-management-system-desktop-large.jpg';
import shopManagementPlaceholder from '~/assets/shop-management-system-desktop-placeholder.jpg';
import meswakLogin from '~/assets/meswak-login.jpeg';
import meswakLoginPlaceholder from '~/assets/meswak-login-placeholder.jpg';
import meswakViewSurvey from '~/assets/meswak-view-survey.jpeg';
import meswakViewSurveyPlaceholder from '~/assets/meswak-view-survey-placeholder.jpg';
import thinkinghatzzzDesktopLarge from '~/assets/thinkinghatzzz-desktop-large.webp';
import thinkinghatzzzDesktop from '~/assets/thinkinghatzz-desktop.webp';
import thinkinghatzzzPlaceholder from '~/assets/thinkinghatzzz-desktop-placeholder.jpg';
import { Footer } from '~/components/footer';
import { baseMeta } from '~/utils/meta';
import { Intro } from './intro';
import { Profile } from './profile';
import { ProjectSummary } from './project-summary';
import { createRef, useEffect, useRef, useState } from 'react';
import styles from './home.module.css';

// Prefetch draco decoader wasm
export const links = () => {
  return [
    {
      rel: 'prefetch',
      href: '/draco/draco_wasm_wrapper.js',
      as: 'script',
      type: 'text/javascript',
      importance: 'low',
    },
    {
      rel: 'prefetch',
      href: '/draco/draco_decoder.wasm',
      as: 'fetch',
      type: 'application/wasm',
      importance: 'low',
    },
  ];
};

export const meta = () => {
  return baseMeta({
    title: 'Engineer + Designer',
    description:
      'I’m Manik Dhanjal, a software engineer who builds distributed systems, payment flows, and web and mobile apps that scale. This is my portfolio.',
  });
};

// Newest work first. Every project gets a 3D laptop or phone mockup. Like the
// original layout, laptops sit on the right and phones on the left.
const projects = [
  {
    title: 'Mountain Design & The Dak Bungalows',
    description:
      'I rebuilt the website for Mountain Design & Build and their homestay, The Dak Bungalows, in Mauna, Uttarakhand. Working only from Wayback Machine snapshots of their old WordPress site, I recovered the text, photos and layout, then rebuilt it as a fast static Next.js site with a filterable gallery, a live weather badge and an enquiry form.',
    buttonText: 'View project',
    buttonLink: 'https://mountaindesign.in',
    model: {
      type: 'laptop',
      alt: 'The Mountain Design and The Dak Bungalows website',
      textures: [
        {
          srcSet: `${mountainDesign} 1280w, ${mountainDesignLarge} 2560w`,
          placeholder: mountainDesignPlaceholder,
        },
      ],
    },
  },
  {
    title: 'Vishwakarma Rolling Shutters',
    description:
      'I built the website for a rolling shutter workshop in Amroha with Gatsby, React, TypeScript and Tailwind. Every product page is generated from a single JSON file, enquiries come in through Netlify Forms, and I added LocalBusiness structured data to help with local search.',
    buttonText: 'View project',
    buttonLink: 'https://vishwakarmarollingshutters.in',
    model: {
      type: 'phone',
      alt: 'The Vishwakarma Rolling Shutters website on a phone',
      textures: [
        {
          srcSet: `${vishwakarmaHome} 375w, ${vishwakarmaHomeLarge} 750w`,
          placeholder: vishwakarmaHomePlaceholder,
        },
        {
          srcSet: `${vishwakarmaProducts} 375w, ${vishwakarmaProductsLarge} 750w`,
          placeholder: vishwakarmaProductsPlaceholder,
        },
      ],
    },
  },
  {
    title: 'Dr. Shalini Narayanan’s Portfolio',
    description:
      'I designed and built the portfolio website of Dr. Shalini Narayanan, a media academic, author, trainer and former Indian Information Service officer. All the content lives in simple JSON files so it’s easy to update, and GitHub Actions deploys it to Netlify with separate dev and production environments.',
    buttonText: 'View project',
    buttonLink: 'https://shalininarayanan.in',
    model: {
      type: 'laptop',
      alt: 'Dr. Shalini Narayanan’s portfolio website',
      textures: [
        {
          srcSet: `${shaliniNarayanan} 1280w, ${shaliniNarayananLarge} 2560w`,
          placeholder: shaliniNarayananPlaceholder,
        },
      ],
    },
  },
  {
    title: 'Shop Management System',
    description:
      'A GST ready shop management system for small Indian businesses: inventory batches, orders, customers, suppliers and GST invoices in one place. I built the API with NestJS and MongoDB, the dashboard with React and MUI, and provisioned separate dev, stage and prod environments with Terraform.',
    buttonText: 'View on GitHub',
    buttonLink: 'https://github.com/manik-dhanjal/shop-management-system',
    model: {
      type: 'laptop',
      alt: 'The products screen of my shop management system',
      textures: [
        {
          srcSet: `${shopManagement} 1280w, ${shopManagementLarge} 2560w`,
          placeholder: shopManagementPlaceholder,
        },
      ],
    },
  },
  {
    title: 'Meswak Survey App',
    description:
      'I built a role based survey app for collecting customer feedback. Surveyors log in to conduct surveys, admins manage the data and download CSV reports, and new surveyors can register themselves, which makes managing a field team much easier.',
    buttonText: 'Download app',
    buttonLink:
      'https://www.dropbox.com/scl/fi/hl29q2mzrucroufc7fmeb/meswak.apk?rlkey=l0peotqyp1wgikzc9oq2dzbkv&st=pt627veg&dl=0',
    model: {
      type: 'phone',
      alt: 'App login screen',
      textures: [
        {
          srcSet: `${meswakLogin} 375w, ${meswakLogin} 750w`,
          placeholder: meswakLoginPlaceholder,
        },
        {
          srcSet: `${meswakViewSurvey} 375w, ${meswakViewSurvey} 750w`,
          placeholder: meswakViewSurveyPlaceholder,
        },
      ],
    },
  },
  {
    title: 'Thinkinghatzzz',
    description:
      'I built a modern, responsive website for ThinkingHatzz with WordPress and Elementor. The team can update their content on their own, and the site does a good job of showing off the agency’s services and clients.',
    buttonText: 'View project',
    buttonLink: 'https://thinkinghatzzz.com',
    model: {
      type: 'laptop',
      alt: 'The ThinkingHatzz agency website',
      textures: [
        {
          srcSet: `${thinkinghatzzzDesktop} 1280w, ${thinkinghatzzzDesktopLarge} 1920w`,
          placeholder: thinkinghatzzzPlaceholder,
        },
      ],
    },
  },
];

export const Home = () => {
  const [visibleSections, setVisibleSections] = useState([]);
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);
  const intro = useRef();
  const projectRefs = useRef(projects.map(() => createRef()));
  const details = useRef();

  useEffect(() => {
    const sections = [intro, ...projectRefs.current, details];

    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const section = entry.target;
            observer.unobserve(section);
            if (visibleSections.includes(section)) return;
            setVisibleSections(prevSections => [...prevSections, section]);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    sections.forEach(section => {
      sectionObserver.observe(section.current);
    });

    indicatorObserver.observe(intro.current);

    return () => {
      sectionObserver.disconnect();
      indicatorObserver.disconnect();
    };
  }, [visibleSections]);

  return (
    <div className={styles.home}>
      <Intro
        id="intro"
        sectionRef={intro}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />
      {projects.map((project, index) => {
        const sectionRef = projectRefs.current[index];

        return (
          <ProjectSummary
            key={project.title}
            id={`project-${index + 1}`}
            alternate={project.model.type === 'phone'}
            sectionRef={sectionRef}
            visible={visibleSections.includes(sectionRef.current)}
            index={index + 1}
            {...project}
          />
        );
      })}
      <Profile
        sectionRef={details}
        visible={visibleSections.includes(details.current)}
        id="details"
      />
      <Footer />
    </div>
  );
};
