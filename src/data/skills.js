import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaAws,
} from "react-icons/fa";

import {
  SiJavascript,
  SiNextdotjs,
  SiBootstrap,
  SiTailwindcss,
  SiFlask,
  SiDjango,
  SiMysql,
  SiVercel,
  SiNetlify,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
} from "react-icons/si";

import {
  Braces,
  ShieldCheck,
  PlugZap,
  BrainCircuit,
  ScanEye,
  Network,
  Workflow,
  Bot,
  Sparkles,
  MessageSquareText,
  Database,
  SearchCode,
  Layers3,
  FileText,
  Cpu,
} from "lucide-react";

export const frontendSkills = [
  {
    name: "HTML5",
    icon: FaHtml5,
    color: "#E34F26",
  },
  {
    name: "CSS3",
    icon: FaCss3Alt,
    color: "#1572B6",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
  },
  {
    name: "React.js",
    icon: FaReact,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#FFFFFF",
  },
  {
    name: "Bootstrap",
    icon: SiBootstrap,
    color: "#7952B3",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
  },

];

export const otherSkills = [
  // Backend Development
  {
    name: "Python",
    icon: FaPython,
    color: "#3776AB",
  },
  {
    name: "Flask",
    icon: SiFlask,
    color: "#FFFFFF",
  },
  {
    name: "Django",
    icon: SiDjango,
    color: "#44B78B",
  },
  {
    name: "REST APIs",
    icon: Braces,
    color: "#A3A3A3",
  },
  {
    name: "Authentication",
    icon: ShieldCheck,
    color: "#A3A3A3",
  },
  {
    name: "API Integration",
    icon: PlugZap,
    color: "#A3A3A3",
  },

  // Generative AI & LLMs
  {
    name: "Generative AI",
    icon: Sparkles,
    color: "#A78BFA",
  },
  {
    name: "LLM Integration",
    icon: Bot,
    color: "#60A5FA",
  },
  {
    name: "Gemini API",
    icon: BrainCircuit,
    color: "#8AB4F8",
  },
  {
    name: "Prompt Engineering",
    icon: MessageSquareText,
    color: "#F59E0B",
  },
  {
    name: "Retrieval-Augmented Generation (RAG)",
    icon: SearchCode,
    color: "#34D399",
  },
  {
    name: "Text Embeddings",
    icon: Layers3,
    color: "#F472B6",
  },
  {
    name: "FAISS Vector Search",
    icon: Database,
    color: "#60A5FA",
  },
  {
    name: "Sentence Transformers",
    icon: Cpu,
    color: "#FBBF24",
  },
  {
    name: "PDF Text Extraction",
    icon: FileText,
    color: "#F87171",
  },
  {
    name: "Streamlit",
    icon: Workflow,
    color: "#FF4B4B",
  },

  // Database & Tools
  {
    name: "MySQL",
    icon: SiMysql,
    color: "#4479A1",
  },
  {
    name: "Git",
    icon: FaGitAlt,
    color: "#F05032",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    color: "#FFFFFF",
  },
  {
    name: "AWS EC2",
    icon: FaAws,
    color: "#FF9900",
  },
  {
    name: "Vercel",
    icon: SiVercel,
    color: "#FFFFFF",
  },
  {
    name: "Netlify",
    icon: SiNetlify,
    color: "#00C7B7",
  },

  // AI & Machine Learning
  {
    name: "Machine Learning",
    icon: BrainCircuit,
    color: "#A78BFA",
  },
  {
    name: "Computer Vision",
    icon: ScanEye,
    color: "#60A5FA",
  },
  {
    name: "Deep Learning",
    icon: Network,
    color: "#F472B6",
  },
  {
    name: "Automations",
    icon: Workflow,
    color: "#34D399",
  },
  {
    name: "Pandas",
    icon: SiPandas,
    color: "#E70488",
  },
  {
    name: "NumPy",
    icon: SiNumpy,
    color: "#4DABCF",
  },
  {
    name: "Scikit-learn",
    icon: SiScikitlearn,
    color: "#F7931E",
  },
];

export const skills = [...frontendSkills, ...otherSkills];
