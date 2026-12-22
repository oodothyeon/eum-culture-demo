/**
 * ============================================================
 *  Eum Culture (이음컬쳐) — Single source of truth for copy
 * ------------------------------------------------------------
 *  All Korean/English text, image paths and card items used by
 *  the landing page live here. Edit this file to change the
 *  site's content — components read directly from it.
 *
 *  Images are expected under `public/images/`. If a file is
 *  missing, components render a styled placeholder box with
 *  the expected filename instead, so the layout never breaks.
 * ============================================================
 */

// real brand assets are imported so the single-file build inlines them as data URIs
import logoEumCulture from '../assets/images/logo-eum-culture.png'
import logoHeader from '../assets/images/logo-header.png'
import whaleArt from '../assets/images/whale.svg'

export const siteContent = {
  brand: {
    nameKo: '이음컬쳐',
    nameEn: 'Eum Culture',
    logoImage: logoEumCulture, // full brand logo (used in the hero/body)
    logoImageHeader: logoHeader, // header-specific logo (used in the navbar)
  },

  nav: {
    links: [
      { label: 'Story', href: '#story' },
      { label: 'Capabilities', href: '#capabilities' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Contact', href: '#contact' },
    ],
  },

  hero: {
    id: 'story',
    headline: '모든 것을 잇다, 새로운 문화를 만들다',
    subheadline: 'CONNECTING EVERYTHING, CREATING NEW CULTURE',
    categoryTags: ['FESTIVAL', 'CONCERT', 'DRAMA & FILM', 'MUSIC', 'BRAND EVENT'],
    scrollCue: 'SCROLL DOWN TO EXPLORE',
    backgroundImage: '/images/hero-sky.jpg', // optional; flat CSS sky color is always rendered underneath
  },

  capabilities: {
    id: 'capabilities',
    eyebrow: 'WHAT WE DO',
    title: 'OUR CAPABILITIES',
    subtitle: '기획부터 실행, 프로모션까지 — 이음컬쳐가 문화의 모든 연결을 책임집니다',
    cards: [
      {
        number: '01',
        title: '콘텐츠 기획',
        description:
          '페스티벌, 콘서트, 방송, 브랜드 이벤트까지. 이음컬쳐만의 감각으로 새로운 문화 콘텐츠를 기획합니다.',
        image: '/images/capability-01.jpg',
      },
      {
        number: '02',
        title: '제작/실행',
        description:
          '무대, 연출, 운영, 안전까지. 현장의 모든 디테일을 책임지고 실행하여 완성도 높은 결과물을 만들어냅니다.',
        image: '/images/capability-02.jpg',
      },
      {
        number: '03',
        title: '캐스팅',
        description:
          '아티스트, MC, 배우, 스페셜 게스트까지. 콘텐츠의 성격에 꼭 맞는 인재를 발굴하고 연결합니다.',
        image: '/images/capability-03.jpg',
      },
      {
        number: '04',
        title: '마케팅/프로모션',
        description:
          'SNS, 언론, 티켓 오픈, 현장 프로모션까지. 더 많은 관객이 만날 수 있도록 전략적으로 알립니다.',
        image: '/images/capability-04.jpg',
      },
    ],
  },

  portfolio: {
    id: 'portfolio',
    eyebrow: 'SELECTED WORKS',
    title: 'FEATURED PORTFOLIO',
    subtitle: '이음컬쳐가 만들어낸 현장의 순간들',
    filters: ['FESTIVAL & EVENT', 'SERIES & MOVIE', 'CONCERT', 'MUSIC & PLAY'] as const,
    items: [
      {
        category: 'FESTIVAL & EVENT',
        title: '2023 순천만 정원박람회 개막식',
        image: '/images/portfolio-01.jpg',
      },
      {
        category: 'SERIES & MOVIE',
        title: 'JTBC 킹더랜드 / 힙하게',
        image: '/images/portfolio-02.jpg',
      },
      {
        category: 'CONCERT',
        title: 'YB Live in Australia / USA Concert',
        image: '/images/portfolio-03.jpg',
      },
      {
        category: 'FESTIVAL & EVENT',
        title: '2024 BNK 비전선포식',
        image: '/images/portfolio-04.jpg',
      },
      {
        category: 'MUSIC & PLAY',
        title: '2024 이음 여름음악회',
        image: '/images/portfolio-05.jpg',
      },
      {
        category: 'CONCERT',
        title: '2023 이음 전국투어 콘서트',
        image: '/images/portfolio-06.jpg',
      },
    ],
  },

  contact: {
    id: 'contact',
    eyebrow: 'GET IN TOUCH',
    title: 'CONTACT',
    items: [
      {
        icon: 'email',
        label: 'Email',
        value: 'jay@clapp.kr',
        href: 'mailto:jay@clapp.kr',
      },
      {
        icon: 'phone',
        label: 'Phone',
        value: '02-338-7000',
        href: 'tel:02-338-7000',
      },
      {
        icon: 'pin',
        label: 'Address',
        value: '서울특별시 마포구 동교로 22길 19, 6층(서교동)',
      },
    ],
  },

  footer: {
    id: 'footer',
    waterHeight: 420,
    whaleImage: whaleArt, // custom whale art (white whale illustration); falls back to inline SVG line-art
    bottomBar:
      'EUM CULTURE INC. | 02-338-7000 | bacardia@hanmail.net | 서울특별시 마포구 동교로 22길 19, 6층',
    copyright: '© EUM CULTURE INC. All rights reserved.',
  },
} as const

export type PortfolioCategory = (typeof siteContent.portfolio.filters)[number]
export type PortfolioItem = (typeof siteContent.portfolio.items)[number]
