import {
  FaBrain,
  FaComments,
  FaCode,
  FaDatabase,
  FaEnvelope,
  FaGithub,
  FaGraduationCap,
  FaJava,
  FaLinkedin,
  FaLocationDot,
  FaPhone,
  FaServer,
  FaScrewdriverWrench,
} from 'react-icons/fa6';
import { SiMongodb, SiSpringboot } from 'react-icons/si';

export const owner = {
  name: 'Hariharan P',
  title: 'Java Backend Developer | Spring Boot Developer | AI Enthusiast',
  tagline: 'Building scalable backend applications with Java, Spring Boot, and AI-powered solutions.',
  email: 'your.email@example.com',
  phone: '+91 00000 00000',
  linkedin: 'https://www.linkedin.com/in/your-linkedin',
  github: 'https://github.com/your-github',
  location: 'India',
};

export const typingRoles = ['Java Developer', 'Spring Boot Developer', 'Backend Engineer', 'AI Enthusiast'];

export const stats = [
  { label: 'Professional Experience', value: '1 Year' },
  { label: 'Backend Projects', value: '3+' },
  { label: 'Core Stack', value: 'Java + Spring' },
];

export const skillGroups = [
  { title: 'Programming', icon: FaCode, skills: [['Java', 90], ['Python', 72], ['C', 68], ['C++', 65]] },
  { title: 'Backend', icon: FaServer, skills: [['Spring Boot', 88], ['REST API', 86], ['WebSocket', 80], ['Spring Security', 76]] },
  { title: 'Database', icon: FaDatabase, skills: [['MongoDB', 84], ['MySQL', 75]] },
  { title: 'Frontend', icon: FaBrain, skills: [['React', 72], ['HTML', 85], ['CSS', 80], ['JavaScript', 76]] },
  { title: 'Tools', icon: FaScrewdriverWrench, skills: [['Git', 82], ['GitHub', 82], ['VS Code', 88], ['Postman', 84], ['Maven', 78]] },
  { title: 'Concepts', icon: FaGraduationCap, skills: [['OOP', 88], ['Data Structures', 80], ['Algorithms', 76], ['Microservices', 70], ['Kafka', 65], ['JWT Authentication', 78]] },
];

export const projects = [
  {
    name: 'Attendance Management System',
    description:
      'Developed a web-based attendance management system using Spring Boot that enables teachers to manage student attendance efficiently. Implemented secure authentication, CRUD operations, and database integration.',
    technologies: ['Java', 'Spring Boot', 'MongoDB', 'HTML', 'CSS', 'JavaScript'],
    features: ['Student Management', 'Attendance Tracking', 'Admin Dashboard', 'Authentication', 'Reports'],
    icon: SiSpringboot,
  },
  {
    name: 'Real-Time Chat Application',
    description:
      'Developed a real-time chat application using Spring Boot, MongoDB, and WebSocket that supports instant messaging between users with persistent chat history.',
    technologies: ['Java', 'Spring Boot', 'MongoDB', 'WebSocket'],
    features: ['Real-time Messaging', 'Group Chat', 'Online Status', 'Message History', 'Notifications'],
    icon: FaComments,
  },
  {
    name: 'AI-Based Project',
    description:
      'Built an AI-powered solution utilizing modern AI tools for intelligent automation and enhanced decision-making. Demonstrates practical application of AI in software development.',
    technologies: ['Python', 'AI Tools', 'Machine Learning'],
    features: ['Automation', 'Decision Support', 'AI Workflow', 'Data Processing'],
    icon: FaBrain,
  },
];

export const experience = [
  {
    role: 'Java Backend Developer',
    duration: '1 Year',
    responsibilities: [
      'Developed scalable REST APIs',
      'Worked with Spring Boot applications',
      'Implemented WebSocket-based real-time features',
      'Integrated MongoDB',
      'Collaborated with frontend developers',
      'Fixed production bugs',
      'Participated in Agile development',
    ],
  },
];

export const achievements = [
  'Successfully completed multiple enterprise backend projects.',
  'Developed real-time communication applications.',
  'Continuously learning AI and Machine Learning.',
  'Strong problem-solving skills.',
];

export const certifications = [
  'Java Backend Development - Add certificate link',
  'Spring Boot / Microservices - Add certificate link',
  'AI and Machine Learning Fundamentals - Add certificate link',
];

export const contactLinks = [
  { label: 'Email', value: owner.email, href: `mailto:${owner.email}`, icon: FaEnvelope },
  { label: 'Phone', value: owner.phone, href: `tel:${owner.phone.replaceAll(' ', '')}`, icon: FaPhone },
  { label: 'LinkedIn', value: 'Connect on LinkedIn', href: owner.linkedin, icon: FaLinkedin },
  { label: 'GitHub', value: 'View GitHub', href: owner.github, icon: FaGithub },
  { label: 'Location', value: owner.location, href: 'https://maps.google.com/?q=India', icon: FaLocationDot },
];

export const techIcons = [FaJava, SiSpringboot, SiMongodb, FaComments, FaBrain];
