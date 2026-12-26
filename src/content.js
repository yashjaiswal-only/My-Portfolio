import fashify from './Image/fashify.webp'
import hoobank from './Image/hoobank.webp'
import inotebook from './Image/inotebook.webp'

export const email = 'yashjaiswal2121@gmail.com'
export const phone = '8130060493'
export const resume = '/Yash_Jaiswal_Resume.pdf'

export const sections = [
  ['home', 'Home'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
]

export const socials = [
  { icon: 'github', name: 'GitHub', href: 'https://github.com/yashjaiswal-only' },
  { icon: 'linkedin', name: 'LinkedIn', href: 'https://www.linkedin.com/in/yash-jaiswal-creates/' },
  { icon: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/yashjaiswal_only/' },
  { icon: 'whatsapp', name: 'WhatsApp', href: 'https://wa.me/918130060493?text=hii%20yash' },
]

export const experience = [
  {
    company: 'OYO (PRISM)',
    place: 'Gurugram, India',
    span: 'Jan 2024 – Present',
    tech: ['Java', 'Spring Boot', 'Kafka', 'Redis', 'PostgreSQL'],
    roles: [
      {
        title: 'Senior Software Development Engineer I',
        dates: 'Jan 2026 – Present',
        work: [
          ['Date-wise, rate-code pricing', "Designed the pricing model for OYO's in-house property management system (PMS), supporting the migration of UK properties from a third-party platform."],
          ['Fee and discount engine', 'Built a generic engine with configurable charging and posting rules, so new fee types can be added across platforms with minimal code changes.'],
          ['Package platform', 'Created a platform that bundles room rent with ancillary charges, bookable through the PMS and hotel websites.'],
          ['Overbooking and room clubbing', 'Improved overbooking logic for Indian properties and integrated virtual room clubbing across room categories to increase end-of-day occupancy.'],
          ['Mentoring', 'Mentored 6 junior engineers through their internships, guiding system design and delivery.'],
        ],
      },
      {
        title: 'Software Development Engineer I',
        dates: 'Jul 2024 – Dec 2025',
        work: [
          ['Motel 6 migration', "Built pricing and inventory capabilities for the in-house platform that replaced Motel 6's legacy property system after OYO's acquisition, now used across the Motel 6 portfolio."],
          ['Occupancy-based pricing', 'Designed pricing that uses configurable occupancy slabs and time-of-day rules.'],
          ['Big Impact Award', 'Recognised for contributions to the migration, which retired the legacy system and saved millions in costs.'],
        ],
      },
      {
        title: 'Software Engineer Intern',
        dates: 'Jan 2024 – Jun 2024',
        work: [
          ['Dynamic price generation', 'Took over the pipeline that supplies property and competitor pricing data to pricing models and acts on their output.'],
          ['Global schedules and overbooking', 'Managed data-source configurations and execution schedules for hotels globally, including an overbooking model that recommends how many virtual rooms each property should open.'],
        ],
      },
    ],
  },
  {
    company: 'Techwize 360',
    place: 'Remote, India',
    span: 'Jun 2023 – Aug 2023',
    tech: [],
    roles: [
      {
        title: 'Web Development Intern',
        dates: 'Jun 2023 – Aug 2023',
        work: [
          ['Company website', "Helped design and develop a user-friendly website reflecting the company's brand and requirements."],
          ['Web applications', 'Assisted in developing and maintaining web applications.'],
        ],
      },
    ],
  },
]

export const projects = [
  {
    id: 'fashify',
    name: 'Fashify Shop',
    text: 'A full-stack store with sign-in, wishlist, cart, order tracking and printable invoices. Its Express API prices every order itself and marks it paid only once PayPal confirms the exact amount, so totals can\'t be changed in the browser.',
    tech: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'JWT', 'PayPal API'],
    live: 'https://fashify-client.netlify.app/',
    code: 'https://github.com/yashjaiswal-only/Fashify_client',
    api: 'https://github.com/yashjaiswal-only/Fashify_backend',
    image: fashify, height: 2730, alt: 'Fashify Shop home page with a sale banner, product categories and clothes',
  },
  {
    id: 'banking',
    name: 'Modern banking app',
    text: 'UI/UX design for a banking product, built as a fast, responsive landing page.',
    tech: ['React', 'Vite', 'Tailwind CSS'],
    live: 'https://banking-app-design.netlify.app/',
    code: 'https://github.com/yashjaiswal-only/Modern-Banking-app--UI-UX-design',
    image: hoobank, height: 4086, alt: 'Dark landing page for a banking app with floating payment cards',
  },
  {
    id: 'inotebook',
    name: 'iNotebook',
    text: 'A cloud notebook with registration and sign-in, where each user can create, edit and delete private notes.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    live: 'https://your-inotebook.netlify.app/',
    code: 'https://github.com/yashjaiswal-only/iNotebook_Client',
    image: inotebook, height: 594, alt: 'iNotebook screen for adding a note, with saved notes below',
  },
]

export const skills = [
  ['Programming languages', ['Java', 'C++', 'JavaScript', 'SQL', 'Python', 'C']],
  ['Backend development', ['Spring Boot', 'Node.js', 'REST APIs', 'Microservices', 'Event-driven systems']],
  ['Databases', ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Firebase']],
  ['Frameworks and tools', ['Apache Kafka', 'Docker', 'Kubernetes', 'Git', 'Hystrix', 'JUnit', 'Linux', 'AWS', 'Azure']],
  ['Core computer science', ['System design', 'Distributed systems', 'Object-oriented programming', 'Algorithms']],
  ['Frontend', ['React', 'Next.js', 'Material UI', 'Tailwind CSS', 'Bootstrap', 'HTML', 'CSS']],
]
