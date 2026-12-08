/*
  SKILLS. Each group needs "group" and "items". Add a skill = add a quoted word to a list.
  "tracks" decides which filter tab shows the group: "it" = IT & Development, "ops" = Quality & Operations.
  Leave "tracks" out to show the group under every tab. Honest levels in brackets are good: "(Basics)".
*/
window.SITE = window.SITE || {};

SITE.skillFilters = [
  { id: "all", label: "All skills" },
  { id: "it",  label: "IT & Development" },
  { id: "ops", label: "Quality & Operations" },
  { id: "sec", label: "Cybersecurity" }
];

SITE.skills = [
  { group: "Languages & Foundations", tracks: ["it"],        items: ["JavaScript (ES6+)", "Java (Fundamentals)", "C (Basics)", "HTML5", "CSS3", "Data Structures"] },
  { group: "Web Development",         tracks: ["it"],        items: ["React.js", "Node.js (Basics)", "Express.js (Basics)", "REST APIs", "Responsive Design"] },
  { group: "Developer Tools",         tracks: ["it", "sec"], items: ["Git", "GitHub", "VS Code", "Chrome DevTools", "NPM"] },
  { group: "Engineering Practices",   tracks: ["it"],        items: ["Agile", "SDLC", "Debugging", "Testing Fundamentals", "API Integration", "Documentation"] },
  { group: "Cybersecurity (Learning)", tracks: ["sec"],     items: ["Kali Linux (certified course)", "Ethical Hacking Fundamentals (course)"] },
  { group: "AI & Data",               tracks: ["it", "ops"], items: ["AI Content Evaluation", "Dataset Preparation & Validation", "Data Quality", "Data Tracking"] },
  { group: "Quality & Trust Operations", tracks: ["ops", "sec"], items: ["Quality Auditing", "Agent-Interaction Evaluation", "Content Quality Assessment", "Policy Compliance", "Advertisement Image Assessment", "Error Identification", "Process Adherence"] },
  { group: "Productivity & Documentation", tracks: ["ops"],  items: ["Microsoft Excel", "Google Sheets", "Audit Documentation"] },
  { group: "Professional Strengths",  tracks: ["it", "ops", "sec"], items: ["Problem Solving", "Analytical Thinking", "Critical Thinking", "Attention to Detail", "Communication", "Team Collaboration", "Knowledge Sharing", "Adaptability", "Time Management"] }
];
