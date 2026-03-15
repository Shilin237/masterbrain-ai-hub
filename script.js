/* ─── NEURAL CANVAS ANIMATION ───────────────────────────────────────────────── */
(function initCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let nodes = [];
  let W, H;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const NODE_COUNT = 60;
  for (let i = 0; i < NODE_COUNT; i++) {
    nodes.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Update positions
    nodes.forEach(n => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });

    // Draw connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          const alpha = (1 - dist / 140) * 0.4;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 212, 255, 0.6)';
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ─── NAV SCROLL ─────────────────────────────────────────────────────────────── */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  if (window.scrollY > 50) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

/* ─── TABS ───────────────────────────────────────────────────────────────────── */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + tab).classList.add('active');
  });
});

/* ─── NOTION SIDEBAR ─────────────────────────────────────────────────────────── */
const notionPages = {
  dashboard: {
    emoji: '📊',
    title: 'Dashboard — Your Command Center',
    html: `
      <div class="notion-callout">💡 <strong>Update this weekly.</strong> Your learning velocity depends on honest self-assessment.</div>
      <div class="notion-progress-section">
        <div class="notion-progress-item">
          <div class="np-label">Month 1: AI Foundations</div>
          <div class="np-bar-track"><div class="np-bar" style="width:75%"></div></div>
          <span class="np-pct">75%</span>
        </div>
        <div class="notion-progress-item">
          <div class="np-label">Month 2: Semantic Kernel</div>
          <div class="np-bar-track"><div class="np-bar" style="width:30%"></div></div>
          <span class="np-pct">30%</span>
        </div>
        <div class="notion-progress-item">
          <div class="np-label">Month 3: RAG</div>
          <div class="np-bar-track"><div class="np-bar" style="width:0%"></div></div>
          <span class="np-pct">0%</span>
        </div>
      </div>
      <div class="notion-props">
        <div class="np-row"><span class="np-key">🎯 Current Focus</span><span class="np-val">Semantic Kernel Planners</span></div>
        <div class="np-row"><span class="np-key">📅 Next Milestone</span><span class="np-val">Ship RAG chatbot by end of Month 3</span></div>
        <div class="np-row"><span class="np-key">⏰ Study Hours/Week</span><span class="np-val">10–12 hrs</span></div>
        <div class="np-row"><span class="np-key">🏆 Last Win</span><span class="np-val">Built AI code reviewer CLI</span></div>
      </div>`
  },
  roadmap: {
    emoji: '🗺️',
    title: 'My Roadmap',
    html: `
      <div class="notion-callout">📌 <strong>6-month plan.</strong> Each phase builds on the previous. Don't skip ahead.</div>
      <div class="notion-props">
        <div class="np-row"><span class="np-key">Phase 1 (Month 1)</span><span class="np-val">✅ AI Foundations & Prompt Engineering</span></div>
        <div class="np-row"><span class="np-key">Phase 2 (Month 2)</span><span class="np-val">🔄 Semantic Kernel Mastery</span></div>
        <div class="np-row"><span class="np-key">Phase 3 (Month 3)</span><span class="np-val">⏳ RAG Systems</span></div>
        <div class="np-row"><span class="np-key">Phase 4 (Month 4)</span><span class="np-val">⏳ AI Agents</span></div>
        <div class="np-row"><span class="np-key">Phase 5 (Month 5)</span><span class="np-val">⏳ Azure AI Platform</span></div>
        <div class="np-row"><span class="np-key">Phase 6 (Month 6)</span><span class="np-val">⏳ Ship AI Product</span></div>
      </div>
      <br/>
      <div class="notion-callout">🗒️ <strong>Add a Notion database</strong> with columns: Phase, Topic, Status, Resources, Project, Notes</div>`
  },
  concepts: {
    emoji: '🧠',
    title: 'AI Concepts Database',
    html: `
      <div class="notion-callout">📐 <strong>Every concept you learn goes here.</strong> Rate mastery 1–5. Add a code example when possible.</div>
      <div class="notion-props">
        <div class="np-row"><span class="np-key">Tokenization</span><span class="np-val">⭐⭐⭐⭐⭐ — Text→numbers. GPT uses BPE, Claude uses similar.</span></div>
        <div class="np-row"><span class="np-key">Embeddings</span><span class="np-val">⭐⭐⭐⭐☆ — Semantic similarity as vectors.</span></div>
        <div class="np-row"><span class="np-key">Attention Mechanism</span><span class="np-val">⭐⭐⭐☆☆ — How transformers find relationships.</span></div>
        <div class="np-row"><span class="np-key">RAG Pipeline</span><span class="np-val">⭐⭐☆☆☆ — Currently learning.</span></div>
        <div class="np-row"><span class="np-key">Tool/Function Calling</span><span class="np-val">⭐⭐☆☆☆ — LLM calls your C# methods.</span></div>
      </div>
      <br/>
      <div class="notion-callout">💡 <strong>Database properties to add:</strong> Name, Mastery (1-5 select), Category (tag), Summary, Code Snippet, Date Learned, Resources</div>`
  },
  projects: {
    emoji: '🔨',
    title: 'Projects — Build Portfolio',
    html: `
      <div class="notion-callout">🎯 <strong>One project per month minimum.</strong> These are your portfolio pieces — make them real.</div>
      <div class="notion-props">
        <div class="np-row"><span class="np-key">AI Code Reviewer CLI</span><span class="np-val">✅ Shipped | C# + Azure OpenAI | GitHub: link</span></div>
        <div class="np-row"><span class="np-key">Personal AI Assistant</span><span class="np-val">🔄 In progress | Semantic Kernel + Memory</span></div>
        <div class="np-row"><span class="np-key">Company KB Chatbot</span><span class="np-val">⏳ Month 3 | RAG + Qdrant + ASP.NET</span></div>
        <div class="np-row"><span class="np-key">Multi-Agent Researcher</span><span class="np-val">⏳ Month 4 | AutoGen + Semantic Kernel</span></div>
        <div class="np-row"><span class="np-key">AI SaaS Product</span><span class="np-val">⏳ Month 6 | Full stack, live, deployed</span></div>
      </div>
      <br/>
      <div class="notion-callout">📝 <strong>Database properties:</strong> Name, Status, Tech Stack (tags), GitHub URL, Live URL, Key Learnings, Month</div>`
  },
  resources: {
    emoji: '📚',
    title: 'Curated Resources',
    html: `
      <div class="notion-callout">📌 <strong>Only add resources you've actually used.</strong> Quality over quantity.</div>
      <div class="notion-props">
        <div class="np-row"><span class="np-key">📖 Docs</span><span class="np-val">Microsoft Semantic Kernel Docs — learn.microsoft.com/semantic-kernel</span></div>
        <div class="np-row"><span class="np-key">📖 Docs</span><span class="np-val">Azure OpenAI Service Docs — learn.microsoft.com/azure/ai-services</span></div>
        <div class="np-row"><span class="np-key">🎓 Cert</span><span class="np-val">AI-900: Azure AI Fundamentals — Free, 2-day prep</span></div>
        <div class="np-row"><span class="np-key">🎓 Cert</span><span class="np-val">AI-102: Azure AI Engineer — Career-level cert</span></div>
        <div class="np-row"><span class="np-key">🔬 Practice</span><span class="np-val">SK Samples GitHub Repo — 100+ .NET examples</span></div>
        <div class="np-row"><span class="np-key">📺 Video</span><span class="np-val">.NET AI Community Standups — YouTube, weekly</span></div>
      </div>`
  },
  snippets: {
    emoji: '💾',
    title: 'Code Snippets Library',
    html: `
      <div class="notion-callout">⚡ <strong>Save every useful snippet.</strong> You'll reuse these across every project.</div>
      <div class="notion-props">
        <div class="np-row"><span class="np-key">SK Kernel Setup</span><span class="np-val">DI registration for chat + embeddings + vector store</span></div>
        <div class="np-row"><span class="np-key">Streaming Chat</span><span class="np-val">Real-time SSE streaming response in ASP.NET</span></div>
        <div class="np-row"><span class="np-key">RAG Ingest</span><span class="np-val">Chunking + embedding + upsert to Qdrant</span></div>
        <div class="np-row"><span class="np-key">JSON Mode</span><span class="np-val">Structured output with schema validation</span></div>
        <div class="np-row"><span class="np-key">Agent Loop</span><span class="np-val">Auto function calling with SK ChatCompletionAgent</span></div>
        <div class="np-row"><span class="np-key">Semantic Cache</span><span class="np-val">Cache LLM responses by embedding similarity</span></div>
      </div>
      <br/>
      <div class="notion-callout">💡 <strong>Database properties:</strong> Name, Language, Category, Code (code block), Use Case, Date Added</div>`
  },
  interviews: {
    emoji: '🎯',
    title: 'Interview Prep',
    html: `
      <div class="notion-callout">🎤 <strong>Be ready to answer these.</strong> Practice explaining concepts out loud, not just in your head.</div>
      <div class="notion-props">
        <div class="np-row"><span class="np-key">Q: What is RAG?</span><span class="np-val">A: Retrieval + Generation. Make LLM answer from your data via vector search.</span></div>
        <div class="np-row"><span class="np-key">Q: SK vs LangChain?</span><span class="np-val">A: SK is Microsoft-native, .NET-first, enterprise-ready. Better Azure integration.</span></div>
        <div class="np-row"><span class="np-key">Q: Token limit handling?</span><span class="np-val">A: Chunking, summarization, sliding window, hierarchical summarization.</span></div>
        <div class="np-row"><span class="np-key">Q: AI safety in prod?</span><span class="np-val">A: Input validation, output filtering, rate limiting, hallucination detection, content safety.</span></div>
        <div class="np-row"><span class="np-key">Q: Vector DB choice?</span><span class="np-val">A: Qdrant (OSS, fast), Azure AI Search (enterprise, hybrid), Pinecone (managed).</span></div>
      </div>`
  },
  weekly: {
    emoji: '📅',
    title: 'Weekly Review Template',
    html: `
      <div class="notion-callout">📋 <strong>Do this every Sunday. 15 minutes.</strong> Consistency compounds dramatically over 6 months.</div>
      <div class="notion-props">
        <div class="np-row"><span class="np-key">✅ What I learned</span><span class="np-val">List 3–5 specific concepts or techniques mastered</span></div>
        <div class="np-row"><span class="np-key">🔨 What I built</span><span class="np-val">Even small things count — snippets, mini-demos, experiments</span></div>
        <div class="np-row"><span class="np-key">😤 What was hard</span><span class="np-val">Where did you get stuck? This is where learning happens.</span></div>
        <div class="np-row"><span class="np-key">🎯 Next week focus</span><span class="np-val">One specific topic or feature to complete</span></div>
        <div class="np-row"><span class="np-key">⏰ Hours studied</span><span class="np-val">Track to see your actual vs planned effort</span></div>
        <div class="np-row"><span class="np-key">📈 Momentum</span><span class="np-val">Rate this week 1–10. Below 6? Adjust your approach.</span></div>
      </div>
      <br/>
      <div class="notion-callout">💡 <strong>Create a "Weekly Reviews" database.</strong> One entry per week. Use date as title (e.g., "2026-W12"). Filter by month to see progress patterns.</div>`
  }
};

function showNotionContent(key) {
  const page = notionPages[key];
  if (!page) return;

  // Update sidebar active state
  document.querySelectorAll('.notion-page:not(.root-page)').forEach(p => p.classList.remove('active-page'));
  event.target.classList.add('active-page');

  // Update content
  const contentEl = document.getElementById('notionContent');
  contentEl.innerHTML = `
    <div class="nc-header">
      <span class="nc-emoji">${page.emoji}</span>
      <h3>${page.title}</h3>
    </div>
    <div class="nc-body">${page.html}</div>
  `;
}

/* ─── INTERSECTION OBSERVER (Animate on scroll) ──────────────────────────────── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reality-card, .phase-card, .resource-card, .stack-layer').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

/* ─── SMOOTH ACTIVE NAV LINK ─────────────────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--cyan)' : 'var(--text-muted)';
  });
});
