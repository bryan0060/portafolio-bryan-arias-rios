import { 
  FaReact, 
  FaAngular, 
  FaHtml5, 
  FaCss3Alt, 
  FaNode, 
  FaPython,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaRobot,
  FaTerminal,
  FaCode
} from 'react-icons/fa';

import { 
  SiTypescript, 
  SiJavascript, 
  SiDjango, 
  SiFirebase,
  SiIonic,
  SiMysql,
  SiMongodb,
  SiVercel,
  SiRender,
  SiNetlify,
  SiPostgresql,
  SiDocker,
  SiNextdotjs,
  SiSupabase,
  SiFastapi,
  SiFlutter,
  SiVite,
  SiFigma
} from 'react-icons/si';

export const TECH_STACK = {
  frontend: [
    { name: "React", icon: FaReact, color: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, color: "#4b4b4b" },
    { name: "Vitejs", icon: SiVite, color: "#646CFF" },
    { name: "Angular", icon: FaAngular, color: "#DD0031" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
    { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" }
  ],
  
  backend: [
    { name: "Django REST", icon: SiDjango, color: "#0f553a" },
    { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    { name: "Python", icon: FaPython, color: "#3776AB" },
    { name: "Node.js", icon: FaNode, color: "#339933" },
    { name: "FastAPI", icon: SiFastapi, color: "#00938D" }
  ],

  aiTools: [
    { name: "OpenCode (MCPs)", icon: FaRobot, color: "#10B981" },
    { name: "Claude Code", icon: FaTerminal, color: "#D97757" },
    { name: "Codex / LLMs", icon: FaCode, color: "#4285F4" },
    { name: "Figma", icon: SiFigma, color: "#F24E1E" }
  ],
  
  databases: [
    { name: "Firestore", icon: SiFirebase, color: "#FFCA28" },
    { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
    { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
    { name: "SQL Server", icon: FaDatabase, color: "#CC2927" }
  ],
  
  mobile: [
    { name: "Ionic", icon: SiIonic, color: "#3880FF" },
    { name: "Flutter", icon: SiFlutter, color: "#02569B" },
    { name: "Flutterflow", icon: SiFlutter, color: "#02569B" }
  ],
  
  tools: [
    { name: "Git", icon: FaGitAlt, color: "#F05032" },
    { name: "GitHub", icon: FaGithub, color: "#707070" },
    { name: "Vercel", icon: SiVercel, color: "#000000" },
    { name: "Render", icon: SiRender, color: "#46E3B7" },
    { name: "Netlify", icon: SiNetlify, color: "#00C7B7" },
    { name: "Docker", icon: SiDocker, color: "#2496ED" }
  ]
};

export const LEARNING_AREAS = [
  {
    title: "Agentes de IA y Orquestación",
    description: "Diseño de flujos agénticos, integración de MCPs, skills y automatización de desarrollo",
    status: "En progreso"
  },
  {
    title: "Data Engineering",
    description: "Modelado analítico, pipelines ETL, procesamiento de datos y optimización SQL avanzada",
    status: "En progreso"
  },
  {
    title: "Arquitectura Cloud y DevOps",
    description: "Despliegues escalables, contenedores Docker e infraestructura en AWS y entornos serverless",
    status: "En progreso"
  }
];