/*
 * DataInsideLab — India Data & AI Job Market Dashboard Logic
 * Pure vanilla JS, zero external libraries, XSS-escaped rendering.
 * Copyright-safe build: zero mirrored third-party job listing tables.
 */

(function () {
  const {
    SNAPSHOT_META,
    CITIES,
    ROLES,
    SKILL_PREMIUMS,
    ARCHETYPE_PROFILES,
    EMPLOYERS,
    getPortalLinks
  } = window.DM_DATA;

  const CITY_MAP = Object.fromEntries(CITIES.map(c => [c.id, c]));
  const ROLE_MAP = Object.fromEntries(ROLES.map(r => [r.id, r]));

  const CAT_COLORS = {
    Core: '#0f766e',
    'Cloud/Infra': '#2563eb',
    'Data/BI': '#c77a1b',
    'ML/GenAI': '#7c3aed',
    Process: '#0891b2'
  };

  const WINDOW_LABELS = {
    '7': 'Last 7 Days (Weekly)',
    '15': 'Last 15 Days (Bi-Weekly)',
    '30': 'Last 30 Days',
    all: 'All Active Listings'
  };

  // ================= STATE =================
  const params = new URLSearchParams(window.location.search);
  const state = {
    tab: ['overview', 'skills', 'experience', 'salary', 'companies', 'apply'].includes(params.get('tab'))
      ? params.get('tab')
      : 'overview',
    role: params.get('role') && ROLE_MAP[params.get('role')] ? params.get('role') : 'all',
    city: params.get('city') && CITY_MAP[params.get('city')] ? params.get('city') : 'all',
    dateWindow: ['7', '15', '30', 'all'].includes(params.get('days')) ? params.get('days') : '7',
    skillRole: 'Data Engineer',
    skillCat: 'all',
    calcCityA: 'Hyderabad',
    calcCityB: 'Bengaluru',
    calcHousing: '1out',
    compType: 'all',
    compSortKey: 'compSort',
    compSortDir: -1
  };
  if (state.role !== 'all') state.skillRole = state.role;

  // ================= HELPERS =================
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtINR(n) {
    return '₹' + Math.round(n).toLocaleString('en-IN');
  }

  function activeRoleObj() {
    return state.role === 'all' ? ROLE_MAP['Data Engineer'] : ROLE_MAP[state.role];
  }

  function syncUrl() {
    const p = new URLSearchParams();
    if (state.tab !== 'overview') p.set('tab', state.tab);
    if (state.role !== 'all') p.set('role', state.role);
    if (state.city !== 'all') p.set('city', state.city);
    if (state.dateWindow !== '7') p.set('days', state.dateWindow);
    const q = p.toString();
    const next = window.location.pathname + (q ? '?' + q : '');
    try { window.history.replaceState(null, '', next); } catch (_) {}
  }

  function filteredEmployers() {
    return EMPLOYERS.filter(e =>
      (state.city === 'all' || e.cities.includes(state.city)) &&
      (state.role === 'all' || e.roles.includes(ROLE_MAP[state.role].code))
    );
  }

  // ================= TOOLTIP =================
  const tip = document.getElementById('dm-tooltip');
  window.dmShowTip = function (evt, html) {
    if (!tip) return;
    tip.innerHTML = html;
    tip.classList.add('visible');
    const pad = 12;
    const w = tip.offsetWidth || 220;
    const h = tip.offsetHeight || 64;
    let x = evt.clientX + pad;
    let y = evt.clientY + pad;
    if (x + w > window.innerWidth - 10) x = Math.max(10, evt.clientX - w - pad);
    if (y + h > window.innerHeight - 10) y = Math.max(10, evt.clientY - h - pad);
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  };
  window.dmHideTip = function () {
    if (tip) tip.classList.remove('visible');
  };

  function tipAttr(text) {
    const safe = String(text).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    return `onmousemove="dmShowTip(event, '${esc(safe)}')" onmouseleave="dmHideTip()"`;
  }

  // ================= GLOBAL CONTROLS =================
  function buildGlobalFilters() {
    const roleHost = document.getElementById('dm-role-chips');
    const cityHost = document.getElementById('dm-city-chips');

    roleHost.innerHTML = [
      `<button type="button" class="dm-chip" data-role="all">All 6 Roles</button>`,
      ...ROLES.map(r => `<button type="button" class="dm-chip" data-role="${esc(r.id)}"><span class="dm-dot" style="background:${r.color}"></span>${esc(r.id)}</button>`)
    ].join('');

    cityHost.innerHTML = [
      `<button type="button" class="dm-chip" data-city="all">All 6 Cities</button>`,
      ...CITIES.map(c => `<button type="button" class="dm-chip" data-city="${esc(c.id)}"><span class="dm-dot" style="background:${c.color}"></span>${esc(c.id)}</button>`)
    ].join('');

    roleHost.querySelectorAll('.dm-chip').forEach(btn => {
      btn.addEventListener('click', () => setGlobalRole(btn.dataset.role));
    });
    cityHost.querySelectorAll('.dm-chip').forEach(btn => {
      btn.addEventListener('click', () => setGlobalCity(btn.dataset.city));
    });

    document.querySelectorAll('.dm-window-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.dateWindow = btn.dataset.days;
        updateGlobalChipUI();
        syncUrl();
        renderActiveTab();
      });
    });

    const tog = document.getElementById('dm-filter-toggle');
    const box = document.getElementById('dm-global-filters');
    if (tog && box) {
      tog.addEventListener('click', () => {
        const collapsed = box.classList.toggle('mobile-collapsed');
        tog.setAttribute('aria-expanded', String(!collapsed));
      });
    }
  }

  function updateGlobalChipUI() {
    document.querySelectorAll('#dm-role-chips .dm-chip').forEach(b => {
      b.classList.toggle('active', b.dataset.role === state.role);
    });
    document.querySelectorAll('#dm-city-chips .dm-chip').forEach(b => {
      b.classList.toggle('active', b.dataset.city === state.city);
    });
    document.querySelectorAll('.dm-window-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.days === state.dateWindow);
    });
    const togLabel = document.getElementById('dm-filter-toggle-label');
    if (togLabel) {
      const rTxt = state.role === 'all' ? 'All Roles' : state.role;
      const cTxt = state.city === 'all' ? 'All Cities' : state.city;
      const wTxt = state.dateWindow === 'all' ? 'All Dates' : `${state.dateWindow}d`;
      togLabel.textContent = `Filters: ${rTxt} · ${cTxt} · ${wTxt}`;
    }
  }

  function updateTabCounts() {
    const compCount = filteredEmployers().filter(e => state.compType === 'all' || e.type === state.compType).length;
    const cEl = document.getElementById('dm-tab-comp-count');
    if (cEl) cEl.textContent = compCount;
  }

  function setGlobalRole(roleId) {
    state.role = roleId;
    if (roleId !== 'all') state.skillRole = roleId;
    updateGlobalChipUI();
    updateTabCounts();
    syncUrl();
    renderActiveTab();
  }

  function setGlobalCity(cityId) {
    state.city = cityId;
    updateGlobalChipUI();
    updateTabCounts();
    syncUrl();
    renderActiveTab();
  }

  window.dmSwitchTab = function (name) {
    state.tab = name;
    document.querySelectorAll('.dm-panel').forEach(el => el.classList.toggle('active', el.id === 'dm-panel-' + name));
    document.querySelectorAll('.dm-tab').forEach(b => {
      const active = b.dataset.tab === name;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    syncUrl();
    renderActiveTab();
  };

  function renderActiveTab() {
    if (state.tab === 'overview') renderOverview();
    else if (state.tab === 'skills') renderSkills();
    else if (state.tab === 'experience') renderExperience();
    else if (state.tab === 'salary') renderSalary();
    else if (state.tab === 'companies') renderCompanies();
    else if (state.tab === 'apply') renderApplyHubTab();
  }

  // ================= TAB 1: OVERVIEW =================
  function renderOverview() {
    const r = activeRoleObj();
    const isAllRoles = state.role === 'all';
    const isAllCities = state.city === 'all';

    // 1. KPI strip
    const kpi1 = document.getElementById('dm-kpi-share');
    const kpi1s = document.getElementById('dm-kpi-share-sub');
    const kpi1src = document.getElementById('dm-kpi-share-src');
    if (isAllRoles) {
      kpi1.innerHTML = `~25.9% <span class="dm-unit">of tech jobs</span>`;
      kpi1s.textContent = 'DA 13.5% · DE 8.0% · DS 4.4%';
      kpi1src.textContent = 'PrepNPlaced 2026 live tech corpus';
    } else {
      kpi1.textContent = r.corpusShareLabel;
      kpi1s.textContent = r.naukriVolume;
      kpi1src.textContent = r.corpusNote;
    }

    const totalHubPostings = CITIES.reduce((s, c) => s + c.prepNPlacedPostings, 0);
    const kpi2 = document.getElementById('dm-kpi-vol');
    const kpi2s = document.getElementById('dm-kpi-vol-sub');
    if (isAllCities) {
      kpi2.innerHTML = `${totalHubPostings.toLocaleString('en-IN')} <span class="dm-unit">tech posts</span>`;
      kpi2s.textContent = 'Across 6 hubs (BLR holds 45.6%)';
    } else {
      const cObj = CITY_MAP[state.city];
      const pct = ((cObj.prepNPlacedPostings / totalHubPostings) * 100).toFixed(1);
      kpi2.innerHTML = `${cObj.prepNPlacedPostings.toLocaleString('en-IN')} <span class="dm-unit">tech posts</span>`;
      kpi2s.textContent = `${cObj.id}: ${pct}% of 6-hub PrepNPlaced total`;
    }

    const kpi3 = document.getElementById('dm-kpi-med');
    const kpi3s = document.getElementById('dm-kpi-med-sub');
    if (isAllCities && isAllRoles) {
      kpi3.textContent = '₹9L – ₹25L';
      kpi3s.textContent = 'National medians: DA ₹9L · DE ₹21.1L · AI ₹18–25L';
    } else if (!isAllCities && !isAllRoles) {
      const cr = r.cityRanges[state.city];
      kpi3.textContent = `~₹${cr.midMid} LPA`;
      kpi3s.textContent = `${state.city} · Gen ${cr.general} | Top ${cr.high}`;
    } else if (!isAllRoles) {
      kpi3.textContent = r.medianLabel;
      kpi3s.textContent = r.medianSub;
    } else {
      const cObj = CITY_MAP[state.city];
      kpi3.textContent = `${fmtINR(cObj.rent1Out)} / mo`;
      kpi3s.textContent = `${cObj.id} 1 BHK Outside Centre · PT ${cObj.ptMonthly ? '₹' + cObj.ptMonthly + '/mo' : '₹0'}`;
    }
    const kpi3Label = document.getElementById('dm-kpi-med-label');
    if (kpi3Label) {
      kpi3Label.textContent = (!isAllCities && isAllRoles)
        ? '1 BHK Rent (Outside Centre)'
        : 'Mid-Level Salary Benchmark';
    }

    const matchEmp = filteredEmployers().length;
    document.getElementById('dm-kpi-emp-count').textContent = matchEmp;
    document.getElementById('dm-kpi-emp-sub').textContent = `${isAllRoles ? 'All 6 roles' : state.role} · ${isAllCities ? 'All 6 cities' : state.city}`;

    // 2. 6-City Hiring Volume Bar Chart
    const sortedCities = [...CITIES].sort((a, b) => b.prepNPlacedPostings - a.prepNPlacedPostings);
    const maxVol = sortedCities[0].prepNPlacedPostings;
    document.getElementById('dm-ov-city-vol').innerHTML = `
      <div class="dm-bar-list">
        ${sortedCities.map(c => {
          const pct = (c.prepNPlacedPostings / maxVol) * 100;
          const dim = state.city !== 'all' && state.city !== c.id ? 0.28 : 1;
          const t = `<strong>${c.id} (${c.state})</strong><br/>PrepNPlaced 2026 tech postings: <strong>${c.prepNPlacedPostings.toLocaleString('en-IN')}</strong><br/>${c.hubTag}<br/>Corridors: ${c.corridors}`;
          return `
            <div class="dm-bar-row" style="opacity:${dim}; cursor:pointer;" onclick="dmSetCityFromChart('${esc(c.id)}')" ${tipAttr(t)}>
              <span class="dm-bar-name">${esc(c.id)}</span>
              <div class="dm-bar-track"><div class="dm-bar-fill" style="width:${pct.toFixed(1)}%; background:${c.color};"></div></div>
              <span class="dm-bar-val">${c.prepNPlacedPostings.toLocaleString('en-IN')}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;

    // 3. Core Skills Snapshot + Seniority Donut
    const topSkills = r.skills.slice(0, 6);
    document.getElementById('dm-ov-skills-title').textContent = isAllRoles
      ? 'Top Core Skills (Data Engineer Benchmark) & Seniority'
      : `Top Core Skills (${r.id}) & Seniority`;
    document.getElementById('dm-ov-skills').innerHTML = `
      <div class="dm-bar-list">
        ${topSkills.map(s => `
          <div class="dm-bar-row" style="grid-template-columns: 108px minmax(0,1fr) 48px;" ${tipAttr(`<strong>${s.name}</strong> (${s.cat})<br/>${s.pct}% · ${s.note}`)}>
            <span class="dm-bar-name">${esc(s.name)}</span>
            <div class="dm-bar-track"><div class="dm-bar-fill" style="width:${Math.min(100, s.pct).toFixed(1)}%; background:${CAT_COLORS[s.cat] || '#0f766e'};"></div></div>
            <span class="dm-bar-val">${s.pct.toFixed(s.pct % 1 ? 1 : 0)}%</span>
          </div>
        `).join('')}
      </div>
    `;

    const segs = [
      { label: 'Senior (5+ yrs)', pct: 53.1, raw: '51.5–54.7%', color: '#0f766e' },
      { label: 'Mid-Level', pct: 42.9, raw: '~41–45%', color: '#2563eb' },
      { label: 'Junior (0–2 yrs)', pct: 4.0, raw: '3.7–4.3%', color: '#c77a1b' }
    ];
    const rad = 50, cx = 66, cy = 66, circ = 2 * Math.PI * rad;
    let off = 0;
    const arcs = segs.map(s => {
      const dash = (s.pct / 100) * circ;
      const el = `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="${s.color}" stroke-width="18"
        stroke-dasharray="${dash.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"
        style="cursor:pointer" ${tipAttr(`<strong>${s.label}</strong><br/>PrepNPlaced 2026 range: ${s.raw}`)} />`;
      off += dash;
      return el;
    }).join('');
    document.getElementById('dm-ov-donut').innerHTML = `
      <svg viewBox="0 0 132 132" width="128" height="128" role="img" aria-label="India tech seniority distribution donut chart">
        <g transform="rotate(-90 ${cx} ${cy})">${arcs}</g>
        <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="#263231" font-size="14" font-weight="800">~12:1</text>
        <text x="${cx}" y="${cy + 13}" text-anchor="middle" fill="#586663" font-size="11">Sr vs Jr</text>
      </svg>
      <div class="dm-donut-legend">
        ${segs.map(s => `
          <div class="dm-donut-row">
            <span class="dm-legend-item"><span class="dm-swatch" style="background:${s.color}"></span>${esc(s.label)}</span>
            <strong>${s.raw}</strong>
          </div>
        `).join('')}
      </div>
    `;

    // 4. Role Comparison Strip
    document.getElementById('dm-ov-roles-strip').innerHTML = ROLES.map(role => {
      const selected = state.role === role.id;
      const count = EMPLOYERS.filter(e => e.roles.includes(role.code) && (isAllCities || e.cities.includes(state.city))).length;
      return `
        <button type="button" class="dm-city-card ${selected ? 'highlighted' : ''}" style="text-align:left; cursor:pointer; font-family:inherit;" onclick="dmSetRoleFromChart('${esc(role.id)}')">
          <div class="dm-city-card-head">
            <span class="dm-city-title"><span class="dm-swatch" style="background:${role.color}; border-radius:50%;"></span>${esc(role.id)}</span>
            <span class="dm-role-pill" style="background:${role.bgTint}; color:${role.color}; border-color:${role.color}40;">${role.code}</span>
          </div>
          <div class="dm-city-stats">
            <div class="dm-mini-stat"><span>India Median</span><strong>${esc(role.medianLabel)}</strong></div>
            <div class="dm-mini-stat"><span>Official Employers</span><strong>${count} listed</strong></div>
          </div>
          <p class="dm-city-desc">${esc(role.seniorityTilt)}</p>
        </button>
      `;
    }).join('');

    // 5. 6-City Highlight Cards
    document.getElementById('dm-ov-cities-grid').innerHTML = CITIES.map(c => {
      const selected = state.city === c.id;
      const count = EMPLOYERS.filter(e => e.cities.includes(c.id) && (isAllRoles || e.roles.includes(ROLE_MAP[state.role].code))).length;
      const roleCr = activeRoleObj().cityRanges[c.id];
      return `
        <div class="dm-city-card ${selected ? 'highlighted' : ''}">
          <div class="dm-city-card-head">
            <span class="dm-city-title"><span class="dm-swatch" style="background:${c.color}; border-radius:50%;"></span>${esc(c.id)}</span>
            <span class="dm-basis">${esc(c.short)} · ${esc(c.state)}</span>
          </div>
          <div style="font-size:0.74rem; font-weight:700; color:${c.color};">${esc(c.hubTag)}</div>
          <div class="dm-city-stats">
            <div class="dm-mini-stat"><span>Tech Postings</span><strong>${c.prepNPlacedPostings.toLocaleString('en-IN')}</strong></div>
            <div class="dm-mini-stat"><span>1 BHK (Outside)</span><strong>${fmtINR(c.rent1Out)}</strong></div>
            <div class="dm-mini-stat"><span>Prof. Tax</span><strong>${c.ptMonthly ? '₹' + c.ptMonthly + '/mo' : '₹0/mo'}</strong></div>
            <div class="dm-mini-stat"><span>${esc(activeRoleObj().code)} Midpoint</span><strong>~₹${roleCr.midMid}L</strong></div>
          </div>
          <p class="dm-city-desc">${esc(c.summary)}</p>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:auto; padding-top:4px;">
            <span style="font-size:0.72rem; color:var(--muted);">${count} official employers</span>
            <button type="button" class="dm-link-btn" onclick="dmJumpToCityApply('${esc(c.id)}')">Apply on source sites →</button>
          </div>
        </div>
      `;
    }).join('');
  }

  window.dmSetCityFromChart = function (cityId) {
    setGlobalCity(state.city === cityId ? 'all' : cityId);
  };
  window.dmSetRoleFromChart = function (roleId) {
    setGlobalRole(state.role === roleId ? 'all' : roleId);
  };
  window.dmJumpToCityApply = function (cityId) {
    state.city = cityId;
    updateGlobalChipUI();
    updateTabCounts();
    dmSwitchTab('apply');
  };

  // ================= TAB 2: SKILLS & STACK =================
  function renderSkills() {
    if (state.role !== 'all') state.skillRole = state.role;
    const roleObj = ROLE_MAP[state.skillRole] || ROLE_MAP['Data Engineer'];

    const roleBtnHost = document.getElementById('dm-skill-role-btns');
    roleBtnHost.innerHTML = ROLES.map(r =>
      `<button type="button" class="${r.id === state.skillRole ? 'active' : ''}" data-sr="${esc(r.id)}">${esc(r.code)}: ${esc(r.id)}</button>`
    ).join('');
    roleBtnHost.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => {
        state.skillRole = b.dataset.sr;
        renderSkills();
      });
    });

    document.querySelectorAll('.dm-skill-cat-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.cat === state.skillCat);
    });

    let rows = roleObj.skills;
    if (state.skillCat !== 'all') rows = rows.filter(s => s.cat === state.skillCat);

    document.getElementById('dm-skills-title').textContent = `Skill Demand Frequency — ${roleObj.id}`;
    document.getElementById('dm-skills-sub').textContent = roleObj.skillsMeta;

    const chartEl = document.getElementById('dm-chart-skills-main');
    if (!rows.length) {
      chartEl.innerHTML = `<div class="dm-empty">No skills listed under "${esc(state.skillCat)}" for ${esc(roleObj.id)}.</div>`;
    } else {
      const maxPct = Math.max(50, Math.ceil(Math.max(...rows.map(r => r.pct)) / 20) * 20);
      const barH = 26, gap = 10, pTop = 10, pL = 162, pR = 56, plotW = 420;
      const w = pL + plotW + pR;
      const h = pTop + rows.length * (barH + gap) + 28;
      const ticks = [0, 0.25, 0.5, 0.75, 1].map(t => Math.round(t * maxPct));

      const grid = ticks.map(tk => {
        const x = pL + (tk / maxPct) * plotW;
        return `<line x1="${x}" y1="${pTop}" x2="${x}" y2="${h - 24}" stroke="#e2ebe8" stroke-dasharray="3,3" />
                <text x="${x}" y="${h - 6}" text-anchor="middle" fill="#586663" font-size="11">${tk}%</text>`;
      }).join('');

      const bars = rows.map((r, i) => {
        const y = pTop + i * (barH + gap);
        const bw = Math.max(3, (r.pct / maxPct) * plotW);
        const col = CAT_COLORS[r.cat] || '#0f766e';
        const tipHtml = `<strong>${r.name}</strong> (${r.cat})<br/>${r.pct}% · ${r.note}`;
        return `<g style="cursor:pointer" ${tipAttr(tipHtml)}>
          <rect x="0" y="${y - 2}" width="${w}" height="${barH + 4}" fill="transparent" />
          <text x="${pL - 10}" y="${y + 17}" text-anchor="end" fill="#263231" font-size="12" font-weight="600">${esc(r.name)}</text>
          <rect x="${pL}" y="${y + 2}" width="${plotW}" height="${barH - 4}" rx="4" fill="#eef4f2" />
          <rect x="${pL}" y="${y + 2}" width="${bw.toFixed(1)}" height="${barH - 4}" rx="4" fill="${col}" />
          <text x="${(pL + bw + 8).toFixed(1)}" y="${y + 17}" fill="#16201f" font-size="12" font-family="ui-monospace, monospace" font-weight="700">${r.pct.toFixed(r.pct % 1 ? 1 : 0)}%</text>
        </g>`;
      }).join('');

      chartEl.innerHTML = `<svg viewBox="0 0 ${w} ${h}" style="width:100%; min-width:520px; height:auto; display:block;" role="img" aria-label="Skill mention frequency chart">${grid}${bars}</svg>`;
    }

    // Skill Offer Premiums
    document.getElementById('dm-chart-premiums').innerHTML = SKILL_PREMIUMS.map(p => {
      const col = p.tier === 'Tier 1' ? '#7c3aed' : p.tier === 'Tier 2' ? '#0f766e' : '#c77a1b';
      return `
        <div style="margin-bottom:11px;" ${tipAttr(`<strong>${p.skill}</strong> (${p.tier})<br/>Est. lift: ${p.range}<br/>${p.note}`)}>
          <div style="display:flex; justify-content:space-between; gap:8px; font-size:0.78rem; margin-bottom:3px;">
            <span style="font-weight:700; color:var(--graphite);">${esc(p.skill)} <span class="dm-basis" style="margin-left:3px;">${esc(p.tier)}</span></span>
            <span class="dm-mono" style="color:var(--dm-ok); font-weight:700;">${esc(p.range)}</span>
          </div>
          <div class="dm-bar-track"><div class="dm-bar-fill" style="width:${Math.min(100, (p.val / 56) * 100).toFixed(1)}%; background:${col};"></div></div>
          <div style="font-size:0.72rem; color:var(--muted); margin-top:2px;">${esc(p.note)}</div>
        </div>
      `;
    }).join('');

    // Skills across Official Employer Directory (no third-party scraped job rows)
    const pool = filteredEmployers();
    const counts = {};
    pool.forEach(e => new Set(e.skills).forEach(sk => { counts[sk] = (counts[sk] || 0) + 1; }));
    const topLive = Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 12);
    document.getElementById('dm-skills-emp-sub').textContent =
      `Core skill tags across ${pool.length} matching employers in our directory (${state.role === 'all' ? 'All 6 roles' : state.role} · ${state.city === 'all' ? 'All 6 cities' : state.city}).`;

    const empEl = document.getElementById('dm-chart-skills-emp');
    if (!topLive.length) {
      empEl.innerHTML = `<div class="dm-empty">No employers match this filter combination.</div>`;
    } else {
      const maxC = Math.max(1, topLive[0][1]);
      empEl.innerHTML = `
        <div class="dm-bar-list">
          ${topLive.map(([sk, cnt]) => {
            const pct = (cnt / pool.length) * 100;
            const bw = (cnt / maxC) * 100;
            return `
              <div class="dm-bar-row" style="grid-template-columns: 140px minmax(0,1fr) 92px;" ${tipAttr(`<strong>${sk}</strong><br/>Common in ${cnt} of ${pool.length} matching employers (${pct.toFixed(0)}%)`)}>
                <span class="dm-bar-name">${esc(sk)}</span>
                <div class="dm-bar-track"><div class="dm-bar-fill" style="width:${bw.toFixed(1)}%; background:#0f766e;"></div></div>
                <span class="dm-bar-val">${cnt}/${pool.length} (${pct.toFixed(0)}%)</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
  }

  // ================= TAB 3: EXPERIENCE & SENIORITY =================
  function renderExperience() {
    const benches = [
      {
        title: 'PrepNPlaced India Tech Corpus (Late 2026)',
        note: 'All tech roles · ~12 senior openings for every 1 entry role',
        segs: [
          { lbl: 'Junior 0–2y', pct: 4.0, txt: '3.7–4.3%', col: '#c77a1b' },
          { lbl: 'Mid-Level', pct: 42.9, txt: '~41–45%', col: '#2563eb' },
          { lbl: 'Senior 5+y', pct: 53.1, txt: '51.5–54.7%', col: '#0f766e' }
        ]
      },
      {
        title: 'Data & AI Roles Composite Estimate (India 2026)',
        note: 'Midpoints of reported analyst-to-AI ranges; DA drives junior share',
        segs: [
          { lbl: 'Entry 0–2y', pct: 7.5, txt: '5–10%', col: '#c77a1b' },
          { lbl: 'Mid 3–6y', pct: 47.5, txt: '45–50%', col: '#2563eb' },
          { lbl: 'Senior 7+y', pct: 45.0, txt: '~40–45%', col: '#0f766e' }
        ]
      }
    ];
    document.getElementById('dm-exp-benches').innerHTML = benches.map(b => `
      <div style="margin-bottom:16px;">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:6px; font-size:0.8rem; margin-bottom:6px;">
          <strong style="color:var(--graphite);">${esc(b.title)}</strong>
          <span style="color:var(--muted); font-size:0.74rem;">${esc(b.note)}</span>
        </div>
        <div class="dm-stack-bar">
          ${b.segs.map(s => `<div class="dm-stack-seg" style="width:${s.pct}%; background:${s.col};" ${tipAttr(`<strong>${b.title}</strong><br/>${s.lbl}: ${s.txt}`)}>${s.pct >= 12 ? s.pct.toFixed(0) + '%' : ''}</div>`).join('')}
        </div>
        <div class="dm-legend" style="margin-top:6px;">
          ${b.segs.map(s => `<span class="dm-legend-item"><span class="dm-swatch" style="background:${s.col}"></span>${esc(s.lbl)}: <strong style="color:var(--graphite);">${s.txt}</strong></span>`).join('')}
        </div>
      </div>
    `).join('');

    // Experience progression chart (synthesized mid-point pay multiplier across tiers for active role)
    const r = activeRoleObj();
    document.getElementById('dm-exp-prog-title').textContent = `Pay Growth by Experience — ${r.id} (LPA Midpoints)`;
    const pts = r.bands.map(b => ({
      exp: b.exp,
      svc: (b.svc[0] + b.svc[1]) / 2,
      gcc: (b.gcc[0] + b.gcc[1]) / 2,
      prod: (b.prod[0] + b.prod[1]) / 2
    }));
    const maxY = Math.max(40, Math.ceil(Math.max(...pts.map(p => p.prod)) / 20) * 20);
    const w = 480, h = 215, pL = 44, pR = 16, pT = 18, pB = 42;
    const plotW = w - pL - pR, plotH = h - pT - pB, gw = plotW / pts.length;
    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const val = Math.round((maxY / 4) * i);
      const y = pT + plotH - (val / maxY) * plotH;
      grid += `<line x1="${pL}" y1="${y}" x2="${w - pR}" y2="${y}" stroke="#e2ebe8" stroke-dasharray="3,3" />
               <text x="${pL - 8}" y="${y + 4}" text-anchor="end" fill="#586663" font-size="11">₹${val}L</text>`;
    }
    const groups = pts.map((p, i) => {
      const cx = pL + i * gw + gw / 2;
      const bw = 18;
      const mk = (val, dx, col, lbl) => {
        const bh = (val / maxY) * plotH;
        return `<rect x="${cx + dx}" y="${pT + plotH - bh}" width="${bw}" height="${bh}" rx="3" fill="${col}" ${tipAttr(`<strong>${p.exp} — ${lbl}</strong><br/>Midpoint: ~₹${val.toFixed(1)} LPA`)} />`;
      };
      return `<g>
        ${mk(p.svc, -29, '#64748b', 'IT Services')}
        ${mk(p.gcc, -9, '#2563eb', 'GCC / Captive')}
        ${mk(p.prod, 11, '#0f766e', 'Product / Big Tech')}
        <text x="${cx}" y="${h - 16}" text-anchor="middle" fill="#586663" font-size="11">${esc(p.exp.split(' (')[0])}</text>
      </g>`;
    }).join('');
    document.getElementById('dm-exp-prog').innerHTML = `<svg viewBox="0 0 ${w} ${h}" style="width:100%; min-width:340px; height:auto; display:block;" role="img" aria-label="Pay growth by experience chart">${grid}${groups}</svg>`;

    const entryMid = ((pts[0].svc + pts[0].gcc + pts[0].prod) / 3).toFixed(1);
    const srMid = ((pts[2].svc + pts[2].gcc + pts[2].prod) / 3).toFixed(1);
    const leadMult = (pts[3].prod / pts[0].svc).toFixed(1);
    document.getElementById('dm-exp-stats').innerHTML = `
      <div class="dm-mini-stat"><span>Entry Blend Mid</span><strong>~₹${entryMid}L</strong></div>
      <div class="dm-mini-stat"><span>Senior (6–9y) Mid</span><strong>~₹${srMid}L</strong></div>
      <div class="dm-mini-stat"><span>10+y Prod vs 0–2y Svc</span><strong>~${leadMult}× spread</strong></div>
    `;

    // Role Seniority Guidance Cards
    document.getElementById('dm-exp-role-cards').innerHTML = ROLES.map(role => `
      <div class="dm-city-card ${state.role === role.id ? 'highlighted' : ''}">
        <div class="dm-city-card-head">
          <span class="dm-city-title"><span class="dm-swatch" style="background:${role.color}; border-radius:50%;"></span>${esc(role.id)}</span>
          <span class="dm-role-pill" style="background:${role.bgTint}; color:${role.color};">${role.code}</span>
        </div>
        <div style="font-size:0.78rem; font-weight:700; color:var(--graphite);">${esc(role.seniorityTilt)}</div>
        <p class="dm-city-desc">${esc(role.fresherNote)}</p>
        <div style="margin-top:auto; padding-top:4px;">
          <button type="button" class="dm-link-btn" onclick="dmJumpRoleToApply('${esc(role.id)}')">Browse live ${esc(role.code)} links →</button>
        </div>
      </div>
    `).join('');
  }

  window.dmJumpRoleToApply = function (roleId) {
    state.role = roleId;
    state.skillRole = roleId;
    updateGlobalChipUI();
    updateTabCounts();
    dmSwitchTab('apply');
  };

  // ================= TAB 4: SALARY & CALCULATOR =================
  function computeAnnualTax(ctcLpa) {
    const gross = ctcLpa * 100000;
    const taxable = Math.max(0, gross - 75000);
    if (taxable <= 1200000) return 0;
    let tax = 0;
    const slabs = [
      [400000, 0],
      [400000, 0.05],
      [400000, 0.10],
      [400000, 0.15],
      [400000, 0.20],
      [400000, 0.25],
      [Infinity, 0.30]
    ];
    let rem = taxable;
    for (const [w, rate] of slabs) {
      const slice = Math.min(rem, w);
      tax += slice * rate;
      rem -= slice;
      if (rem <= 0) break;
    }
    tax = Math.min(tax, taxable - 1200000);
    return tax * 1.04;
  }

  function renderSalary() {
    const r = activeRoleObj();

    document.getElementById('dm-sal-tiers-title').textContent = `3-Tier Compensation Bands — ${r.id} (LPA CTC)`;
    const maxL = Math.max(60, Math.ceil(Math.max(...r.bands.map(b => b.prod[1])) / 20) * 20);
    const sL = 136, sP = 330, sR = 76, sT = 16, gH = 62;
    const sW = sL + sP + sR, sH = sT + r.bands.length * gH + 28;
    const ticks = [0, 0.25, 0.5, 0.75, 1].map(t => Math.round(t * maxL));
    const gridS = ticks.map(tk => {
      const x = sL + (tk / maxL) * sP;
      return `<line x1="${x}" y1="${sT}" x2="${x}" y2="${sH - 24}" stroke="#e2ebe8" stroke-dasharray="3,3" />
              <text x="${x}" y="${sH - 6}" text-anchor="middle" fill="#586663" font-size="11">₹${tk}${tk === maxL && r.bands[r.bands.length - 1].plus ? '+' : ''}L</text>`;
    }).join('');
    const rowsS = r.bands.map((b, i) => {
      const y0 = sT + i * gH;
      const bar = (rng, yOff, col, lbl, plus) => {
        const x1 = sL + (rng[0] / maxL) * sP;
        const x2 = sL + (rng[1] / maxL) * sP;
        return `<g ${tipAttr(`<strong>${b.exp} — ${lbl}</strong><br/>${r.id}: ₹${rng[0]}–${rng[1]}${plus ? '+' : ''} LPA`)}>
          <rect x="${x1}" y="${y0 + yOff}" width="${Math.max(4, x2 - x1)}" height="11" rx="3" fill="${col}" />
          <text x="${x2 + 6}" y="${y0 + yOff + 9.5}" fill="#263231" font-size="11">₹${rng[0]}–${rng[1]}${plus ? '+' : ''}L</text>
        </g>`;
      };
      return `<text x="${sL - 10}" y="${y0 + 32}" text-anchor="end" fill="#263231" font-size="12" font-weight="600">${esc(b.exp)}</text>
              ${bar(b.svc, 6, '#64748b', 'IT Services', false)}
              ${bar(b.gcc, 22, '#2563eb', 'GCC / Captive', false)}
              ${bar(b.prod, 38, '#0f766e', 'Product / Big Tech', !!b.plus)}`;
    }).join('');
    document.getElementById('dm-chart-sal-tiers').innerHTML = `<svg viewBox="0 0 ${sW} ${sH}" style="width:100%; min-width:450px; height:auto; display:block;" role="img" aria-label="Three tier compensation bands">${gridS}${rowsS}</svg>`;

    document.getElementById('dm-sal-cities-title').textContent = `6-City Range Comparison — ${r.id} (LPA)`;
    const cList = CITIES.map(c => ({ c, cr: r.cityRanges[c.id] })).sort((a, b) => b.cr.midMid - a.cr.midMid);
    const maxC = Math.max(30, Math.ceil(Math.max(...cList.map(x => x.cr.highBar)) / 10) * 10);
    const cL = 94, cP = 335, cR = 110, cT = 16, rH = 38;
    const cW = cL + cP + cR, cH = cT + cList.length * rH + 28;
    const gridC = [0, 0.25, 0.5, 0.75, 1].map(t => {
      const val = Math.round(t * maxC);
      const x = cL + (val / maxC) * cP;
      return `<line x1="${x}" y1="${cT}" x2="${x}" y2="${cH - 24}" stroke="#e2ebe8" stroke-dasharray="3,3" />
              <text x="${x}" y="${cH - 6}" text-anchor="middle" fill="#586663" font-size="11">₹${val}L</text>`;
    }).join('');
    const rowsC = cList.map((item, i) => {
      const y = cT + i * rH + 19;
      const x1 = cL + (item.cr.lowBar / maxC) * cP;
      const x2 = cL + (item.cr.highBar / maxC) * cP;
      const xm = cL + (item.cr.midMid / maxC) * cP;
      const dim = state.city !== 'all' && state.city !== item.c.id ? 0.3 : 1;
      const tipHtml = `<strong>${item.c.id} — ${r.id}</strong><br/>General/IT-Mid: ${item.cr.general}<br/>Product/GCC High: ${item.cr.high}<br/>Est. mid-level marker: ~₹${item.cr.midMid} LPA`;
      return `<g opacity="${dim}" ${tipAttr(tipHtml)} style="cursor:pointer">
        <text x="${cL - 10}" y="${y + 4}" text-anchor="end" fill="#263231" font-size="12" font-weight="600">${esc(item.c.id)}</text>
        <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${item.c.color}" stroke-width="8" stroke-linecap="round" opacity="0.35" />
        <circle cx="${xm}" cy="${y}" r="6" fill="${item.c.color}" stroke="#ffffff" stroke-width="2" />
        <text x="${cL + cP + 8}" y="${y + 4}" fill="#263231" font-size="11" font-family="ui-monospace, monospace">~₹${item.cr.midMid}L mid</text>
      </g>`;
    }).join('');
    document.getElementById('dm-chart-sal-cities').innerHTML = `<svg viewBox="0 0 ${cW} ${cH}" style="width:100%; min-width:450px; height:auto; display:block;" role="img" aria-label="6-city salary range comparison">${gridC}${rowsC}</svg>`;

    const selA = document.getElementById('dm-calc-city-a');
    const selB = document.getElementById('dm-calc-city-b');
    if (selA && !selA.options.length) {
      CITIES.forEach(c => {
        selA.add(new Option(`${c.id} (${c.state})`, c.id));
        selB.add(new Option(`${c.id} (${c.state})`, c.id));
      });
      selA.value = state.calcCityA;
      selB.value = state.calcCityB;
    }

    document.getElementById('dm-cost-tbody').innerHTML = CITIES.map(c => {
      const midCol = ((c.colIndexMin + c.colIndexMax) / 2).toFixed(1);
      return `<tr>
        <td><strong style="color:${c.color};">●</strong> <strong>${esc(c.id)}</strong> <span style="color:var(--muted); font-size:0.72rem;">(${esc(c.state)})</span></td>
        <td class="dm-mono">${fmtINR(c.rent1Out)}</td>
        <td class="dm-mono">${fmtINR(c.rent1Ctr)}</td>
        <td class="dm-mono">${fmtINR(c.rent3Out / 3)}</td>
        <td class="dm-mono">${c.colIndexMin}–${c.colIndexMax} <span style="color:var(--muted);">(${midCol})</span></td>
        <td>${esc(c.ptNote)}</td>
      </tr>`;
    }).join('');

    updateCalculator();
  }

  function rentFor(cityObj) {
    if (state.calcHousing === '1out') return cityObj.rent1Out;
    if (state.calcHousing === '1ctr') return cityObj.rent1Ctr;
    return Math.round(cityObj.rent3Out / 3);
  }

  function updateCalculator() {
    const cA = CITY_MAP[state.calcCityA] || CITY_MAP.Hyderabad;
    const cB = CITY_MAP[state.calcCityB] || CITY_MAP.Bengaluru;
    const ctcA = parseFloat(document.getElementById('dm-calc-ctc-a').value);
    const ctcB = parseFloat(document.getElementById('dm-calc-ctc-b').value);
    const lifeBase = parseFloat(document.getElementById('dm-calc-life').value);

    document.getElementById('dm-calc-lbl-a').textContent = `${cA.id} Offered CTC`;
    document.getElementById('dm-calc-lbl-b').textContent = `${cB.id} Offered CTC`;
    document.getElementById('dm-calc-val-a').textContent = `₹${ctcA.toFixed(1)} LPA`;
    document.getElementById('dm-calc-val-b').textContent = `₹${ctcB.toFixed(1)} LPA`;
    document.getElementById('dm-calc-life-val').textContent = fmtINR(lifeBase);

    document.querySelectorAll('.dm-housing-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.h === state.calcHousing);
    });

    const hydBase = (CITY_MAP.Hyderabad.colIndexMin + CITY_MAP.Hyderabad.colIndexMax) / 2;
    const ratioA = ((cA.colIndexMin + cA.colIndexMax) / 2) / hydBase;
    const ratioB = ((cB.colIndexMin + cB.colIndexMax) / 2) / hydBase;

    const lifeA = Math.round(lifeBase * ratioA);
    const lifeB = Math.round(lifeBase * ratioB);
    const rentA = rentFor(cA);
    const rentB = rentFor(cB);

    const inHandA = (ctcA * 100000 - computeAnnualTax(ctcA)) / 12 - 1800 - cA.ptMonthly;
    const inHandB = (ctcB * 100000 - computeAnnualTax(ctcB)) / 12 - 1800 - cB.ptMonthly;
    const saveA = inHandA - rentA - lifeA;
    const saveB = inHandB - rentB - lifeB;
    const diff = saveA - saveB;

    const vEl = document.getElementById('dm-calc-verdict');
    if (Math.abs(diff) < 750) {
      vEl.className = 'dm-verdict tie';
      vEl.textContent = 'Roughly tied monthly savings';
    } else if (diff > 0) {
      vEl.className = 'dm-verdict';
      vEl.textContent = `${cA.id} saves ~${fmtINR(diff)}/mo more`;
    } else {
      vEl.className = 'dm-verdict b';
      vEl.textContent = `${cB.id} saves ~${fmtINR(-diff)}/mo more`;
    }

    const maxBar = Math.max(inHandA, inHandB, 80000);
    const rowHtml = (c, inHand, rent, life, sav, barCol) => {
      const wR = (rent / maxBar) * 100;
      const wL = (life / maxBar) * 100;
      const wS = Math.max(0, (sav / maxBar) * 100);
      return `
        <div style="margin-bottom:12px;">
          <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:4px;">
            <strong style="color:var(--graphite);">${esc(c.id)}</strong>
            <span class="dm-mono" style="color:var(--muted);">Est. in-hand: <strong style="color:var(--graphite);">${fmtINR(inHand)}/mo</strong></span>
          </div>
          <div class="dm-calc-bar-stack">
            <div style="width:${wR.toFixed(1)}%; background:#64748b;" ${tipAttr(`${c.id} Rent: ${fmtINR(rent)}/mo`)}></div>
            <div style="width:${wL.toFixed(1)}%; background:#c77a1b;" ${tipAttr(`${c.id} Non-rent living: ${fmtINR(life)}/mo`)}></div>
            <div style="width:${wS.toFixed(1)}%; background:${barCol};" ${tipAttr(`${c.id} Est. surplus: ${fmtINR(sav)}/mo`)}></div>
          </div>
        </div>
      `;
    };
    document.getElementById('dm-calc-visual').innerHTML = `
      ${rowHtml(cA, inHandA, rentA, lifeA, saveA, '#0f766e')}
      ${rowHtml(cB, inHandB, rentB, lifeB, saveB, '#2563eb')}
      <div class="dm-legend" style="margin-top:8px;">
        <span class="dm-legend-item"><span class="dm-swatch" style="background:#64748b"></span>Rent</span>
        <span class="dm-legend-item"><span class="dm-swatch" style="background:#c77a1b"></span>Living (CoL-adjusted)</span>
        <span class="dm-legend-item"><span class="dm-swatch" style="background:#0f766e"></span>${esc(cA.id)} Surplus</span>
        <span class="dm-legend-item"><span class="dm-swatch" style="background:#2563eb"></span>${esc(cB.id)} Surplus</span>
      </div>
    `;

    const cardHtml = (c, inHand, rent, life, sav, ratio) => `
      <div class="dm-mini-stat" style="padding:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
          <strong style="font-size:0.88rem; color:var(--graphite);">${esc(c.id)}</strong>
          <strong class="dm-mono" style="font-size:0.88rem; color:${sav >= 0 ? 'var(--dm-ok)' : 'var(--dm-err)'};">${fmtINR(sav)}/mo</strong>
        </div>
        <div style="font-size:0.74rem; color:var(--muted); line-height:1.5;">
          Rent: ${fmtINR(rent)} · Living (×${ratio.toFixed(2)}): ${fmtINR(life)}<br/>
          Prof. Tax: ${c.ptMonthly ? '₹' + c.ptMonthly + '/mo' : '₹0/mo'} · PF: ₹1,800/mo<br/>
          Annual surplus est.: <strong style="color:var(--graphite);">${fmtINR(sav * 12)}</strong>
        </div>
      </div>
    `;
    document.getElementById('dm-calc-cards').innerHTML =
      cardHtml(cA, inHandA, rentA, lifeA, saveA, ratioA) +
      cardHtml(cB, inHandB, rentB, lifeB, saveB, ratioB);
  }

  // ================= TAB 5: EMPLOYERS =================
  window.dmSortCompanies = function (key) {
    if (state.compSortKey === key) state.compSortDir *= -1;
    else {
      state.compSortKey = key;
      state.compSortDir = key === 'compSort' ? -1 : 1;
    }
    ['name', 'type', 'compSort'].forEach(k => {
      const el = document.getElementById('dm-csort-' + k);
      if (el) el.textContent = k === state.compSortKey ? (state.compSortDir === 1 ? ' ▲' : ' ▼') : '';
    });
    renderCompanies();
  };

  function renderCompanies() {
    document.querySelectorAll('.dm-ctype-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.ctype === state.compType);
    });

    const cards = ARCHETYPE_PROFILES.filter(p => state.compType === 'all' || p.type === state.compType);
    const grid = document.getElementById('dm-comp-archetypes');
    grid.className = cards.length === 1 ? '' : 'dm-grid-3';
    grid.innerHTML = cards.map(p => `
      <div class="dm-card" style="display:flex; flex-direction:column; gap:8px;">
        <h3 style="display:flex; align-items:center; gap:7px;"><span class="dm-swatch" style="background:${p.color}; border-radius:50%;"></span>${esc(p.title)}</h3>
        <div class="dm-mono" style="font-size:0.75rem; font-weight:700; color:var(--teal-dark);">${esc(p.pay)}</div>
        <p class="dm-sub" style="margin:0;">${esc(p.focus)}</p>
        <p class="dm-sub" style="margin:0;"><strong style="color:var(--graphite);">Growth:</strong> ${esc(p.growth)}</p>
        <p class="dm-sub" style="margin:0;"><strong style="color:var(--graphite);">Hubs:</strong> ${esc(p.citySplit)}</p>
        <div class="dm-skill-pills" style="margin-top:4px;">${p.skills.map(s => `<span class="dm-pill">${esc(s)}</span>`).join('')}</div>
      </div>
    `).join('');

    const q = (document.getElementById('dm-comp-search').value || '').trim().toLowerCase();
    const filtered = filteredEmployers().filter(e => {
      if (state.compType !== 'all' && e.type !== state.compType) return false;
      if (q) {
        const hay = `${e.name} ${e.type} ${e.cities.join(' ')} ${e.skills.join(' ')} ${e.compText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      const av = a[state.compSortKey], bv = b[state.compSortKey];
      if (typeof av === 'number') return (av - bv) * state.compSortDir;
      return String(av).localeCompare(String(bv)) * state.compSortDir;
    });

    document.getElementById('dm-comp-showing').textContent = `Showing ${filtered.length} of ${EMPLOYERS.length} employers`;
    document.getElementById('dm-tab-comp-count').textContent = filtered.length;

    const skCount = {};
    filtered.forEach(e => new Set(e.skills).forEach(s => { skCount[s] = (skCount[s] || 0) + 1; }));
    const topSk = Object.entries(skCount).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 8);
    const skEl = document.getElementById('dm-comp-skills-chart');
    if (!topSk.length) {
      skEl.innerHTML = `<div class="dm-empty">No matching employers.</div>`;
    } else {
      const maxS = Math.max(1, topSk[0][1]);
      skEl.innerHTML = `<div class="dm-bar-list">${topSk.map(([sk, cnt]) => {
        const pct = (cnt / filtered.length) * 100;
        return `<div class="dm-bar-row" style="grid-template-columns: 112px minmax(0,1fr) 82px;">
          <span class="dm-bar-name">${esc(sk)}</span>
          <div class="dm-bar-track"><div class="dm-bar-fill" style="width:${((cnt / maxS) * 100).toFixed(1)}%; background:#2563eb;"></div></div>
          <span class="dm-bar-val">${cnt}/${filtered.length} (${pct.toFixed(0)}%)</span>
        </div>`;
      }).join('')}</div>`;
    }

    const tbody = document.getElementById('dm-comp-tbody');
    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="6" class="dm-empty">No employers match your current filters.</td></tr>`;
      return;
    }
    const typeLabel = { Service: 'IT Services', GCC: 'GCC', Product: 'Product' };
    const typeColor = { Service: '#64748b', GCC: '#2563eb', Product: '#0f766e' };
    tbody.innerHTML = filtered.map(e => `
      <tr>
        <td><strong>${esc(e.name)}</strong></td>
        <td><span class="dm-role-pill" style="background:${typeColor[e.type]}16; color:${typeColor[e.type]}; border-color:${typeColor[e.type]}45;">${typeLabel[e.type]}</span></td>
        <td><div class="dm-skill-pills">${e.cities.map(c => `<span class="dm-city-pill">${esc(CITY_MAP[c].short)}</span>`).join('')}</div></td>
        <td><span style="font-weight:600;">${esc(e.compText)}</span> <span class="dm-basis ${e.basis === 'Reported' ? 'reported' : ''}">${esc(e.basis)}</span></td>
        <td><div class="dm-skill-pills">${e.skills.map(s => `<span class="dm-pill">${esc(s)}</span>`).join('')}</div></td>
        <td style="text-align:right; white-space:nowrap;">
          <a class="dm-apply-btn alt" href="${esc(e.url)}" target="_blank" rel="noopener noreferrer nofollow">Official Careers ↗</a>
        </td>
      </tr>
    `).join('');
  }

  // ================= TAB 6: APPLY HUB & OFFICIAL PORTALS =================
  function renderApplyHubTab() {
    const links = getPortalLinks(state.role, state.city, state.dateWindow);
    const wLabel = WINDOW_LABELS[state.dateWindow] || WINDOW_LABELS.all;
    const label = `${state.role === 'all' ? 'Data & AI' : state.role} jobs in ${state.city === 'all' ? 'India (6 Hubs)' : state.city}`;

    document.getElementById('dm-apply-hub-title').textContent = `Apply Directly on Source Sites: ${label}`;
    document.getElementById('dm-apply-window-note').textContent =
      state.dateWindow === 'all'
        ? `Showing all active search pages. Snapshot window: ${SNAPSHOT_META.weekLabel} (excludes latest 2 days).`
        : `Date filter applied where supported — Naukri (jobAge=${state.dateWindow}d), LinkedIn (${state.dateWindow}d), Indeed (${state.dateWindow === '15' ? '14' : state.dateWindow}d). Hirist & Cutshort open their live role-and-city listings directly. Snapshot window: ${SNAPSHOT_META.weekLabel}.`;

    document.getElementById('dm-apply-hub-btns').innerHTML = `
      <a class="dm-portal-btn primary" href="${esc(links.naukriUrl)}" target="_blank" rel="noopener noreferrer nofollow">Naukri (${esc(wLabel.split(' ')[0] === 'All' ? 'All' : state.dateWindow + 'd')}) ↗</a>
      <a class="dm-portal-btn" href="${esc(links.linkedinUrl)}" target="_blank" rel="noopener noreferrer nofollow">LinkedIn (${esc(state.dateWindow === 'all' ? 'Recent' : state.dateWindow + 'd')}) ↗</a>
      <a class="dm-portal-btn" href="${esc(links.indeedUrl)}" target="_blank" rel="noopener noreferrer nofollow">Indeed India (${esc(state.dateWindow === 'all' ? 'All' : (state.dateWindow === '15' ? '14' : state.dateWindow) + 'd')}) ↗</a>
      <a class="dm-portal-btn" href="${esc(links.hiristUrl)}" target="_blank" rel="noopener noreferrer nofollow">Hirist (Live List) ↗</a>
      <a class="dm-portal-btn" href="${esc(links.cutshortUrl)}" target="_blank" rel="noopener noreferrer nofollow">Cutshort (Live List) ↗</a>
    `;

    // 6x6 Matrix synced with weekly freshness filter!
    document.getElementById('dm-matrix-inner').innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Role \\ City</th>
            ${CITIES.map(c => `<th>${esc(c.id)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${ROLES.map(r => `
            <tr>
              <td><strong style="color:${r.color};">${esc(r.id)}</strong></td>
              ${CITIES.map(c => {
                const l = getPortalLinks(r.id, c.id, state.dateWindow);
                return `<td>
                  <a href="${esc(l.naukriUrl)}" target="_blank" rel="noopener noreferrer nofollow">Naukri↗</a>
                  <a href="${esc(l.linkedinUrl)}" target="_blank" rel="noopener noreferrer nofollow">LinkedIn↗</a>
                  <a href="${esc(l.hiristUrl)}" target="_blank" rel="noopener noreferrer nofollow">Hirist↗</a>
                  <a href="${esc(l.cutshortUrl)}" target="_blank" rel="noopener noreferrer nofollow">Cutshort↗</a>
                </td>`;
              }).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;

    // Quick Official Employer Career Portals matching active Role/City
    const emps = filteredEmployers();
    document.getElementById('dm-apply-emp-sub').textContent =
      `Showing ${emps.length} official employer career pages matching ${state.role === 'all' ? 'All 6 roles' : state.role} · ${state.city === 'all' ? 'All 6 cities' : state.city}. Zero mirrored job descriptions—every link redirects to the company’s own careers site.`;

    document.getElementById('dm-apply-emp-grid').innerHTML = emps.length
      ? emps.map(e => `
          <a class="dm-emp-card" href="${esc(e.url)}" target="_blank" rel="noopener noreferrer nofollow">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <strong>${esc(e.name)}</strong>
              <span class="dm-basis">${esc(e.type)}</span>
            </div>
            <div style="font-size:0.72rem; color:var(--muted);">${e.cities.map(c => CITY_MAP[c].short).join(' · ')} &middot; ${e.roles.join(', ')}</div>
            <div style="font-size:0.74rem; color:var(--teal); font-weight:700; margin-top:auto;">Official Careers ↗</div>
          </a>
        `).join('')
      : `<div class="dm-empty">No employers match this filter combination.</div>`;
  }

  // ================= INIT & BINDINGS =================
  buildGlobalFilters();

  document.querySelectorAll('.dm-tab').forEach(btn => {
    btn.addEventListener('click', () => dmSwitchTab(btn.dataset.tab));
  });

  document.querySelectorAll('.dm-skill-cat-btn').forEach(b => {
    b.addEventListener('click', () => {
      state.skillCat = b.dataset.cat;
      renderSkills();
    });
  });

  document.querySelectorAll('.dm-housing-btn').forEach(b => {
    b.addEventListener('click', () => {
      state.calcHousing = b.dataset.h;
      updateCalculator();
    });
  });

  ['dm-calc-city-a', 'dm-calc-city-b'].forEach(id => {
    document.getElementById(id).addEventListener('change', e => {
      if (id === 'dm-calc-city-a') state.calcCityA = e.target.value;
      else state.calcCityB = e.target.value;
      updateCalculator();
    });
  });
  ['dm-calc-ctc-a', 'dm-calc-ctc-b', 'dm-calc-life'].forEach(id => {
    document.getElementById(id).addEventListener('input', updateCalculator);
  });

  document.querySelectorAll('.dm-ctype-btn').forEach(b => {
    b.addEventListener('click', () => {
      state.compType = b.dataset.ctype;
      renderCompanies();
    });
  });
  document.getElementById('dm-comp-search').addEventListener('input', renderCompanies);
  document.getElementById('dm-comp-reset').addEventListener('click', () => {
    state.compType = 'all';
    document.getElementById('dm-comp-search').value = '';
    state.role = 'all';
    state.city = 'all';
    updateGlobalChipUI();
    updateTabCounts();
    syncUrl();
    renderCompanies();
  });

  updateGlobalChipUI();
  updateTabCounts();
  dmSwitchTab(state.tab);
})();
