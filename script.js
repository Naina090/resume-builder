let activeTemplate = 'classic';

    let expList = [];
    let projectList = [];

    const presets = {
      cseStudent: {
        name: "Naina Soni",
        role: "Computer Science Engineering Student | Full-Stack Web Developer",
        contact: "naina.soni@email.com | +91 9876543210 | github.com/nainasoni | linkedin.com/in/nainasoni",
        summary: "Motivated Computer Science Engineering student with strong fundamentals in frontend and full-stack web development, data structures, and algorithms. Experienced in building responsive web applications with JavaScript, React, and Node.js.",
        skills: "JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, React.js, Node.js, Express.js, REST APIs, MySQL, MongoDB, Git/GitHub",
        certs: "• AWS Certified Cloud Practitioner - AWS (2025)\n• Meta Front-End Developer Professional Certificate - Coursera",
        edu: "B.Tech in Computer Science & Engineering | Expected Graduation: 2026",
        exp: [
          { company: "Tech Startup", role: "Full-Stack Web Dev Intern", dates: "Summer 2025", bullets: "Built responsive UI components using React.js and Tailwind CSS.\nAssisted in designing RESTful API endpoints and integrated MongoDB models." }
        ],
        projects: [
          { name: "Zero Hunger App", tech: "Node.js, Express, MongoDB", link: "github.com/nainasoni/zerohunger", bullets: "Developed a full-stack platform enabling food donors to connect with local non-profits." },
          { name: "CodeQuest Minor Project", tech: "React, Node.js, MySQL", link: "github.com/nainasoni/codequest", bullets: "Modeled and implemented ER database diagrams for a multi-tier learning platform." }
        ]
      },
      fullStack: {
        name: "Alex Morgan",
        role: "Senior Full-Stack Software Engineer",
        contact: "alex.morgan@dev.com | +1 (555) 019-2834 | San Francisco, CA | github.com/alexm-dev",
        summary: "Results-driven Full-Stack Software Engineer with 4+ years of experience designing scalable cloud microservices, RESTful APIs, and modern web applications.",
        skills: "JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js, PostgreSQL, MongoDB, Docker, AWS",
        certs: "• AWS Certified Solutions Architect – Associate (2024)",
        edu: "B.S. in Computer Science | University of Technology, 2021",
        exp: [
          { company: "CloudScale Solutions", role: "Senior Full-Stack Engineer", dates: "2023 - Present", bullets: "Engineered microservice API endpoints in Node.js & PostgreSQL, reducing query latencies by 35%.\nImplemented secure JWT and OAuth2 authorization flows." },
          { company: "WebTech Inc", role: "Software Engineer", dates: "2021 - 2023", bullets: "Developed enterprise SaaS dashboards with React and TypeScript, boosting client engagement metrics by 22%." }
        ],
        projects: [
          { name: "E-Commerce Microservices Engine", tech: "AWS, Docker, Redis", link: "github.com/alexm-dev/shop-engine", bullets: "Built high-concurrency order routing system with AWS and Redis caching." }
        ]
      },
      frontend: {
        name: "Priya Sharma",
        role: "Frontend Engineer / UI Developer",
        contact: "priya.sharma@ui.io | +91 9123456789 | Bangalore, India | priyasharma.design",
        summary: "Creative Frontend Developer passionate about building high-performance, accessible, and pixel-perfect web interfaces. Expert in modern JavaScript frameworks and component-driven UI systems.",
        skills: "JavaScript (ES6+), React.js, Redux Toolkit, HTML5/CSS3, Tailwind CSS, SASS, TypeScript, Webpack, Figma, Jest",
        certs: "• Certified Web Accessibility Specialist (IAAP)\n• React Advanced Certification - Scrimba",
        edu: "Bachelor of Computer Applications (BCA) | Apex Institute, 2023",
        exp: [
          { company: "PixelCraft Labs", role: "Frontend Developer", dates: "2023 - Present", bullets: "Architected reusable design component library in React & Tailwind CSS, cutting team UI development time by 40%.\nOptimized web page rendering performance, elevating Google Lighthouse scores from 62 to 96." }
        ],
        projects: [
          { name: "Interactive Design System", tech: "React, Storybook, Tailwind CSS", link: "github.com/priyasharma/ui-system", bullets: "Built accessible UI component system meeting WCAG 2.1 AA compliance standards." }
        ]
      },
      backend: {
        name: "David Chen",
        role: "Backend & Systems Data Engineer",
        contact: "david.chen@backend.net | +1 (555) 321-7654 | Seattle, WA | github.com/dchen-backend",
        summary: "Detail-oriented Backend Engineer specializing in cloud infrastructure, RESTful API design, database architecture, and asynchronous event streams.",
        skills: "Python, Node.js, Express.js, PostgreSQL, Redis, MySQL, GraphQL, Kafka, Docker, Kubernetes, Linux, AWS",
        certs: "• Certified Kubernetes Application Developer (CKAD)\n• AWS Certified Developer - Associate",
        edu: "B.S. in Software Engineering | State University, 2021",
        exp: [
          { company: "DataFlow Systems", role: "Backend Engineer", dates: "2022 - Present", bullets: "Designed high-throughput REST APIs handling over 1M daily requests with 99.98% uptime.\nImplemented Redis caching layers, decreasing database server loads by 50% during peak traffic." }
        ],
        projects: [
          { name: "Containerized Telemetry Engine", tech: "Docker, AWS ECS, Python", link: "github.com/dchen-backend/telemetry", bullets: "Containerized multi-tenant backend services using Docker and orchestrated deployments on AWS ECS." }
        ]
      }
    };

    function setTemplate(tplName) {
      activeTemplate = tplName;
      const sheet = document.getElementById('resumeSheet');
      sheet.className = `resume-paper tpl-${tplName} bg-white p-10 md:p-14 rounded-xl border border-slate-300 w-full max-w-[800px]`;

      document.querySelectorAll('.tpl-btn').forEach(btn => {
        btn.className = 'tpl-btn p-1.5 text-[10px] border border-slate-700 hover:border-slate-600 text-slate-300 rounded-md';
      });
      document.getElementById(`btn-${tplName}`).className = 'tpl-btn p-1.5 text-[10px] border border-blue-500 bg-blue-600/20 text-blue-300 font-semibold rounded-md';
    }

    function setAccent(hexColor) {
      document.documentElement.style.setProperty('--accent-color', hexColor);
    }

    function updatePageGeometry() {
      const fSize = document.getElementById('sliderFontSize').value;
      const spacing = document.getElementById('sliderSpacing').value;
      
      document.documentElement.style.setProperty('--base-font-size', `${fSize}px`);
      document.documentElement.style.setProperty('--section-spacing', `${spacing}px`);

      document.getElementById('lblFontSize').innerText = `${fSize}px`;
      document.getElementById('lblSpacing').innerText = `${spacing}px`;
    }

    function addExpItem(data = { company: '', role: '', dates: '', bullets: '' }) {
      const id = Date.now() + Math.random();
      expList.push(id);

      const html = `
        <div id="exp-card-${id}" class="bg-slate-900/90 p-3 rounded-lg border border-slate-700/70 space-y-2 text-xs relative group">
          <button type="button" onclick="removeExpItem('${id}')" class="absolute top-2 right-2 text-red-400 hover:text-red-300 font-bold">✕</button>
          <div class="grid grid-cols-2 gap-2 pr-6">
            <input type="text" id="exp-comp-${id}" value="${data.company}" placeholder="Company Name" class="p-1.5 bg-slate-800 border border-slate-700 rounded text-slate-100 text-xs">
            <input type="text" id="exp-role-${id}" value="${data.role}" placeholder="Role / Position" class="p-1.5 bg-slate-800 border border-slate-700 rounded text-slate-100 text-xs">
          </div>
          <input type="text" id="exp-dates-${id}" value="${data.dates}" placeholder="Dates (e.g. June 2024 - Present)" class="w-full p-1.5 bg-slate-800 border border-slate-700 rounded text-slate-100 text-xs">
          <textarea id="exp-bullets-${id}" rows="2" placeholder="Key responsibilities / achievements (one per line)..." class="w-full p-1.5 bg-slate-800 border border-slate-700 rounded text-slate-100 text-xs">${data.bullets}</textarea>
        </div>
      `;
      document.getElementById('expContainer').insertAdjacentHTML('beforeend', html);
      handleFormChange();
    }

    function removeExpItem(id) {
      expList = expList.filter(item => item != id);
      document.getElementById(`exp-card-${id}`)?.remove();
      handleFormChange();
    }

    function addProjectItem(data = { name: '', tech: '', link: '', bullets: '' }) {
      const id = Date.now() + Math.random();
      projectList.push(id);

      const html = `
        <div id="proj-card-${id}" class="bg-slate-900/90 p-3 rounded-lg border border-slate-700/70 space-y-2 text-xs relative group">
          <button type="button" onclick="removeProjectItem('${id}')" class="absolute top-2 right-2 text-red-400 hover:text-red-300 font-bold">✕</button>
          <div class="grid grid-cols-2 gap-2 pr-6">
            <input type="text" id="proj-name-${id}" value="${data.name}" placeholder="Project Name" class="p-1.5 bg-slate-800 border border-slate-700 rounded text-slate-100 text-xs">
            <input type="text" id="proj-tech-${id}" value="${data.tech}" placeholder="Tech Stack (e.g. React, Node)" class="p-1.5 bg-slate-800 border border-slate-700 rounded text-slate-100 text-xs">
          </div>
          <input type="text" id="proj-link-${id}" value="${data.link}" placeholder="Live Link / GitHub URL" class="w-full p-1.5 bg-slate-800 border border-slate-700 rounded text-slate-100 text-xs">
          <textarea id="proj-bullets-${id}" rows="2" placeholder="Key features / impact (one per line)..." class="w-full p-1.5 bg-slate-800 border border-slate-700 rounded text-slate-100 text-xs">${data.bullets}</textarea>
        </div>
      `;
      document.getElementById('projectsContainer').insertAdjacentHTML('beforeend', html);
      handleFormChange();
    }

    function removeProjectItem(id) {
      projectList = projectList.filter(item => item != id);
      document.getElementById(`proj-card-${id}`)?.remove();
      handleFormChange();
    }

    function handleFormChange() {
      updatePreview();
      saveToLocalStorage();
    }

    function updatePreview() {
      const name = document.getElementById('fName').value.trim();
      const role = document.getElementById('fRole').value.trim();
      const contact = document.getElementById('fContact').value.trim();
      const summary = document.getElementById('fSummary').value.trim();
      const skills = document.getElementById('fSkills').value.trim();
      const certs = document.getElementById('fCerts').value.trim();
      const edu = document.getElementById('fEdu').value.trim();

      document.getElementById('pvName').innerText = name || "YOUR NAME";
      document.getElementById('pvRole').innerText = role || "Target Job Title";
      document.getElementById('pvContact').innerText = contact || "email@example.com | Phone | Location | Links";
      document.getElementById('pvSummary').innerText = summary || "Select a preset above or start typing on the left...";
      document.getElementById('pvSkills').innerText = skills || "Skills list";
      document.getElementById('pvEdu').innerText = edu || "Education details";

      if (certs) {
        const certLines = certs.split('\n').filter(l => l.trim().length > 0);
        document.getElementById('pvCerts').innerHTML = certLines.map(c => `<li>${c.replace(/^[•\-\*]\s*/, '')}</li>`).join('');
        document.getElementById('pvSecCerts').style.display = 'block';
      } else {
        document.getElementById('pvSecCerts').style.display = 'none';
      }

      const pvExp = document.getElementById('pvExp');
      pvExp.innerHTML = '';
      expList.forEach(id => {
        const comp = document.getElementById(`exp-comp-${id}`)?.value || '';
        const rTitle = document.getElementById(`exp-role-${id}`)?.value || '';
        const dStr = document.getElementById(`exp-dates-${id}`)?.value || '';
        const bulletsText = document.getElementById(`exp-bullets-${id}`)?.value || '';

        if (comp || rTitle) {
          const bArr = bulletsText.split('\n').filter(b => b.trim().length > 0);
          const bHtml = bArr.map(b => `<li>${b.replace(/^[•\-\*]\s*/, '')}</li>`).join('');
          
          pvExp.insertAdjacentHTML('beforeend', `
            <div>
              <div class="flex justify-between items-baseline font-bold res-body-text text-slate-800">
                <span>${rTitle} ${comp ? '— ' + comp : ''}</span>
                <span class="text-[10px] text-slate-500 font-normal">${dStr}</span>
              </div>
              <ul class="list-disc list-outside ml-4 res-body-text text-slate-700 space-y-0.5 mt-1">${bHtml}</ul>
            </div>
          `);
        }
      });

      const pvProj = document.getElementById('pvProjects');
      pvProj.innerHTML = '';
      projectList.forEach(id => {
        const pName = document.getElementById(`proj-name-${id}`)?.value || '';
        const pTech = document.getElementById(`proj-tech-${id}`)?.value || '';
        const pLink = document.getElementById(`proj-link-${id}`)?.value || '';
        const bulletsText = document.getElementById(`proj-bullets-${id}`)?.value || '';

        if (pName) {
          const bArr = bulletsText.split('\n').filter(b => b.trim().length > 0);
          const bHtml = bArr.map(b => `<li>${b.replace(/^[•\-\*]\s*/, '')}</li>`).join('');

          pvProj.insertAdjacentHTML('beforeend', `
            <div>
              <div class="flex justify-between items-baseline font-bold res-body-text text-slate-800">
                <span>${pName} ${pTech ? `<span class="font-normal text-[10px] text-slate-500">(${pTech})</span>` : ''}</span>
                <span class="text-[10px] text-blue-600 font-normal">${pLink}</span>
              </div>
              <ul class="list-disc list-outside ml-4 res-body-text text-slate-700 space-y-0.5 mt-1">${bHtml}</ul>
            </div>
          `);
        }
      });

      calculateScore();
    }

    function calculateScore() {
      let score = 0;
      if (document.getElementById('fName').value) score += 10;
      if (document.getElementById('fRole').value) score += 10;
      if (document.getElementById('fContact').value.includes('@')) score += 10;
      if (document.getElementById('fSummary').value.length > 50) score += 15;
      if (document.getElementById('fSkills').value.split(',').length >= 4) score += 15;
      if (expList.length > 0) score += 15;
      if (projectList.length > 0) score += 15;
      if (document.getElementById('fEdu').value) score += 10;

      const bar = document.getElementById('scoreBar');
      const text = document.getElementById('scoreText');
      const tip = document.getElementById('scoreTip');

      bar.style.width = `${score}%`;
      text.innerText = `${score}%`;

      if (score >= 90) {
        bar.className = 'bg-emerald-500 h-full transition-all duration-300';
        tip.innerText = '🎉 Outstanding! Resume is fully ATS-optimized and complete.';
      } else if (score >= 60) {
        bar.className = 'bg-blue-500 h-full transition-all duration-300';
        tip.innerText = '👍 Good progress! Add more experience or projects to hit 90%+.';
      } else {
        bar.className = 'bg-amber-500 h-full transition-all duration-300';
        tip.innerText = '💡 Fill out contact info, summary, and skills to boost your score.';
      }
    }

    function loadPreset(key) {
      const p = presets[key];
      if (!p) return;

      document.getElementById('fName').value = p.name;
      document.getElementById('fRole').value = p.role;
      document.getElementById('fContact').value = p.contact;
      document.getElementById('fSummary').value = p.summary;
      document.getElementById('fSkills').value = p.skills;
      document.getElementById('fCerts').value = p.certs || '';
      document.getElementById('fEdu').value = p.edu;

      document.getElementById('expContainer').innerHTML = '';
      document.getElementById('projectsContainer').innerHTML = '';
      expList = [];
      projectList = [];

      p.exp.forEach(item => addExpItem(item));
      p.projects.forEach(item => addProjectItem(item));

      handleFormChange();
    }

    function collectFullState() {
      return {
        name: document.getElementById('fName').value,
        role: document.getElementById('fRole').value,
        contact: document.getElementById('fContact').value,
        summary: document.getElementById('fSummary').value,
        skills: document.getElementById('fSkills').value,
        certs: document.getElementById('fCerts').value,
        edu: document.getElementById('fEdu').value,
        expData: expList.map(id => ({
          company: document.getElementById(`exp-comp-${id}`)?.value || '',
          role: document.getElementById(`exp-role-${id}`)?.value || '',
          dates: document.getElementById(`exp-dates-${id}`)?.value || '',
          bullets: document.getElementById(`exp-bullets-${id}`)?.value || ''
        })),
        projectData: projectList.map(id => ({
          name: document.getElementById(`proj-name-${id}`)?.value || '',
          tech: document.getElementById(`proj-tech-${id}`)?.value || '',
          link: document.getElementById(`proj-link-${id}`)?.value || '',
          bullets: document.getElementById(`proj-bullets-${id}`)?.value || ''
        }))
      };
    }

    function saveToLocalStorage() {
      localStorage.setItem('resume_builder_state', JSON.stringify(collectFullState()));
    }

    function restoreState(state) {
      if (!state) return;
      document.getElementById('fName').value = state.name || '';
      document.getElementById('fRole').value = state.role || '';
      document.getElementById('fContact').value = state.contact || '';
      document.getElementById('fSummary').value = state.summary || '';
      document.getElementById('fSkills').value = state.skills || '';
      document.getElementById('fCerts').value = state.certs || '';
      document.getElementById('fEdu').value = state.edu || '';

      document.getElementById('expContainer').innerHTML = '';
      document.getElementById('projectsContainer').innerHTML = '';
      expList = [];
      projectList = [];

      if (state.expData) state.expData.forEach(item => addExpItem(item));
      if (state.projectData) state.projectData.forEach(item => addProjectItem(item));

      updatePreview();
    }

    function exportJSON() {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(collectFullState(), null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `${(document.getElementById('fName').value || 'Resume')}_Data.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    }

    function importJSON(event) {
      const fileReader = new FileReader();
      fileReader.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target.result);
          restoreState(parsed);
        } catch (err) {
          alert('Invalid JSON file format.');
        }
      };
      if (event.target.files[0]) fileReader.readAsText(event.target.files[0]);
    }

    function downloadPDF() {
      const element = document.getElementById('resumeSheet');
      const name = document.getElementById('fName').value.trim() || 'Resume';

      const opt = {
        margin:       0.3,
        filename:     `${name.replace(/\s+/g, '_')}_Resume.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
      };

      if (window.html2pdf) {
        html2pdf().set(opt).from(element).save();
      } else {
        window.print();
         }
    }

    window.addEventListener('DOMContentLoaded', () => {
      const saved = localStorage.getItem('resume_builder_state');
      if (saved) {
        restoreState(JSON.parse(saved));
      } else {
        loadPreset('cseStudent');
      }
    });
