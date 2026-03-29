export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  description?: string;
  skills: string[];
  image?: string;
  category: 'technical' | 'professional' | 'academic' | 'other';
}

export const certificates: Certificate[] = [
 {
  id: "cloud-computing-nptel",
  title: "Cloud Computing",
  issuer: "IIT Kharagpur (NPTEL)",
  issueDate: "2024-05-01", // change if needed
  expiryDate: "No Expiry",
  credentialId: "NPTEL-CC-2024", // optional (update if you have real ID)
  

  description: "Completed Cloud Computing course from IIT Kharagpur (NPTEL), covering fundamentals, resource management, security challenges, and modern cloud platforms.",

  skills: [
    "Cloud Computing",
    "Virtualization",
    "Distributed Systems",
    "Cloud Security",
    "Scalable Systems"
  ],

  category: "technical",

  image: "https://drive.google.com/file/d/1h4dj98QB2bX2d3SeIUdgDdDSJiQR1GhC/view?usp=sharing" // put your certificate image here
},
  {
  id: "google-networking-course",
  title: "The Bits and Bytes of Computer Networking",
  issuer: "Google (Coursera)",
  issueDate: "2024-09-11",
  expiryDate: "No Expiry",
  credentialId: "COURSERA-NET-2024", // optional (replace if you have real ID)

  description: "Successfully completed 'The Bits and Bytes of Computer Networking' by Google on Coursera, covering networking fundamentals, protocols, TCP/IP, DNS, and troubleshooting.",

  skills: [
    "Computer Networking",
    "TCP/IP",
    "DNS",
    "HTTP/HTTPS",
    "Network Troubleshooting"
  ],

  category: "technical",

 image: "https://drive.google.com/file/d/1uY8gN01Lymyfe_LRLyXI9zSRmDdR6ZIV/view?usp=sharing" // add your certificate image
},
  {
    id: "spring-boot-certification",
    title: "Spring Boot Professional Certification",
    issuer: "Pivotal Software",
    issueDate: "2024-01-10",
    expiryDate: "2026-01-10",
    credentialId: "SPRING-PRO-2024-ABC",
    credentialUrl: "https://pivotal.io/certification",
    description: "Advanced certification in Spring Boot framework covering microservices, security, and enterprise application development.",
    skills: ["Spring Boot", "Java", "Microservices", "REST APIs", "Spring Security"],
    category: "technical",
    image: "/images/certificates/spring-boot.svg"
  },
  {
    id: "postgresql-certification",
    title: "PostgreSQL Database Administrator",
    issuer: "PostgreSQL Global Development Group",
    issueDate: "2023-11-05",
    expiryDate: "2026-11-05",
    credentialId: "PGSQL-DBA-2023-123",
    credentialUrl: "https://postgresql.org/certification",
    description: "Certified expertise in PostgreSQL database administration, optimization, and advanced SQL queries.",
    skills: ["PostgreSQL", "SQL", "Database Administration", "Performance Tuning"],
    category: "technical",
    image: "/images/certificates/postgresql.svg"
  },
  {
    id: "full-stack-web-development",
    title: "Full Stack Web Development",
    issuer: "Udemy",
    issueDate: "2024-08-12",
    credentialId: "UDEMY-FS-2024-456",
    credentialUrl: "https://www.udemy.com/certificate/UC-123456789",
    description: "Complete full-stack development course covering frontend and backend technologies with hands-on projects.",
    skills: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    category: "technical",
    image: "/images/certificates/fullstack-udemy.svg"
  },
  {
    id: "agile-scrum-master",
    title: "Certified Scrum Master (CSM)",
    issuer: "Scrum Alliance",
    issueDate: "2024-04-18",
    expiryDate: "2026-04-18",
    credentialId: "CSM-2024-789",
    credentialUrl: "https://scrumalliance.org/certification",
    description: "Professional certification in Agile Scrum methodology and project management practices.",
    skills: ["Agile", "Scrum", "Project Management", "Team Leadership"],
    category: "professional",
    image: "/images/certificates/scrum-master.svg"
  }
];