export const courseCategories = [
  {
    id: 'fundamentals',
    label: 'Fundamentals',
    description: 'Core languages, OOP, DSA, and programming principles',
  },
  {
    id: 'backend',
    label: 'Backend',
    description: '.NET, databases, APIs, and EF Core',
  },
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'JavaScript, React, hooks, and UI development',
  },
  {
    id: 'cloud-devops',
    label: 'Cloud & DevOps',
    description: 'Azure, cloud architecture, deployment, and infrastructure',
  },
  {
    id: 'system-design',
    label: 'System Design',
    description: 'HLD, LLD, SOLID principles, design patterns, microservices, and architecture',
  },
  {
    id: 'interview-qa',
    label: 'Interview Q&A',
    description: 'Senior-level questions and real-world scenarios',
  },
];

export const courses = [
  {
    slug: 'mssql',
    mdFile: 'mssql learning course.md',
    num: '01',
    category: 'backend',
    cardTitle: 'MSSQL Learning Course',
    cardDesc: 'SQL fundamentals, joins, indexes, normalization, and SQL Server topics.',
    brand: 'MSSQL Learning Course',
  },
  {
    slug: 'csharp-fundamentals',
    mdFile: 'csharp-fundamentals-interview-roadmap.md',
    num: '03',
    category: 'fundamentals',
    cardTitle: 'C# Fundamentals',
    cardDesc: 'Core C# syntax, collections, LINQ, async, memory, and modern features.',
    brand: 'C# Fundamentals',
  },
  {
    slug: 'csharp-oops',
    mdFile: 'csharp-oops-interview-roadmap.md',
    num: '04',
    category: 'fundamentals',
    cardTitle: 'C# OOP',
    cardDesc: 'Classes, inheritance, polymorphism, abstraction, and OOP concepts.',
    brand: 'Csharp Oops Interview Roadmap',
  },
  {
    slug: 'entity-framework-core',
    mdFile: 'entity-framework-core-interview-roadmap.md',
    num: '05',
    category: 'backend',
    cardTitle: 'Entity Framework Core',
    cardDesc: 'DbContext, migrations, relationships, LINQ queries, and EF Core patterns.',
    brand: 'Entity Framework Core Interview Roadmap',
  },
  {
    slug: 'aspnet-core-mvc',
    mdFile: 'aspnet-core-mvc-interview-roadmap.md',
    num: '06',
    category: 'backend',
    cardTitle: 'ASP.NET Core MVC',
    cardDesc: 'MVC pipeline, routing, middleware, dependency injection, and web concepts.',
    brand: 'Aspnet Core Mvc Interview Roadmap',
  },
  {
    slug: 'react',
    mdFile: 'react-interview-roadmap.md',
    num: '09',
    category: 'frontend',
    cardTitle: 'React',
    cardDesc: 'Components, hooks, routing, state management, performance, and React 18 interview topics.',
    brand: 'React Interview Roadmap',
  },
  {
    slug: 'dotnet-senior-interview-qa',
    mdFile: 'dotnet-senior-interview-qa.md',
    num: '10',
    category: 'interview-qa',
    cardTitle: '.NET Senior Interview Q&A',
    cardDesc: '215 senior-level Q&A — C#, ASP.NET Core, EF Core, security, messaging, and system design.',
    brand: '.NET Senior Interview Q&A',
  },
  {
    slug: 'scenario-based-interview-qa',
    mdFile: 'scenario-based-interview-qa.md',
    num: '11',
    category: 'interview-qa',
    cardTitle: 'Scenario-Based Interview Q&A',
    cardDesc: '50 real-world scenarios — API, Angular, microservices, security, and architecture with concise answers.',
    brand: 'Scenario-Based Interview Q&A',
  },
  {
    slug: 'aspnet-core-qp-scenarios',
    mdFile: 'aspnet-core-qp-scenarios.md',
    num: '19',
    category: 'interview-qa',
    cardTitle: 'ASP.NET Core QP Scenarios',
    cardDesc: '6 real ASP.NET Core scenarios from QP WhatsApp — filters, rate limiting, HybridCache, N+1, outbox, CSRF.',
    brand: '6 Real ASP.NET Core Scenarios (QP WhatsApp)',
  },
  {
    slug: 'react-qp',
    mdFile: 'react-qp.md',
    num: '12',
    category: 'frontend',
    cardTitle: 'React QP',
    cardDesc: 'Standard React learning sequence — setup, hooks, Virtual DOM, routing, forms, Axios, Context, Redux, JWT, and performance.',
    brand: 'React QP',
  },
  {
    slug: 'javascript',
    mdFile: 'javascript-learning-roadmap.md',
    num: '13',
    category: 'frontend',
    cardTitle: 'JavaScript',
    cardDesc: 'Standard JS roadmap — execution context, closures, this, spread/rest, async, DOM, debounce/throttle, and interview essentials.',
    brand: 'JavaScript Learning Roadmap',
  },
  {
    slug: 'system-design',
    mdFile: 'system-design-interview-roadmap.md',
    num: '14',
    category: 'system-design',
    cardTitle: 'System Design',
    cardDesc: 'HLD vs LLD, design patterns, scalability, microservices, databases, caching, CAP, messaging, and classic interview problems.',
    brand: 'System Design Interview Roadmap',
  },
  {
    slug: 'solid-principles',
    mdFile: 'solid-principles-interview-roadmap.md',
    num: '17',
    category: 'system-design',
    cardTitle: 'SOLID Principles',
    cardDesc: 'SRP, OCP, LSP, ISP, DIP — bad vs good C# examples and one-liner interview answers.',
    brand: 'SOLID Principles Interview Guide',
  },
  {
    slug: 'design-patterns',
    mdFile: 'design-patterns-interview-roadmap.md',
    num: '18',
    category: 'system-design',
    cardTitle: 'Design Patterns',
    cardDesc: 'Singleton, Factory, Builder, Adapter, Decorator, Strategy, Mediator, Observer — C# examples and one-liners.',
    brand: 'Design Patterns Interview Guide',
  },
  {
    slug: 'dsa',
    mdFile: 'dsa-interview-roadmap.md',
    num: '15',
    category: 'fundamentals',
    cardTitle: 'DSA',
    cardDesc: '16 pattern-wise topics — arrays, strings, hashing, trees, graphs, DP, greedy, and LeetCode practice links.',
    brand: 'DSA Interview Roadmap',
  },
  {
    slug: 'sprinto-interview-qa',
    mdFile: 'sprinto-interview-qa.md',
    num: '16',
    category: 'interview-qa',
    cardTitle: 'Sprinto Inter Q and Answer',
    cardDesc: '16 real interview questions — LINQ, EF Core, API errors, MySQL indexes, thread pool, performance, and coding.',
    brand: 'Sprinto Inter Q and Answer',
  },
  {
    slug: 'moonspro-noida',
    mdFile: 'moonspro-noida-interview-prep.md',
    num: '20',
    category: 'interview-qa',
    cardTitle: 'Moonspro Noida',
    cardDesc: 'Full-stack interview prep — .NET backend, React/JS frontend, Azure, coding outputs, and detailed answers.',
    brand: 'Moonspro Noida — Full Stack Interview Prep',
  },
  {
    slug: 'microservice-from-questpond',
    mdFile: 'microservice-from-questpond.md',
    num: '21',
    category: 'system-design',
    cardTitle: 'Microservice from QuestPond',
    cardDesc: 'Day 10 RabbitMQ, Day 11 Ocelot, Day 12 Polly, Day 14 Azure AD, Day 17 health/discovery, Day 18 transactions (saga/outbox).',
    brand: 'Microservice from QuestPond',
  },
  {
    slug: 'azure-service-bus',
    mdFile: 'azure-service-bus-interview-guide.md',
    num: '22',
    category: 'cloud-devops',
    cardTitle: 'Azure Service Bus',
    cardDesc: 'Revision — namespace, queue, topic/subscription, send/receive workflow, connection strings, advantages.',
    brand: 'Azure Service Bus Revision Notes',
  },
  {
    slug: 'azure-functions-logic-apps',
    mdFile: 'azure-functions-logic-apps-interview-guide.md',
    num: '23',
    category: 'cloud-devops',
    cardTitle: 'Azure Functions',
    cardDesc: 'Revision — Functions basics, triggers, bindings, VNET, Durable Functions orchestrator/activity/state.',
    brand: 'Azure Functions Revision Notes',
  },
  {
    slug: 'azure-by-harshit',
    mdFile: 'azure-by-harshit.md',
    num: '24',
    category: 'cloud-devops',
    cardTitle: 'Azure by Harshit Online Paid Course',
    cardDesc: 'Azure notes from Harshit — 18 days for interview preparation.',
    brand: 'Azure by Harshit Online Paid Course',
  },
  {
    slug: 'application-insights',
    mdFile: 'application-insights-interview-guide.md',
    num: '25',
    category: 'cloud-devops',
    cardTitle: 'App Insight',
    cardDesc: 'Revision — Application Insights telemetry, ASP.NET Core, Live Metrics, KQL, alerts, and distributed tracing.',
    brand: 'App Insight — Revision Notes',
  },
  {
    slug: 'azure-networking-dotnet',
    mdFile: 'azure-networking-dotnet-tutorial.md',
    num: '26',
    category: 'cloud-devops',
    cardTitle: 'Azure Networking',
    cardDesc: '25-part series — VNet, CIDR, NSG, VM vs App Service, Private Endpoint, App Gateway, WAF, peering, DDoS (.NET).',
    brand: 'Azure Networking Tutorial For .NET Developers',
  },
];

const markdownModules = import.meta.glob('../../MarkDownFormat/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export function getCourseBySlug(slug) {
  return courses.find((course) => course.slug === slug) ?? null;
}

export function getCoursesGroupedByCategory() {
  return courseCategories
    .map((category) => ({
      ...category,
      courses: courses.filter((course) => course.category === category.id),
    }))
    .filter((group) => group.courses.length > 0);
}

export function getCourseMarkdown(mdFile) {
  const entry = Object.entries(markdownModules).find(([path]) => path.endsWith(`/${mdFile}`));
  return entry ? entry[1] : null;
}
