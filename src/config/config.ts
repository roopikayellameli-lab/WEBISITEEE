// src/config/config.ts

export const getAsset = (path: string) => {
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/${path}`;
};

const siteConfig = {
  personal: {
    name: 'Roopika Yallamelli',
    title: 'Economics with Data Science-Student',
    image: getAsset('images/profile.png'), // Customize or replace with your profile image
    description:
      'I am a commerce student at P.Obul Reddy Public School with a strong focus on Applied Mathematics and financial analysis. Beyond the numbers, I am a passionate dancer and performer, blending analytical discipline with creative expression. Having built a solid foundation through my commerce certifications, I am dedicated to bridging the gap between quantitative logic and real world business applications.\n' +
      '\n' +
      'I am pursuing undergrad currently at Christ University Banglore, and am looking forward to working in the IT sector in the future.\n' +
      '\n' +
      'Summarize your education or certifications briefly and highlight your practical work.\n' +
      '\n' +
      'Optional: Add notable books, workshops, or training you deliver.',
    tagline: 'Navigating the intersection of commerce, calculus, and choreography.',
    location: 'Hyderabad, India',
  },

  seo: {
    title: 'Roopika Yallamelli- Data Science student',
    description: "Portfolio website showcasing your education, research, projects, and experience.",
  },

  animatedText: ['Student', 'Economics', 'Data sciences', 'Builder'],

  navigation: [
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
    { name: 'Research', url: '/research' },
    { name: 'Education', url: '/education' },
    { name: 'Experience', url: '/experience' },
    { name: 'Blogs', url: '/blogs' },
    { name: 'Resume', url: '/resume' },
    { name: 'Contact', url: '/contact' },
  ],

  // Static blog entries. Use getAsset so the URL respects NEXT_PUBLIC_BASE_PATH / next.config.basePath
  // Add more entries here as you add more static HTML blog files under public/static_page/
  blogs: [
    {
      title: 'Your Blog Title',
      url: getAsset('static_page/project_management_blog.html'), // Replace with your static HTML page
    },
  ],


  education: [
    {
      institution: 'Christ University, Bnaglore',
      degree: 'BSc Economics With Data Science',
      year: '2025-2029',
      image: getAsset('images/education/placeholder.png'),
      description: ['My focus is on econometric modeling and predictive analytics, using data science to decode market trends and drive strategic decisions. I bridge the gap between economic theory and technical execution through statistical programming and data-driven problem solving.'],
    },
    {
      institution: 'P.Obul Reddy Public School',
      degree: 'Commerce with Applied Maths',
      year: '2023-2025',
      image: getAsset('images/education/placeholder.png'),
      description: ['Learnt to integrate social sciences with quantitative analysis and financial literacy.'],
    },
  ],

// ✅ Unified MOOC + Certifications Section
  certifications: [
    {
      title: 'Your Certificate or Specialization',
      specialization: true,
      file: getAsset('images/education/Certifications/download.svg'),
      certificates: [
        { name: 'Course 1', file: getAsset('images/education/Certifications/download.svg') },
        { name: 'Course 2', file: getAsset('images/education/Certifications/download.svg') },
      ],
    },
    {
      title: 'Another Certificate',
      file: getAsset('images/education/Certifications/download.svg'),
    },
  ],



  // ✅ Experience section updated
  experience: [
    {
      title: 'Back-End Specialist',
      cardImage: getAsset('images/experience/placeholder.png'),
      place: 'FLEKT by Kirix',
      time: '(Jan 2026-Present)',
      desp: ['I am responsible for designing and maintaining organized data systems to ensure information is secure, accurate, and easily accessible for analysis. My work focuses on optimizing data structures to support efficient business operations and informed decision-making.'],
    },
    {
      title: 'Data Entry',
      cardImage: getAsset('images/experience/placeholder.png'),
      place: 'Acer Engineeers pvt. ltd',
      time: '(Aug 2025-Dec 2025)',
      desp: ['I specialize in accurate data migration, ensuring all records are systematically organized and up-to-date. Using Excel, I streamline information workflows through efficient data cleaning, formatting, and essential spreadsheet maintenance'],
    },
  ],


  // ✅ Projects section updated
  projects: [
    {
      title: 'Project Title 1',
      cardImage: getAsset('images/project/placeholder.png'),
      description: 'Short description of your project and what it does...',
      Githublink: 'https://github.com/your-username/your-project',
    },
    {
      title: 'Project Title 2',
      cardImage: getAsset('images/project/placeholder.png'),
      description: 'Another project summary...',
      Githublink: 'https://github.com/your-username/another-project',
    },
  ],


  research: [
    {
      title: 'Your Paper or Research Title',
      authors: 'Your Name, Collaborator Name',
      conferences: 'Conference or Journal, Publisher',
      researchYr: 2024,
  image: getAsset('images/research/placeholder.png'),
      citation: {
        vancouver:
          'Author A, Author B. Title of the work. Venue, Year. DOI/URL.',
      },
      abstract:
        'One or two sentences summarizing the contribution...',
      link: 'https://example.com/your-publication',
    },
  ],

  books: [
    {
      title: 'Your Book Title',
      description: 'Short description of your book or resource.',
      image: getAsset('images/book_cover_placeholder.png'),
      link: 'https://example.com/your-book',
    },
  ],

  contact: {
    email: 'roopika.yellameli@gmail.com',
    linkedin: 'https://www.linkedin.com/in/your-linkedin/',
    github: 'https://github.com/your-username',
    googleScholar: 'https://scholar.google.com/citations?user=YOURID',
    orcid: 'https://orcid.org/0000-0000-0000-0000',
  },
};

export default siteConfig;
