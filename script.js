const navItems = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Skills", href: "skills" },
  { label: "Projects", href: "projects" },
  { label: "Hobbies", href: "hobbies" },
  { label: "Contact", href: "contact" },
];

const skills = [
  { name: "HTML", icon: "🌐", level: 95 },
  { name: "CSS", icon: "🎨", level: 92 },
  { name: "JavaScript", icon: "⚙️", level: 90 },
  { name: "PHP", icon: "🐘", level: 78 },
  { name: "Python", icon: "🐍", level: 82 },
  { name: "Java", icon: "☕", level: 74 },
  { name: "MySQL", icon: "🗄️", level: 80 },
  { name: "Git", icon: "🔧", level: 88 },
  { name: "GitHub", icon: "💻", level: 86 },
  { name: "UI/UX", icon: "✨", level: 84 },
];

const projects = [
  {
    title: "Neon Dashboard",
    description: "A futuristic analytics dashboard with a responsive layout and a polished UI.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "ND",
  },
  {
    title: "Task Flow App",
    description: "A productivity app focused on clean interactions and smooth visual feedback.",
    tech: ["HTML", "PHP", "MySQL"],
    image: "TF",
  },
  {
    title: "Design Studio Site",
    description: "A creative showcase built with modular components and accessible content.",
    tech: ["HTML", "CSS"],
    image: "DS",
  },
  {
    title: "Tech Blog Platform",
    description: "A minimal reading experience with strong content hierarchy and performance.",
    tech: ["JavaScript", "PHP"],
    image: "TB",
  },
];

const hobbies = [
  { name: "Coding", icon: "💻" },
  { name: "Gaming", icon: "🎮" },
  { name: "Reading Tech Blogs", icon: "📚" },
  { name: "Watching Tutorials", icon: "🎥" },
  { name: "Photography", icon: "📷" },
  { name: "Music", icon: "🎵" },
];

const socialLinks = [
  { label: "GitHub", url: "https://github.com", icon: "GH" },
  { label: "LinkedIn", url: "https://linkedin.com", icon: "in" },
  { label: "Email", url: "mailto:jhon@example.com", icon: "✉" },
];

const navContainer = document.querySelector(".nav-links");
const skillsGrid = document.getElementById("skillsGrid");
const projectsGrid = document.getElementById("projectsGrid");
const hobbiesGrid = document.getElementById("hobbiesGrid");
const headerSocial = document.getElementById("headerSocialLinks");
const footerSocial = document.getElementById("footerSocialLinks");
const menuToggle = document.querySelector(".menu-toggle");
const loader = document.querySelector(".loader");
const backToTop = document.querySelector(".back-to-top");
const typingText = document.getElementById("typing-text");
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const renderNavigation = () => {
  navContainer.innerHTML = navItems
    .map(
      (item) => `<a class="nav-link" href="#${item.href}">${item.label}</a>`
    )
    .join("");
};

const renderSkills = () => {
  skillsGrid.innerHTML = skills
    .map(
      (skill) => `
        <article class="skill-card reveal">
          <div class="skill-icon">${skill.icon}</div>
          <div class="skill-meta">
            <h3>${skill.name}</h3>
            <span>${skill.level}%</span>
          </div>
          <div class="skill-progress">
            <span style="--skill-width:${skill.level}%;"></span>
          </div>
        </article>
      `
    )
    .join("");
};

const renderProjects = () => {
  projectsGrid.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card reveal">
          <div class="project-image">${project.image}</div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-tags">
            ${project.tech.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
          <div class="project-actions">
            <a href="#" aria-label="View GitHub for ${project.title}">GitHub</a>
            <a href="#" aria-label="View live demo for ${project.title}">Live Demo</a>
          </div>
        </article>
      `
    )
    .join("");
};

const renderHobbies = () => {
  hobbiesGrid.innerHTML = hobbies
    .map(
      (hobby) => `
        <article class="hobby-card reveal">
          <div class="skill-icon">${hobby.icon}</div>
          <h3>${hobby.name}</h3>
          <div class="hobby-tags">
            <span class="tag">Creative</span>
            <span class="tag">Relaxing</span>
          </div>
        </article>
      `
    )
    .join("");
};

const renderSocialLinks = () => {
  const markup = socialLinks
    .map(
      (social) => `
        <a class="social-link" href="${social.url}" target="_blank" rel="noreferrer" aria-label="${social.label}">
          ${social.icon}
        </a>
      `
    )
    .join("");

  headerSocial.innerHTML = markup;
  footerSocial.innerHTML = markup;
};

const toggleMenu = () => {
  const isActive = navContainer.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isActive));
};

const handleSectionHighlight = () => {
  const sections = [...document.querySelectorAll("main section[id]")];
  const scrollPosition = window.scrollY + 140;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;

    const link = document.querySelector(`.nav-link[href="#${section.id}"]`);

    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
      document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
      link?.classList.add("active");
    }
  });
};

const revealItems = () => {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((item) => observer.observe(item));
};

const typeEffect = () => {
  const words = ["Web Developer", "Software Engineering Enthusiast", "UI/UX Learner", "IT Student"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const tick = () => {
    const currentWord = words[wordIndex];
    typingText.textContent = currentWord.slice(0, charIndex);

    if (!isDeleting && charIndex < currentWord.length) {
      charIndex += 1;
    } else if (isDeleting && charIndex > 0) {
      charIndex -= 1;
    } else {
      isDeleting = !isDeleting;
      wordIndex = (wordIndex + 1) % words.length;
    }

    const speed = isDeleting ? 70 : 120;
    setTimeout(tick, speed);
  };

  tick();
};

const handleBackToTop = () => {
  backToTop.classList.toggle("show", window.scrollY > 500);
};

const downloadResume = () => {
  const resumeText = `Jhon Dela Cruz\nBSIT Student\nWeb Development | Software Engineering | UI/UX`;
  const blob = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "jhon-resume.txt";
  anchor.click();
  URL.revokeObjectURL(url);
};

const handleFormSubmit = (event) => {
  event.preventDefault();
  formStatus.textContent = "Thanks for reaching out! I’ll get back to you soon.";
  form.reset();
};

const init = () => {
  renderNavigation();
  renderSkills();
  renderProjects();
  renderHobbies();
  renderSocialLinks();
  typeEffect();
  revealItems();
  handleSectionHighlight();
  handleBackToTop();

  menuToggle?.addEventListener("click", toggleMenu);
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navContainer.classList.remove("active");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("downloadResume")?.addEventListener("click", (event) => {
    event.preventDefault();
    downloadResume();
  });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    handleSectionHighlight();
    handleBackToTop();
  });

  form?.addEventListener("submit", handleFormSubmit);

  setTimeout(() => {
    loader?.classList.add("hidden");
    document.body.classList.add("loaded");
  }, 1000);
};

document.addEventListener("DOMContentLoaded", init);
