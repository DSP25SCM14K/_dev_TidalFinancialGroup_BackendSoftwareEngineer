const experience = [
  {
    company: "Sprouts AI",
    role: "Software Engineer (Backend / .NET)",
    place: "Chicago, IL",
    dates: "Mar 2025 - Present",
    bullets: [
      "Improved candidate-match accuracy by 35% by designing high-performance ASP.NET Core backend services with minimal APIs, dependency injection, and async programming, exposing REST and strongly typed gRPC APIs integrating OpenAI and Greenhouse.",
      "Delivered low-latency, reliable data distribution by building Bloomberg/FIX-style pipelines that ingest, normalize, and distribute high-volume structured data with schema validation, retry handling, idempotent processing, and resilient Pub/Sub flows.",
      "Cut average API response time by 40% by modeling transactional schemas on PostgreSQL/SQL Server with Entity Framework Core, tuning indexes and joins, and adding Redis caching and distributed state.",
      "Reduced operations task-completion time by 25% by streaming live status to dashboards through SignalR notifications, Redis Pub/Sub, and background workers, replacing polling with push-based real-time updates.",
      "Accelerated release cadence by ~30% by establishing CI/CD pipelines, observability, and automated unit testing (xUnit/Pytest) within an Agile SDLC."
    ]
  },
  {
    company: "Resilience Inc",
    role: "Software Engineer (Backend / .NET)",
    place: "Chicago, IL",
    dates: "Aug 2023 - Mar 2025",
    bullets: [
      "Reduced API and page response times by 30% by developing high-volume, multi-tiered backend services and REST APIs in .NET Core to support concurrent transactional workloads.",
      "Eliminated N+1 issues and supported reliable transactions by building EF Core data-access layers over SQL Server with repository patterns, migrations, and optimized LINQ (joins, pagination, eager loading).",
      "Increased user engagement by 40% by shipping the Selena app backed by real-time messaging and notification services, collaborating with cross-functional teams in Agile sprints.",
      "Improved deployment reliability and code quality across the SDLC via Git, CI/CD automation, and unit-testing frameworks for backend services."
    ]
  },
  {
    company: "Tata Steel",
    role: "Software Engineer (Backend / .NET)",
    place: "",
    dates: "Apr 2018 - Aug 2023",
    bullets: [
      "Achieved 40% faster APIs and 99.99% uptime by architecting distributed, transactional enterprise systems with .NET and Java microservices behind well-defined APIs.",
      "Cut manual processing time by 60% across high-volume applications by designing normalized SQL Server/Oracle schemas with stored procedures, views, and indexes, and tuning T-SQL joins.",
      "Scaled platforms to 10,000+ users by modernizing core services with OOP/SOLID principles and event-driven, message-based integration between enterprise systems.",
      "Raised delivery quality by spearheading Agile SDLC with Git, CI/CD, DevOps automation, and unit/integration testing."
    ]
  }
];

const projects = [
  {
    title: "CME MDP 3.0 Multicast Feed Handler",
    tag: "trading",
    description:
      "Low-latency C++ market-data feed handler decoding CME MDP 3.0 multicast data into order-book updates, mirroring FIX/Pub/Sub integrations used in production trading systems.",
    source: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-",
    demo: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-"
  },
  {
    title: "TradeSentinel",
    tag: "trading",
    description:
      "Full-stack trading-insights platform with transactional backend services and real-time data APIs powering live market analytics for a React interface.",
    source: "https://github.com/devthedevil/tradesentinel",
    demo: "https://tradesentinel.vercel.app/"
  },
  {
    title: "Real-time Stock Market Analysis Pipeline",
    tag: "trading",
    description:
      "Streaming market-analysis pipeline focused on real-time ingestion, processing, analytics, and data delivery for financial decision workflows.",
    source: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis",
    demo: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis"
  },
  {
    title: "AskMyStore",
    tag: "ai",
    description:
      "LangGraph orchestration project that turns store data into a conversational workflow with retrievable answers and agentic execution paths.",
    source: "https://github.com/devthedevil/AskMyStore",
    demo: "https://ask-my-store.vercel.app/"
  },
  {
    title: "LangChain Chat with Search",
    tag: "ai",
    description:
      "LangChain application combining chat, search, tool use, and retrieval patterns for information-rich user workflows.",
    source: "https://github.com/devthedevil/LangChain-Chat-with-Search",
    demo: "https://github.com/devthedevil/LangChain-Chat-with-Search"
  },
  {
    title: "AgentFlow",
    tag: "ai",
    description:
      "OpenAI agent SDK project exploring orchestration, tool calling, and multi-step execution for production-style agent flows.",
    source: "https://github.com/devthedevil/openAI-Agent-SDK",
    demo: "https://github.com/devthedevil/openAI-Agent-SDK"
  },
  {
    title: "Comparative Study of Movie Recommendation Systems",
    tag: "ai",
    description:
      "IEEE-published recommendation-system research with feature engineering and an improved error function, supported by notebook source.",
    source: "https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb",
    demo: "https://ieeexplore.ieee.org/document/10094480",
    extra: "https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view"
  },
  {
    title: "EXPOS Experimental Operating System",
    tag: "systems",
    description:
      "From-scratch operating-system project in C with scheduler, memory management, system calls, and filesystem fundamentals.",
    source: "https://github.com/devthedevil/EXPOS",
    demo: "https://github.com/devthedevil/EXPOS"
  },
  {
    title: "Character Device Driver",
    tag: "systems",
    description:
      "Linux kernel-mode character device driver with ioctl interface for low-level peripheral I/O and systems debugging practice.",
    source: "https://github.com/devthedevil/Character-Device-Driver",
    demo: "https://github.com/devthedevil/Character-Device-Driver"
  },
  {
    title: "16-Bit RISC Processor",
    tag: "systems",
    description:
      "Hardware lab project implementing a compact RISC processor design, tying architecture concepts to low-level execution behavior.",
    source: "https://github.com/devthedevil/Hardware-lab",
    demo: "https://github.com/devthedevil/Hardware-lab"
  },
  {
    title: "Oxide HV",
    tag: "systems",
    description:
      "Rust hypervisor-oriented systems project exploring virtualization, low-level control, and a polished public demo surface.",
    source: "https://github.com/devthedevil/oxide-hv",
    demo: "https://oxide-hv.vercel.app/"
  },
  {
    title: "STRANGERS",
    tag: "backend",
    description:
      "React application with production deployment, focused on front-end delivery patterns, routing, and public web experience.",
    source: "https://github.com/devthedevil/Strangers",
    demo: "https://strangers-react.vercel.app/"
  },
  {
    title: "HireLoop",
    tag: "backend",
    description:
      "Recruiting workflow application connecting candidate operations, service logic, and user-facing product flows.",
    source: "https://github.com/devthedevil/hireloop",
    demo: "https://github.com/devthedevil/hireloop"
  },
  {
    title: "MCP",
    tag: "backend",
    description:
      "Model Context Protocol project exploring tool-enabled software workflows, structured context, and extensible integrations.",
    source: "https://github.com/devthedevil/MCP",
    demo: "https://github.com/devthedevil/MCP"
  },
  {
    title: "Voting App on Kubernetes",
    tag: "backend",
    description:
      "Containerized voting application deployed with Kubernetes, covering service orchestration, workloads, and cloud-native operations.",
    source: "https://github.com/devthedevil/Kubernetes-K8",
    demo: "https://github.com/devthedevil/Kubernetes-K8"
  },
  {
    title: "Pitch Perfect",
    tag: "mobile",
    description:
      "iOS application for recording and transforming audio playback, built to practice mobile UX and AVFoundation-style workflows.",
    source: "https://github.com/devthedevil/Pitch_Perfect",
    demo: "https://github.com/devthedevil/Pitch_Perfect"
  },
  {
    title: "Tic Tac Toe Android App",
    tag: "mobile",
    description:
      "Android game application focused on mobile event handling, UI state, and compact interaction design.",
    source: "https://github.com/devthedevil/TicTacToe-Game",
    demo: "https://github.com/devthedevil/TicTacToe-Game"
  }
];

const dynamicPhrases = [
  "market data normalization",
  "SignalR live dashboards",
  "Redis Pub/Sub reliability",
  "EF Core query tuning",
  "trading workflow APIs",
  "idempotent event processing"
];

function renderExperience() {
  const list = document.querySelector("#experience-list");
  list.innerHTML = experience
    .map(
      (item) => `
        <article class="experience-card reveal">
          <div class="experience-meta">
            <strong>${item.company}</strong>
            <span>${item.role}</span>
            <span>${item.place ? `${item.place} | ` : ""}${item.dates}</span>
          </div>
          <ul>
            ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function renderProjects(filter = "all") {
  const grid = document.querySelector("#project-grid");
  const visible = filter === "all" ? projects : projects.filter((project) => project.tag === filter);
  grid.innerHTML = visible
    .map(
      (project) => `
        <article class="project-card reveal" data-tag="${project.tag}">
          <div>
            <span class="project-tag">${project.tag}</span>
            <h3>${project.title}</h3>
          </div>
          <p>${project.description}</p>
          <div class="project-links">
            <a href="${project.source}" target="_blank" rel="noreferrer">Source</a>
            <a href="${project.demo}" target="_blank" rel="noreferrer">Demo</a>
            ${
              project.extra
                ? `<a href="${project.extra}" target="_blank" rel="noreferrer">Certificate</a>`
                : ""
            }
          </div>
        </article>
      `
    )
    .join("");
  observeReveals();
}

function wireFilters() {
  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });
}

function typeDynamicText() {
  const target = document.querySelector("#dynamic-text");
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const phrase = dynamicPhrases[phraseIndex];
    target.textContent = phrase.slice(0, charIndex);

    if (!deleting && charIndex < phrase.length) {
      charIndex += 1;
    } else if (!deleting && charIndex === phrase.length) {
      deleting = true;
      setTimeout(tick, 1200);
      return;
    } else if (deleting && charIndex > 0) {
      charIndex -= 1;
    } else {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % dynamicPhrases.length;
    }

    setTimeout(tick, deleting ? 34 : 58);
  }

  tick();
}

function countMetrics() {
  const counters = document.querySelectorAll("[data-count]");
  counters.forEach((counter) => {
    const target = Number(counter.dataset.count);
    const isUptime = target === 9999;
    const start = performance.now();
    const duration = 1450;

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      counter.textContent = isUptime ? `${(value / 100).toFixed(2)}%` : `${value}+`;

      if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  });
}

let revealObserver;

function observeReveals() {
  const reveals = document.querySelectorAll(".reveal:not(.visible)");
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }

  reveals.forEach((item) => revealObserver.observe(item));
}

function drawMesh() {
  const canvas = document.querySelector("#mesh-canvas");
  const ctx = canvas.getContext("2d");
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0;
  let height = 0;
  const points = Array.from({ length: 54 }, (_, index) => ({
    x: Math.random(),
    y: Math.random(),
    speed: 0.00035 + (index % 7) * 0.00008,
    phase: Math.random() * Math.PI * 2
  }));

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * pixelRatio);
    canvas.height = Math.floor(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function frame(time) {
    ctx.clearRect(0, 0, width, height);

    points.forEach((point, index) => {
      const x = point.x * width + Math.cos(time * point.speed + point.phase) * 18;
      const y = point.y * height + Math.sin(time * point.speed + point.phase) * 18;

      ctx.beginPath();
      ctx.arc(x, y, 1.2, 0, Math.PI * 2);
      ctx.fillStyle = index % 5 === 0 ? "rgba(255,198,107,0.45)" : "rgba(80,245,208,0.42)";
      ctx.fill();

      for (let otherIndex = index + 1; otherIndex < points.length; otherIndex += 1) {
        const other = points[otherIndex];
        const otherX = other.x * width + Math.cos(time * other.speed + other.phase) * 18;
        const otherY = other.y * height + Math.sin(time * other.speed + other.phase) * 18;
        const dx = x - otherX;
        const dy = y - otherY;
        const distance = Math.hypot(dx, dy);

        if (distance < 135) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(otherX, otherY);
          ctx.strokeStyle = `rgba(86,217,255,${(1 - distance / 135) * 0.16})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(frame);
}

function wireHeroParallax() {
  const image = document.querySelector(".hero-media img");
  window.addEventListener(
    "scroll",
    () => {
      const offset = Math.min(window.scrollY * 0.04, 30);
      image.style.objectPosition = `calc(50% + ${offset}px) center`;
    },
    { passive: true }
  );
}

renderExperience();
renderProjects();
wireFilters();
typeDynamicText();
countMetrics();
observeReveals();
drawMesh();
wireHeroParallax();
