(function () {
  'use strict';

  const TIERS = {
    'AIP-0': { num: '0', label: 'No AI', faLabel: 'بدون AI' },
    'AIP-1': { num: '1', label: 'Editorial', faLabel: 'ویرایش و برنامه‌ریزی' },
    'AIP-2': { num: '2', label: 'Co-Pilot', faLabel: 'کمک‌خلبان' },
    'AIP-3': { num: '3', label: 'Agentic', faLabel: 'عامل‌محور' }
  };
  const LEGACY_TIERS = new Set(['AIP-0', 'AIP-1', 'AIP-2', 'AIP-3', 'AIP-4']);
  const V12_TIERS = new Set(['AIP-0', 'AIP-1', 'AIP-2', 'AIP-3']);
  const VALID_CONTEXTS = new Set(['personal', 'coursework', 'publication']);
  const VALID_ACCESS = new Set(['chat', 'inline', 'agent', 'api']);
  const ALLOWED_KEYS_V12 = new Set([
    '$schema',
    'project',
    'policy_version',
    'tier',
    'context',
    'venue_permits_ai',
    'permission_source',
    'human_authored_core',
    'ai_assisted_periphery',
    'tools',
    'verification',
    'defense_scope',
    'oral_defense_ready',
    'confidential_data_shared',
    'synthetic_artifacts',
    'amended',
    'amendment_date',
    'amendment_note'
  ]);
  const MAX_HASH_LEN = 4096;
  const MAX_FIELD_LEN = 500;

  const verifyCard = document.getElementById('verified-declaration-card');

  function flashCopied(btn) {
    const original = btn.textContent;
    btn.textContent = 'Copied';
    setTimeout(() => {
      btn.textContent = original;
    }, 1600);
  }

  function bindCopy(btn, getter) {
    if (!btn) return;
    btn.addEventListener('click', () => {
      const text = getter();
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(() => {
        flashCopied(btn);
      }).catch(() => {});
    });
  }

  document.querySelectorAll('[data-copy]').forEach(btn => {
    bindCopy(btn, () => btn.getAttribute('data-copy') || '');
  });

  function splitList(raw) {
    return String(raw || '')
      .split(',')
      .map(s => s.trim().replace(/^and\s+/i, '').trim())
      .filter(Boolean);
  }

  function parseTools(raw, defaultAccess) {
    return splitList(raw).map(item => {
      const atIdx = item.indexOf('@');
      const entry = atIdx > 0
        ? { name: item.slice(0, atIdx).trim(), version: item.slice(atIdx + 1).trim() }
        : { name: item };
      if (defaultAccess && VALID_ACCESS.has(defaultAccess)) {
        entry.access = defaultAccess;
      }
      if (!entry.version) delete entry.version;
      return entry;
    }).filter(t => t.name);
  }

  function stripTrailingPeriod(str) {
    return String(str || '').replace(/\.+$/, '');
  }

  function texEscape(str) {
    const map = {
      '\\': '\\textbackslash{}',
      '{': '\\{',
      '}': '\\}',
      '$': '\\$',
      '&': '\\&',
      '%': '\\%',
      '#': '\\#',
      '_': '\\_',
      '~': '\\textasciitilde{}',
      '^': '\\textasciicircum{}'
    };
    return String(str || '').replace(/[\\{}$&%#_~^]/g, ch => map[ch]);
  }

  function mdEscape(str) {
    return String(str || '').replace(/([\\`*_\[\]<>|])/g, '\\$1');
  }

  function clampText(val, fallback) {
    const raw = Array.isArray(val) ? val.join(', ') : String(val ?? '');
    const trimmed = raw.trim();
    return (trimmed || fallback).slice(0, MAX_FIELD_LEN);
  }

  function toB64Url(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = '';
    for (const b of bytes) bin += String.fromCharCode(b);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromB64Url(encoded) {
    if (!encoded || encoded.length > MAX_HASH_LEN) return null;
    const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
    const bin = atob(padded);
    const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
    const utf8 = new TextDecoder().decode(bytes);
    let data;
    try {
      data = JSON.parse(utf8);
    } catch {
      data = JSON.parse(decodeURIComponent(utf8));
    }
    if (typeof data !== 'object' || data === null) return null;
    const baseTier = String(data.tier || '').replace(/\+S$/, '');
    if (!LEGACY_TIERS.has(baseTier)) return null;
    return data;
  }

  function buildVerifyUrl(payload) {
    return `https://tahamajlesi.me/ai-policy/#verify=${toB64Url(payload)}`;
  }

  function renderVerifiedDeclaration(data, shouldScroll) {
    if (!verifyCard) return;
    verifyCard.replaceChildren();

    const tierLabel = String(data.tier) + (data.synth && !String(data.tier).endsWith('+S') ? '+S' : '');
    const isZero = tierLabel === 'AIP-0';
    const head = document.createElement('div');
    head.className = 'verify-banner-head';

    const titleWrap = document.createElement('div');
    titleWrap.style.display = 'flex';
    titleWrap.style.flexWrap = 'wrap';
    titleWrap.style.alignItems = 'center';
    titleWrap.style.gap = '.65rem';

    const badge = document.createElement('span');
    badge.className = 'verify-badge-live';
    badge.textContent = `SELF-ATTESTED (UNSIGNED) ${tierLabel}`;

    const heading = document.createElement('h3');
    heading.style.color = 'var(--ink-strong)';
    heading.style.fontSize = '1.02rem';
    heading.style.margin = '0';
    heading.textContent = data.project
      ? `TM-AIP Declaration — ${clampText(data.project, '')}`
      : 'TM-AIP Self-Attested Declaration';

    titleWrap.appendChild(badge);
    titleWrap.appendChild(heading);

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'copy-mini-btn';
    clearBtn.textContent = 'Dismiss';
    clearBtn.addEventListener('click', () => {
      history.replaceState(null, '', window.location.pathname);
      verifyCard.hidden = true;
      verifyCard.replaceChildren();
    });

    head.appendChild(titleWrap);
    head.appendChild(clearBtn);
    verifyCard.appendChild(head);

    const rows = document.createElement('div');
    rows.className = 'verify-rows';

    const addRow = (label, value) => {
      const p = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = `${label}: `;
      const span = document.createElement('span');
      span.textContent = String(value ?? '—').slice(0, MAX_FIELD_LEN);
      p.append(strong, span);
      rows.appendChild(p);
    };

    const verifyText = Array.isArray(data.verify)
      ? data.verify.map(v => String(v)).join(' + ').slice(0, MAX_FIELD_LEN)
      : clampText(data.verify, 'Human diff review');

    addRow('Human-Authored Core', clampText(data.core, 'Not specified'));
    addRow(
      'AI-Assisted Periphery',
      isZero
        ? 'None (Human-Only)'
        : `${clampText(data.scope, 'None')} (${clampText(data.tools, 'None')})`
    );
    if (data.defense) {
      addRow('Defense Scope', clampText(data.defense, ''));
    }
    if (data.synth) {
      addRow('Synthetic Artifacts (+S)', clampText(data.synth, 'Disclosed'));
    }
    addRow('Verification', verifyText || 'Human diff review');
    addRow(
      'Oral Defensibility',
      data.oral === false
        ? 'Not yet attested as oral-defense ready'
        : 'Author can explain and modify the human-authored core without AI.'
    );

    const note = document.createElement('p');
    note.className = 'verify-note';
    note.textContent = 'Verification Level 1 (Unsigned URL payload). For tamper-evident verification, cross-check the commit-pinned ai-policy.json and its sha256 digest in the repository.';

    verifyCard.appendChild(rows);
    verifyCard.appendChild(note);
    verifyCard.hidden = false;

    if (shouldScroll) {
      verifyCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function renderVerifiedCardFromHash(shouldScroll) {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#verify=')) {
      if (verifyCard) {
        verifyCard.hidden = true;
        verifyCard.replaceChildren();
      }
      return;
    }
    try {
      const parsed = fromB64Url(hash.slice('#verify='.length));
      if (!parsed) {
        verifyCard.hidden = true;
        verifyCard.replaceChildren();
        return;
      }
      renderVerifiedDeclaration(parsed, shouldScroll);
    } catch {
      if (verifyCard) {
        verifyCard.hidden = true;
        verifyCard.replaceChildren();
      }
    }
  }

  window.addEventListener('DOMContentLoaded', () => renderVerifiedCardFromHash(false));
  window.addEventListener('hashchange', () => renderVerifiedCardFromHash(true));
  renderVerifiedCardFromHash(false);

  // =========================================================================
  // Quick Copy Widget on index.html (1-click level & format switcher)
  // =========================================================================
  const qOut = document.getElementById('q-output');
  if (qOut) {
    const qTierBtns = Array.from(document.querySelectorAll('[data-q-tier]'));
    const qFmtTabs = Array.from(document.querySelectorAll('[data-q-fmt]'));
    const qTableRows = Array.from(document.querySelectorAll('tr[data-select-tier]'));
    const qSynth = document.getElementById('q-synth');
    const qSynthWrap = document.getElementById('q-synth-model-wrap');
    const qSynthModel = document.getElementById('q-synth-model');
    const qCore = document.getElementById('q-core');
    const qHelp = document.getElementById('q-help');
    const qTools = document.getElementById('q-tools');
    const qCheck = document.getElementById('q-check');
    const qCopyBtn = document.getElementById('q-copy-btn');

    let activeTier = 'AIP-2';
    let activeFmt = 'text';

    const DEFAULT_HELP = {
      'AIP-0': 'none',
      'AIP-1': 'grammar and LaTeX formatting polish',
      'AIP-2': 'test scaffolding, LaTeX formatting',
      'AIP-3': 'module scaffolding, adapters, test suite (reviewed & tested)'
    };

    function renderQuick() {
      const t = TIERS[activeTier];
      const isZero = activeTier === 'AIP-0';
      const isOne = activeTier === 'AIP-1';

      if (qSynth) {
        qSynth.disabled = isZero;
        if (isZero) qSynth.checked = false;
      }
      const useSynth = Boolean(qSynth && qSynth.checked && !isZero);
      if (qSynthWrap) qSynthWrap.hidden = !useSynth;
      if (qHelp) qHelp.disabled = isZero;
      if (qTools) qTools.disabled = isZero;

      const tierTag = useSynth ? `${activeTier}+S` : activeTier;
      const core = stripTrailingPeriod((qCore && qCore.value.trim()) || 'problem formulation, proofs, core algorithm');
      const help = isZero ? 'none' : stripTrailingPeriod((qHelp && qHelp.value.trim()) || DEFAULT_HELP[activeTier]);
      const tools = isZero ? 'none' : ((qTools && qTools.value.trim()) || 'Claude');
      const check = stripTrailingPeriod((qCheck && qCheck.value.trim()) || 'ran all tests, re-derived the math by hand');
      const synthInfo = (qSynthModel && qSynthModel.value.trim()) || 'gemini-2.5-flash (not solver-verified)';

      qOut.classList.toggle('rtl', activeFmt === 'fa');

      if (activeFmt === 'text') {
        if (isZero) {
          qOut.textContent =
`AI Disclosure (TM-AIP v1.2)
Level: AIP-0 (No AI)
No generative AI tools were used at any stage of this work.`;
        } else if (isOne && !useSynth) {
          qOut.textContent =
`AI Disclosure (TM-AIP v1.2)
Level: AIP-1 (Editorial)
AI helped with: ${help} (${tools})
All code, proofs, and technical arguments are 100% my own.`;
        } else {
          const lines = [
            'AI Disclosure (TM-AIP v1.2)',
            `Level: ${tierTag} (${t.label})`,
            `I wrote: ${core}`,
            `AI helped with: ${help} (${tools})`,
            `I checked: ${check}`
          ];
          if (useSynth) lines.push(`Synthetic data: yes, generated by ${synthInfo}`);
          lines.push('I can explain and modify the core without AI.');
          qOut.textContent = lines.join('\n');
        }
      } else if (activeFmt === 'md') {
        if (isZero) {
          qOut.textContent = `> **AI Disclosure (\`AIP-0\` | [TM-AIP v1.2](https://tahamajlesi.me/ai-policy/)):** No generative AI tools were used at any stage of this work.`;
        } else {
          const lines = [
            `> **AI Disclosure (\`${tierTag}\` | [TM-AIP v1.2](https://tahamajlesi.me/ai-policy/))**`,
            `> - **I wrote:** ${mdEscape(core)}.`,
            `> - **AI helped with:** ${mdEscape(help)} (\`${mdEscape(tools)}\`).`,
            `> - **I checked:** ${mdEscape(check)}.`
          ];
          if (useSynth) lines.push(`> - **Synthetic data (+S):** ${mdEscape(synthInfo)}.`);
          lines.push('> - I can explain and modify the core without AI.');
          qOut.textContent = lines.join('\n');
        }
      } else if (activeFmt === 'tex') {
        if (isZero) {
          qOut.textContent = `\\noindent\\footnotesize\\textbf{AI Disclosure (AIP-0, TM-AIP v1.2):} No generative AI tools were used at any stage of this work.`;
        } else {
          const synthPart = useSynth ? `\\\\\n\\textbf{Synthetic data (+S):} ${texEscape(synthInfo)}.` : '';
          qOut.textContent =
`\\noindent\\footnotesize
\\textbf{AI Disclosure (${texEscape(tierTag)}, TM-AIP v1.2):}\\\\
\\textbf{I wrote:} ${texEscape(core)}.\\\\
\\textbf{AI helped with:} ${texEscape(help)} (${texEscape(tools)}).\\\\
\\textbf{I checked:} ${texEscape(check)}.${synthPart}\\\\
I can explain and modify the core without AI.`;
        }
      } else if (activeFmt === 'fa') {
        if (isZero) {
          qOut.textContent =
`افشای استفاده از هوش مصنوعی (TM-AIP v1.2)
سطح: AIP-0 (بدون AI)
در هیچ مرحله‌ای از این کار از ابزارهای هوش مصنوعی مولد استفاده نشده است.`;
        } else {
          const lines = [
            'افشای استفاده از هوش مصنوعی (TM-AIP v1.2)',
            `سطح: ${tierTag} (${t.faLabel})`,
            `کار خودم: ${core}`,
            `کمک AI: ${help} (${tools})`,
            `بررسی من: ${check}`
          ];
          if (useSynth) lines.push(`داده مصنوعی (+S): بله، تولیدشده با ${synthInfo}`);
          lines.push('می‌توانم بخش اصلی را بدون AI توضیح بدهم و تغییر دهم.');
          qOut.textContent = lines.join('\n');
        }
      }
    }

    function setTier(tier) {
      if (!TIERS[tier]) return;
      const prevDefault = DEFAULT_HELP[activeTier];
      activeTier = tier;
      if (qHelp && (!qHelp.value.trim() || qHelp.value.trim() === prevDefault)) {
        qHelp.value = DEFAULT_HELP[tier];
      }
      qTierBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-q-tier') === tier));
      renderQuick();
    }

    qTierBtns.forEach(btn => {
      btn.addEventListener('click', () => setTier(btn.getAttribute('data-q-tier')));
    });
    qTableRows.forEach(row => {
      row.addEventListener('click', () => {
        setTier(row.getAttribute('data-select-tier'));
        const tpl = document.getElementById('template');
        if (tpl) tpl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
    qFmtTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        activeFmt = tab.getAttribute('data-q-fmt') || 'text';
        qFmtTabs.forEach(t => t.classList.toggle('active', t === tab));
        renderQuick();
      });
    });
    [qSynth, qSynthModel, qCore, qHelp, qTools, qCheck].filter(Boolean).forEach(el => {
      el.addEventListener('input', renderQuick);
      el.addEventListener('change', renderQuick);
    });
    bindCopy(qCopyBtn, () => qOut.textContent);
    renderQuick();
  }

  // =========================================================================
  // Full Developer Generator & Validator on spec.html
  // =========================================================================
  const levelEl = document.getElementById('gen-level');
  if (!levelEl) return;

  const projectEl = document.getElementById('gen-project');
  const contextEl = document.getElementById('gen-context');
  const permField = document.getElementById('perm-field');
  const permEl = document.getElementById('gen-permission');
  const toolsEl = document.getElementById('gen-tools');
  const accessEl = document.getElementById('gen-access');
  const coreEl = document.getElementById('gen-core');
  const scopeEl = document.getElementById('gen-scope');
  const defenseField = document.getElementById('defense-field');
  const defenseEl = document.getElementById('gen-defense');
  const synthEl = document.getElementById('gen-synth');
  const synthPanel = document.getElementById('synth-panel');
  const synthModelsEl = document.getElementById('gen-synth-models');
  const synthLimitsEl = document.getElementById('gen-synth-limits');
  const synthSolverEl = document.getElementById('gen-synth-solver');
  const synthCircEl = document.getElementById('gen-synth-circ');
  const oralEl = document.getElementById('gen-oral');
  const texShortEl = document.getElementById('gen-tex-short');
  const oralWarnEl = document.getElementById('oral-warn');
  const verifyCheckboxes = Array.from(document.querySelectorAll('input[name="gen-verify-chk"]'));

  const outMd = document.getElementById('out-md');
  const outTex = document.getElementById('out-tex');
  const outGit = document.getElementById('out-git');
  const outJson = document.getElementById('out-json');
  const verifyPreviewLink = document.getElementById('verify-preview-link');
  const validatorInput = document.getElementById('validator-input');
  const validatorResult = document.getElementById('validator-result');

  let currentVerifyUrl = '';

  function render() {
    const project = projectEl ? projectEl.value.trim() : '';
    const code = levelEl.value;
    if (!TIERS[code]) return;
    const isZero = code === 'AIP-0';
    const isThree = code === 'AIP-3';
    const ctx = contextEl ? contextEl.value : 'personal';
    const needsPerm = !isZero && (ctx === 'coursework' || ctx === 'publication');

    toolsEl.disabled = isZero;
    if (accessEl) accessEl.disabled = isZero;
    scopeEl.disabled = isZero;
    if (synthEl) {
      synthEl.disabled = isZero;
      if (isZero) synthEl.checked = false;
    }
    const useSynth = Boolean(synthEl && synthEl.checked && !isZero);

    if (permField) permField.hidden = !needsPerm;
    if (defenseField) defenseField.hidden = !isThree;
    if (synthPanel) synthPanel.hidden = !useSynth;

    const toolsRaw = isZero ? 'None' : (toolsEl.value.trim() || 'None');
    const accessVal = accessEl ? accessEl.value : 'chat';
    const core = stripTrailingPeriod(coreEl.value.trim() || 'Problem formulation, mathematical proofs, core algorithm design');
    const scope = isZero ? 'None' : stripTrailingPeriod(scopeEl.value.trim() || 'None');
    const defenseRaw = defenseEl ? stripTrailingPeriod(defenseEl.value.trim()) : '';
    const permSource = permEl ? permEl.value.trim() : '';

    const selectedSlugs = verifyCheckboxes.filter(c => c.checked).map(c => c.value);
    const selectedLabels = verifyCheckboxes.filter(c => c.checked).map(c => c.getAttribute('data-label'));
    const oralReady = Boolean(oralEl.checked);
    const shortTex = Boolean(texShortEl && texShortEl.checked);
    oralWarnEl.style.display = oralReady ? 'none' : 'block';

    const tierDisplay = useSynth ? `${code}+S` : code;
    const synthModels = synthModelsEl ? splitList(synthModelsEl.value) : [];
    const synthLimits = synthLimitsEl ? synthLimitsEl.value.trim() : '';
    const synthSolver = Boolean(synthSolverEl && synthSolverEl.checked);
    const synthCirc = Boolean(synthCircEl && synthCircEl.checked);
    const synthSummary = useSynth
      ? `yes, generated by ${synthModels.join(', ') || 'unspecified'}, solver-verified: ${synthSolver ? 'yes' : 'no'}`
      : '';

    const payload = {
      tier: tierDisplay,
      core,
      scope,
      tools: toolsRaw,
      verify: selectedLabels.length ? selectedLabels : ['Human review'],
      oral: oralReady
    };
    if (project) payload.project = project;
    if (isThree && defenseRaw) payload.defense = defenseRaw;
    if (useSynth) payload.synth = synthSummary;

    const verifyUrl = buildVerifyUrl(payload);
    currentVerifyUrl = verifyUrl;
    verifyPreviewLink.href = verifyUrl;
    verifyPreviewLink.textContent = verifyUrl;

    const verifySummary = selectedLabels.length ? selectedLabels.join(' + ') : 'Line-by-line review';

    const mdLines = [
      `> **AI Disclosure (\`${tierDisplay}\` | [TM-AIP v1.2](https://tahamajlesi.me/ai-policy/) | [Inspect](${verifyUrl}))**${project ? ` — *${mdEscape(project)}*` : ''}`,
      `> - **I wrote (Core):** ${mdEscape(core)}.`,
      `> - **AI helped with (Periphery):** ${isZero ? 'None (Human-Only).' : `${mdEscape(scope)} (\`${mdEscape(toolsRaw)}\`).`}`
    ];
    if (isThree && defenseRaw) {
      mdLines.push(`> - **Defense Scope:** ${mdEscape(defenseRaw)}.`);
    }
    if (useSynth) {
      mdLines.push(`> - **Synthetic Data (+S):** ${mdEscape(synthSummary)}.`);
    }
    mdLines.push(`> - **I checked:** ${mdEscape(verifySummary)}; ${oralReady ? 'I can explain and modify the core without AI.' : 'pending oral defense check.'}`);
    outMd.textContent = mdLines.join('\n');

    const texOpt = shortTex ? '[]' : '';
    outTex.textContent =
`\\aidisclosure${texOpt}{${texEscape(tierDisplay)}}
  {${texEscape(core)}}
  {${texEscape(scope)}}
  {${texEscape(toolsRaw)}}
  {${texEscape(verifySummary)}}`;

    outGit.textContent =
`AI-Policy: ${tierDisplay} (TM-AIP v1.2)
Human-Core: ${core}
AI-Assisted: ${isZero ? 'none' : `${scope} (${toolsRaw})`}
Human-Verified: ${selectedSlugs.join('+') || 'diff'}`;

    const manifest = {
      '$schema': 'https://tahamajlesi.me/ai-policy/schema-v1.2.json'
    };
    if (project) manifest.project = project;
    manifest.policy_version = 'TM-AIP-1.2';
    manifest.tier = code;
    manifest.context = ctx;
    if (needsPerm) {
      manifest.venue_permits_ai = true;
      manifest.permission_source = permSource || 'Syllabus / venue policy';
    }
    manifest.human_authored_core = splitList(core);
    manifest.ai_assisted_periphery = isZero ? [] : splitList(scope);
    manifest.tools = isZero ? [] : parseTools(toolsRaw, accessVal);
    manifest.verification = selectedSlugs.length ? selectedSlugs : ['line-by-line-diff'];
    if (isThree) {
      manifest.defense_scope = splitList(defenseRaw || 'Core algorithms and interfaces');
    }
    manifest.oral_defense_ready = oralReady;
    manifest.confidential_data_shared = false;
    if (useSynth) {
      manifest.synthetic_artifacts = {
        generator_models: synthModels.length ? synthModels : ['gemini-2.5-flash'],
        verified_by_solver: synthSolver,
        limitations: synthLimits.length >= 20 ? synthLimits : 'Exploratory synthetic corpus; not human-annotated ground truth.',
        circularity_disclosed: synthCirc
      };
    }

    outJson.textContent = JSON.stringify(manifest, null, 2);
  }

  function validateManifest() {
    if (!validatorInput || !validatorResult) return;
    const raw = validatorInput.value.trim();
    if (!raw) {
      validatorResult.className = 'validator-result fail';
      validatorResult.textContent = 'FAIL: Paste a TM-AIP v1.2 ai-policy.json manifest first.';
      return;
    }
    try {
      const d = JSON.parse(raw);
      if (typeof d !== 'object' || d === null || Array.isArray(d)) {
        validatorResult.className = 'validator-result fail';
        validatorResult.textContent = 'FAIL: Manifest must be a JSON object.';
        return;
      }
      const errors = [];
      const unknownKeys = Object.keys(d).filter(k => !ALLOWED_KEYS_V12.has(k));
      if (unknownKeys.length > 0) errors.push(`unknown fields: ${unknownKeys.join(', ')}`);
      if (d.policy_version !== 'TM-AIP-1.2') errors.push('policy_version must be "TM-AIP-1.2"');
      if (!V12_TIERS.has(String(d.tier || ''))) errors.push('tier must be AIP-0, AIP-1, AIP-2, or AIP-3 (use synthetic_artifacts for +S)');
      if (d.context !== undefined && !VALID_CONTEXTS.has(d.context)) errors.push('context must be personal, coursework, or publication');
      if (d.oral_defense_ready !== true) errors.push('oral_defense_ready must be true');
      if (d.confidential_data_shared !== false) errors.push('confidential_data_shared must be false');
      if (!Array.isArray(d.human_authored_core) || d.human_authored_core.length === 0) {
        errors.push('human_authored_core must be a non-empty array');
      }
      if (!Array.isArray(d.verification) || d.verification.length === 0) {
        errors.push('verification must be a non-empty array');
      }

      if (d.tier === 'AIP-0') {
        if (Array.isArray(d.tools) && d.tools.length > 0) errors.push('AIP-0 must have empty tools');
        if (Array.isArray(d.ai_assisted_periphery) && d.ai_assisted_periphery.length > 0) errors.push('AIP-0 must have empty ai_assisted_periphery');
        if (d.synthetic_artifacts !== undefined) errors.push('AIP-0 cannot include synthetic_artifacts');
      } else if (V12_TIERS.has(d.tier)) {
        if (!Array.isArray(d.tools) || d.tools.length === 0) {
          errors.push(`${d.tier} requires at least one tool object with "name"`);
        } else if (d.tools.some(t => typeof t !== 'object' || !t || typeof t.name !== 'string' || !t.name.trim())) {
          errors.push('each entry in tools must be an object with a non-empty "name"');
        }
        if (!Array.isArray(d.ai_assisted_periphery) || d.ai_assisted_periphery.length === 0) {
          errors.push(`${d.tier} requires a non-empty ai_assisted_periphery array`);
        }
        if (d.context === 'coursework' || d.context === 'publication') {
          if (d.venue_permits_ai !== true) errors.push(`context "${d.context}" requires venue_permits_ai: true`);
          if (typeof d.permission_source !== 'string' || d.permission_source.trim().length < 3) {
            errors.push(`context "${d.context}" requires permission_source (min 3 chars)`);
          }
        }
      }

      if (d.tier === 'AIP-3') {
        if (!Array.isArray(d.defense_scope) || d.defense_scope.length === 0) {
          errors.push('AIP-3 requires a non-empty defense_scope array');
        }
      }

      if (d.synthetic_artifacts !== undefined) {
        const s = d.synthetic_artifacts;
        if (typeof s !== 'object' || !s) {
          errors.push('synthetic_artifacts must be an object');
        } else {
          if (!Array.isArray(s.generator_models) || s.generator_models.length === 0) errors.push('synthetic_artifacts.generator_models must be non-empty');
          if (typeof s.verified_by_solver !== 'boolean') errors.push('synthetic_artifacts.verified_by_solver must be boolean');
          if (typeof s.limitations !== 'string' || s.limitations.trim().length < 20) errors.push('synthetic_artifacts.limitations must be at least 20 chars');
          if (typeof s.circularity_disclosed !== 'boolean') errors.push('synthetic_artifacts.circularity_disclosed must be boolean');
        }
      }

      if (d.amended === true) {
        if (typeof d.amendment_date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(d.amendment_date)) {
          errors.push('amended: true requires amendment_date (YYYY-MM-DD)');
        }
        if (typeof d.amendment_note !== 'string' || d.amendment_note.trim().length < 10) {
          errors.push('amended: true requires amendment_note (min 10 chars)');
        }
      }

      if (errors.length === 0) {
        const label = d.tier + (d.synthetic_artifacts ? '+S' : '');
        validatorResult.className = 'validator-result pass';
        validatorResult.textContent = `PASS: Valid TM-AIP v1.2 manifest (${label}${d.project ? ` — ${d.project}` : ''}).`;
      } else {
        validatorResult.className = 'validator-result fail';
        validatorResult.textContent = `FAIL: ${errors.join(' · ')}`;
      }
    } catch (err) {
      validatorResult.className = 'validator-result fail';
      validatorResult.textContent = `FAIL: Invalid JSON syntax (${err.message}).`;
    }
  }

  [
    projectEl, levelEl, contextEl, permEl, toolsEl, accessEl, coreEl, scopeEl,
    defenseEl, synthEl, synthModelsEl, synthLimitsEl, synthSolverEl, synthCircEl,
    oralEl, texShortEl, ...verifyCheckboxes
  ].filter(Boolean).forEach(el => {
    el.addEventListener('input', render);
    el.addEventListener('change', render);
  });

  bindCopy(document.getElementById('copy-url-btn'), () => currentVerifyUrl);
  bindCopy(document.getElementById('copy-md-btn'), () => outMd.textContent);
  bindCopy(document.getElementById('copy-tex-btn'), () => outTex.textContent);
  bindCopy(document.getElementById('copy-git-btn'), () => outGit.textContent);
  bindCopy(document.getElementById('copy-json-btn'), () => outJson.textContent);
  bindCopy(document.getElementById('copy-preamble-btn'), () => document.getElementById('out-preamble').textContent);
  bindCopy(document.getElementById('copy-ci-btn'), () => document.getElementById('out-ci').textContent);
  bindCopy(document.getElementById('copy-bib-btn'), () => document.getElementById('out-bib').textContent);

  const runValBtn = document.getElementById('run-validator-btn');
  const loadGenBtn = document.getElementById('load-generated-btn');
  if (runValBtn) runValBtn.addEventListener('click', validateManifest);
  if (loadGenBtn && validatorInput) {
    loadGenBtn.addEventListener('click', () => {
      validatorInput.value = outJson.textContent;
      validateManifest();
    });
  }

  render();
})();
