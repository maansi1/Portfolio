export interface Project {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  longDesc?: string;
  features?: string[];
  technologies?: string[];
  githubUrl?: string;
  liveUrl?: string;
  images?: string[];
}

export const projects: Project[] = [
  {
    id: "lens-care",
    title: "Lens Care",
    desc: "A comprehensive eye care platform featuring lens shopping, vision therapy games, and emergency eye care services with integrated optometrist appointments.",
    tags: ["React", "Spring Boot", "PostgreSQL"],
    longDesc: "Lens Care is a comprehensive eye care platform that revolutionizes vision care through three major services: an online lens shop for convenient home-based lens selection and purchase, interactive eye games for managing squint and lazy eyes with professional optometrist oversight, and emergency eye care services through an integrated EMS system. The platform combines e-commerce, telemedicine, and emergency response capabilities to provide complete eye care solutions.",
    features: [
      "Online Lens Shop - Browse and select lenses from home",
      "Eye Games for Vision Therapy - Interactive games for squint and lazy eye management",
      "Optometrist Integration - Professional eye care specialists available for consultations",
      "Appointment Booking System - Schedule eye examinations and follow-up visits",
      "Emergency Eye Care Services - Integrated EMS for urgent eye care needs",
      "Secure Payment Integration",
      "Inventory Management System",
      "Customer Order Tracking",
      "Admin Dashboard for Healthcare Providers"
    ],
    technologies: ["React", "Spring Boot", "PostgreSQL", "JWT Authentication", "Stripe API", "WebRTC for Telemedicine", "Real-time Notifications"],
    
    images: ["/images/lens-care-project.svg"]
  },
  {
   id: "flight-price-tracker",
title: "Flight Price Tracker",
desc: "A web application that allows users to track real-time flight prices and receive email notifications when prices change.",
tags: ["Python", "HTML", "CSS", "JavaScript"],

longDesc:
  "Flight Price Tracker is a smart web application that helps users monitor flight ticket prices in real-time. Users can search for flights and set alerts, and the system automatically notifies them via email when there is a price drop or change. The project integrates backend logic using Python with a responsive frontend built using HTML, CSS, and JavaScript.",

features: [
  "Real-time flight price tracking",
  "Email notifications for price changes",
  "User-friendly search interface",
  "Automated alert system",
  "Responsive frontend design"
],
    technologies: ["Python", "HTML", "CSS", "JavaScript","Rest APIS"],
    images: ["/images/projects/flight-price-tracker.svg"],
  },
  {
    id: "memory-db",
    title: "Memory DB",
    desc: "A database-centric project highlighting backend logic, storage concepts, and efficient data management.",
    tags: ["Java", "PostgreSQL", "Spring Boot"],
    longDesc: "Memory DB is an in-memory database solution built with Java and Spring Boot, designed for high-performance data operations. It implements advanced caching mechanisms and provides a RESTful API for data management.",
    features: [
      "High-performance caching",
      "RESTful API",
      "Data persistence",
      "Query optimization",
      "Scalable architecture"
    ],
    technologies: ["Java", "Spring Boot", "PostgreSQL"],
    images: ["/images/projects/memory-db.svg"],
  },
  {
    id: "multilingual-blogging",
    title: "Multilingual Blogging",
    desc: "A blogging platform supporting multiple languages with dynamic content handling and intuitive design.",
    tags: ["React", "JavaScript", "CSS"],
    longDesc: "Multilingual Blogging is a modern blogging platform that supports content creation in multiple languages. It features dynamic content loading, SEO optimization, and a responsive design that works across all devices.",
    features: [
      "Multi-language support",
      "Dynamic content loading",
      "SEO optimization",
      "Responsive design",
      "Rich text editor"
    ],
    technologies: ["React", "JavaScript", "CSS", "Node.js", "MongoDB"],
    images: ["/images/projects/multilingual-blogging.svg"],
  },
  {
    id: "solar-energy",
    title: "Energy Tracker",
    desc: "A project based on solar energy solutions and awareness, reflecting technical creativity and practical problem-solving.",
    tags: ["HTML", "CSS", "JavaScript"],
    longDesc: "Solar Energy is an educational website that promotes solar energy solutions and raises awareness about renewable energy. It includes interactive calculators, educational content, and information about solar panel installation and benefits.",
    features: [
      "Solar calculator",
      "Educational content",
      "Interactive maps",
      "Cost analysis tools",
      "Installation guides"
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Chart.js", "Google Maps API"],
  
    
    images: ["/images/projects/solar-energy.svg"],
  }
];