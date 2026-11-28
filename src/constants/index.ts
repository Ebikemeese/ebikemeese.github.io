import type {
  Service,
  NavLink,
  Experience,
  TeachingGalleryItem,
  AwardItem,
  EducationInfo,
  ResearchHighlight,
} from "./index.d";

export const navLinks: NavLink[] = [
  {
    id: "hero",
    title: "Home",
  },
  {
    id: "about",
    title: "About",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "awards",
    title: "Awards",
  },
  {
    id: "tech",
    title: "Tech Stack",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "github-stats",
    title: "GitHub",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

import {
  mobile,
  backend,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  threejs,
  github,
  django,
  clerk,
  gsap,
  fullimg,

  //projects
  greatkart,
  blogify,
  brainwave,
  converso,
  djangobnb,
  iphone,
  portfolio,
  xora,
  zentry,
  horizon,
  streamify,
  autospace,
  reactNativePhone,
  vapi,
} from "../assets/tech";

import {
  teaching1,
  teaching2,
  teaching3,
  dvcAward,
  facultyDeanAward,
  receivingFacultyDeanAward,
  overallBestDeptAward,
  receivingOverallBestDeptAward,
  bestMathsAward,
  receivingBestMathsAward,
  nwachukwuAward,
  receivingNwachukwuAward,
  researchInnovationAward,
  receivingResearchInnovationAward,
  rigsAward,
  receivingRigsAward,
  nacosAward,
  desaAward,
  receivingDesaAward,
  convocationFirstClass,
  facultyLeadershipGroup,
} from "../assets/portfolioMedia";

export const services: Service[] = [
  {
    title: "Frontend Developer",
    icon: web,
  },
  // {
  //   title: "React Native Developer",
  //   icon: creator,
  // },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Full-Stack Developer",
    icon: mobile,
  },
];

export const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "Django",
    icon: django,
  },
];

export const othertechs = [
  {
    name: "Vite",
    icon: "https://api.iconify.design/logos:vitejs.svg",
  },
  {
    name: "Socket.io",
    icon: "https://api.iconify.design/simple-icons:socketdotio.svg?color=%23ffffff",
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Express JS",
    icon: "https://api.iconify.design/simple-icons:express.svg?color=%23ffffff",
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Git & GitHub",
    icon: github,
  },
  {
    name: "Django REST Framework",
    icon: "https://api.iconify.design/simple-icons:django.svg?color=%23ffffff",
  },
  {
    name: "Appwrite",
    icon: "https://api.iconify.design/logos:appwrite-icon.svg",
  },
  {
    name: "Bootstrap",
    icon: "https://api.iconify.design/logos:bootstrap.svg",
  },
  {
    name: "Clerk",
    icon: clerk,
  },
  {
    name: "GSAP",
    icon: gsap,
  },
  {
    name: "jQuery",
    icon: "https://api.iconify.design/logos:jquery-icon.svg",
  },
  {
    name: "PostgreSQL",
    icon: "https://api.iconify.design/logos:postgresql.svg",
  },
  {
    name: "Sentry",
    icon: "https://api.iconify.design/logos:sentry-icon.svg",
  },
  {
    name: "Supabase",
    icon: "https://api.iconify.design/logos:supabase-icon.svg",
  },
  {
    name: "Python",
    icon: "https://api.iconify.design/logos:python.svg",
  },
  {
    name: "React Native",
    icon: reactNativePhone,
  },
  {
    name: "Expo",
    icon: "https://api.iconify.design/simple-icons:expo.svg?color=%23ffffff",
  },
  {
    name: "Shadcn/UI",
    icon: "https://api.iconify.design/simple-icons:shadcnui.svg?color=%23ffffff",
  },
  {
    name: "Refine",
    icon: "https://api.iconify.design/logos:refine.svg",
  },
  {
    name: "DaisyUI",
    icon: "https://api.iconify.design/simple-icons:daisyui.svg?color=%235A0EF0",
  },
  {
    name: "Aceternity UI",
    icon: "https://api.iconify.design/simple-icons:framer.svg?color=%23ffffff",
  },
  {
    name: "Lenis",
    icon: "https://api.iconify.design/simple-icons:npm.svg?color=%23cbacf9",
  },
  {
    name: "Framer Motion",
    icon: "https://api.iconify.design/simple-icons:framer.svg?color=%23ffffff",
  },
  {
    name: "NativeWind",
    icon: "https://api.iconify.design/logos:tailwindcss-icon.svg",
  },
  {
    name: "Fastify",
    icon: "https://api.iconify.design/simple-icons:fastify.svg?color=%23ffffff",
  },
  {
    name: "WebRTC",
    icon: "https://api.iconify.design/logos:webrtc.svg",
  },
  {
    name: "WebSockets (Daphne)",
    icon: "https://api.iconify.design/logos:django.svg",
  },
  {
    name: "Vapi AI",
    icon: vapi,
  },
  {
    name: "Elasticsearch",
    icon: "https://api.iconify.design/logos:elasticsearch.svg",
  },
  {
    name: "SQLite",
    icon: "https://api.iconify.design/logos:sqlite.svg",
  },
  {
    name: "Prisma",
    icon: "https://api.iconify.design/simple-icons:prisma.svg?color=%23ffffff",
  },
  {
    name: "Redis",
    icon: "https://api.iconify.design/logos:redis.svg",
  },
  {
    name: "NeonDB",
    icon: "https://api.iconify.design/logos:neon.svg",
  },
  {
    name: "Drizzle",
    icon: "https://api.iconify.design/simple-icons:drizzle.svg?color=%23C5F74F",
  },
  {
    name: "Better-Auth",
    icon: "https://api.iconify.design/simple-icons:auth0.svg?color=%23ffffff",
  },
  {
    name: "Docker",
    icon: "https://api.iconify.design/logos:docker-icon.svg",
  },
  {
    name: "CodeRabbit",
    icon: "https://api.iconify.design/simple-icons:coderabbit.svg?color=%23ffffff",
  },
  {
    name: "Cloudinary",
    icon: "https://api.iconify.design/logos:cloudinary-icon.svg",
  },
  {
    name: "Celery",
    icon: "https://api.iconify.design/simple-icons:celery.svg?color=%2337814D",
  },
  {
    name: "Java",
    icon: "https://api.iconify.design/logos:java.svg",
  },
  {
    name: "PHP",
    icon: "https://api.iconify.design/logos:php.svg",
  },
  {
    name: "MySQL",
    icon: "https://api.iconify.design/logos:mysql-icon.svg",
  },
  {
    name: "LaTeX",
    icon: "https://api.iconify.design/simple-icons:latex.svg?color=%23008080",
  },
];

export const experiences: Experience[] = [
  {
    title: "Software Development Instructor",
    company: "Schoolville Tech Academy",
    location: "Ughelli, Nigeria",
    icon: web,
    iconBg: "#1e1b4b",
    date: "Aug 2026 - Present",
    points: [
      "Teaching and mentoring aspiring developers in full-stack web technologies (HTML, CSS, JavaScript, React, Git & Deployment).",
      "Designing and delivering practical coding lessons, hands-on lab exercises, and real-world project assignments.",
      "Guiding students through live code debugging, version control (Git), and systematic software problem-solving.",
      "Evaluating student progress, grading coding projects, and providing structured technical feedback.",
    ],
  },
  {
    title: "Web Development",
    icon: reactjs,
    iconBg: "#383E56",
    date: "2024 - Present",
    points: [
      "Built responsive, production-ready user interfaces using React, TypeScript, and Tailwind CSS.",
      "Translated UI designs and wireframes into reusable, maintainable React components.",
      "Implemented modern UI patterns using shadcn/ui and Aceternity UI.",
      "Integrated frontend applications with REST APIs and authentication services.",
      "Added animations and interactive elements using Framer Motion and GSAP.",
      "Ensured responsive layouts and consistent UI behaviour across devices and screen sizes.",
      "Focused on clean component structure, performance, and reusability.",
    ],
  },
  {
    title: "Backend Development",
    icon: django,
    iconBg: "#E6DEDD",
    date: "2024 - Present",
    points: [
      "Developed server-side logic using Python, Django, Django REST Framework, Node.js and Express.js.",
      "Implemented authentication and authorization systems using Clerk, Supabase and Appwrite.",
      "Built and maintained backend services supporting web applications.",
      "Worked with relational databases including PostgreSQL, MySQL and SQLite.",
      "Implemented real-time features using WebSockets (Daphne).",
      "Integrated multiple payment gateways including Stripe, Paystack, Flutterwave, and PayPal.",
      "Monitored backend and frontend system errors using Sentry.",
    ],
  },
  {
    title: "Full-Stack Development",
    icon: mobile,
    iconBg: "#383E56",
    date: "2024 - Present",
    points: [
      "Built complete web applications combining React frontends with Django-based backends.",
      "Delivered end-to-end features including UI, APIs, databases, authentication, and payments.",
      "Developed banking apps, SaaS platforms, e-commerce systems, booking platforms, and real-time applications.",
      "Deployed applications using Render, GitHub Pages, and cloud-hosted PostgreSQL.",
      "Worked independently in fully remote environments, managing features from development to production.",
      "Focused on scalability, maintainability, and clean application architecture.",
    ],
  },
  // {
  //   title: "API Development",
  //   icon: drf,
  //   iconBg: "#E6DEDD",
  //   date: "Jan 2023 - Present",
  //   points: [
  //     "Developing and maintaining web applications using React.js and other related technologies.",
  //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
  //     "Implementing responsive design and ensuring cross-browser compatibility.",
  //     "Participating in code reviews and providing constructive feedback to other developers.",
  //   ],
  // },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Horizon",
    description:
      "Horizon is a modern banking platform that allows users to link their existing Nigerian bank accounts into one unified dashboard.",
    tags: [
      {
        name: "django",
        color: "blue-text-gradient",
      },
      {
        name: "python",
        color: "orange-text-gradient",
      },
      {
        name: "djangorestframework",
        color: "blue-text-gradient",
      },
      {
        name: "appwrite",
        color: "green-text-gradient",
      },
      {
        name: "tailwind css",
        color: "pink-text-gradient",
      },
      {
        name: "shadcn/ui",
        color: "orange-text-gradient",
      },
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "sentry",
        color: "pink-text-gradient",
      },
      {
        name: "vite",
        color: "orange-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
    ],
    image: horizon,
    source_code_link: "https://ebikemeese.github.io/Horizon",
    catalog: "https://wa.me/p/25912344181722250/2348123208257",
  },
  {
    name: "Greatkart",
    description:
      "Multi-vendor e-commerce website, a complete, professional online marketplace system where multiple vendors can sell products under one platform.",
    tags: [
      {
        name: "django",
        color: "blue-text-gradient",
      },
      {
        name: "python",
        color: "orange-text-gradient",
      },
      {
        name: "html",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
      {
        name: "bootstrap",
        color: "orange-text-gradient",
      },
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "jquery",
        color: "green-text-gradient",
      },
      {
        name: "postgresql",
        color: "pink-text-gradient",
      },
      {
        name: "sentry",
        color: "green-text-gradient",
      },
    ],
    image: greatkart,
    source_code_link: "https://greatkart-ad.onrender.com",
    catalog: "https://wa.me/p/25121177120887948/2348123208257",
  },
  {
    name: "Converso",
    description:
      "Converso LMS is an AI-driven Learning management SAAS designed to make learning interactive, personalized, and engaging.",
    tags: [
      {
        name: "django",
        color: "blue-text-gradient",
      },
      {
        name: "python",
        color: "orange-text-gradient",
      },
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "clerk",
        color: "green-text-gradient",
      },
      {
        name: "tailwind css",
        color: "pink-text-gradient",
      },
      {
        name: "supabase",
        color: "orange-text-gradient",
      },
      {
        name: "vapi ai",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "sentry",
        color: "pink-text-gradient",
      },
      {
        name: "vite",
        color: "orange-text-gradient",
      },
    ],
    image: converso,
    source_code_link: "https://ebikemeese.github.io/Saas-app",
    catalog: "https://wa.me/p/25150245704678153/2348123208257",
  },
  {
    name: "Autospace",
    description:
      "Smart parking and garage management platform featuring multi-role portals, real-time Leaflet maps, 3D WebGL car scenes, and valet tracking workflows.",
    tags: [
      {
        name: "django",
        color: "blue-text-gradient",
      },
      {
        name: "python",
        color: "orange-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "green-text-gradient",
      },
      {
        name: "alpinejs",
        color: "pink-text-gradient",
      },
      {
        name: "leaflet",
        color: "orange-text-gradient",
      },
      {
        name: "webgl",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
      {
        name: "postgresql",
        color: "pink-text-gradient",
      },
    ],
    image: autospace,
    source_code_link: "https://autospace-y2kw.onrender.com",
    catalog: "https://wa.me/p/27903765239259709/2348123208257",
  },
  {
    name: "Streamify",
    description:
      "A real-time social blog app and community app, designed to support interactive communities, content sharing, and live conversations in one seamless experience.",
    tags: [
      {
        name: "mongodb",
        color: "blue-text-gradient",
      },
      {
        name: "expressjs",
        color: "orange-text-gradient",
      },
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "green-text-gradient",
      },
      {
        name: "tailwind css",
        color: "pink-text-gradient",
      },
      {
        name: "daisyui",
        color: "orange-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "vite",
        color: "orange-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
      {
        name: "stream",
        color: "pink-text-gradient",
      },
    ],
    image: streamify,
    source_code_link: "https://ebikemeese.github.io/Streamify",
    catalog: "https://wa.me/p/25958942870409699/2348123208257",
  },

  {
    name: "Brainwave",
    description:
      "Modern UI/UX. Experience a visually stunning, next-level website with bento grid layout, fluid transitions that make browsing a delight and immersive scrolling for a dynamic user experience.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "pink-text-gradient",
      },
      {
        name: "vite",
        color: "orange-text-gradient",
      },
    ],
    image: brainwave,
    source_code_link: "https://ebikemeese.github.io/Brainwave",
    catalog: "https://wa.me/p/25635943382668214/2348123208257",
  },
  {
    name: "John Doe's Portfolio",
    description:
      "A portfolio website that showcase projects, skills, and creativity with a modern, interactive immersive 3D visuals and smooth animations. Best viewed on Laptop/desktop.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "three.js",
        color: "green-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "pink-text-gradient",
      },
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "framer motion",
        color: "orange-text-gradient",
      },
      {
        name: "aceternity ui",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "pink-text-gradient",
      },
    ],
    image: portfolio,
    source_code_link: "https://ebikemeese.github.io/John-doe-portfolio",
    catalog: "https://wa.me/p/25459739463681260/2348123208257",
  },
  {
    name: "Zentry Clone",
    description:
      "The metagame experience, step into the future of web gaming with this immersive, ultra-smooth Zentry clone! Built for stunning 3D visuals, fluid animations, and creative interactions.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "three.js",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind css",
        color: "pink-text-gradient",
      },
      {
        name: "gsap",
        color: "orange-text-gradient",
      },
      {
        name: "vite",
        color: "blue-text-gradient",
      },
    ],
    image: zentry,
    source_code_link: "https://ebikemeese.github.io/Award-winning",
    catalog: "https://wa.me/p/32644800018501904/2348123208257",
  },
  {
    name: "Xora",
    description:
      "Video editing SAAS landing page, a modern, responsive, and lightening-fast landing page built to showcase your SAAS products beautifully! Perfect for startups, SAAS tools, and creative platforms.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "vite",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind css",
        color: "pink-text-gradient",
      },
    ],
    image: xora,
    source_code_link: "https://ebikemeese.github.io/Xora",
    catalog: "https://wa.me/p/25331184193187764/2348123208257",
  },
  {
    name: "DjangoBnb",
    description:
      "AirBnb clone - Experience a modern, real-time Airbnb clone built with Djano + React(Typescript)! Search, book, chat, and manage properties effortlessly - complete with WhatsApp-style chat and live status updates.",
    tags: [
      {
        name: "django",
        color: "blue-text-gradient",
      },
      {
        name: "python",
        color: "orange-text-gradient",
      },
      {
        name: "websocket(daphne)",
        color: "green-text-gradient",
      },
      {
        name: "tailwind css",
        color: "pink-text-gradient",
      },
      {
        name: "postgresql",
        color: "green-text-gradient",
      },
      {
        name: "react",
        color: "orange-text-gradient",
      },
      {
        name: "vite",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "sentry",
        color: "pink-text-gradient",
      },
      {
        name: "render",
        color: "orange-text-gradient",
      },
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
    ],
    image: djangobnb,
    source_code_link: "https://ebikemeese.github.io/DjangoBnb",
    catalog: "https://wa.me/p/24072471452451490/2348123208257",
  },
  {
    name: "iPhone 15 Pro Clone",
    description:
      "A fully interactive iPhone 15 Pro website, inspired by Apple's official product page! Experience 3D animations, smooth transitions, and immersive interactions like never before.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "three.js",
        color: "orange-text-gradient",
      },
      {
        name: "gsap",
        color: "green-text-gradient",
      },
      {
        name: "tailwind css",
        color: "pink-text-gradient",
      },
      {
        name: "vite",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
    ],
    image: iphone,
    source_code_link: "https://ebikemeese.github.io/iPhone-15-clone",
    catalog: "https://wa.me/p/25492359273784706/2348123208257",
  },
  {
    name: "Blogify",
    description:
      "Full-stack content management system, a modern blog platform built with React + Django + Django REST Framework. Perfect for bloggers and developers!",
    tags: [
      {
        name: "django",
        color: "blue-text-gradient",
      },
      {
        name: "python",
        color: "orange-text-gradient",
      },
      {
        name: "websocket(daphne)",
        color: "green-text-gradient",
      },
      {
        name: "tailwind css",
        color: "pink-text-gradient",
      },
      {
        name: "react",
        color: "orange-text-gradient",
      },
      {
        name: "vite",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "sentry",
        color: "pink-text-gradient",
      },
      {
        name: "render",
        color: "orange-text-gradient",
      },
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "postgresql",
        color: "green-text-gradient",
      },
    ],
    image: blogify,
    source_code_link: "https://ebikemeese.github.io/React-blog-app",
    catalog: "https://wa.me/p/25138632185779320/2348123208257",
  },
];

export const teachingGallery: TeachingGalleryItem[] = [
  {
    id: "teaching-react-session",
    image: teaching1,
    title: "Live React & Component Architecture Session",
    caption:
      "Walking students through React components, JSX, and local dev server workflows at Schoolville Tech Academy.",
    tag: "Schoolville Academy · Lecture",
  },
  {
    id: "teaching-code-review",
    image: teaching2,
    title: "1-on-1 Debugging & Technical Mentorship",
    caption:
      "Hands-on laptop mentoring — helping aspiring developers trace bugs, structure logic, and build confidence.",
    tag: "Mentorship · Code Review",
  },
  {
    id: "teaching-curriculum",
    image: teaching3,
    title: "Full-Stack Web Development Track",
    caption:
      "Guiding cohorts across HTML, CSS, JavaScript, React, Git & GitHub, and production deployment.",
    tag: "Curriculum · Lab Practice",
  },
  {
    id: "engineering-showcase",
    image: fullimg,
    title: "Production Full-Stack Systems",
    caption:
      "Architecting scalable React, TypeScript, Django & PostgreSQL platforms for remote and global teams.",
    tag: "Remote & Global · Systems",
  },
];

export const educationInfo: EducationInfo = {
  degree: "B.Sc. Mathematics",
  honours: "First-Class Honours",
  cgpa: "4.68 / 5.00",
  eqfLevel: "EQF Level 6",
  institution: "Clifford University",
  location: "Ihie, Owerrinta, Abia State, Nigeria",
  period: "Sep 2023 – Oct 2026",
  milestone:
    "First student in the Department of Mathematics at Clifford University to graduate with a First-Class Honours degree.",
  competencies: [
    {
      title: "Core Mathematical Techniques",
      detail:
        "Breaking down complex problems, writing rigorous proofs, building quantitative models, and running statistical analysis.",
    },
    {
      title: "Applied Sciences & Theory",
      detail:
        "Applying advanced calculus, linear algebra, probability theory, and differential equations to model real-world scenarios.",
    },
    {
      title: "Technical Tools & Software",
      detail:
        "Writing computational logic in Python, Java, JavaScript, TypeScript, and PHP alongside Git, VS Code, and LaTeX.",
    },
    {
      title: "Business & Contextual Knowledge",
      detail:
        "Applying quantitative analysis to financial markets, risk assessment, operations research, and data-driven decision making.",
    },
  ],
  hobbies: [
    "Reading",
    "Coding",
    "Cooking",
    "Playing the Piano",
    "Trying New Things",
  ],
};

export const researchHighlight: ResearchHighlight = {
  title:
    "Mathematical Algorithms for Music Transcription: XML-based Data Structure and Tonic Sol-fa Representation",
  period: "Jan 2026 – Jun 2026",
  summary:
    "Developed a formal mathematical framework for converting MusicXML sheet notation into tonic sol-fa representation using deterministic algorithms.",
  methods: [
    "Set theory, modular arithmetic, and cyclic group modeling for pitch-class algebra",
    "Python MusicXML parser & structural analyzer for automated score extraction",
    "Empirical validation across three hymn scores digitized via Optical Music Recognition (OMR)",
  ],
  recognition:
    "Awarded Dr. Evans Otuza's Award on Research & Innovation (University Librarian's Award).",
};

export const academicMilestones = [
  {
    id: "convocation-first-class",
    image: convocationFirstClass,
    title: "Historic First-Class Convocation",
    caption:
      "Receiving recognition on stage as the first Mathematics student at Clifford University to graduate with First-Class Honours (4.68 CGPA).",
  },
  {
    id: "faculty-leadership-group",
    image: facultyLeadershipGroup,
    title: "With University & Departmental Leadership",
    caption:
      "With the University Librarian (Dr. C. E. Otuza), Head of Department (Dr. Stanley Nwasuka), Project Supervisor, and SIWES Director.",
  },
];

export const awards: AwardItem[] = [
  {
    id: "dvc-award",
    title: "Deputy Vice Chancellor's Award",
    issuer: "Clifford University · Faculty of Science",
    date: "25 Oct 2026",
    category: "Academic Excellence",
    highlightBadge: "Best in Faculty · 4.68 CGPA",
    description:
      "Awarded to the graduating student with the overall highest CGPA across the entire Faculty of Science.",
    media: [
      {
        image: dvcAward,
        label: "Award Plaque",
        alt: "Deputy Vice Chancellor's Award plaque for highest CGPA in Faculty of Science",
      },
      {
        image: convocationFirstClass,
        label: "Convocation Stage",
        alt: "Convocation stage moment as first First-Class Mathematics graduate",
      },
    ],
    links: [
      {
        label: "View Certificate",
        url: "https://drive.google.com/file/d/1p7OuDUjzDULbl_n-6Csj48pcrAvFAuhA/view?usp=sharing",
      },
    ],
  },
  {
    id: "research-innovation-award",
    title: "Dr. Evans Otuza's Award on Research & Innovation",
    issuer: "Clifford University Library · University Librarian",
    date: "25 Oct 2026",
    category: "Research & Innovation",
    highlightBadge: "Innovative Research",
    description:
      "University Librarian Award on Research & Innovation presented for strong scholarship in innovative research: Mathematical Algorithms for Music Transcription XML-based Data Structure and Tonic Sol-fa Representation.",
    media: [
      {
        image: researchInnovationAward,
        label: "Award Plaque",
        alt: "Dr. Evans Otuza's Award on Research and Innovation plaque",
      },
      {
        image: receivingResearchInnovationAward,
        label: "Presentation",
        alt: "Receiving Dr. Evans Otuza's Research & Innovation Award from the University Librarian",
      },
    ],
    links: [
      {
        label: "View Certificate",
        url: "https://drive.google.com/file/d/1DzVkUT24Rct6V-QARWgRoG5jwaSTQf13/view?usp=sharing",
      },
    ],
  },
  {
    id: "rigs-award",
    title: "Research, Innovation & Good Study Habit (RIGS) Award",
    issuer: "Clifford University Library",
    date: "25 Oct 2026",
    category: "Research & Innovation",
    highlightBadge: "100,000 NGN Cash Prize",
    description:
      "University Library RIGS Award recognizing sustained research, innovation, and exemplary study habits across a minimum of four consecutive academic sessions.",
    media: [
      {
        image: receivingRigsAward,
        label: "Presentation",
        alt: "Receiving the RIGS Award from the University Librarian Dr. C. E. Otuza",
      },
      {
        image: rigsAward,
        label: "Award Letter",
        alt: "RIGS Award envelope addressed to Ese Ebikeme from the University Librarian",
      },
    ],
    links: [
      {
        label: "View Certificate",
        url: "https://drive.google.com/file/d/1mDWTv5c3J__rYJEbgNq53GPV3c9tvS6u/view?usp=sharing",
      },
    ],
  },
  {
    id: "faculty-deans-award",
    title: "Faculty Deans Academic Program Prizes Award",
    issuer: "Clifford University · Faculty of Science",
    date: "25 Oct 2026",
    category: "Academic Excellence",
    highlightBadge: "Highest CGPA · 4.68",
    description:
      "Awarded to the graduating student with the highest CGPA (minimum 4.0) in the Department of Mathematics and Computer Science — Mathematics Program.",
    media: [
      {
        image: facultyDeanAward,
        label: "Award Plaque",
        alt: "Faculty Deans Academic Program Prizes plaque for Mathematics",
      },
      {
        image: receivingFacultyDeanAward,
        label: "Presentation",
        alt: "Receiving the Faculty Deans Academic Program Prize",
      },
    ],
    links: [
      {
        label: "View Certificate",
        url: "https://drive.google.com/file/d/1s63YEygo5WW_7x-E1w0qQ_1iLHL3NHy6/view?usp=sharing",
      },
    ],
  },
  {
    id: "overall-best-dept-award",
    title: "Overall Best Graduating Student — Dept. of Maths & CS",
    issuer: "Department of Mathematics & Computer Science · Clifford University",
    date: "25 Oct 2026",
    category: "Academic Excellence",
    highlightBadge: "Overall Best · 4.68 CGPA",
    description:
      "Award of recognition as the Overall Best Graduating Student from the Department of Mathematics and Computer Science with a CGPA of 4.68.",
    media: [
      {
        image: overallBestDeptAward,
        label: "Award Plaque",
        alt: "Overall Best Graduating Student in Department of Mathematics and Computer Science plaque",
      },
      {
        image: receivingOverallBestDeptAward,
        label: "Presentation",
        alt: "Receiving the Overall Best Graduating Student departmental award",
      },
    ],
    links: [
      {
        label: "View Certificate",
        url: "https://drive.google.com/file/d/1T0bvAz0x_1_rdcBmnyxyDaGf4GRcPp5k/view?usp=sharing",
      },
    ],
  },
  {
    id: "best-maths-award",
    title: "Best Graduating Student in Mathematics",
    issuer: "Department of Mathematics & Computer Science · Clifford University",
    date: "25 Oct 2026",
    category: "Academic Excellence",
    highlightBadge: "Academic Excellence · 4.68",
    description:
      "Award of Academic Excellence recognizing the Best Graduating Student in Mathematics with a CGPA of 4.68.",
    media: [
      {
        image: bestMathsAward,
        label: "Award Plaque",
        alt: "Best Graduating Student in Mathematics Award plaque",
      },
      {
        image: receivingBestMathsAward,
        label: "Presentation",
        alt: "Receiving the Best Graduating Student in Mathematics Award",
      },
    ],
    links: [
      {
        label: "View Certificate",
        url: "https://drive.google.com/file/d/1T0bvAz0x_1_rdcBmnyxyDaGf4GRcPp5k/view?usp=sharing",
      },
    ],
  },
  {
    id: "nwachukwu-award",
    title: "Dr. (Mrs.) I.E. Nwachukwu Award of Excellence",
    issuer: "Clifford University · Mathematics",
    date: "25 Oct 2026",
    category: "Academic Excellence",
    highlightBadge: "Top Mathematics Performance",
    description:
      "Award of Excellence presented to the graduating student with the highest academic performance in Mathematics.",
    media: [
      {
        image: nwachukwuAward,
        label: "Award Plaque",
        alt: "Dr. (Mrs.) I.E. Nwachukwu Award of Excellence plaque",
      },
      {
        image: receivingNwachukwuAward,
        label: "With Presenters",
        alt: "Holding the Dr. (Mrs.) I.E. Nwachukwu Award alongside presenters",
      },
    ],
    links: [
      {
        label: "View Certificate",
        url: "https://drive.google.com/file/d/1y4b6FFaxV_fevPvAe77YiXopFdsaC36I/view?usp=sharing",
      },
    ],
  },
  {
    id: "nacos-award",
    title: "NACOS Special Award of Service",
    issuer: "Nigeria Association of Computing Students (NACOS)",
    date: "03 Apr 2025",
    category: "Leadership & Service",
    highlightBadge: "Executive Council",
    description:
      "Special Award of Service in recognition of dedication, leadership, and invaluable service as a member of the NACOS Executive Council.",
    media: [
      {
        image: nacosAward,
        label: "Certificate",
        alt: "NACOS Special Award of Service certificate",
      },
    ],
    links: [
      {
        label: "View Certificate",
        url: "https://drive.google.com/file/d/19BpSdNwAvkHXSywk_S8OTq6Ip30WduZd/view?usp=sharing",
      },
    ],
  },
  {
    id: "desa-award",
    title: "Delta & Edo Students Association (DESA) Award",
    issuer: "DESA · Clifford University Chapter",
    date: "25 Oct 2026",
    category: "Leadership & Service",
    highlightBadge: "Recognition & Service",
    description:
      "Award of Recognition and Appreciation celebrating a successful academic journey and dedicated service to the Delta and Edo Students Association, Clifford University Chapter.",
    media: [
      {
        image: desaAward,
        label: "Award Plaque",
        alt: "Delta and Edo Students Association Award of Recognition plaque",
      },
      {
        image: receivingDesaAward,
        label: "Presentation",
        alt: "Receiving the DESA Award of Recognition",
      },
    ],
    links: [
      {
        label: "View Certificate",
        url: "https://drive.google.com/file/d/1y4tnOBIcIqynfQP6Z6N2vN6bd5PmUFm-/view?usp=sharing",
      },
    ],
  },
  {
    id: "sdf-scholarship",
    title: "Undergraduate Scholarship Award",
    issuer: "Springtime Development Foundation (SDF), Nigeria",
    date: "17 Sep 2022",
    category: "Scholarships & Grants",
    highlightBadge: "Full Tuition, Feeding & Housing",
    description:
      "Highly competitive, merit-and-need-based academic scholarship covering full tuition, feeding, and accommodation for the entire duration of the B.Sc. program at Clifford University, awarded after a rigorous evaluation of academic potential and leadership.",
    media: [
      {
        image: facultyLeadershipGroup,
        label: "Academic Journey",
        alt: "Academic journey milestone with Clifford University leadership",
      },
    ],
  },
  {
    id: "delta-ssas-bursary",
    title: "Delta State Government SSAS Bursary Award",
    issuer: "Delta State Bursary and Scholarship Board",
    date: "07 Apr 2026",
    category: "Scholarships & Grants",
    highlightBadge: "Awarded Twice · 19,500 NGN",
    description:
      "Students' Special Assistance Scheme (SSAS) Bursary awarded twice (19,500 NGN) for academic merit and compliance with state undergraduate performance standards during studies at Clifford University.",
    media: [],
    links: [
      {
        label: "Document 1",
        url: "https://drive.google.com/file/d/1jrQlunwCL4EO4vaRQG_z0DwRt_APpH6e/view?usp=sharing",
      },
      {
        label: "Document 2",
        url: "https://drive.google.com/file/d/17NK5DnGSkELKJfSpwDIb8YAkZSCPGta9/view?usp=sharing",
      },
    ],
  },
];

export { testimonials, projects };
