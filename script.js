const focusItems = [
  "Parallel testing engineering",
  "Mainframe and cloud modernization",
  "AI-driven QA automation",
  "Data migration and validation"
];

const fallbackProjects = [
  {
    name: "Training_Repo",
    url: "https://github.com/rohit-abhishek/Training_Repo",
    description: "Python workspace for self-development and practical training projects.",
    language: "Jupyter Notebook",
    updated: "2026-02-08"
  },
  {
    name: "gunnasutra_app",
    url: "https://github.com/rohit-abhishek/gunnasutra_app",
    description: "Python-based application prototype under the Gunnasutra workstream.",
    language: "Python",
    updated: "2026-01-19"
  },
  {
    name: "gunnasura_keygenerate",
    url: "https://github.com/rohit-abhishek/gunnasura_keygenerate",
    description: "Utility repository for key generation workflows in Python.",
    language: "Python",
    updated: "2026-01-19"
  },
  {
    name: "gunnasutra_keygenerate_ttkboostrap",
    url: "https://github.com/rohit-abhishek/gunnasutra_keygenerate_ttkboostrap",
    description: "Key generation interface variant with ttkbootstrap components.",
    language: "Python",
    updated: "2026-01-19"
  },
  {
    name: "Deep_Learning",
    url: "https://github.com/rohit-abhishek/Deep_Learning",
    description: "Notebook-driven deep learning experiments and learning exercises.",
    language: "Jupyter Notebook",
    updated: "2026-01-19"
  },
  {
    name: "hands-on-ml",
    url: "https://github.com/rohit-abhishek/hands-on-ml",
    description: "Machine learning hands-on exploration repository with notebooks.",
    language: "Jupyter Notebook",
    updated: "2026-01-19"
  },
  {
    name: "GenerativeAI_Langchain",
    url: "https://github.com/rohit-abhishek/GenerativeAI_Langchain",
    description: "Generative AI and LangChain experiments for practical workflows.",
    language: "Jupyter Notebook",
    updated: "2026-01-05"
  },
  {
    name: "automate_boring_stuff_self",
    url: "https://github.com/rohit-abhishek/automate_boring_stuff_self",
    description: "Practice scripts inspired by everyday Python task automation.",
    language: "Python",
    updated: "2025-12-25"
  }
];

function rotateFocusText() {
  const focusText = document.getElementById("focus-text");
  if (!focusText) return;

  let index = 0;
  setInterval(() => {
    index = (index + 1) % focusItems.length;
    focusText.textContent = focusItems[index];
  }, 2600);
}

function setupFocusList() {
  const toggleButton = document.getElementById("focus-toggle-btn");
  const panel = document.getElementById("focus-list-panel");
  const list = document.getElementById("focus-list");
  if (!toggleButton || !panel || !list) return;

  list.innerHTML = "";
  focusItems.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });

  toggleButton.addEventListener("click", () => {
    const isOpen = toggleButton.getAttribute("aria-expanded") === "true";
    const nextState = !isOpen;

    toggleButton.setAttribute("aria-expanded", String(nextState));
    panel.hidden = !nextState;
    toggleButton.textContent = nextState
      ? "Hide focus areas"
      : "Show all focus areas";
  });
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toISOString().slice(0, 10);
}

function renderProjects(projectList) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = "";

  projectList.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const heading = document.createElement("h3");
    heading.textContent = project.name;

    const description = document.createElement("p");
    description.textContent = project.description || "Repository on GitHub.";

    const meta = document.createElement("div");
    meta.className = "project-meta";

    const language = document.createElement("span");
    language.textContent = project.language || "Unknown";

    const updated = document.createElement("span");
    updated.textContent = formatDate(project.updated);

    meta.append(language, updated);

    const linkWrap = document.createElement("p");
    const link = document.createElement("a");
    link.href = project.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Open repository";
    linkWrap.appendChild(link);

    card.append(heading, description, meta, linkWrap);
    grid.appendChild(card);
  });
}

async function loadGitHubProjects() {
  try {
    const response = await fetch(
      "https://api.github.com/users/rohit-abhishek/repos?per_page=100&sort=updated"
    );

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const data = await response.json();
    const projects = data
      .filter((repo) => !repo.fork)
      .slice(0, 8)
      .map((repo) => ({
        name: repo.name,
        url: repo.html_url,
        description: repo.description || "Repository on GitHub.",
        language: repo.language || "Unknown",
        updated: repo.updated_at
      }));

    renderProjects(projects);
  } catch (error) {
    renderProjects(fallbackProjects);
  }
}

function revealOnScroll() {
  const sections = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function setActiveNav() {
  const links = Array.from(document.querySelectorAll(".site-nav a"));
  const sections = links
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      const section = id ? document.getElementById(id) : null;
      return { link, section };
    })
    .filter((item) => item.section);

  function updateActive() {
    const marker = window.scrollY + window.innerHeight * 0.2;

    let activeItem = sections[0];
    sections.forEach((item) => {
      if (item.section.offsetTop <= marker) {
        activeItem = item;
      }
    });

    links.forEach((link) => link.classList.remove("active"));
    if (activeItem) {
      activeItem.link.classList.add("active");
    }
  }

  window.addEventListener("scroll", updateActive, { passive: true });
  updateActive();
}

setupFocusList();
rotateFocusText();
loadGitHubProjects();
revealOnScroll();
setActiveNav();
