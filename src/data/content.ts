import type {
  NavLink,
  ContactInfo,
  StatItem,
  ValueCard,
  ProgrammeTrack,
  Workshop,
  Testimonial,
  FaqItem,
  AchievementItem,
} from "../types";

export const SITE = {
  name: "Acuity Learning Hub",
  shortName: "Acuity Learning Hub",
  tagline: "Where Accuracy Meets Knowledge",
  recognition: "MSME-Recognized EdTech Startup",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", to: "/" },
  { label: "Programs", to: "/#programs" },
  { label: "Workshops", to: "/#workshops" },
  { label: "Founder", to: "/founder" },
  { label: "Contact", to: "/#contact" },
];

export const CONTACT: ContactInfo = {
  office: "Gobi Arts and Science College, Incubation Centre",
  email: "acuitylearninghub@gmail.com",
  phone: "+91 98427 43538",
  social: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/acuity-learning-hub-871102401",
      icon: "linkedin",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/acuitylearninghub/",
      icon: "instagram",
    },
  ],
};

export const HERO = {
  eyebrow: "Where Accuracy Meets Knowledge",
  heading: "Empowering Future Learners Through AI",
  subheading:
    "Transforming education through AI-powered personalized learning experiences that help students become confident learners, creative thinkers, and responsible users of technology.",
  ctaPrimary: { label: "Explore Programs", to: "/#programs" },
  ctaSecondary: { label: "Contact Us", to: "/#contact" },
};

export const ABOUT = {
  eyebrow: "About Us",
  heading: "An EdTech startup built at the intersection of people and AI",
  paragraphs: [
    "Acuity Learning Hub is an MSME-recognized EdTech startup focused on developing an AI-powered personalized learning platform for school students.",
    "By combining human expertise with artificial intelligence, we aim to transform traditional learning approaches into scalable, engaging, and effective digital learning experiences.",
    "Our mission is to empower every educator to scale their unique expertise, teaching methods, and values to reach more students without compromising the quality, accessibility, or effectiveness of learning.",
  ],
};

export const MISSION =
  "Empowering educators and students through engaging, accessible, and AI-driven learning experiences.";

export const VISION =
  "To build a large-scale learning ecosystem where technology empowers educators rather than replaces them, enabling high-quality personalized education to become accessible, scalable, and truly impactful.";

export const VALUE_CARDS: ValueCard[] = [
  {
    id: "ai-learning",
    title: "AI-Powered Learning",
    description: "Lessons shaped by adaptive tools that meet each student where they are.",
    icon: "Sparkles",
  },
  {
    id: "interactive-workshops",
    title: "Interactive Workshops",
    description: "Live, hands-on sessions built around discussion, not one-way lectures.",
    icon: "Users",
  },
  {
    id: "hands-on-projects",
    title: "Hands-On Projects",
    description: "Students leave with something they built, not just notes they took.",
    icon: "Hammer",
  },
  {
    id: "personalized-learning",
    title: "Personalized Learning",
    description: "Pacing and content that respond to how each learner actually thinks.",
    icon: "UserCheck",
  },
  {
    id: "future-ready",
    title: "Future-Ready Skills",
    description: "Practical AI literacy that prepares students for what's next, not what's past.",
    icon: "Rocket",
  },
  {
    id: "critical-thinking",
    title: "Critical Thinking",
    description: "Frameworks for questioning, evaluating, and using information well.",
    icon: "BrainCircuit",
  },
  {
    id: "creativity",
    title: "Creativity & Innovation",
    description: "Room to experiment, build, and present ideas without fear of being wrong.",
    icon: "Lightbulb",
  },
  {
    id: "practical-exposure",
    title: "Practical Exposure",
    description: "Real tools, real workflows — not simulations of how the world works.",
    icon: "Compass",
  },
  {
    id: "confidence",
    title: "Student Confidence Building",
    description: "Every session ends with students more sure of what they can do.",
    icon: "ShieldCheck",
  },
];

export const PROGRAMME_TRACKS: ProgrammeTrack[] = [
  {
    id: "classes-6-10",
    grades: "Classes 6 – 10",
    title: "Foundations Track",
    description:
      "Interactive workshops designed to promote curiosity, creativity, communication, critical thinking, problem solving, and self-learning.",
    focusAreas: [
      "Curiosity",
      "Creativity",
      "Communication",
      "Critical Thinking",
      "Problem Solving",
      "Self-Learning",
    ],
    topics: [
      "Artificial Intelligence",
      "Effective Use of AI",
      "Entrepreneurship",
      "Digital Literacy",
      "Future-Ready Skills",
    ],
    duration: "60–90 Minutes",
  },
  {
    id: "classes-9-12",
    grades: "Classes 9 – 12",
    title: "Builder Track",
    description:
      "Hands-on training programs focusing on website development, coding, AI tools, prompt engineering, and content creation. Students gain practical project experience while developing confidence and innovation skills.",
    focusAreas: [
      "Website Development",
      "Coding",
      "AI Tools",
      "Prompt Engineering",
      "Content Creation",
    ],
    footnote:
      "At the end of every session, students receive a special Acuity Memento Card wishing them success in their learning journey.",
  },
];

export const WORKSHOPS: Workshop[] = [
  {
    id: "ai-unlocked",
    number: "01",
    title: "AI Unlocked: Exploring Artificial Intelligence",
    theme: "Artificial Intelligence & Critical Thinking",
    topics: [
      "Introduction to AI",
      "How AI Thinks and Learns",
      "AI Mystery Challenge",
      "ChatGPT and AI Tools",
      "Prompt Engineering",
    ],
    takeaways: [
      "Understanding AI",
      "Prompt Writing",
      "Responsible AI Usage",
      "Critical Thinking",
    ],
  },
  {
    id: "startup-in-60",
    number: "02",
    title: "Startup in 60 Minutes: If They Can, Why Can't You?",
    theme: "Entrepreneurship & Innovation",
    takeaways: [
      "Startup Thinking",
      "Creativity",
      "Teamwork",
      "Presentation Skills",
      "Innovation Mindset",
    ],
  },
  {
    id: "ai-everywhere",
    number: "03",
    title: "AI Is Everywhere – Are We Using It Right?",
    theme: "Responsible AI Usage",
    takeaways: [
      "Ethical AI Usage",
      "Better Learning Strategies",
      "Communication Skills",
      "Productivity",
    ],
  },
];

export const HANDS_ON_SESSION = {
  eyebrow: "Hands-On Session",
  title: "Let's Build Our First Website Together",
  theme: "Website Building and Content Creation Using AI",
  description:
    "A guided build session where every student leaves with a live webpage they made themselves.",
  outcomes: [
    "Build a real webpage",
    "Learn prompt engineering",
    "Explore AI-powered creation",
    "Prepare for future careers",
  ],
};

export const STATS: StatItem[] = [
  { id: "students", value: 1200, suffix: "+", label: "Students Impacted" },
  { id: "workshops", value: 40, suffix: "+", label: "Workshops Conducted" },
  { id: "schools", value: 18, suffix: "+", label: "Schools Collaborated" },
  { id: "projects", value: 350, suffix: "+", label: "Projects Built" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Priya Ramachandran",
    role: "Parent, Class 9 Student",
    quote:
      "My daughter came home explaining how AI models actually work, not just how to use ChatGPT. That distinction mattered to me.",
  },
  {
    id: "t2",
    name: "Mrs. Lakshmi Suresh",
    role: "School Coordinator",
    quote:
      "The Acuity team ran a 90-minute session that held an entire class of Grade 8 students through to the very last minute. That alone says a lot.",
  },
  {
    id: "t3",
    name: "Arjun K.",
    role: "Class 11 Student",
    quote:
      "I built my first website in a single afternoon. I didn't think that was something I'd be able to do before college.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "f1",
    question: "Which grades do your workshops support?",
    answer:
      "We currently run two tracks: a Foundations Track for Classes 6–10 focused on AI literacy and critical thinking, and a Builder Track for Classes 9–12 with hands-on coding and website-building sessions.",
  },
  {
    id: "f2",
    question: "Do schools need any special equipment or software?",
    answer:
      "No special setup is required. Our facilitators bring session materials and use lightweight, browser-based AI tools that run on any standard school computer lab or even shared devices.",
  },
  {
    id: "f3",
    question: "How long is a typical session?",
    answer:
      "Most workshops run 60–90 minutes, fitting comfortably inside a standard school period or a combined double period for hands-on builds.",
  },
  {
    id: "f4",
    question: "Is this only for students, or can parents and teachers join too?",
    answer:
      "Our core workshops are designed for students, but we welcome teachers to observe and co-facilitate, and we're happy to run dedicated orientation sessions for parents and educators on request.",
  },
  {
    id: "f5",
    question: "How do schools get started with Acuity Learning Hub?",
    answer:
      "Reach out through the contact form or email below with your school name and grade levels of interest, and our team will get back to you to schedule an introductory session.",
  },
];

export const ACHIEVEMENTS = [
  {
    id: "msme",
    title: "MSME Recognition",
    description: "Officially recognized as an MSME EdTech startup.",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80" // abstract certificate/award background
  },
  {
    id: "incubation",
    title: "College Incubation",
    description: "Incubated at Gobi Arts and Science College's Incubation Centre.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80" // incubation/campus teamwork space
  },
  {
    id: "reach",
    title: "Multi-School Reach",
    description: "Workshops delivered across multiple schools and student cohorts.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80" // active school workshop environment
  }
];

export const FOUNDER = {
  name: "Karunya Sakthivel",
  role: "Founder of Acuity Learning Hub",
  about:
    "Karunya Sakthivel is a motivated Computer Science Engineering student with experience in tutoring, business development, management, and digital marketing.",
  skills: [
    "Python",
    "Machine Learning",
    "Leadership",
    "Communication",
    "Problem Solving",
  ],
  passion:
    "Passionate about combining technology and education to create innovative AI-driven learning solutions.",
  visionQuote:
    "My vision is to build a large-scale learning ecosystem where technology empowers educators rather than replaces them, enabling high-quality personalized education to become accessible, scalable, and truly impactful.",
};
