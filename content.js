/* ==========================================================================
   content.js — EVERY piece of text on the site lives here.
   Edit this file only; no need to touch index.html / app.js for copy changes.
   Source of truth: your latest resume (Claude doc) + Chirag_Suryawanshi_Resume.pdf.
   Nothing here is invented. Optional metrics you could add are listed in TODO.md.
   ========================================================================== */
window.SITE = {
  meta: {
    // Replace with your final production URL (also update index.html, sitemap.xml, robots.txt).
    url: "https://chirag0101-github-io.vercel.app/",
  },

  person: {
    name: "Chirag Suryawanshi",
    role: "Software Engineer",
    company: "Iris Regtech Solutions Ltd.",
    location: "Mumbai, India",
    email: "chirags0104@gmail.com",
    github: "https://github.com/chirag0101",
    linkedin: "https://www.linkedin.com/in/chirag-s-1784ab202",
    resume: "assets/Chirag_Suryawanshi_Resume.pdf",
  },

  hero: {
    eyebrow: "Software Engineer · Iris Regtech Solutions",
    headline: "Secure backend systems for regulators and banks,",
    headlineAccent: "with Angular on the front.",
    summary:
      "1.5+ years building Spring Boot APIs and Microsoft SSO (OAuth/OIDC) for a South African Reserve Bank application. I own features from API design to on-site production rollout.",
    // The code-editor panel next to the headline. Types: "s" = String, "a" = String[], "b" = boolean.
    code: {
      file: "Chirag.java",
      className: "Chirag",
      implementsName: "Engineer",
      fields: [
        ["s", "role", "Software Engineer"],
        ["s", "company", "Iris Regtech Solutions"],
        ["s", "client", "South African Reserve Bank"],
        ["a", "stack", ["Java", "Spring Boot", "Angular", "TypeScript", "SQL"]],
        ["s", "focus", "SSO, OAuth/OIDC, secure APIs"],
        ["s", "location", "Mumbai, India"],
        ["b", "openToRoles", true],
      ],
    },
  },

  experience: [
    {
      title: "Software Engineer",
      company: "Iris Regtech Solutions Ltd.",
      period: "Jul 2025 – Present",
      project: "Corporation of Deposit Insurance (CODI), South African Reserve Bank — on-site",
      bullets: [
        "Design and build Spring Boot REST APIs and server-side logic that streamline administrative workflows and support regulatory compliance.",
        "Implemented Microsoft Single Sign-On (OAuth/OIDC) for CODI, validating authenticated users against application records, with role-based access control (RBAC) in the database for feature-level access.",
        "Migrated existing users from username/password login to Microsoft SSO, then deployed to production on-site at the South African Reserve Bank with a secure, zero-disruption go-live.",
        "Write JUnit tests for the application, using GitHub Copilot, ChatGPT and Claude to speed up boilerplate and test writing.",
      ],
      stack: ["Java", "Spring Boot", "SQL", "Microsoft SSO", "OAuth / OIDC", "JPA / Hibernate", "JUnit"],
    },
    {
      title: "Software Engineer Intern",
      company: "Iris Regtech Solutions Ltd.",
      period: "Jan 2025 – Jun 2025",
      project: "Services Health Admin — on-site",
      bullets: [
        "Integrated Spring Boot Admin Client with multiple microservices for centralized monitoring and management of Spring Boot applications.",
        "Configured Spring Boot Actuator endpoints to expose health, metrics, environment and application insights for real-time monitoring.",
        "Built an internal Knowledge Portal in TypeScript that parses JSON content and renders Markdown files, so teams can browse structured documentation.",
      ],
      stack: ["Java", "Spring Boot", "Microservices", "Spring Boot Admin", "Actuator", "TypeScript"],
    },
  ],

  highlight: {
    label: "Hackathon",
    text: "Led a 5-member team to 1st place among 6 teams at the Iris Hackathon, building an ESOP management and record-keeping platform under a tight deadline.",
  },

  // Projects with no stack / architecture facts simply omit those rows. Add them when you have them.
  projects: [
    {
      name: "HeapScore",
      subtitle: "Online Java assessment portal",
      // Your resume calls this "Exam Portal"; change the name here if you prefer.
      problem: "Running Java coding exams normally means separate tools for building tests, managing candidates, running code and marking it.",
      role: "Developed the web app with Angular and Spring Boot: secure exam creation, candidate management and automated result evaluation.",
      stack: ["Angular", "Spring Boot", "MySQL"],
      flow: ["Angular UI", "Spring Boot REST API", "Embedded Java compiler", "MySQL"],
      highlight: "An embedded Java compiler runs candidate code in real time.",
      github: "https://github.com/chirag0101/online-java-assessment-portal",
    },
    {
      name: "EventEase",
      subtitle: "College event management",
      problem: "College events need scheduling and multi-step approvals, which adds administrative overhead when handled manually.",
      role: "Built the web app with Angular and Spring Boot to manage college events and approval workflows.",
      stack: ["Angular", "Spring Boot", "MySQL"],
      flow: ["Angular UI", "Spring Boot REST API", "Approval workflow", "MySQL"],
      highlight: "Approval workflows streamline scheduling and reduce administrative overhead.",
      github: "https://github.com/chirag0101/EventEase-Agnethon",
    },
    {
      name: "ESOP Platform",
      subtitle: "Iris Hackathon, 1st place",
      problem: "ESOP management and record-keeping, built under a tight hackathon deadline.",
      role: "Led a 5-member team to 1st place among 6 teams.",
      stack: [],
      flow: [],
      highlight: "",
      github: null, // add a repo URL here if one exists
    },
    /* GraphoAI (handwriting personality analysis) is intentionally hidden: it is not on your
       resume and I have no facts about it. Fill in the fields and move it above to show it.
    {
      name: "GraphoAI", subtitle: "Handwriting personality analysis",
      problem: "", role: "", stack: [], flow: [], highlight: "", github: null,
    }, */
  ],

  skills: [
    ["Languages", ["Java", "Python", "JavaScript", "TypeScript", "SQL"]],
    ["Backend", ["Spring Boot", "REST APIs", "Microservices", "JPA / Hibernate", "Actuator", "Spring Boot Admin"]],
    ["Frontend", ["Angular", "TypeScript", "JavaScript", "HTML", "CSS"]],
    ["Data", ["MySQL", "Oracle DB", "PostgreSQL"]],
    ["Cloud, Security & DevOps", ["AWS", "OAuth", "OIDC", "SSO", "RBAC", "Podman", "Jenkins", "CI/CD", "SonarQube"]],
    ["Tools & Testing", ["JUnit", "Postman", "Git", "GitHub", "IntelliJ IDEA", "VS Code", "Agile", "GitHub Copilot", "ChatGPT", "Claude"]],
  ],

  education: [
    {
      title: "B.Tech, Computer Science & Engineering",
      place: "Pillai College of Engineering, New Panvel",
      period: "2022 – 2025",
      detail: "CGPA 9.2 / 10",
    },
    {
      title: "Diploma, Computer Science & Engineering",
      place: "Government Polytechnic, Thane",
      period: "2019 – 2022",
      detail: "86.63%",
    },
  ],

  certifications: [
    "Geo-Processing using Python — ISRO, Dehradun",
    "MySQL Development — Spoken Tutorial, IIT Bombay (68.06%)",
  ],

  achievements: [
    "1st place among 6 teams, Iris Hackathon (led a team of 5)",
    "Solved 100+ Data Structures & Algorithms problems across coding platforms",
  ],

  leadership: [
    "Technical Team Member, Google Developer Student Clubs, PCE (Aug 2023 – May 2024): organised technical events with 100+ attendees and 20+ industry speakers.",
    "Internship Coordinator, Pillai College of Engineering (Aug 2023 – May 2025): connected students with industry partners and coordinated internship opportunities.",
  ],

  contact: {
    heading: "Let's talk.",
    text: "Open to backend-heavy and full-stack Java / Spring Boot roles. Email is the fastest way to reach me.",

    // Contact form. Works with Web3Forms or Formspree; both are plain POST endpoints.
    //   Web3Forms: endpoint "https://api.web3forms.com/submit" + your access key (it is a public key by design).
    //   Formspree: endpoint "https://formspree.io/f/<your-form-id>" and leave accessKey empty.
    // While endpoint is empty, the page shows a yellow reminder instead of a form that cannot send.
    form: {
      endpoint: "https://api.web3forms.com/submit",
      accessKey: "06004c1c-98a4-4dad-a419-23ad2ed46c86",
      subject: "New message from your portfolio",
    },
  },
};
