const typedElement = document.getElementById("typed-text");

const roles = [
  "Uçak Bakım Öğrencisi",
  "3D Tasarımcı",
  "Yazılım Meraklısı",
  "Yapay Zeka Tutkunu",
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    typedElement.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
    setTimeout(typeLoop, 90);
  } else {
    charIndex--;
    typedElement.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
    setTimeout(typeLoop, 45);
  }
}

typeLoop();

const heroJet = document.getElementById("hero-jet");
let jetTicking = false;

function updateJet(e) {
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;
  if (!jetTicking) {
    requestAnimationFrame(() => {
      heroJet.querySelector("svg").style.transform = `translate(calc(-50% + ${x * 42}px), calc(-50% + ${y * 28}px))`;
      jetTicking = false;
    });
    jetTicking = true;
  }
}

if (heroJet) {
  document.addEventListener("mousemove", updateJet);
}

const cursorJet = document.getElementById("cursor-jet");
const cursorSvg = cursorJet.querySelector("svg");
let mx = -100;
let my = -100;
let cx = -100;
let cy = -100;
let cursorAngle = 0;
let cursorRunning = false;

function cursorLoop() {
  const nx = cx + (mx - cx) * 0.35;
  const ny = cy + (my - cy) * 0.35;
  const dx = nx - cx;
  const dy = ny - cy;

  if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
    cursorAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
  }

  cursorJet.style.transform = `translate(${nx}px, ${ny}px)`;
  cursorSvg.style.transform = `rotate(${cursorAngle}deg)`;

  cx = nx;
  cy = ny;

  if (Math.abs(mx - cx) > 0.5 || Math.abs(my - cy) > 0.5) {
    requestAnimationFrame(cursorLoop);
  } else {
    cursorRunning = false;
  }
}

document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  if (!cursorRunning) {
    cursorRunning = true;
    requestAnimationFrame(cursorLoop);
  }
});


const skills = [
  { name: "3D Tasarım", level: 85 },
  { name: "Yazılım / Programlama", level: 75 },
  { name: "Yapay Zeka Araçları", level: 80 },
  { name: "Saz Çalma", level: 70 },
  { name: "Futbol", level: 80 },
  { name: "Voleybol", level: 75 },
];

const skillsGrid = document.getElementById("skills-grid");

skills.forEach((skill, index) => {
  const item = document.createElement("div");
  item.className = "skill-item";
  item.innerHTML = `
    <div class="skill-name">
      <span>${skill.name}</span>
      <span>%${skill.level}</span>
    </div>
    <div class="skill-bar">
      <div class="skill-fill" data-level="${skill.level}" style="transition-delay:${index * 100}ms"></div>
    </div>
  `;
  skillsGrid.appendChild(item);
});

const projects = [
  {
    title: "Telefon Tutucu (3D Tasarım)",
    desc: "Kendi yazdığım bir kodla telefon standı modeli oluşturdum ve 3D olarak tasarladım. Tasarım ve modelleme sürecini baştan sona kendim yürüttüm.",
    tags: ["3D Tasarım", "Modelleme"],
  },
  {
    title: "Yapay Zeka Denemeleri",
    desc: "Python ile yapay zeka ve görüntü işleme üzerine çalışmalar yaptım. Yapay zeka araçlarını günlük işleri kolaylaştırmak için kullanmayı seviyorum.",
    tags: ["Python", "Yapay Zeka"],
  },
  {
    title: "Uçak Bakım Çalışmaları",
    desc: "Uçak bakım bölümünde öğrendiğim temel bakım ve onarım konuları üzerine araştırmalar yapıyorum.",
    tags: ["Uçak Bakım", "Araştırma"],
  },
];

const projectsGrid = document.getElementById("projects-grid");

projects.forEach((project, index) => {
  const card = document.createElement("article");
  card.className = "project-card";
  card.innerHTML = `
    <div class="project-thumb">${index + 1}</div>
    <div class="project-body">
      <h3>${project.title}</h3>
      <p>${project.desc}</p>
      <div class="project-tags">
        ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
      </div>
    </div>
  `;
  projectsGrid.appendChild(card);
});

const experiences = [
  {
    role: "Uçak Bakım Bölümü Öğrencisi",
    company: "Kayseri Merkez MTAL",
    date: "Günümüz",
    desc: "Uçak bakım ve onarım alanında mesleki eğitimime devam ediyorum.",
  },
  {
    role: "Ortaokul Mezunu",
    company: "Mektebim Koleji",
    date: "8. Sınıf",
    desc: "Ortaokul öğrenimimi 8. sınıftan Mektebim Kolejinde tamamlayarak mezun oldum.",
  },
  {
    role: "Ortaokul",
    company: "EÖRB Ortaokulu",
    date: "Devam",
    desc: "Ortaokul öğrenimimin bir kısmını EÖRB Ortaokulunda sürdürdüm.",
  },
  {
    role: "İlkokul",
    company: "Besime Özderici İlkokulu",
    date: "Tamamlandı",
    desc: "İlkokul öğrenimimi Besime Özderici İlkokulunda tamamladım.",
  },
];

const timeline = document.getElementById("timeline");

experiences.forEach((item) => {
  const entry = document.createElement("div");
  entry.className = "timeline-item";
  entry.innerHTML = `
    <h3>${item.role}</h3>
    <div class="timeline-date">${item.company} · ${item.date}</div>
    <p>${item.desc}</p>
  `;
  timeline.appendChild(entry);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll(".skill-fill");
        fills.forEach((fill) => {
          fill.style.width = fill.dataset.level + "%";
        });
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

if (skillsGrid) {
  observer.observe(skillsGrid);
}

const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  applyTheme(savedTheme);
} else {
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(prefersDark ? "dark" : "light");
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem("theme", next);
});

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const SITE_EMAIL = "onerfurkan3838@gmail.com";

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Lütfen tüm alanları doldurun.";
    return;
  }

  const subject = `Portfolyo sitesinden mesaj - ${name}`;
  const body = `Gönderen: ${name}\nE-posta: ${email}\n\nMesaj:\n${message}`;
  const mailto = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formStatus.textContent = `Teşekkürler ${name}! E-posta programınız açılacak, mesajınız ${SITE_EMAIL} adresine iletilecek.`;
  form.reset();
  window.location.href = mailto;
});

document.getElementById("year").textContent = new Date().getFullYear();
