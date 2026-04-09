import { Achievement, Initiative, Testimonial, NewsArticle } from '../types';

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'Empowerment of 500+ Widows',
    description: 'Launched a comprehensive vocational training and micro-grant scheme for widows of fallen heroes.',
    date: '2024',
    image: 'https://picsum.photos/seed/empower/800/600'
  },
  {
    id: '2',
    title: 'NAFOWA Cancer Awareness Campaign',
    description: 'Spearheaded a nationwide awareness and screening program reaching over 10,000 women.',
    date: '2023',
    image: 'https://picsum.photos/seed/cancer/800/600'
  },
  {
    id: '3',
    title: 'Educational Excellence Awards',
    description: 'Established a scholarship fund for children of non-commissioned officers across all Air Force bases.',
    date: '2023',
    image: 'https://picsum.photos/seed/edu/800/600'
  }
];

export const initiatives: Initiative[] = [
  {
    id: '1',
    title: 'Project Hope',
    shortDescription: 'Providing sustainable livelihoods for vulnerable women in military communities.',
    fullDescription: 'Project Hope is a flagship initiative designed to bridge the economic gap for women in military barracks. Through skill acquisition in tailoring, catering, and digital literacy, we empower them to become breadwinners.',
    objectives: [
      'Provide vocational training to 1000 women annually',
      'Establish a cooperative society for easy access to credit',
      'Create a marketplace for barrack-made products'
    ],
    impact: 'Over 1,200 women have successfully started small businesses, increasing household income by an average of 40%.',
    beneficiaries: 'Military spouses, widows, and young girls in Air Force communities.',
    image: new URL('../assets/ngozi-aneke-project-hope.jpg', import.meta.url).href,
    gallery: [
      'https://picsum.photos/seed/hope1/800/600',
      'https://picsum.photos/seed/hope2/800/600',
      'https://picsum.photos/seed/hope3/800/600'
    ]
  },
  {
    id: '2',
    title: 'Health First Initiative',
    shortDescription: 'Maternal and child health advocacy across Nigerian Air Force medical centers.',
    fullDescription: 'This initiative focuses on reducing maternal mortality and improving child health outcomes through regular check-ups, immunization drives, and health education.',
    objectives: [
      'Renovate 5 primary health care centers',
      'Distribute 5000 delivery kits to expectant mothers',
      'Conduct monthly health seminars'
    ],
    impact: 'Significant reduction in infant mortality rates within the targeted communities and 100% immunization coverage in 3 bases.',
    beneficiaries: 'Expectant mothers and children under 5.',
    image: new URL('../assets/health-first-initiative.jpg', import.meta.url).href
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Mrs. Fatima Bello',
    role: 'Beneficiary, Project Hope',
    content: 'Mrs. Aneke\'s vision has transformed my life. I went from being a struggling widow to owning a successful catering business.',
    image: 'https://picsum.photos/seed/fatima/200/200'
  },
  {
    id: '2',
    name: 'Air Commodore S. Usman',
    role: 'Director of Medical Services',
    content: 'The Health First Initiative has brought a new level of care to our barracks. Her leadership is truly inspiring.',
    image: 'https://picsum.photos/seed/usman/200/200'
  }
];

export const newsArticles: NewsArticle[] = [
  {
    id: '1',
    title: 'NAFOWA President Visits Wounded Warriors',
    excerpt: 'Mrs. Ngozi Aneke spent the day with personnel receiving treatment at the Air Force Hospital...',
    content: 'Full article content goes here. It describes the visit in detail, the words of encouragement shared, and the donations made to the hospital.',
    date: 'March 15, 2024',
    image: 'https://picsum.photos/seed/news1/800/500',
    category: 'News'
  },
  {
    id: '2',
    title: 'New Vocational Center Commissioned in Lagos',
    excerpt: 'A state-of-the-art vocational training center was opened today to serve the Sam Ethnan Air Force Base...',
    content: 'Full article content about the new center, its facilities, and the expected impact on the local community.',
    date: 'February 28, 2024',
    image: 'https://picsum.photos/seed/news2/800/500',
    category: 'Media'
  }
];
