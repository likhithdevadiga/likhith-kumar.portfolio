export const asset = (p: string) => import.meta.env.BASE_URL + p

export const profile = {
  name: 'Likhith Kumar',
  brand: 'ENGINEERED BY LIKHITH',
  title: 'Mobile Technical Lead',
  location: 'Mangalore, Karnataka, India',
  phone: '+91-9886070120',
  email: 'likhithkdevadiga@gmail.com',
  linkedin: 'https://www.linkedin.com/in/likhith---kumar/',
  github: 'https://github.com/likhithdevadiga',
  resume: 'Likhith_Kumar_Resume.pdf',
  summary:
    '8+ years of end-to-end mobile application development across FinTech, Banking, E-commerce, Healthcare, and Enterprise domains, specializing in Flutter and Dart. Skilled in scalable cross-platform applications, mobile architecture, performance optimization, and team leadership.',
}

export const stats = [
  { v: '8+', l: 'Years in mobile engineering' },
  { v: '3', l: 'Companies: Niveus, Publicis Sapient, ValueLabs' },
  { v: '11', l: 'Selected production applications' },
  { v: '5', l: 'Domains: FinTech, Banking, E-commerce, Healthcare, Enterprise' },
]

export type Project = {
  id: string; name: string; company: string; period: string; domain: string
  summary: string; featured?: boolean; stack: string[]
}
const VL = { company: 'ValueLabs', period: 'Nov 2022 – Present' }
const NV = { company: 'Niveus Solutions', period: 'Sep 2018 – Oct 2021' }

export const projects: Project[] = [
  { id: 'vclaims', name: 'V Claims', domain: 'Enterprise FinTech', featured: true, ...VL,
    stack: ['Flutter', 'Dart', 'MSAL / Microsoft AD (OAuth 2.0)', 'Deep links', 'Google Maps API'],
    summary: 'Enterprise finance workflow app for invoice extraction, reimbursement automation, and multi-level approvals.' },
  { id: 'aide', name: 'AiDE SDK', domain: 'AI / Developer SDK', featured: true, ...VL,
    stack: ['Kotlin', 'Flutter', 'Dart'],
    summary: 'Embeddable, context-aware AI assistant SDK integrated into production chat applications.' },
  { id: 'ploy', name: 'PLOY Banking App', domain: 'Banking', featured: true, company: 'Publicis Sapient', period: 'Oct 2021 – Nov 2022',
    stack: ['Flutter', 'Dart', 'GraphQL', 'Provider', 'Figma'],
    summary: 'Consumer banking rewards platform with loyalty features, built for a major banking client at Publicis Sapient.' },
  { id: 'munro', name: 'Munro Style', domain: 'E-commerce / Retail', ...VL, stack: ['Flutter', 'Dart', 'Figma'],
    summary: "Brand loyalty & e-commerce app for Munro Footwear Group, Australia's largest privately-owned footwear retailer." },
  { id: 'aarya', name: 'Aaryajanani', domain: 'Healthcare / Lifestyle', ...VL, stack: ['Flutter', 'Dart'],
    summary: 'Pregnancy lifestyle companion app that helps moms-to-be track health routines, yoga, meditation, and baby interaction reminders.' },
  { id: 'inspire', name: 'Inspire App', domain: 'Events', ...VL, stack: ['Flutter', 'Dart'],
    summary: 'Event management app for guests and staff at Inspire events.' },
  { id: 'visitor', name: 'VL Visitor App', domain: 'Enterprise', ...VL, stack: ['Flutter', 'Dart', 'iOS integration'],
    summary: 'Enterprise visitor management application with real-time check-in workflows.' },
  { id: 'afya', name: 'AFYA Health', domain: 'Healthcare', ...NV, stack: ['Android', 'Kotlin', 'SQLite', 'Push notifications'],
    summary: 'Healthcare app with medical chatbot for patient engagement, developed pre-AI era using rule-based conversational flows.' },
  { id: 'mycert', name: 'MyCert', domain: 'Healthcare / Credentials', ...NV, stack: ['Flutter', 'Dart', 'SQLite'],
    summary: 'Digital credential platform for nurses to securely store certifications and receive timely renewal reminders.' },
  { id: 'tairos', name: 'Tairos', domain: 'Education marketplace', ...NV, stack: ['Flutter', 'Dart'],
    summary: 'Tutoring marketplace connecting students and tutors with booking and session management.' },
  { id: 'tulunadu', name: 'Tulunadu Jobs', domain: 'Jobs marketplace', ...NV, stack: ['Android', 'Java'],
    summary: 'Regional job listing and application platform connecting local employers and job seekers.' },
]

export const experience = [
  { company: 'ValueLabs', place: 'Hyderabad', period: 'Nov 2022 – Present',
    roles: ['Technical Lead — Jun 2026–Present', 'Technical Consultant — Jun 2025–May 2026', 'Senior Software Engineer — Nov 2022–May 2025'],
    points: ['Led Flutter development across enterprise mobile and web applications, owning application architecture, technical roadmap, sprint planning, code reviews, release management, and App Store / Google Play deployments.',
      'Delivered finance workflow platforms covering invoice extraction, reimbursement automation, approval workflows, and reporting; integrated MSAL / Microsoft AD (OAuth 2.0), deep links, and Google Maps API.',
      'Mentored engineers across the team through structured reviews, architecture guidelines, and performance optimization practices.',
      'Drove multiple projects from brief to production through stakeholder management, client requirement gathering, solution design, and technical consulting across POCs and prototypes.',
      'Architected the AiDE SDK and championed Agentic AI adoption across the team.'] },
  { company: 'Publicis Sapient', place: 'Bangalore', period: 'Oct 2021 – Nov 2022', roles: ['Mobile Application Developer'],
    points: ['Built Flutter features for PLOY, a consumer banking rewards platform; integrated GraphQL APIs.', 'Maintained unit and widget test coverage; applied BLoC and Provider for scalable state management.'] },
  { company: 'Niveus Solutions', place: 'Udupi', period: 'Sep 2018 – Oct 2021', roles: ['Mobile Application Developer'],
    points: ['Developed Flutter and Android (Java/Kotlin) apps using Firebase, REST APIs, Google Maps, SQLite, Hive, offline-first local databases, platform channels, and push notifications.',
      'Optimised performance for low-bandwidth conditions via profiling, lazy loading, and efficient state management.',
      'Delivered a tutoring marketplace, medical chatbot, and credential manager application end-to-end across the Agile/Scrum SDLC.'] },
]

export const education = ['B.E. — NMAM Institute of Technology, Nitte (2014–2018)', 'Pre-University (Science) — Pompei Pre University College (2012–2014)']

export const leadership = [
  ['Architecture ownership', 'Owned application architecture across enterprise mobile and web applications.'],
  ['Technical roadmap & sprints', 'Owned the technical roadmap and sprint planning.'],
  ['Code reviews & mentoring', 'Mentored engineers through structured reviews, architecture guidelines, and performance practices.'],
  ['Release management', 'Handled release management and App Store / Google Play deployments.'],
  ['Stakeholders & consulting', 'Client requirement gathering, solution design, and technical consulting across POCs and prototypes.'],
  ['Brief to production', 'Drove multiple projects from brief to production through direct stakeholder management.'],
  ['Agentic AI adoption', 'Championed Agentic AI tools across the team to accelerate sprint velocity and reduce manual effort.'],
]

export type Skill = { name: string; group: string; does: string; where: string }
export const skills: Skill[] = [
  { name: 'Flutter', group: 'Core Mobile Engineering (12)', does: 'Builds cross-platform mobile and web applications with a scalable component architecture.', where: 'ValueLabs, Publicis Sapient, and Niveus Solutions projects' },
  { name: 'Dart', group: 'Core Mobile Engineering (12)', does: 'Develops application logic and UI for Flutter products.', where: 'Cross-platform projects across FinTech, banking, healthcare, retail, and enterprise' },
  { name: 'Android Development', group: 'Core Mobile Engineering (12)', does: 'Builds and maintains native Android applications and integrations.', where: 'Niveus Solutions and Flutter platform projects' },
  { name: 'Kotlin', group: 'Core Mobile Engineering (12)', does: 'Develops native Android features and platform integrations.', where: 'Android and SDK implementation work' },
  { name: 'Java', group: 'Core Mobile Engineering (12)', does: 'Develops native Android applications and supporting services.', where: 'Niveus Solutions projects' },
  { name: 'State Management (BLoC, Provider, GetX)', group: 'Core Mobile Engineering (12)', does: 'Manages application state with predictable, maintainable patterns.', where: 'Flutter applications across production projects' },
  { name: 'REST API Integration', group: 'Core Mobile Engineering (12)', does: 'Integrates REST services, models, authentication, and error handling.', where: 'Mobile applications across enterprise and healthcare domains' },
  { name: 'GraphQL', group: 'Core Mobile Engineering (12)', does: 'Integrates typed GraphQL APIs and manages client data flows.', where: 'PLOY banking application' },
  { name: 'WebSockets', group: 'Core Mobile Engineering (12)', does: 'Supports real-time bidirectional communication and event-driven experiences.', where: 'Production mobile application integrations' },
  { name: 'Offline-First Architecture', group: 'Core Mobile Engineering (12)', does: 'Designs local-first flows with caching, synchronization, and resilient connectivity behavior.', where: 'Healthcare and enterprise mobile applications' },
  { name: 'Platform & Method Channels', group: 'Core Mobile Engineering (12)', does: 'Connects Flutter applications with native platform APIs and services.', where: 'Cross-platform applications requiring native integrations' },
  { name: 'Push Notifications & Deep Linking', group: 'Core Mobile Engineering (12)', does: 'Implements engagement notifications and route handling for mobile applications.', where: 'Healthcare, enterprise, and finance applications' },

  { name: 'Clean Architecture', group: 'Architecture & System Design (5)', does: 'Separates UI, domain, and data concerns for testable and maintainable applications.', where: 'Enterprise mobile architecture' },
  { name: 'MVVM & MVC', group: 'Architecture & System Design (5)', does: 'Applies presentation patterns that isolate UI state and business behavior.', where: 'Mobile application architecture' },
  { name: 'Modular Architecture', group: 'Architecture & System Design (5)', does: 'Structures products into independently owned and reusable modules.', where: 'Cross-platform product development' },
  { name: 'API Design & Integration Architecture', group: 'Architecture & System Design (5)', does: 'Defines robust API contracts and integration boundaries between mobile clients and services.', where: 'REST and GraphQL based applications' },
  { name: 'Mobile System Design', group: 'Architecture & System Design (5)', does: 'Plans scalable mobile systems for performance, reliability, security, and growth.', where: 'Enterprise and consumer mobile platforms' },

  { name: 'OAuth 2.0 & OpenID Connect', group: 'Security & Enterprise Development (7)', does: 'Implements standards-based authentication and authorization flows.', where: 'Enterprise authentication integrations' },
  { name: 'JWT & Token Management', group: 'Security & Enterprise Development (7)', does: 'Manages access and refresh tokens, expiry, and secure session lifecycles.', where: 'Secure API-driven applications' },
  { name: 'Microsoft Authentication (MSAL)', group: 'Security & Enterprise Development (7)', does: 'Integrates Microsoft Entra and enterprise identity authentication.', where: 'ValueLabs enterprise finance workflow platforms' },
  { name: 'Secure Storage & Encryption', group: 'Security & Enterprise Development (7)', does: 'Protects sensitive application data at rest and in transit.', where: 'Enterprise and healthcare applications' },
  { name: 'Certificate Pinning', group: 'Security & Enterprise Development (7)', does: 'Adds transport security by validating trusted server certificates.', where: 'Security-sensitive mobile applications' },
  { name: 'Biometric Authentication', group: 'Security & Enterprise Development (7)', does: 'Adds secure device authentication to protected application workflows.', where: 'Enterprise mobile experiences' },
  { name: 'API & Application Security', group: 'Security & Enterprise Development (7)', does: 'Applies secure API, authorization, and mobile application practices.', where: 'Production enterprise applications' },

  { name: 'Unit Testing', group: 'Testing, DevOps & Delivery (9)', does: 'Validates business logic and state behavior with focused automated tests.', where: 'Flutter and native application projects' },
  { name: 'Widget Testing', group: 'Testing, DevOps & Delivery (9)', does: 'Tests Flutter UI behavior and interactions in isolation.', where: 'PLOY and enterprise Flutter applications' },
  { name: 'Integration Testing', group: 'Testing, DevOps & Delivery (9)', does: 'Verifies complete workflows across application boundaries and services.', where: 'Production mobile release pipelines' },
  { name: 'CI/CD Pipelines', group: 'Testing, DevOps & Delivery (9)', does: 'Automates builds, tests, validation, and deployments.', where: 'Mobile delivery workflows' },
  { name: 'GitHub Actions', group: 'Testing, DevOps & Delivery (9)', does: 'Automates repository checks and application delivery with GitHub workflows.', where: 'Engineering delivery automation' },
  { name: 'Build & Environment Management', group: 'Testing, DevOps & Delivery (9)', does: 'Maintains consistent development, staging, and production build configurations.', where: 'Cross-platform release processes' },
  { name: 'App Store & Google Play Deployment', group: 'Testing, DevOps & Delivery (9)', does: 'Owns mobile release preparation and store deployment workflows.', where: 'ValueLabs application releases' },
  { name: 'Production Monitoring & Crashlytics', group: 'Testing, DevOps & Delivery (9)', does: 'Tracks releases, crashes, and production health for rapid response.', where: 'Production mobile applications' },
  { name: 'Crash Diagnostics & Profiling', group: 'Testing, DevOps & Delivery (9)', does: 'Diagnoses runtime failures and improves performance through profiling.', where: 'Low-bandwidth and performance-sensitive applications' },

  { name: 'Technical Leadership & Ownership', group: 'Technical Leadership (8)', does: 'Leads engineering outcomes, technical quality, and delivery accountability.', where: 'ValueLabs technical leadership' },
  { name: 'Architecture & Technical Roadmap Planning', group: 'Technical Leadership (8)', does: 'Aligns technical architecture with product direction and long-term roadmap needs.', where: 'Enterprise mobile and web applications' },
  { name: 'Team Mentoring & Developer Coaching', group: 'Technical Leadership (8)', does: 'Supports engineers through guidance, feedback, and structured coaching.', where: 'Cross-team engineering leadership' },
  { name: 'Code Reviews & Engineering Standards', group: 'Technical Leadership (8)', does: 'Improves code quality through reviews, patterns, and shared standards.', where: 'Flutter delivery teams' },
  { name: 'Sprint Planning & Agile/Scrum', group: 'Technical Leadership (8)', does: 'Plans iterative delivery and coordinates engineering work in Agile teams.', where: 'Production product delivery' },
  { name: 'Effort Estimation', group: 'Technical Leadership (8)', does: 'Creates realistic estimates based on scope, risks, dependencies, and technical complexity.', where: 'Sprint and project planning' },
  { name: 'Technical Decision-Making', group: 'Technical Leadership (8)', does: 'Evaluates options and makes implementation decisions with delivery and maintainability in view.', where: 'Architecture and stakeholder discussions' },
  { name: 'Delivery & Release Management', group: 'Technical Leadership (8)', does: 'Coordinates implementation, validation, launch, and post-release ownership.', where: 'ValueLabs projects' },

  { name: 'Requirement Analysis', group: 'Product & Stakeholder Management (7)', does: 'Translates business requirements into clear technical scope and acceptance criteria.', where: 'Client and enterprise engagements' },
  { name: 'Solution Design', group: 'Product & Stakeholder Management (7)', does: 'Creates practical technical solutions aligned with product and operational goals.', where: 'Stakeholder-led application initiatives' },
  { name: 'Technical Consulting', group: 'Product & Stakeholder Management (7)', does: 'Provides architecture and implementation guidance across product initiatives.', where: 'ValueLabs consulting work' },
  { name: 'Stakeholder & Client Management', group: 'Product & Stakeholder Management (7)', does: 'Communicates priorities, risks, progress, and decisions with stakeholders and clients.', where: 'Enterprise project delivery' },
  { name: 'Proof of Concepts (POCs) & Prototyping', group: 'Product & Stakeholder Management (7)', does: 'Validates feasibility and accelerates concept decisions through targeted prototypes.', where: 'Client discovery and solution validation' },
  { name: 'Technical Documentation', group: 'Product & Stakeholder Management (7)', does: 'Produces clear architecture, integration, delivery, and operational documentation.', where: 'Engineering and consulting engagements' },
  { name: 'Business & Technical Alignment', group: 'Product & Stakeholder Management (7)', does: 'Balances business outcomes with maintainable and reliable technical solutions.', where: 'Product and platform delivery' },

  { name: 'AI-Assisted Development & Agentic AI', group: 'AI Engineering (1)', does: 'Uses AI-assisted workflows and agentic development tools to improve analysis, implementation, and delivery speed.', where: 'ValueLabs engineering initiatives' },

  { name: 'Git & GitHub', group: 'Engineering Tools & Collaboration (6)', does: 'Manages source control, branching, reviews, and repository workflows.', where: 'Development teams and delivery pipelines' },
  { name: 'Android Studio', group: 'Engineering Tools & Collaboration (6)', does: 'Develops, profiles, and debugs Android and Flutter applications.', where: 'Mobile engineering projects' },
  { name: 'Xcode', group: 'Engineering Tools & Collaboration (6)', does: 'Builds, tests, and deploys iOS applications and integrations.', where: 'Cross-platform iOS delivery' },
  { name: 'Jira', group: 'Engineering Tools & Collaboration (6)', does: 'Plans work, tracks delivery, and coordinates Agile engineering activities.', where: 'Cross-functional teams' },
  { name: 'Figma', group: 'Engineering Tools & Collaboration (6)', does: 'Collaborates with designers on layouts, interactions, and implementation details.', where: 'PLOY and UI-focused product work' },
  { name: 'Cross-Functional Collaboration', group: 'Engineering Tools & Collaboration (6)', does: 'Works across engineering, design, product, QA, and stakeholder teams.', where: 'End-to-end product delivery' },
]

