export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  stack: string[];
  certificateUrl?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  grade?: string;
  skills?: string[];
  certificateUrl?: string;
}

export const experiences: Experience[] = [
  {
    id: "EXP_01",
    role: "Java Apprentice ",
    company: "Allstate India",
    period: "JAN 2026 - PRESENT",
    location: "Bengaluru, India (Hybrid)",
    description: "Driving software integrity and automation for enterprise-grade Java Spring Boot applications.",
    achievements: [
      "Orchestrated the creation, validation, and review of comprehensive test cases to maintain high software integrity.",
      "Led the architectural upgrade of the legacy regression suite to a next-generation automation framework.",
      "Engineered automated CI/CD pipelines using Jenkins to optimize the software development lifecycle.",
      "Collaborated across distributed teams using MURAL for agile workflow planning and design."
    ],
    stack: ["Java", "Spring Boot", "DevOps", "Jenkins", "Regression Suite", "MURAL"],
    certificateUrl: "/btech memo.pdf"
  },
  {
    id: "EXP_02",
    role: "Deep Learning Engineer (Intern)",
    company: "DRDL - DRDO",
    period: "APR 2025 - MAY 2025",
    location: "Hyderabad, India (Hybrid)",
    description: "Researched and developed neural architectures for advanced image classification and computer vision.",
    achievements: [
      "Engineered a high-precision CNN architecture utilizing convolutional, pooling, flatten, and dense layers for accurate cat and dog image classification.",
      "Developed an end-to-end preprocessing pipeline in Google Colab involving image cleaning, resizing, and normalization to ensure data quality.",
      "Optimized model generalizability through strategic data augmentation and binary cross-entropy loss with sigmoid activation.",
      "Evaluated system performance using advanced prediction and accuracy metrics over multiple training epochs to achieve optimal results.",
      "Gained hands-on expertise in deep learning, computer vision, and neural network modeling for real-world applications."
    ],
    stack: ["Deep Learning", "CNN", "TensorFlow", "Keras", "Machine Learning", "Neural Networks"],
    certificateUrl: "/DLRL certificate.pdf"
  }
];

export const educations: Education[] = [
  {
    id: "EDU_01",
    institution: "ACE Engineering College",
    degree: "Bachelor’s in Computer Science",
    period: "2022 - 2026 Expected",
    location: "Hyderabad, India",
    grade: "Relevant Coursework: Algorithms, Data Structures, Software Development, Statistical Pattern Recognition",
    skills: ["HTML5", "Computer Science", "C (Programming Language)", "Cascading Style Sheets (CSS)", "Python (Programming Language)", "Team Leadership", "Computer Science Education"],
    certificateUrl: "/btech memo.pdf"
  },
  {
    id: "EDU_02",
    institution: "Narayana Junior College",
    degree: "Intermediate / Junior College",
    period: "2022",
    location: "Hyderabad, India",
    grade: "Percentage: 95.9%",
    certificateUrl: "/12th memo.pdf"
  },
  {
    id: "EDU_03",
    institution: "Johnson Grammar School",
    degree: "Schooling",
    period: "2020",
    location: "Hyderabad, India",
    grade: "Percentage: 80%",
    certificateUrl: "/10th memo.pdf"
  }
];
