export interface NavigationItem {
  id: string;
  label: string;
}

export interface HeroStat {
  label: string;
  detail: string;
}

export interface FocusCard {
  title: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  icon: string;
  items: string[];
}

export interface ProjectCaseStudy {
  title: string;
  tag: string;
  problem: string;
  built: string;
  stack: string[];
  focusAreas: string[];
  outcome: string;
  links?: {
    label: string;
    href: string;
  }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  summary: string;
  highlights: string[];
}

export interface ArchitectureFlow {
  title: string;
  problem: string;
  systemDesign: string;
  integrations: string;
  deployment: string;
  outcome: string;
}

export interface Achievement {
  label: string;
  value: string;
  detail: string;
}

export interface PortfolioContent {
  identity: {
    name: string;
    titles: string[];
    location: string;
    summary: string;
    profileImage: string;
    profileImageNote: string;
    education: {
      institution: string;
      degree: string;
      duration: string;
    };
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    description: string;
    stats: HeroStat[];
  };
  about: {
    title: string;
    description: string;
    cards: FocusCard[];
    exploration: string[];
  };
  contact: {
    email: string;
    phone: string;
    showPhone: boolean;
    linkedin: string;
    github: string;
    resumeHref: string;
  };
  navigation: NavigationItem[];
  expertiseGroups: SkillGroup[];
  techStackGroups: SkillGroup[];
  projects: ProjectCaseStudy[];
  experience: ExperienceItem[];
  architectureFlows: ArchitectureFlow[];
  achievements: Achievement[];
  cta: {
    title: string;
    description: string;
    availability: string;
  };
}

export const portfolioContent: PortfolioContent = {
  identity: {
    name: "Mukesh Lohumi",
    titles: [
      "AI Engineer",
      "Solution Architect",
      "Chatbot Developer",
      "Software Engineer",
      "Product Builder",
    ],
    location: "India / UAE-ready / Remote-friendly",
    summary:
      "I design and build AI-powered systems, enterprise chatbots, scalable backend architectures, and product prototypes across LLM applications, RAG pipelines, agentic AI systems, conversational automation, and enterprise integrations.",
    profileImage: "/profile-placeholder.svg",
    profileImageNote: "Replace /public/profile-placeholder.svg with a final portrait when ready.",
    education: {
      institution: "National Institute of Technology Sikkim",
      degree: "Bachelor of Technology in Computer Science Engineering",
      duration: "August 2015 - May 2019",
    },
  },
  hero: {
    eyebrow: "Enterprise AI systems, product-grade architecture, and conversational platforms",
    headline: "I build AI-powered systems, enterprise chatbots, and scalable backend products.",
    subheadline:
      "AI Engineer and Solution Architect focused on LLM systems, agentic automation, conversational AI, and cloud-ready backend engineering.",
    description:
      "My work spans enterprise assistants, retrieval systems, workflow automation, backend services, and product prototypes designed for real business environments rather than isolated demos.",
    stats: [
      {
        label: "~7 Years",
        detail: "AI and Software Engineering Experience",
      },
      {
        label: "8+ Projects",
        detail: "Enterprise AI, RAG, Chatbots & Backend Systems",
      },
      {
        label: "NIT Sikkim",
        detail: "B.Tech in Computer Science Engineering",
      },
    ],
  },
  about: {
    title: "I operate at the intersection of AI engineering, backend systems, enterprise solution design, and product building.",
    description:
      "I build production-minded AI systems that connect language models, retrieval, APIs, cloud infrastructure, and user-facing product experiences. That range lets me move from architecture decisions to backend implementation to the final workflow that a team or customer actually uses.",
    cards: [
      {
        title: "AI Systems",
        description:
          "Production-oriented LLM applications, agentic workflows, tool calling, prompt design, and orchestration for real business processes.",
      },
      {
        title: "RAG & Knowledge Retrieval",
        description:
          "End-to-end retrieval pipelines covering ingestion, chunking, embeddings, indexing, filtering, and high-accuracy assistant behavior.",
      },
      {
        title: "Chatbots & Automation",
        description:
          "Enterprise virtual assistants, CRM-connected conversational workflows, WhatsApp automation, and multi-step customer journeys.",
      },
      {
        title: "Backend & Cloud Architecture",
        description:
          "API design, microservices, caching, observability, CI/CD, and cloud-native delivery using Docker, Kubernetes, Azure, and AWS.",
      },
    ],
    exploration: [
      "LLM-powered enterprise assistants",
      "AI workflow automation systems",
      "WhatsApp-based marketing and engagement products",
      "Job-tech and platform products",
      "AI-powered screen and UI generation tools",
      "Scalable retrieval and knowledge systems",
    ],
  },
  contact: {
    email: "lohumi.mukesh@gmail.com",
    phone: "+91 94754 69995",
    showPhone: false,
    linkedin: "https://www.linkedin.com/in/mukesh-lohumi/",
    github: "https://github.com/mlohumi",
    resumeHref: "/CV-Mukesh-Lohumi.pdf",
  },
  navigation: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "expertise", label: "Expertise" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ],
  expertiseGroups: [
    {
      title: "AI / LLM",
      icon: "brain",
      items: [
        "LLM Application Development",
        "Agentic AI Systems",
        "Retrieval-Augmented Generation (RAG)",
        "Prompt Engineering",
        "Tool Calling",
        "Workflow Orchestration",
        "Multi-Agent Orchestration",
      ],
    },
    {
      title: "Conversational Systems",
      icon: "message-square-code",
      items: [
        "Enterprise Chatbot Development",
        "Conversational AI",
        "NLP Workflow Design",
        "WhatsApp Automation",
        "Customer Support Automation",
        "Lead Qualification Workflows",
      ],
    },
    {
      title: "Architecture / Product",
      icon: "blocks",
      items: [
        "Solution Architecture",
        "Backend Architecture",
        "API Integrations",
        "CRM Integrations",
        "SaaS / Product Prototyping",
        "Enterprise Workflow Design",
      ],
    },
  ],
  techStackGroups: [
    {
      title: "Backend",
      icon: "server",
      items: [
        "Node.js",
        "Express",
        "Python",
        "FastAPI",
        "Django",
        "Flask",
        "Next.js",
        "React.js",
      ],
    },
    {
      title: "AI / Conversational Stack",
      icon: "sparkles",
      items: [
        "GPT-4",
        "GPT-4o",
        "Azure OpenAI",
        "LangChain",
        "LangGraph",
        "LangSmith",
        "Azure AI Search",
        "Azure AI Foundry",
        "Microsoft Copilot",
        "Copilot Studio",
        "Dialogflow",
        "OpenAI",
      ],
    },
    {
      title: "Cloud / DevOps",
      icon: "cloud",
      items: [
        "AWS",
        "Azure",
        "Docker",
        "Kubernetes",
        "Azure DevOps",
        "Azure Functions",
        "CI/CD",
        "Redis",
        "Elasticsearch",
      ],
    },
    {
      title: "Data / Integrations",
      icon: "database",
      items: [
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "SAP API Integrations",
        "WhatsApp Business APIs",
        "Hubspot",
        "Shopify",
        "WooCommerce",
        "Razorpay",
        "Paytm",
      ],
    },
  ],
  projects: [
    {
      title: "Enterprise Agentic AI Solutions",
      tag: "Agentic AI",
      problem:
        "Enterprises needed AI systems that could do more than answer questions. They needed workflows that could reason across steps, execute tools, and fit into existing business operations.",
      built:
        "Built enterprise-grade agentic systems using LangChain, LangGraph, Azure OpenAI, and GPT-4/4o with tool calling, memory, validations, orchestration, and autonomous task execution.",
      stack: [
        "LangChain",
        "LangGraph",
        "Azure OpenAI",
        "GPT-4/4o",
        "FastAPI",
        "Node.js",
      ],
      focusAreas: [
        "Agentic workflows",
        "Tool calling",
        "Workflow orchestration",
        "Copilot integrations",
      ],
      outcome:
        "Delivered production-oriented AI systems designed for enterprise workflows, not isolated prototypes.",
    },
    {
      title: "Enterprise RAG Virtual Assistant",
      tag: "RAG Systems",
      problem:
        "Knowledge-heavy enterprise environments need assistants that retrieve the right information reliably, not just generate plausible responses.",
      built:
        "Designed scalable retrieval pipelines spanning ingestion, chunking, embeddings, Azure AI Search indexing, metadata filtering, and LLM-powered retrieval for virtual assistants and knowledge systems.",
      stack: [
        "Azure AI Search",
        "Azure OpenAI",
        "RAG",
        "Embeddings",
        "Python",
        "FastAPI",
      ],
      focusAreas: [
        "Retrieval quality",
        "Enterprise knowledge assistants",
        "Metadata-aware search",
        "Search + LLM integration",
      ],
      outcome:
        "Created retrieval-driven assistants focused on answer quality, context control, and enterprise knowledge access.",
    },
    {
      title: "CRM and WhatsApp Automation Systems",
      tag: "Automation",
      problem:
        "Sales, support, and operations teams often rely on fragmented tools that create slow follow-up loops and manual process gaps.",
      built:
        "Built conversational and workflow automation systems connected to CRMs, calendars, and WhatsApp Business APIs for lead qualification, support automation, and process execution.",
      stack: [
        "WhatsApp Business APIs",
        "CRM Integrations",
        "Calendars",
        "Node.js",
        "Azure Functions",
      ],
      focusAreas: [
        "Lead qualification",
        "Conversational workflows",
        "Support automation",
        "Process execution",
      ],
      outcome:
        "Turned messaging and workflow touchpoints into integrated automation systems with clear operational value.",
    },
    {
      title: "Conversational Commerce / Chatbot Integrations",
      tag: "Conversational Commerce",
      problem:
        "Customer-facing chatbot experiences need strong conversation design and reliable business integrations to move beyond scripted flows.",
      built:
        "Built chatbot journeys and reusable components on Yellow.ai, integrating payment gateways and commerce systems including Razorpay, Paytm, Hubspot, Shopify, and WooCommerce.",
      stack: [
        "Yellow.ai",
        "Node.js",
        "Razorpay",
        "Paytm",
        "Hubspot",
        "Shopify",
        "WooCommerce",
      ],
      focusAreas: [
        "Chatbot UX",
        "Commerce workflows",
        "CRM integrations",
        "Payment integrations",
      ],
      outcome:
        "Delivered end-to-end conversational experiences that connected product logic, operations, and client delivery.",
    },
    {
      title: "Social Media Analytics Dashboard",
      tag: "Analytics Products",
      problem:
        "Teams needed a cleaner way to understand cross-platform performance without stitching together disconnected channel reports.",
      built:
        "Developed analytics dashboards using YouTube, Facebook, and Twitter APIs with Node.js and React.js to surface business-facing metrics and platform insights.",
      stack: [
        "Node.js",
        "React.js",
        "YouTube API",
        "Facebook API",
        "Twitter API",
      ],
      focusAreas: [
        "Analytics dashboards",
        "API integrations",
        "Data visualization",
        "Backend + frontend delivery",
      ],
      outcome:
        "Shipped data products that combined API engineering, backend aggregation, and clear insight presentation.",
    },
    {
      title: "Society Management Backend Platform",
      tag: "Cloud-Native Backend",
      problem:
        "Operational platforms need dependable backend services that are deployable, maintainable, and ready for production scale.",
      built:
        "Developed backend services for a society management platform using microservices architecture, Docker, Kubernetes, AWS, and CI/CD pipelines.",
      stack: [
        "Node.js",
        "Microservices",
        "Docker",
        "Kubernetes",
        "AWS",
        "CI/CD",
      ],
      focusAreas: [
        "Microservices",
        "Cloud deployment",
        "Containerization",
        "Backend systems",
      ],
      outcome:
        "Strengthened backend engineering foundations across service design, orchestration, and production deployment.",
    },
    {
      title: "Ad Fraud Detection System",
      tag: "Applied ML",
      problem:
        "Digital ad ecosystems are vulnerable to invalid activity, and detecting fraud requires both practical heuristics and machine learning insight.",
      built:
        "Built a rule-based and machine-learning-driven ad fraud detection system using Python, Flask, and MySQL, contributing to recognized research work.",
      stack: ["Python", "Flask", "MySQL", "Machine Learning", "Pandas"],
      focusAreas: [
        "Fraud detection",
        "Applied research",
        "ML systems",
        "Startup product building",
      ],
      outcome:
        "Combined product execution with applied ML research, leading to IEEE conference recognition.",
    },
    {
      title: "Intelligent Virtual Assistant",
      tag: "Virtual Assistants",
      problem:
        "Practical virtual assistants need more than intent matching. They must translate conversation design into useful product experiences.",
      built:
        "Developed an intelligent virtual assistant using Google Dialogflow, Node.js, and React, combining conversational UX with practical product development.",
      stack: ["Dialogflow", "Node.js", "React.js", "Conversational UX"],
      focusAreas: [
        "Dialogue design",
        "Virtual assistant development",
        "Conversational interfaces",
        "Product implementation",
      ],
      outcome:
        "Delivered a working assistant experience that connected conversational logic with product execution.",
    },
  ],
  experience: [
    {
      role: "AI Engineer",
      company: "Dsmatics (AccelEdge AI)",
      location: "Remote",
      duration: "May 2023 - Present",
      summary:
        "Building production AI systems for enterprise use cases across retrieval, automation, CRM workflows, and conversational experiences.",
      highlights: [
        "Delivered enterprise-grade agentic AI solutions using LangChain, LangGraph, Azure OpenAI, and GPT-4/4o",
        "Built scalable RAG pipelines with ingestion, chunking, embeddings, Azure AI Search indexing, and metadata filtering",
        "Developed multi-agent workflow automation and Copilot-integrated enterprise assistants",
        "Shipped LLM backends with Python, FastAPI, Node.js, Azure Functions, Redis, logging, and observability",
        "Containerized and deployed systems with Docker, Kubernetes, and Azure DevOps CI/CD",
      ],
    },
    {
      role: "Software Developer",
      company: "Dsmatics (AccelEdge AI)",
      location: "Remote",
      duration: "May 2022 - May 2023",
      summary:
        "Built data-driven dashboards and cloud-native backend systems, strengthening production engineering across analytics, microservices, and deployment.",
      highlights: [
        "Developed analytics dashboards using YouTube, Facebook, and Twitter APIs with Node.js and React.js",
        "Built backend services for a society management platform using microservices architecture",
        "Containerized services with Docker and orchestrated deployments through Kubernetes",
        "Delivered cloud deployments on AWS using CI/CD pipelines",
      ],
    },
    {
      role: "Software Engineer",
      company: "Yellow.ai",
      location: "Bengaluru, India",
      duration: "Aug 2020 - May 2022",
      summary:
        "Delivered end-to-end conversational solutions by combining chatbot logic, reusable development patterns, client communication, and production deployment.",
      highlights: [
        "Created conversational chatbots and designed user journeys with NLP logic",
        "Built reusable components using Node.js on the Yellow.ai platform",
        "Integrated CRMs and payment systems including Razorpay, Paytm, Hubspot, Shopify, and WooCommerce",
        "Handled full delivery from client interaction and logic design to production launch",
      ],
    },
    {
      role: "Co-Founder",
      company: "Dezinee.ai",
      location: "Uttarakhand, India",
      duration: "Jan 2018 - Aug 2020",
      summary:
        "Combined engineering, product building, and startup execution to deliver practical ML and conversational products while leading operations and growth strategy.",
      highlights: [
        "Built a rule-based and ML-driven ad fraud detection system using Python, Flask, and MySQL",
        "Developed an Intelligent Virtual Assistant using Dialogflow, Node.js, and React",
        "Led product development, team operations, client communication, and business growth strategy",
      ],
    },
  ],
  architectureFlows: [
    {
      title: "Enterprise Knowledge Assistant",
      problem:
        "Large knowledge bases create friction when teams need accurate answers, source-aware retrieval, and dependable assistant behavior.",
      systemDesign:
        "Structured ingestion, chunking, embeddings, metadata filters, retrieval layers, and LLM orchestration for enterprise search-driven assistants.",
      integrations:
        "Azure AI Search, Azure OpenAI, backend APIs, internal content systems, and observability layers.",
      deployment:
        "Python or FastAPI services with caching, logging, CI/CD, and cloud-native deployment.",
      outcome:
        "A retrieval-first assistant that improves knowledge access while keeping answer quality and system control high.",
    },
    {
      title: "CRM and WhatsApp Workflow Automation",
      problem:
        "Lead handling and support flows break down when CRM actions, messaging, and business rules live in separate systems.",
      systemDesign:
        "Conversational workflows with tool execution, validations, memory, and action routing across communication and operations layers.",
      integrations:
        "CRMs, calendars, email parsing, WhatsApp Business APIs, SAP APIs, and rule-based validations.",
      deployment:
        "Node.js and Azure Functions services with Redis, logging, monitoring, and containerized release pipelines.",
      outcome:
        "Operational automation that shortens response loops and connects conversation directly to workflow execution.",
    },
    {
      title: "Cloud-Native Analytics and Backend Delivery",
      problem:
        "Business teams need reliable backend systems and dashboards that can ingest external data, expose usable insights, and stay maintainable in production.",
      systemDesign:
        "API-driven services, frontend dashboards, microservices boundaries, and deployable infrastructure with clear delivery pipelines.",
      integrations:
        "Social platform APIs, business metrics pipelines, internal services, and admin-facing interfaces.",
      deployment:
        "Docker, Kubernetes, AWS, Azure DevOps, and CI/CD workflows built for production readiness.",
      outcome:
        "Systems that balance product delivery speed with operational stability and maintainability.",
    },
  ],
  achievements: [
    {
      label: "Research Recognition",
      value: "IEEE SITIS 2019",
      detail:
        "Research paper accepted at Signal-Image Technology and Internet-Based System (SITIS 2019), Italy.",
    },
    {
      label: "Enterprise AI Delivery",
      value: "LLM + RAG + Agents",
      detail:
        "Built enterprise-facing AI systems across retrieval, automation, copilots, and conversational workflows.",
    },
    {
      label: "Multi-System Integrations",
      value: "CRMs to Payments",
      detail:
        "Integrated CRM platforms, commerce systems, payments, calendars, SAP APIs, and messaging channels.",
    },
    {
      label: "Cloud-Native Execution",
      value: "Deployable Systems",
      detail:
        "Delivered backend products with Docker, Kubernetes, Azure, AWS, Redis, and CI/CD pipelines.",
    },
  ],
  cta: {
    title: "Open to AI engineering, backend architecture, chatbot platforms, and product-building opportunities.",
    description:
      "If you are building enterprise AI, conversational products, workflow automation, or backend-heavy systems, I can help bridge architecture, implementation, and product delivery.",
    availability: "Available for recruiter conversations, product teams, startup collaborations, and enterprise solution discussions.",
  },
};
