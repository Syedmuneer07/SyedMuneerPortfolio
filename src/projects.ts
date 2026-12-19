import { profile } from "./data";
export type Project = {
  title: string;
  category: string;
  url: string;
  repo?: string;
  status: string;
  tech: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string[];
  security?: string;
  challenge: string;
  hosting: string;
};
export const projects: Project[] = [
  {
    title: "SecureVault",
    category: "Cybersecurity / Full stack / Cloud storage",
    url: "https://securevault-web-g6nt.onrender.com/login",
    repo: profile.github + "/SecureVault",
    status: "Live · v1.1.1",
    tech: "React.js|TypeScript|Node.js|Express.js|MongoDB Atlas|Firebase Authentication|Cloudflare R2|AES-256-GCM|Argon2id|Web Crypto API|Render",
    summary:
      "A personal vault that encrypts documents, passwords and links in the browser before upload.",
    problem:
      "Account authentication alone leaves sensitive files exposed to anyone who can read the storage layer.",
    solution:
      "The browser derives a wrapping key from the master password with Argon2id. It unwraps the vault key locally and uses Web Crypto for AES-256-GCM encryption. A recovery key provides a second way to unlock the vault.",
    architecture: [
      "React browser → Firebase Authentication → ID token",
      "Master password → Argon2id → unwrap vault key → encrypt locally",
      "ID token → Express API → verify Firebase UID",
      "API → MongoDB Atlas · user-scoped records and wrapped keys",
      "API → presigned URL → browser transfers ciphertext directly to private R2",
    ],
    security:
      "The API checks ownership against the authenticated UID. Session timeouts lock the vault automatically.",
    challenge:
      "Render’s security headers blocked WebAssembly inside the key derivation worker. Release 1.1.1 added separate deployment checks for that worker.",
    hosting: "Render web and API services, MongoDB Atlas and Cloudflare R2.",
  },
  {
    title: "AI Web Builder",
    category: "AI / SaaS / Full stack",
    status: "Live · GenWeb.ai",
    url: "https://webbuilder-ai-1.onrender.com/",
    tech: "React.js|Node.js|Express.js|MongoDB|Redux Toolkit|Monaco Editor|OpenRouter API|Razorpay",
    summary:
      "Generate a website from a prompt and refine the code in a built-in editor.",
    problem:
      "Generated code often needs changes before it matches a user’s brief.",
    solution:
      "Connect OpenRouter generation to Monaco so the user can edit the result in the same workspace. The project’s live interface is branded GenWeb.ai.",
    architecture: [
      "React + Redux Toolkit → 15+ Express REST APIs → MongoDB",
      "Express → OpenRouter · Razorpay → webhook handler",
    ],
    security: "JWT authentication and payment webhook validation.",
    challenge:
      "Payment confirmation arrives independently from the browser interaction. The backend validates webhook events from Razorpay.",
    hosting: "Cloud deployment with the public frontend on Render.",
  },
  {
    title: "Yaanendriya E-Commerce",
    category: "E-commerce / Full stack",
    url: "https://yaanendriya.com/",
    status: "Live",
    tech: "Angular|TypeScript|Node.js|Express.js|PostgreSQL|AWS|GitLab CI/CD",
    summary:
      "A storefront connecting product management, shopping carts, checkout and orders.",
    problem: "Slow SQL queries delayed the shopping experience.",
    solution:
      "Optimized the queries supporting the store and automated releases with GitLab CI/CD.",
    architecture: [
      "Angular storefront → Express API → PostgreSQL",
      "GitLab CI/CD → AWS",
    ],
    challenge: "Reduced load time by 35% through SQL optimization.",
    hosting: "AWS with automated GitLab pipelines.",
  },
  {
    title: "Employee Management System",
    category: "Enterprise software",
    url: "https://syedmuneer07.github.io/EmployeeManager/",
    status: "Public UI",
    tech: "Node.js|Express.js|PostgreSQL|JWT|AWS Elastic Beanstalk|AWS RDS",
    summary:
      "Manage employee records with role-based access and third-party integrations.",
    problem:
      "Different staff roles need different permissions when working with employee records.",
    solution:
      "Combine JWT authentication with role checks and PostgreSQL stored procedures.",
    architecture: [
      "Employee UI → Express on Elastic Beanstalk → PostgreSQL on RDS",
    ],
    security: "JWT authentication and role-based access control.",
    challenge:
      "Coordinate third-party API calls with database operations behind the same service.",
    hosting:
      "GitHub Pages frontend. Backend deployed to AWS Elastic Beanstalk and RDS.",
  },
  {
    title: "Finance Tracker",
    category: "Finance / Dashboard",
    url: "https://vit-m.netlify.app/",
    status: "Live · VIT-M",
    tech: "React.js|Redux|Firebase",
    summary:
      "A responsive shared finance dashboard with real-time updates and CSV reporting.",
    problem:
      "Collaborators need a consistent view of changing financial records.",
    solution:
      "Use Redux for interface state, persist JSON updates in Firebase and export records to CSV.",
    architecture: [
      "React dashboard ↔ Redux ↔ Firebase real-time data",
      "Dashboard → CSV report",
    ],
    security: "Firebase Authentication handles user sign-in.",
    challenge:
      "Keep the dashboard in sync with changes from other collaborators.",
    hosting: "Netlify frontend with Firebase services.",
  },
];
