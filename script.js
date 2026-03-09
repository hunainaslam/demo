document.addEventListener("DOMContentLoaded", () => {

  // --- 1. Navigation & Scroll Progress ---
  const navbar = document.getElementById("navbar");
  const scrollProgress = document.getElementById("scroll-progress");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenuOverlay = document.getElementById("mobile-menu-overlay");
  const mobileMenuContent = document.getElementById("mobile-menu-content");

  window.addEventListener("scroll", () => {
    // Navbar styling
    if (window.scrollY > 50) {
      navbar.classList.add("bg-[#0B1732]/95", "backdrop-blur-xl", "shadow-lg", "shadow-[#00E5FF]/5");
      navbar.classList.remove("bg-transparent");
      navbar.style.padding = "1rem 1.5rem";
    } else {
      navbar.classList.remove("bg-[#0B1732]/95", "backdrop-blur-xl", "shadow-lg", "shadow-[#00E5FF]/5");
      navbar.classList.add("bg-transparent");
      navbar.style.padding = "1rem 1.5rem";
    }

    // Scroll progress bar
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled_percent = (window.scrollY / windowHeight) * 100;
    if (scrollProgress) {
      scrollProgress.style.width = `${scrolled_percent}%`;
    }
  });

  // Mobile Menu Toggle
  if (mobileMenuBtn && mobileMenuOverlay && mobileMenuContent) {
    let isMobileMenuOpen = false;
    const spans = mobileMenuBtn.querySelectorAll("span");

    mobileMenuBtn.addEventListener("click", () => {
      isMobileMenuOpen = !isMobileMenuOpen;
      
      if (isMobileMenuOpen) {
        mobileMenuOverlay.classList.remove("opacity-0", "pointer-events-none");
        mobileMenuOverlay.classList.add("opacity-100", "pointer-events-auto");
        mobileMenuContent.classList.remove("translate-y-10", "opacity-0");
        mobileMenuContent.classList.add("translate-y-0", "opacity-100");
        
        spans[0].classList.add("rotate-45", "translate-y-2");
        spans[1].classList.add("opacity-0");
        spans[2].classList.add("-rotate-45", "-translate-y-2");
      } else {
        mobileMenuOverlay.classList.add("opacity-0", "pointer-events-none");
        mobileMenuOverlay.classList.remove("opacity-100", "pointer-events-auto");
        mobileMenuContent.classList.add("translate-y-10", "opacity-0");
        mobileMenuContent.classList.remove("translate-y-0", "opacity-100");

        spans[0].classList.remove("rotate-45", "translate-y-2");
        spans[1].classList.remove("opacity-0");
        spans[2].classList.remove("-rotate-45", "-translate-y-2");
      }
    });
  }


  // --- 2. Hero Section Animations ---
  // Count up Projects Rescued
  const heroCounter = document.getElementById("hero-projects-rescued");
  if (heroCounter) {
    let current = 0;
    const targetCount = 127;
    const steps = 60;
    const increment = targetCount / steps;
    const duration = 2000;
    const timer = setInterval(() => {
      current += increment;
      if (current >= targetCount) {
        heroCounter.textContent = targetCount;
        clearInterval(timer);
      } else {
        heroCounter.textContent = Math.floor(current);
      }
    }, duration / steps);
  }

  // Magnetic CTA Buttons
  const magneticCta = document.getElementById("magnetic-cta");
  if (magneticCta) {
    window.addEventListener("mousemove", (e) => {
      const rect = magneticCta.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));

      if (distance < 200) {
        const deltaX = (e.clientX - centerX) * 0.15;
        const deltaY = (e.clientY - centerY) * 0.15;
        magneticCta.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      } else {
        magneticCta.style.transform = `translate(0px, 0px)`;
      }
    });
  }

  // Floating Code Snippets
  const snippetsContainer = document.getElementById("floating-code-snippets");
  if (snippetsContainer) {
    const codeSnippets = [
      '// ERROR: Undefined reference',
      'npm ERR! peer dependency',
      'Fatal: Authentication failed',
      'Warning: Memory leak detected',
      'Exception: NullPointerException',
      'Build failed: 47 errors',
    ];
    codeSnippets.forEach((snippet, index) => {
      const div = document.createElement("div");
      // Continuous up and down animation with transparent background
      div.className = "absolute px-4 py-2 bg-[#1a0a0a]/30 backdrop-blur-sm border border-red-500/20 rounded-lg text-red-400 text-xs font-mono animate-[float_4s_ease-in-out_infinite_alternate] cursor-default";
      div.style.top = `${15 + index * 12}%`;
      div.style.left = `${10 + (index % 2) * 70}%`;
      div.style.animationDelay = `${index * 0.5}s`;
      div.style.animationDuration = `${4 + index * 0.5}s`;
      div.textContent = snippet;
      snippetsContainer.appendChild(div);
    });
  }


  // --- 3. Intersection Observers (Fade In & Trust Stats) ---
  const fadeSections = document.querySelectorAll(".fade-in-section, .step-card");
  
  const sectionObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains("step-card")) {
          entry.target.classList.remove("opacity-0", "translate-y-20");
          entry.target.classList.add("opacity-100", "translate-y-0");
        } else {
          entry.target.style.opacity = 0;
          entry.target.style.transform = "translateY(30px)";
          setTimeout(() => {
            entry.target.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
          }, 100);
        }
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeSections.forEach((sec) => sectionObserver.observe(sec));


  // Trust Stats Counter Observer
  const statsWall = document.getElementById("stats-wall");
  let statsTriggered = false;
  
  if (statsWall) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsTriggered) {
          statsTriggered = true;
          const statVals = document.querySelectorAll(".trust-stat-val");
          statVals.forEach(el => {
            const targetValue = parseInt(el.getAttribute("data-target"));
            const duration = 2000;
            const steps = 60;
            const increment = targetValue / steps;
            let current = 0;
            
            const timer = setInterval(() => {
              current += increment;
              if (current >= targetValue) {
                el.textContent = targetValue;
                clearInterval(timer);
              } else {
                el.textContent = Math.floor(current);
              }
            }, duration / steps);
          });
        }
      });
    }, { threshold: 0.3 });
    statsObserver.observe(statsWall);
  }


  // --- 4. CTA Metrics Dashboard Real-time Simulation ---
  const avgResponseEl = document.getElementById("avg-response-time");
  const responseBarEl = document.getElementById("response-time-bar");
  const projectsQueueEl = document.getElementById("projects-queue");
  const projectsQueueBars = document.getElementById("projects-queue-bars");
  const engineersOnlineEl = document.getElementById("engineers-online");
  const engineersIcons = document.getElementById("engineers-icons");

  let responseTime = 2.4;
  let projectsInQueue = 7;
  let engineersOnline = 12;

  // Render initial CTA helpers
  const renderQueueBars = (queue) => {
    if(!projectsQueueBars) return;
    projectsQueueBars.innerHTML = '';
    for(let i=0; i<12; i++) {
        const div = document.createElement("div");
        div.className = `flex-1 h-2 rounded-full transition-all duration-500 ${i < queue ? 'bg-[#6366F1]' : 'bg-[#112B64]'}`;
        projectsQueueBars.appendChild(div);
    }
  };
  
  const renderEngineerIcons = (engineers) => {
    if(!engineersIcons) return;
    engineersIcons.innerHTML = '';
    for(let i=0; i<engineers; i++) {
        const div = document.createElement("div");
        div.className = "w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xs font-bold shadow-[0_0_10px_rgba(74,222,128,0.4)]";
        div.style.animationDelay = `${i * 0.1}s`;
        div.innerHTML = '<i class="ri-user-line"></i>';
        engineersIcons.appendChild(div);
    }
  };

  renderQueueBars(projectsInQueue);
  renderEngineerIcons(engineersOnline);

  setInterval(() => {
    const change = (Math.random() - 0.5) * 0.2;
    responseTime = Math.max(1.8, Math.min(3.2, responseTime + change));
    if (avgResponseEl) avgResponseEl.textContent = responseTime.toFixed(1);
    if (responseBarEl) responseBarEl.style.width = `${Math.min(100, (3.5 - responseTime) / 3.5 * 100)}%`;
  }, 2000);

  setInterval(() => {
    projectsInQueue = Math.max(5, Math.min(12, projectsInQueue + (Math.random() > 0.5 ? 1 : -1)));
    if (projectsQueueEl) projectsQueueEl.textContent = projectsInQueue;
    renderQueueBars(projectsInQueue);
  }, 4000);

  setInterval(() => {
    engineersOnline = Math.max(10, Math.min(15, engineersOnline + (Math.random() > 0.5 ? 1 : -1)));
    if (engineersOnlineEl) engineersOnlineEl.textContent = engineersOnline;
    renderEngineerIcons(engineersOnline);
  }, 3000);


  // --- 5. About Section Blinking Lights Simulation ---
  const headerDots = document.getElementById("header-dots");
  const mainSysDots = document.getElementById("main-system-dots");
  
  if (headerDots && mainSysDots) {
    const dotsH = headerDots.querySelectorAll(".system-dot");
    const dotsM = mainSysDots.querySelectorAll(".system-dot-main");
    
    // Total 6 systems (first 3 in header)
    const states = [true, true, true, true, true, true];
    
    states.forEach((_, i) => {
      setInterval(() => {
        states[i] = !states[i];
        const greenShadow = "shadow-[0_0_10px_rgba(74,222,128,0.8)]";
        
        if (dotsM[i]) {
            if (states[i]) {
                dotsM[i].classList.replace("bg-green-900", "bg-green-400");
                dotsM[i].classList.add("shadow-[0_0_8px_rgba(74,222,128,0.8)]");
            } else {
                dotsM[i].classList.replace("bg-green-400", "bg-green-900");
                dotsM[i].classList.remove("shadow-[0_0_8px_rgba(74,222,128,0.8)]");
            }
        }
        
        if (i < 3 && dotsH[i]) {
            if (states[i]) {
                dotsH[i].classList.replace("bg-green-900", "bg-green-400");
                dotsH[i].classList.add(greenShadow);
            } else {
                dotsH[i].classList.replace("bg-green-400", "bg-green-900");
                dotsH[i].classList.remove(greenShadow);
            }
        }
      }, Math.random() * 2000 + 1000);
    });
  }


  // --- 6. Form Submission Simulation ---
  const form = document.getElementById("rescue-leap-consultation");
  const charCount = document.getElementById("char-count");
  const messageArea = document.getElementById("message");
  const submitSuccess = document.getElementById("submit-success");
  const submitError = document.getElementById("submit-error");
  const submitBtn = document.getElementById("submit-btn");

  if (messageArea && charCount) {
      messageArea.addEventListener("input", (e) => {
          charCount.textContent = e.target.value.length;
      });
  }

  if (form) {
      form.addEventListener("submit", (e) => {
          e.preventDefault();
          
          if (submitBtn) {
              const originalContent = submitBtn.innerHTML;
              submitBtn.innerHTML = '<i class="ri-loader-4-line animate-spin"></i> Submitting...';
              submitBtn.disabled = true;
              submitBtn.classList.add("opacity-50", "cursor-not-allowed");
              
              setTimeout(() => {
                  submitBtn.innerHTML = originalContent;
                  submitBtn.disabled = false;
                  submitBtn.classList.remove("opacity-50", "cursor-not-allowed");
                  
                  // Simulate success
                  if (submitSuccess) {
                      submitSuccess.classList.remove("hidden");
                      form.reset();
                      if (charCount) charCount.textContent = 0;
                      
                      setTimeout(() => {
                          submitSuccess.classList.add("hidden");
                      }, 5000);
                  }
              }, 1500);
          }
      });
  }
});
