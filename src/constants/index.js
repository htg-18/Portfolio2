import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Cloud & DevOps Engineer",
    icon: mobile,
  },
  {
    title: "Software Engineer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "Python",
    icon: typescript,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Software Engineer",
    company_name: "Curiflow",
    icon: backend,
    iconBg: "#383E56",
    date: "Jan 2025 - Nov 2025",
    points: [
      "Led the development and scaling of microservices built using Python + FastAPI + PostgreSQL for healthcare workflows processing 12M+ events/month while maintaining <120ms P95 latency and 99.98% uptime.",
      "Architected AWS EKS logging and observability pipeline (Fluent Bit, CloudWatch, Redis Streams), increasing log coverage from 18% → 97% and reducing incident triage time.",
      "Developed automation and document-processing pipelines, including production-ready LLM powered Agentic AI and RAG workflows.",
      "Accelerated deployment velocity by implementing CI/CD with GitHub Actions, Helm, and Terraform, reducing release cycles from weekly → hourly with 0 production rollbacks in last 90 days.",
      "Set up monitoring and alerting with Prometheus + Grafana to improve reliability and reduce incident recovery time.",
    ],
  },
  {
    title: "Software Engineering Intern",
    company_name: "Reliance Retail",
    icon: web,
    iconBg: "#E6DEDD",
    date: "May 2024 - Jun 2024",
    points: [
      "Designed StoreMap, a MERN-based dashboard with real-time insights and dynamic filtering.",
      "Integrated Redis caching, reducing API latency by 50%.",
      "Used Docker to standardize environments and simplify deployments.",
      "Delivered analytics features that reduced manual reporting workload by 90%.",
    ],
  },
];

const testimonials = [];

const projects = [
  {
    name: "LNM Inventory Management",
    description:
      "Full-stack inventory management system with secure authentication and RBAC. Features include search, cart management via React Context API, order tracking, and REST APIs with Express and MongoDB.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/htg-18/Lnmiit_Inventory_Management",
  },
  {
    name: "Healthcare Microservices",
    description:
      "Scalable microservices architecture processing 12M+ events/month with FastAPI and PostgreSQL. Includes AWS EKS deployment, observability pipeline, and comprehensive monitoring with Prometheus and Grafana.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "fastapi",
        color: "green-text-gradient",
      },
      {
        name: "aws",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/htg-18",
  },
  {
    name: "StoreMap Analytics Dashboard",
    description:
      "MERN-based analytics dashboard with real-time insights and dynamic filtering. Integrated Redis caching for 50% latency reduction and Docker for standardized deployments.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "redis",
        color: "green-text-gradient",
      },
      {
        name: "docker",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/htg-18",
  },
];

export { services, technologies, experiences, testimonials, projects };

