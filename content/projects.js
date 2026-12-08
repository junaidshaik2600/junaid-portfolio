/*
  PROJECTS. To add one: copy a whole { ... } block, paste it after a comma, edit it.
  Required: title, summary. Everything else is optional and is simply hidden when empty.
  Set category to: web, qa or security. Newest/best first. After "projectsVisible" (see profile.js) a "Show all projects" button appears.
*/
window.SITE = window.SITE || {};

// Filter buttons appear automatically once projects use 2+ categories. Add more here if you need them.
SITE.projectCategories = [
  { id: "all",      label: "All" },
  { id: "web",      label: "Web" },
  { id: "qa",       label: "QA & Testing" },
  { id: "security", label: "Security" }
];

SITE.projects = [
  {
    title: "Random Quote Generator",
    summary: "A JavaScript application that retrieves and displays quotes through a REST API.",
    status: "Personal project", category: "web", tech: ["JavaScript", "REST API", "HTML", "CSS"],
    image: "Assets/img/quote-generator.webp", imageAlt: "Screenshot of the Random Quote Generator",
    live: "https://junaidshaik2600.github.io/randomQuoteGenerator/",
    code: "https://github.com/junaidshaik2600/randomQuoteGenerator"
  },
  {
    title: "Memory Game: Color Sequence",
    summary: "An interactive browser game built with JavaScript event handling and CSS animations.",
    status: "Personal project", category: "web", tech: ["JavaScript", "CSS animations", "HTML"],
    image: "Assets/img/memory-game.webp", imageAlt: "Screenshot of the Memory Game",
    live: "https://junaidshaik2600.github.io/memory-game-color-sequence/",
    code: "https://github.com/junaidshaik2600/memory-game-color-sequence"
  },
  {
    title: "Interactive Drum Kit",
    summary: "An interactive drum kit built with DOM manipulation and the HTML5 Audio API, playable by keyboard and mouse.",
    status: "Personal project", category: "web", tech: ["JavaScript", "HTML5 Audio", "CSS"],
    image: "Assets/img/drum-kit.webp", imageAlt: "Screenshot of the Interactive Drum Kit",
    live: "https://junaidshaik2600.github.io/Drum-Kit-Project/",
    code: "https://github.com/junaidshaik2600/Drum-Kit-Project"
  },
  {
    title: "This portfolio",
    summary: "A responsive portfolio website. Content is edited in small data files and rendered by plain JavaScript.",
    status: "Personal project", category: "web", tech: ["HTML", "CSS", "JavaScript", "Git"],
    live: "https://junaidshaik2600.github.io/junaid-portfolio/",
    code: "https://github.com/junaidshaik2600/junaid-portfolio"
  }
];
