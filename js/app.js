// Claude Desktop config snippets for MCP-compatible tools
const MCP_CONFIGS = {
  'MCP Filesystem': {
    key: 'filesystem',
    config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-filesystem', '/path/to/allowed/dir'] }
  },
  'MCP Fetch': {
    key: 'fetch',
    config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-fetch'] }
  },
  'MCP Memory': {
    key: 'memory',
    config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-memory'] }
  },
  'MCP Git': {
    key: 'git',
    config: { command: 'uvx', args: ['mcp-server-git', '--repository', '/path/to/repo'] }
  },
  'GitHub MCP': {
    key: 'github',
    config: { command: 'npx', args: ['-y', '@github/github-mcp-server'], env: { GITHUB_PERSONAL_ACCESS_TOKEN: '<your-token>' } }
  },
  'Playwright MCP': {
    key: 'playwright',
    config: { command: 'npx', args: ['@playwright/mcp@latest'] }
  }
};

// Install commands for non-MCP tools
const INSTALL_CMDS = {
  'LangChain':  ['pip install langchain', 'npm install langchain'],
  'LlamaIndex': ['pip install llama-index', 'npm install llamaindex'],
  'CrewAI':     ['pip install crewai'],
  'Langfuse':   ['pip install langfuse', 'npm install langfuse'],
  'Helicone':   ['pip install helicone', 'npm install helicone'],
  'Tavily':     ['pip install tavily-python', 'npm install @tavily/core'],
  'Pinecone':   ['pip install pinecone-client', 'npm install @pinecone-database/pinecone'],
  'Qdrant':     ['pip install qdrant-client', 'npm install @qdrant/js-client-rest'],
  'E2B':        ['pip install e2b', 'npm install e2b'],
  'Firecrawl':  ['pip install firecrawl-py', 'npm install @mendable/firecrawl-js'],
  'Composio':   ['pip install composio-core', 'npm install composio-core']
};

const PRICING_CLASS = { 'Free': 'free', 'Freemium': 'freemium', 'Paid': 'paid', 'Custom/Enterprise': 'paid' };

// Inline SVG icons
const IC = {
  github: `<svg viewBox="0 0 16 16" fill="currentColor" width="15" height="15" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>`,
  docs:   `<svg viewBox="0 0 16 16" fill="currentColor" width="15" height="15" aria-hidden="true"><path d="M4 1h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H4zm1 3h6v1H5V5zm0 2h6v1H5V7zm0 2h4v1H5V9z"/></svg>`,
  chev:   `<svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14" aria-hidden="true"><path d="M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z"/></svg>`,
  copy:   `<svg viewBox="0 0 16 16" fill="currentColor" width="13" height="13" aria-hidden="true"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 010 1.5h-1.5a.25.25 0 00-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 00.25-.25v-1.5a.75.75 0 011.5 0v1.5A1.75 1.75 0 019.25 16h-7.5A1.75 1.75 0 010 14.25z"/><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0114.25 11h-7.5A1.75 1.75 0 015 9.25zm1.75-.25a.25.25 0 00-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 00.25-.25v-7.5a.25.25 0 00-.25-.25z"/></svg>`,
  check:  `<svg viewBox="0 0 16 16" fill="currentColor" width="13" height="13" aria-hidden="true"><path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z"/></svg>`,
  ext:    `<svg viewBox="0 0 16 16" fill="currentColor" width="11" height="11" aria-hidden="true"><path d="M3.75 2h3.5a.75.75 0 010 1.5h-3.5a.25.25 0 00-.25.25v8.5c0 .138.112.25.25.25h8.5a.25.25 0 00.25-.25v-3.5a.75.75 0 011.5 0v3.5A1.75 1.75 0 0112.25 14h-8.5A1.75 1.75 0 012 12.25v-8.5C2 2.784 2.784 2 3.75 2zm6.854-1h4.146a.25.25 0 01.25.25v4.146a.25.25 0 01-.427.177L13.03 4.03 9.28 7.78a.75.75 0 01-1.06-1.06l3.75-3.75-1.543-1.543A.25.25 0 0110.604 1z"/></svg>`,
  spark:  `<svg viewBox="0 0 16 16" fill="currentColor" width="12" height="12" aria-hidden="true"><path d="M8 0l1.5 6.5L16 8l-6.5 1.5L8 16l-1.5-6.5L0 8l6.5-1.5L8 0z"/></svg>`
};

let tools = [];
let state = { search: '', category: 'all', mcpOnly: false, freeOnly: false };

async function init() {
  try {
    // Use inline script data when available (works from file://), else fetch
    const data = window.SVALE_TOOLS || await fetch('data/tools.json').then(r => r.json());
    tools = data.tools || [];

    if (data.updated) {
      document.getElementById('updateMeta').textContent = `Updated ${data.updated}`;
    }

    buildCategoryPills();
    setupListeners();
    render();
  } catch (err) {
    document.getElementById('toolList').innerHTML = '<div class="empty-state">Failed to load tools data.</div>';
    console.error(err);
  }
}

function buildCategoryPills() {
  const counts = tools.reduce((acc, t) => { acc[t.category] = (acc[t.category] || 0) + 1; return acc; }, {});
  const cats = Object.keys(counts).sort();
  const container = document.getElementById('categoryPills');

  const all = el('button', { class: 'cat-pill active', 'data-cat': 'all' });
  all.textContent = 'All';
  all.addEventListener('click', () => setCat('all', all, container));
  container.appendChild(all);

  cats.forEach(cat => {
    const btn = el('button', { class: 'cat-pill', 'data-cat': cat });
    btn.textContent = cat;
    btn.addEventListener('click', () => setCat(cat, btn, container));
    container.appendChild(btn);
  });
}

function setCat(cat, btn, container) {
  state.category = cat;
  container.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  render();
}

function setupListeners() {
  let timer;
  document.getElementById('search').addEventListener('input', e => {
    clearTimeout(timer);
    timer = setTimeout(() => { state.search = e.target.value.trim(); render(); }, 150);
  });
  document.getElementById('mcpOnly').addEventListener('change', e => { state.mcpOnly = e.target.checked; render(); });
  document.getElementById('freeOnly').addEventListener('change', e => { state.freeOnly = e.target.checked; render(); });
}

function filterTools() {
  return tools.filter(t => {
    if (state.search) {
      const q = state.search.toLowerCase();
      if (!t.name.toLowerCase().includes(q) &&
          !t.description.toLowerCase().includes(q) &&
          !t.best_for.toLowerCase().includes(q) &&
          !t.category.toLowerCase().includes(q)) return false;
    }
    if (state.category !== 'all' && t.category !== state.category) return false;
    if (state.mcpOnly && !t.mcp) return false;
    if (state.freeOnly && t.pricing !== 'Free') return false;
    return true;
  });
}

function render() {
  const filtered = filterTools();
  const total = tools.length;
  document.getElementById('resultsCount').textContent =
    filtered.length === total ? `${total} tools` : `${filtered.length} of ${total} tools`;

  const list = document.getElementById('toolList');
  list.innerHTML = '';

  if (filtered.length === 0) {
    list.innerHTML = '<div class="empty-state">No tools match your filters.</div>';
    return;
  }

  const frag = document.createDocumentFragment();
  filtered.forEach(tool => frag.appendChild(buildRow(tool)));
  list.appendChild(frag);
}

function buildRow(tool) {
  const row = el('div', { class: 'tool-row', role: 'listitem' });

  // Header
  const header = el('div', { class: 'tool-row-header', role: 'button', 'aria-expanded': 'false', tabindex: '0' });
  header.addEventListener('click', e => { if (!e.target.closest('a')) toggleRow(row, tool); });
  header.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleRow(row, tool); } });

  const name = el('span', { class: 'tool-name' }); name.textContent = tool.name;
  const cat = el('span', { class: 'cat-tag' }); cat.textContent = tool.category;
  const desc = el('span', { class: 'tool-desc-short' }); desc.textContent = tool.description;

  const badges = el('div', { class: 'row-badges' });
  if (tool.mcp)      badges.appendChild(badge('MCP', 'badge-mcp'));
  if (tool.official) badges.appendChild(badge('Official', 'badge-official'));
  badges.appendChild(badge(tool.pricing, `badge-${PRICING_CLASS[tool.pricing] || 'free'}`));

  const icons = el('div', { class: 'row-icons' });
  if (tool.github_url) icons.appendChild(iconLink(tool.github_url, IC.github, 'GitHub'));
  if (tool.docs_url && tool.docs_url !== tool.github_url) icons.appendChild(iconLink(tool.docs_url, IC.docs, 'Docs'));

  const chev = el('span', { class: 'expand-chevron' }); chev.innerHTML = IC.chev;

  header.append(name, cat, desc, badges, icons, chev);
  row.appendChild(header);

  // Detail wrap (lazily populated on expand)
  const wrap = el('div', { class: 'tool-detail-wrap' });
  const inner = el('div', { class: 'tool-detail-inner' });
  wrap.appendChild(inner);
  row.appendChild(wrap);

  return row;
}

function toggleRow(row, tool) {
  const wrap = row.querySelector('.tool-detail-wrap');
  const isOpen = wrap.classList.contains('open');

  // Close all open rows
  document.querySelectorAll('.tool-row.expanded').forEach(r => {
    r.classList.remove('expanded');
    r.querySelector('.tool-detail-wrap').classList.remove('open');
    r.querySelector('.tool-row-header').setAttribute('aria-expanded', 'false');
  });

  if (!isOpen) {
    row.classList.add('expanded');
    const inner = wrap.querySelector('.tool-detail-inner');
    if (!inner.dataset.built) {
      inner.appendChild(buildDetail(tool));
      inner.dataset.built = '1';
    }
    // rAF ensures transition fires after DOM update
    requestAnimationFrame(() => wrap.classList.add('open'));
    row.querySelector('.tool-row-header').setAttribute('aria-expanded', 'true');
  }
}

function buildDetail(tool) {
  const detail = el('div', { class: 'tool-detail' });

  // ---- Left: plain-English ----
  const left = el('div', { class: 'detail-left' });

  left.appendChild(section('What it does', p(tool.description)));
  left.appendChild(section('Best for', p(tool.best_for)));

  const askPrompt = encodeURIComponent(
    `I want to use ${tool.name} in my AI agent project. Can you explain what it does, how to set it up, and give me a quick practical example?`
  );
  const askBtn = el('a', { class: 'ask-claude-btn', href: `https://claude.ai/new?q=${askPrompt}`, target: '_blank', rel: 'noopener noreferrer' });
  askBtn.innerHTML = `${IC.spark} Ask Claude about this`;
  left.appendChild(askBtn);

  detail.appendChild(left);

  // ---- Right: developer details ----
  const right = el('div', { class: 'detail-right' });

  // Key-value table
  const kvSection = el('div', { class: 'detail-section' });
  const kvLabel = el('div', { class: 'detail-label' }); kvLabel.textContent = 'Details';
  const table = el('table', { class: 'kv-table' });
  table.innerHTML = `
    <tr class="kv-row"><td class="kv-key">MCP compatible</td><td class="kv-val ${tool.mcp ? 'yes' : 'no'}">${tool.mcp ? 'Yes' : 'No'}</td></tr>
    <tr class="kv-row"><td class="kv-key">API available</td><td class="kv-val ${tool.api ? 'yes' : 'no'}">${tool.api ? 'Yes' : 'No'}</td></tr>
    <tr class="kv-row"><td class="kv-key">LLM agnostic</td><td class="kv-val ${tool.llm_agnostic ? 'yes' : 'no'}">${tool.llm_agnostic ? 'Yes' : 'No'}</td></tr>
    <tr class="kv-row"><td class="kv-key">Pricing</td><td class="kv-val">${esc(tool.pricing)}</td></tr>
  `;
  kvSection.append(kvLabel, table);
  right.appendChild(kvSection);

  // MCP config or install commands
  const mcpConf = MCP_CONFIGS[tool.name];
  const installCmds = INSTALL_CMDS[tool.name];

  if (mcpConf) {
    const confObj = { mcpServers: { [mcpConf.key]: mcpConf.config } };
    const installSection = el('div', { class: 'detail-section' });
    const lbl = el('div', { class: 'detail-label' }); lbl.textContent = 'Claude Desktop config';
    installSection.appendChild(lbl);
    installSection.appendChild(codeBlock(JSON.stringify(confObj, null, 2)));
    right.appendChild(installSection);
  } else if (installCmds) {
    const installSection = el('div', { class: 'detail-section' });
    const lbl = el('div', { class: 'detail-label' }); lbl.textContent = 'Install';
    installSection.appendChild(lbl);
    installCmds.forEach(cmd => installSection.appendChild(codeBlock(cmd)));
    right.appendChild(installSection);
  }

  // Links
  const linksSection = el('div', { class: 'detail-section' });
  const linksLbl = el('div', { class: 'detail-label' }); linksLbl.textContent = 'Links';
  const linksRow = el('div', { class: 'detail-links' });

  if (tool.website && tool.website !== tool.github_url) {
    linksRow.appendChild(detailLink(tool.website, `${IC.ext} Website`));
  }
  if (tool.github_url) linksRow.appendChild(detailLink(tool.github_url, `${IC.github} GitHub`));
  if (tool.docs_url)   linksRow.appendChild(detailLink(tool.docs_url, `${IC.docs} Docs`));

  linksSection.append(linksLbl, linksRow);
  right.appendChild(linksSection);

  detail.appendChild(right);
  return detail;
}

// ---- Helpers ----

function el(tag, attrs = {}) {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  return e;
}

function p(text) {
  const elem = el('p', { class: 'detail-text' });
  elem.textContent = text;
  return elem;
}

function section(label, ...children) {
  const s = el('div', { class: 'detail-section' });
  const lbl = el('div', { class: 'detail-label' }); lbl.textContent = label;
  s.appendChild(lbl);
  children.forEach(c => s.appendChild(c));
  return s;
}

function badge(text, cls) {
  const b = el('span', { class: `badge ${cls}` });
  b.textContent = text;
  return b;
}

function iconLink(href, iconHtml, title) {
  const a = el('a', { class: 'icon-link', href, target: '_blank', rel: 'noopener noreferrer', title });
  a.innerHTML = iconHtml;
  return a;
}

function detailLink(href, innerHtml) {
  const a = el('a', { class: 'detail-link', href, target: '_blank', rel: 'noopener noreferrer' });
  a.innerHTML = innerHtml;
  return a;
}

function codeBlock(code) {
  const wrap = el('div', { class: 'install-block' });
  const pre = el('pre', { class: 'install-code' });
  pre.textContent = code;

  const btn = el('button', { class: 'copy-btn', title: 'Copy to clipboard', type: 'button' });
  btn.innerHTML = IC.copy;
  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(code).then(() => {
      btn.innerHTML = IC.check;
      btn.classList.add('copied');
      setTimeout(() => { btn.innerHTML = IC.copy; btn.classList.remove('copied'); }, 1500);
    }).catch(() => {});
  });

  wrap.append(pre, btn);
  return wrap;
}

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

document.addEventListener('DOMContentLoaded', init);
