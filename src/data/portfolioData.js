import portraitImg from '../assets/images/sara-portrait.jpg';
import rahaImg from '../assets/images/project-raha-case-study.jpg';
import bakeryImg from '../assets/images/project-bakery-app.jpg';
import gloweImg from '../assets/images/project-glowe-campaign.jpg';
import chanelImg from '../assets/images/project-chanel-campaign.jpg';
import sweetSplashImg from '../assets/images/project-sweet-splash.jpg';

export const designerProfile = {
  name: 'Sara Elsayed',
  firstName: 'Sara',
  lastName: 'Elsayed',
  title: 'UI/UX Designer',
  headline: 'Designing Digital Experiences That Inspire.',
  subtitle:
    'UI/UX Designer crafting intuitive, meaningful, and visually engaging digital experiences.',
  intro:
    'Combining user-centered design with cybersecurity awareness to reduce cognitive load, clarify navigation, and build safe, human-friendly digital products.',
  availability: 'Available for UI/UX Projects & Collaborations',
  location: 'Sharkia, Egypt',
  email: 'saraelsayed1899@gmail.com',
  phone: '01061335040',
  cvUrl: '/Sara-Elsayed-CV.pdf',
  portrait: portraitImg,
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/sara-elsayed-9617b9315/',
      handle: 'sara-elsayed-9617b9315',
    },
    {
      label: 'Behance',
      href: 'https://www.behance.net/saraelsayed53',
      handle: 'saraelsayed53',
    },
  ],
  languages: [
    { name: 'Arabic', level: 'Native / Mother Tongue' },
    { name: 'English', level: 'Fluent / Professional Working Proficiency' },
  ],
};

export const aboutContent = {
  eyebrow: 'About Me',
  heading: 'Designing with empathy, clarity, and security in mind.',
  paragraphs: [
    'I am Sara Elsayed, a UI/UX Designer and Computer & Information student based in Sharkia, Egypt. My work bridges human-centered interface design with foundational technical and cybersecurity thinking.',
    'I have a strong interest in how UI/UX design applies to cybersecurity—particularly in Social Engineering and Phishing—by crafting clear, trustworthy interfaces that reduce cognitive load, improve navigation, and protect users.',
    'Trained through the intensive 6-month Digital Egypt Pioneers Initiative (DEPI) and Creativa, I approach every product from user research and structured flows to polished Figma prototypes and visual storytelling.',
  ],
  highlights: [
    {
      label: 'Focus Area',
      value: 'UI/UX & Security-Aware Design',
      detail: 'Reducing cognitive load and strengthening trust across digital flows.',
    },
    {
      label: 'Training',
      value: 'DEPI 6-Month Intensive & Creativa',
      detail: 'End-to-end UX research, personas, flows, wireframing & Figma UI.',
    },
    {
      label: 'Academic Background',
      value: 'Faculty of Computers & Information',
      detail: 'General Department — grounding visual craft in software fundamentals.',
    },
  ],
};

export const projectsData = [
  {
    id: 'raha-mental-health',
    number: '01',
    title: 'Raha (راحة)',
    subtitle: 'Online Therapy & AI Support Application',
    category: 'UI/UX Design',
    filterTag: 'UI/UX Design',
    context: 'Digital Egypt Pioneers Initiative (DEPI) · Collaborative Case Study',
    image: rahaImg,
    imageAlt:
      'Raha online therapy and AI support mobile application case study showing App Store preview, splash screen, and therapist discovery screens',
    shortDescription:
      'An online therapy and AI support application designed to connect young adults with licensed therapists, offering an accessible and supportive digital experience.',
    overview:
      'Raha (راحة) is a mobile mental health platform created to connect young adults with licensed therapists alongside optional AI emotional support (Rafiq AI), built around calm aesthetics, privacy, and accessibility.',
    objectives: [
      'Provide a safe, private, and stigma-free digital entry point for young adults seeking mental health care.',
      'Simplify therapist discovery and appointment booking without overwhelming anxious users.',
      'Integrate an approachable AI companion and immediate emergency SOS access into a calm interface.',
    ],
    approach: [
      'Conducted UX research, synthesized user personas, and mapped end-to-end user flows before moving into wireframes.',
      'Used a soothing lavender-and-white visual identity paired with soft card elevations to reinforce emotional calm.',
      'Built interactive Figma prototypes and organized collaborative ideation across FigJam, Miro, Canva, and Google Forms.',
    ],
    features: [
      'Therapist discovery with specialist categories, ratings, and direct booking actions',
      'Appointment scheduling overview with upcoming session reminders',
      'Rafiq AI companion tab for gentle, private emotional check-ins',
      'Dedicated Emergency SOS support access',
    ],
    tools: ['Figma', 'FigJam', 'Miro', 'Canva', 'Google Forms'],
    missingInfoNote:
      'Live post-launch clinical outcomes and user retention metrics are not published for this training case study.',
  },
  {
    id: 'bakery-dessert-app',
    number: '02',
    title: 'Bakery & Dessert Shopping App',
    subtitle: 'Mobile E-Commerce Experience',
    category: 'UI/UX Design',
    filterTag: 'UI/UX Design',
    context: 'Mobile UI/UX & Interactive Prototyping · Uzbek-Language Interface',
    image: bakeryImg,
    imageAlt:
      'Bakery and dessert mobile shopping app mockups in Uzbek showing product detail, search grid, and shopping cart screens',
    shortDescription:
      'A user-centered mobile dessert shopping experience featuring clean product browsing, detailed cake previews, favorites, and an intuitive checkout cart in Uzbek.',
    overview:
      'Designed in Figma to deliver a warm, appetizing, and frictionless mobile pastry shopping flow. All original Uzbek-language interface copy—such as "Qidirish" (Search), "Berri keyk mini torti", "Savat" (Cart), and "Buyurtma berish" (Place Order)—is preserved as crafted in the prototype.',
    objectives: [
      'Make discovering artisanal cakes and pastries effortless through visual-first product cards.',
      'Display clear pricing, loyalty points, cashback badges, and ingredient notes without visual clutter.',
      'Streamline quantity adjustments and order totals inside a focused shopping cart flow.',
    ],
    approach: [
      'Structured a four-tab mobile navigation pattern covering Home (Asosiy), Favorites (sevimlilar), Cart (Savat), and Profile.',
      'Used warm caramel and cream surfaces that complement rich dessert photography while keeping action buttons prominent.',
      'Prototyped interactive transitions across search filtering, product detail inspection, and cart checkout in Figma.',
    ],
    features: [
      'Product detail screen with rating badge, cashback indicator, remaining stock, and loyalty point summary',
      'Search & category browsing ("Mini tortlar") with instant favorite toggles and quick-add buttons',
      'Cart management screen ("Savat") with item steppers, live subtotal ("Jami narxi"), and primary order CTA',
      'Consistent bottom navigation bar across shopping stages',
    ],
    tools: ['Figma'],
    missingInfoNote:
      'Client identity, store conversion metrics, and production deployment telemetry are not specified in the portfolio reference.',
  },
  {
    id: 'glowe-skincare',
    number: '03',
    title: 'GLOWE Skincare Campaign',
    subtitle: 'Hydrating Serum Advertising Visual',
    category: 'Visual Design',
    filterTag: 'Visual Design',
    context: 'Visual Design & Advertising Art Direction',
    image: gloweImg,
    imageAlt:
      'GLOWE Skincare Hydrating Serum advertising poster with glass dropper bottle on crystal pedestal, botanical lily, and warm sunlight shadows',
    shortDescription:
      'An editorial skincare campaign visual crafted for GLOWÉ Hydrating Serum, pairing luminous glass textures with warm botanical serenity.',
    overview:
      'A luxury skincare advertising composition centered on the GLOWÉ Hydrating Serum bottle (with Hyaluronic Acid & Vitamin B5). Soft dappled sunlight, travertine stone, sheer silk, and a dewy lily create an elevated sensory mood.',
    objectives: [
      'Communicate hydration, purity, and premium skincare craftsmanship at a single glance.',
      'Harmonize headline serif typography ("GLOWE — YOUR SKIN, YOUR GLOW.") with bottle labeling.',
      'Establish a clear focal hierarchy leading the eye from brand mark to product and "DISCOVER YOUR GLOW" CTA.',
    ],
    approach: [
      'Balanced warm champagne neutrals with crisp glass reflections and subtle water droplets on the serum bottle.',
      'Positioned the product on a transparent circular podium to add depth and studio elevation.',
      'Paired high-contrast editorial serif typography with clean minimalist product typography.',
    ],
    features: [
      'Photorealistic studio lighting and natural foliage shadow play',
      'Cohesive warm rose-gold, ivory, and sand color palette',
      'Balanced vertical poster composition ready for digital campaign placement',
    ],
    tools: ['Visual Direction', 'Typography & Layout'],
    missingInfoNote:
      'Campaign media spend and commercial impression metrics are not included in the provided artwork.',
  },
  {
    id: 'chanel-fragrance',
    number: '04',
    title: 'Chanel Fragrance Campaign',
    subtitle: 'Luxury Perfume Editorial Visual',
    category: 'Visual Design',
    filterTag: 'Visual Design',
    context: 'Visual Design & Luxury Brand Advertising',
    image: chanelImg,
    imageAlt:
      'Chanel N°5 Eau de Parfum crimson bottle campaign poster titled THE OWN NIGHT with deep red hibiscus flowers and editorial serif typography',
    shortDescription:
      'A bold, high-contrast luxury fragrance poster combining crimson glass product focus with vertical editorial typography and deep botanical accents.',
    overview:
      'An expressive luxury advertising concept built around a crimson Chanel N°5 Eau de Parfum flacon. Vertical serif typography ("THE OWN NIGHT") and the tagline "Bold. Deep. Unforgettable." frame the tilted bottle against clean negative space.',
    objectives: [
      'Capture the dramatic elegance and emotional intensity of a signature evening fragrance.',
      'Create strong visual tension using diagonal bottle placement against vertical editorial type.',
      'Frame the composition naturally with deep burgundy hibiscus petals and falling accents.',
    ],
    approach: [
      'Contrasted a luminous light backdrop against rich burgundy-crimson hues and crisp white label typography.',
      'Used asymmetrical floral anchors in opposite corners to guide visual rhythm across the poster.',
      'Applied refined serif lettering and restrained underlines for a timeless luxury editorial feel.',
    ],
    features: [
      'Dynamic tilted hero bottle composition with grounded cast shadow',
      'Vertical editorial headline treatment paired with concise brand callouts',
      'Deep crimson botanical framing and floating petal movement',
    ],
    tools: ['Art Direction', 'Editorial Typography'],
    missingInfoNote:
      'This is an independent visual design exploration; official brand campaign metrics are not applicable.',
  },
  {
    id: 'sweet-splash',
    number: '05',
    title: 'Sweet Splash Campaign',
    subtitle: 'Strawberry Juice Beverage Visual',
    category: 'Visual Design',
    filterTag: 'Visual Design',
    context: 'Visual Design & Commercial Beverage Advertising',
    image: sweetSplashImg,
    imageAlt:
      'Sweet Splash Strawberry Juice 250ml red aluminum can surrounded by crystal-clear water splash and fresh strawberries',
    shortDescription:
      'A vibrant beverage advertising poster showcasing a condensation-covered Strawberry Juice can bursting from dynamic water splashes and fresh fruit.',
    overview:
      'A high-energy commercial product visual for Sweet Splash Strawberry Juice (250ml), engineered to evoke immediate refreshment, crisp carbonation, and bold fruit flavor through saturated red tones and motion.',
    objectives: [
      'Make refreshment palpable through realistic water droplets, splash arcs, and chilled condensation.',
      'Anchor the product silhouette cleanly against a monochromatic crimson radial backdrop.',
      'Deliver punchy, unmistakable visual storytelling suitable for social and print beverage ads.',
    ],
    approach: [
      'Built a symmetrical splash crown around the lower can base with asymmetrical floating strawberries and mint leaves.',
      'Layered crisp white display typography ("SWEET SPLASH") above the can with subtle water droplets interacting with the lettering.',
      'Preserved high contrast between vivid strawberry reds, fresh green leaves, and translucent splash highlights.',
    ],
    features: [
      'Detailed condensation texture and studio rim lighting on the 250ml can',
      'Dynamic liquid splash crown and scattered strawberry elements for depth',
      'Bold uppercase display typography integrated with liquid droplets',
    ],
    tools: ['Product Visualization', 'Color Composition'],
    missingInfoNote:
      'Retail distribution data and ad engagement statistics are not provided for this visual concept.',
  },
];

export const designSkills = [
  {
    name: 'UI Design',
    description: 'Clean visual hierarchies, typography, color systems, and modern component craft.',
  },
  {
    name: 'UX Design',
    description: 'User-centered flows designed to reduce cognitive load and improve clarity.',
  },
  {
    name: 'UX Research & Personas',
    description: 'Structuring user needs, empathy mapping, and persona-driven problem framing.',
  },
  {
    name: 'User Flows & Wireframing',
    description: 'Information architecture and low-to-mid fidelity screen structures.',
  },
  {
    name: 'Interactive Prototyping',
    description: 'Clickable mobile and web prototypes for validating journeys early.',
  },
  {
    name: 'Security-Aware UX',
    description: 'Applying UI/UX clarity to counter social engineering and phishing risks.',
  },
  {
    name: 'Visual & Campaign Design',
    description: 'Editorial art direction, product composition, and brand advertising visuals.',
  },
  {
    name: 'Responsive Interface Design',
    description: 'Adapting layouts gracefully across mobile, tablet, and desktop viewports.',
  },
];

export const toolStack = [
  {
    name: 'Figma',
    category: 'UI/UX & Prototyping',
    evidence: 'CV & Raha / Bakery projects',
    accent: '#7775E8',
  },
  {
    name: 'FigJam',
    category: 'Ideation & Flows',
    evidence: 'Raha case study',
    accent: '#9E77ED',
  },
  {
    name: 'Miro',
    category: 'UX Mapping & Collaboration',
    evidence: 'Raha case study',
    accent: '#F2C94C',
  },
  {
    name: 'Canva',
    category: 'Visual & Presentation Design',
    evidence: 'Raha case study showcase',
    accent: '#2CC5C9',
  },
  {
    name: 'Google Forms',
    category: 'User Research Surveys',
    evidence: 'Raha case study showcase',
    accent: '#7B5CE6',
  },
  {
    name: 'HTML & CSS',
    category: 'Frontend Foundations',
    evidence: 'CV Technical Skills',
    accent: '#E8759C',
  },
  {
    name: 'Dart & Flutter',
    category: 'Mobile Dev Foundations',
    evidence: 'CV & Sprints Course',
    accent: '#56A8E8',
  },
  {
    name: 'Java & Algorithms',
    category: 'CS Fundamentals',
    evidence: 'CV Technical Skills',
    accent: '#68C496',
  },
];

export const processSteps = [
  {
    step: '01',
    title: 'Discover',
    summary: 'Understanding user needs, project goals, and problems.',
    details:
      'Listening to users, conducting UX research, and uncovering friction points—including cognitive load and trust concerns.',
  },
  {
    step: '02',
    title: 'Define',
    summary: 'Organizing ideas, identifying user flows, and structuring the experience.',
    details:
      'Turning insights into clear personas, information architecture, and intuitive navigation paths.',
  },
  {
    step: '03',
    title: 'Design',
    summary: 'Creating wireframes, visual interfaces, and interactive prototypes.',
    details:
      'Iterating from structural wireframes to refined Figma UI systems, editorial visuals, and clickable prototypes.',
  },
  {
    step: '04',
    title: 'Deliver',
    summary: 'Refining the design, testing interactions, and preparing the final deliverables.',
    details:
      'Polishing micro-interactions, validating flow clarity, and organizing clean handoff-ready screens.',
  },
];

export const educationAndCertifications = [
  {
    type: 'Training Program',
    title: 'UI/UX Design — Digital Egypt Pioneers Initiative (DEPI)',
    institution: 'Ministry of Communications and Information Technology (MCIT)',
    duration: '6-Month Intensive Program',
    description:
      'Completed an intensive 6-month training program covering UX research, user personas, user flows, wireframing, prototyping, and UI design using Figma, culminating in the Raha mobile application.',
  },
  {
    type: 'Course',
    title: 'UI/UX Design Course',
    institution: 'Creativa',
    duration: '50 Hours',
    description:
      'Practical hands-on training in user interface principles, user experience thinking, and structured design workflows.',
  },
  {
    type: 'University Education',
    title: 'Faculty of Computers and Information',
    institution: 'General Department',
    duration: 'Undergraduate Studies',
    description:
      'Building a strong foundation in algorithms, data structures, databases, HTML & CSS, Java, and software principles that inform technical collaboration.',
  },
  {
    type: 'Technical Courses',
    title: 'Flutter Development & Programming Fundamentals',
    institution: 'Sprints & Core CS Training',
    duration: 'Certified Courses',
    description:
      'Studied cross-platform mobile interface implementation with Dart/Flutter alongside core programming fundamentals.',
  },
];

export const servicesData = [
  {
    id: 'ui-design',
    title: 'UI Design',
    description:
      'Crafting modern, cohesive visual interfaces with thoughtful typography, balanced spacing, and clear visual hierarchy.',
  },
  {
    id: 'ux-design',
    title: 'UX Design',
    description:
      'Structuring user journeys, personas, and navigation flows that reduce cognitive load and make products feel effortless.',
  },
  {
    id: 'mobile-app-design',
    title: 'Mobile App Design',
    description:
      'Designing native-feeling iOS and Android app experiences from discovery screens to checkout and daily support tools.',
  },
  {
    id: 'wireframing-prototyping',
    title: 'Wireframing & Prototyping',
    description:
      'Translating concepts into clear wireframes and interactive Figma prototypes to test flows before development.',
  },
  {
    id: 'website-landing-design',
    title: 'Website & Landing Page Design',
    description:
      'Creating responsive web layouts and focused landing pages that communicate value clearly across screen sizes.',
  },
  {
    id: 'visual-design',
    title: 'Visual & Campaign Design',
    description:
      'Designing product-focused advertising visuals, art direction, and cohesive brand compositions for digital campaigns.',
  },
];
