/**
 * ============================================================================
 *  PORTFOLIO DATA CONFIGURATION  —  EDIT YOUR DETAILS HERE!
 * ============================================================================
 *  This single file controls all the personal content on your portfolio.
 *  Update the values inside `PORTFOLIO_DATA` below, save the file, and
 *  refresh `index.html` in your browser to see your changes immediately.
 * ============================================================================
 */

const PORTFOLIO_DATA = {
  // 1. BASIC PROFILE & HERO SECTION
  profile: {
    name: "Raamnath",
    initials: "A", // Shown in the navbar logo & avatar placeholder
    role: "Software Developer",
    statusBadge: "Open to opportunities & collaborations",
    headline: "Building clean, responsive, and user-focused web experiences.",
    bio: "I'm an aspiring software developer with a passion for creating intuitive and efficient web applications. I enjoy learning new technologies and applying them to solve real-world problems.",
    location: "Chennai, India",
    email: "raamnathannamalai@gmail.com",
    // Put your photo in `assets/images/profile.jpg` and set the path below.
    // Leave as "" (empty string) to display your stylized initials instead.
    avatarImage: "",
    // Put your resume PDF in `assets/resume.pdf` and set the path below, or use a URL.
    resumeUrl: "#",
  },

  // 2. SOCIAL & EXTERNAL LINKS (leave url as "" to hide a link)
  socials: [
    { name: "GitHub", url: "https://github.com/raam1112", icon: "github" },
    { name: "LinkedIn", url: "https://linkedin.com/in/raamnath", icon: "linkedin" },
    { name: "Twitter / X", url: "https://x.com/raamnath1211", icon: "twitter" },
    { name: "Email", url: "mailto:raamnathannamalai@gmail.com", icon: "mail" },
  ],

  // 3. ABOUT SECTION
  about: {
    paragraphs: [
      "Hello! I'm Raamnath, a Software Developer based in Chennai, India. I specialize in building responsive and user-friendly web applications using modern technologies.",
      "Currently, I'm exploring new technologies, contributing to projects, and learning modern development tools.",
    ],
    // Quick highlight cards shown beside your bio
    highlights: [
      { value: "3", label: "Projects Built" },
      { value: "100%", label: "Responsive Design" },
      { value: "B.Tech / IT", label: "Degree / Focus" },
    ],
  },

  // 4. SKILLS SECTION (add, remove, or rename categories & items freely)
  skills: [
    {
      category: "Frontend",
      description: "Building responsive, accessible interfaces",
      items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "Tailwind CSS", "Responsive Design"],
    },
    {
      category: "Backend",
      description: "APIs, databases, and server logic",
      items: ["Node.js", "Express", "REST APIs", "SQL / PostgreSQL", "MongoDB", "Authentication"],
    },
    {
      category: "Tools & Workflow",
      description: "Version control and deployment",
      items: ["Git & GitHub", "VS Code", "Vercel"],
    },
    {
      category: "Machine Learning",
      description: "Basic understanding of ML concepts and libraries",
      items: ["Python", "NumPy", "Pandas", "Scikit-learn"],
    }
  ],

  // 5. PROJECTS SECTION
  // Tip: Put screenshots in `assets/images/` (e.g., "assets/images/project-1.png")
  // or leave `image: ""` to show a clean auto-styled preview banner.
  projects: [
    {
      title: "Smart Task Kanban Manager",
      category: "Web Development",
      description:
        "A clean task and project tracker featuring drag-and-drop boards, priority filters, and persistent storage.",
      tech: ["HTML", "CSS", "JavaScript", "Neon"],
      image: "",
      liveUrl: "https://smart-task-kanban-manager.vercel.app/",
      repoUrl: "https://github.com/raam1112/Smart-Task-Kanban-Manager",
      featured: true,
    },
    {
      title: "Fake News Detector",
      category: "Machine Learning",
      description:
        "Real-time fake news detection web app using a pre-trained machine learning model, with a user-friendly interface for input and results.",
      tech: ["Python", "Scikit-learn", "HTML/CSS", "Pandas", "NumPy"],
      image: "",
      liveUrl: "https://filterfeed.streamlit.app/",
      repoUrl: "https://github.com/raam1112/fake-news-detector",
      featured: true,
    },
    {
      title: "Ticket Management System",
      category: "Full Stack",
      description:
        "A full-stack ticket management system with user authentication, ticket creation, and status tracking.",
      tech: ["HTML5", "CSS3", "JavaScript", "Node.js", "Laravel", "Blade"],
      image: "",
      liveUrl: "https://ticket-management-system-bzbr.onrender.com/",
      repoUrl: "https://github.com/raam1112/ticket-management-system",
      featured: true,
    },
  ],

  // 6. EXPERIENCE & EDUCATION TIMELINE
  timeline: [
    {
      type: "Education",
      period: "2024 — Present",
      title: "B.Tech / IT",
      organization: "Sri Sairam Institute of Technology, Chennai",
    },
    {
      type: "Experience",
      period: "Jul 2026 — Sep 2026",
      title: "Web Development Intern",
      organization: "PiTechPedia",
      description:
        "Built responsive landing pages and contributed to the development of a web application.",
    },
    {
      type: "Experience",
      period: "Jun 2026 — Jul 2026",
      title: "Full Stack Developer Intern",
      organization: "Softrate Technologies Pvt. Ltd.",
      description:
        "During this internship, I worked on the Ticket Management System project, where I was responsible for developing and maintaining the backend using Laravel and Blade, as well as implementing frontend features using HTML, CSS, and JavaScript.",
    },
  ],

  // 7. CONTACT SECTION SETTINGS
  contact: {
    heading: "Let's work together",
    subheading:
      "Have a project idea, question, or opportunity? Send me a message and I'll get back to you soon.",
    // Optional: Paste a Formspree endpoint (e.g., "https://formspree.io/f/yourid")
    // to send real emails without a backend. Leave "" to use mailto: fallback.
    formEndpoint: "",
  },
};
