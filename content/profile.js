/* WHO YOU ARE + page settings. Edit text between the quotes. Keep commas and brackets. */
window.SITE = window.SITE || {};

SITE.profile = {
  name: "Shaik Mohammad Junaid",
  shortName: "Junaid",
  headline: "Quality-focused professional, growing into cybersecurity.",
  highlight: "growing into cybersecurity",   // this part gets the colored gradient
  intro: "I make sure work meets the standard, whether it's agent interactions, AI-generated content or my own code. At Wipro I audit around 90 items a day against policy, I build web apps with JavaScript and React, and I'm now learning cybersecurity.",
  status: "Open to quality, operations, IT & security roles",
  about: [
    "I work in quality and Trust & Safety operations: auditing agent interactions, assessing advertisement images against policy, and previously evaluating AI-generated content for the Google Gemini project.",
    "I also have a software development foundation (JavaScript, React.js, Node.js basics, REST APIs) and a BCA degree, and I'm interested in software testing, automation and AI product quality."
  ],
  // Two plain-language cards so both non-IT and IT recruiters see their answer fast.
  tracks: [
    { title: "For quality & operations teams", points: [
      "Audit work against policies and guidelines, around 90 audits a day.",
      "Evaluate text, images, audio, video and AI-generated content against safety policies.",
      "Find errors and gaps, escalate complex cases, and document findings in Excel and Google Sheets."
    ] },
    { title: "For IT & engineering teams", points: [
      "Build responsive web apps with JavaScript, React.js, HTML and CSS.",
      "Work with REST APIs, Git and GitHub, with Node.js and Express.js basics.",
      "Apply testing fundamentals and debugging, and have prepared and validated datasets for AI model training."
    ] },
    { title: "Where I'm heading: cybersecurity", points: [
      "Learning cybersecurity fundamentals toward a security career.",
      "Completed Mastering Kali Linux for Ethical Hackers.",
      "Trust & Safety background: applying policies, handling sensitive content and escalating complex cases."
    ] }
  ],
  photo: "assets/img/junaid.webp",          // set to "" to hide
  photoAlt: "Portrait of Junaid",
  // Resume download menu. One entry = a single button; two or more = a dropdown.
  resumes: [
    { label: "Quality & Operations resume", file: "assets/doc/Junaid_Quality_Operations_Resume.pdf" },
    { label: "IT & Development resume",     file: "assets/doc/Junaid_IT_Development_Resume.pdf" }
  ],
  email: "shaikmohammadjunaid18@gmail.com",
  contactEndpoint: "",                      // see CONTACT_SETUP.md to enable your own free form
  contactTitle: "Let's talk.",
  contactNote: "Open to quality, operations, IT and security roles. Email works best.",
  links: [
    { label: "GitHub", url: "https://github.com/junaidshaik2600" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/shaik-mohammad-junaid-4130a025b/" }
  ],
  // The terminal-style card in the hero. Use only facts from your resumes.
  snapshot: {
    title: "quality-snapshot",
    rows: [["Audits per day", "90"], ["Content reviewed", "Text, image, audio, video"], ["Builds with", "JavaScript, React.js"], ["Now learning", "Cybersecurity"]],
    checks: ["Policy compliance", "Error identification", "Debugging & testing fundamentals", "Clear documentation"]
  }
};

// Turn a section off with enabled:false. Change the ORDER by moving lines up/down.
SITE.sections = [
  { id: "about",      title: "About",      enabled: true },
  { id: "experience", title: "Experience", enabled: true },
  { id: "skills",     title: "Skills",     enabled: true },
  { id: "learning",   title: "Learning", enabled: true },
  { id: "projects",   title: "Projects",   enabled: true },
  { id: "education",  title: "Education",  enabled: true },
  { id: "contact",    title: "Contact",    enabled: true }
];

// How many projects show before the "Show all projects" button appears.
SITE.settings = { projectsVisible: 6 };
