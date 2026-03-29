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
  id: "aws-cloud-innovator",
  title: "AWS Cloud Innovator Program",
  issuer: "Infosys Springboard",
  issueDate: "2024-XX-XX", // replace with actual date
  expiryDate: "", // keep empty if no expiry
  credentialId: "INFY-AWS-2024-XXX", // replace with your actual ID
  credentialUrl: "https://infyspringboard.onwingspan.com/",
  description: "A comprehensive program focused on Cloud Computing fundamentals, Cyber Security, and Generative AI. It equips learners with skills to design, develop, and secure modern cloud-based applications.",
  skills: [
    "Cloud Computing",
    "AWS",
    "Cyber Security",
    "Generative AI",
    "Cloud Architecture"
  ],
  category: "technical",
  image: "/images/certificates/aws-cloud.svg"
},
  {
  id: "computational-theory-automata",
  title: "Computational Theory: Language Principle & Finite Automata",
  issuer: "Infosys Springboard", // change if different
  issueDate: "2025-07-25", // replace with actual date
  expiryDate: "",
  credentialId: "INFY-CT-2025-07-25", // replace with real ID if available
  credentialUrl: "https://infyspringboard.onwingspan.com/",
  description: "A comprehensive course covering computational theory, formal languages, finite automata, regular expressions, and context-free grammar. It focuses on modeling computation systems and understanding the mathematical foundations behind programming languages and machine learning models.",
  skills: [
    "Automata Theory",
    "Finite State Machines",
    "Formal Languages",
    "Regular Expressions",
    "Context-Free Grammar",
    "Computational Theory"
  ],
  category: "technical",
  image: "/images/certificates/automata.svg"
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
    
  id: "master-generative-ai",
  title: "Master Generative AI & AI Tools (ChatGPT & More)",
  issuer: "Infosys Springboard", // change if different
  issueDate: "2025-07-25", // replace with actual date
  expiryDate: "",
  credentialId: "INFY-GENAI-2025-07-25", // replace with actual ID
  credentialUrl: "https://infyspringboard.onwingspan.com/",
  description: "A hands-on course focused on Generative AI and Prompt Engineering using tools like ChatGPT. It covers practical applications in content creation, idea generation, business workflows, and productivity enhancement, enabling learners to effectively leverage AI in real-world scenarios.",
  skills: [
    "Generative AI",
    "Prompt Engineering",
    "ChatGPT",
    "AI Tools",
    "Content Generation",
    "AI Productivity"
  ],
  category: "technical",
  image: "/images/certificates/genai.svg"

  }
];