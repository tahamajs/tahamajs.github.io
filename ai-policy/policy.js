(function () {
  'use strict';

  const TIERS = {
    'AIP-0': { num: '0', color: 'brightgreen' },
    'AIP-1': { num: '1', color: 'informational' },
    'AIP-2': { num: '2', color: 'blue' },
    'AIP-3': { num: '3', color: 'blueviolet' },
    'AIP-4': { num: '4', color: 'orange' }
  };
  const VALID_TIERS = new Set(Object.keys(TIERS));
  const ALLOWED_KEYS = new Set([
    '$schema',
    'project',
    'policy_version',
    'tier',
    'human_authored_core',
    'ai_assisted_periphery',
    'tools',
    'verification',
    'oral_defense_ready',
    'confidential_data_shared'
  ]);
  const MAX_HASH_LEN = 4096;
  const MAX_FIELD_LEN = 500;

  const projectEl = document.getElementById('gen-project');
  const levelEl = document.getElementById('gen-level');
  const toolsEl = document.getElementById('gen-tools');
  const coreEl = document.getElementById('gen-core');
  const scopeEl = document.getElementById('gen-scope');
  const oralEl = document.getElementById('gen-oral');
  const oralWarnEl = document.getElementById('oral-warn');
  const verifyCheckboxes = Array.from(document.querySelectorAll('input[name="gen-verify-chk"]'));

  const outMd = document.getElementById('out-md');
  const outTex = document.getElementById('out-tex');
  const outGit = document.getElementById('out-git');
  const outJson = document.getElementById('out-json');
  const verifyPreviewLink = document.getElementById('verify-preview-link');
  const verifyCard = document.getElementById('verified-declaration-card');

  const validatorInput = document.getElementById('validator-input');
  const validatorResult = document.getElementById('validator-result');

  function splitList(raw) {
    return raw
      .split(',')
      .map(s => s.trim().replace(/^and\s+/i, '').trim())
      .filter(Boolean);
  }

  function stripTrailingPeriod(str) {
    return str.replace(/\.+$/, '');
  }

  function escapeLatex(str) {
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
    return String(str).replace(/[\\{}$&%#_~^]/g, ch => map[ch]);
  }

  function clampText(val, fallback) {
    const raw = Array.isArray(val) ? val.join(', ') : String(val ?? '');
    const trimmed = raw.trim();
    return (trimmed || fallback).slice(0, MAX_FIELD_LEN);
  }

  function encodeTmAipPayload(payload) {
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    let binary = '';
    for (const b of bytes) binary += String.fromCharCode(b);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeTmAipPayload(encoded) {
    if (!encoded || encoded.length > MAX_HASH_LEN) return null;
    const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const utf8 = new TextDecoder().decode(bytes);
    let data;
    try {
      data = JSON.parse(utf8);
    } catch {
      data = JSON.parse(decodeURIComponent(utf8));
    }
    if (typeof data !== 'object' || data === null || !VALID_TIERS.has(String(data.tier || ''))) {
      return null;
    }
    return data;
  }

  function buildVerifyUrl(payload) {
    return `https://tahamajlesi.me/ai-policy/#verify=${encodeTmAipPayload(payload)}`;
  }

  function renderVerifiedDeclaration(data, shouldScroll) {
    if (!verifyCard) return;
    verifyCard.replaceChildren();

    const isZero = data.tier === 'AIP-0';
    const head = document.createElement('div');
    head.className = 'verify-banner-head';

    const titleWrap = document.createElement('div');
    titleWrap.style.display = 'flex';
    titleWrap.style.flexWrap = 'wrap';
    titleWrap.style.alignItems = 'center';
    titleWrap.style.gap = '.65rem';

    const badge = document.createElement('span');
    badge.className = 'verify-badge-live';
    badge.textContent = `SELF-ATTESTED ${String(data.tier)}`;

    const heading = document.createElement('h3');
    heading.style.color = '#fff';
    heading.style.fontSize = '1.08rem';
    heading.textContent = data.project
      ? `TM-AIP v1.1 Declaration — ${clampText(data.project, '')}`
      : 'Self-Attested TM-AIP v1.1 Declaration';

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
    addRow('Verification', verifyText || 'Human diff review');
    addRow(
      'Oral Defensibility',
      data.oral === false
        ? 'Not yet attested as oral-defense ready'
        : 'Author attests full comprehension and readiness to explain and modify all parts without AI.'
    );

    const note = document.createElement('p');
    note.className = 'verify-note';
    note.textContent = 'Note: This declaration is URL-encoded for quick inspection and is not cryptographically signed. Cross-check against the repository ai-policy.json manifest, test suite, and Git commit history.';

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
      const parsed = decodeTmAipPayload(hash.slice('#verify='.length));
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

  let currentVerifyUrl = '';

  function render() {
    const project = projectEl ? projectEl.value.trim() : '';
    const code = levelEl.value;
    const t = TIERS[code];
    const isZero = code === 'AIP-0';

    toolsEl.disabled = isZero;
    scopeEl.disabled = isZero;

    const tools = isZero ? 'None' : (toolsEl.value.trim() || 'None');
    const core = stripTrailingPeriod(coreEl.value.trim() || 'Problem formulation, mathematical proofs, core algorithm design');
    const scope = isZero ? 'None' : stripTrailingPeriod(scopeEl.value.trim() || 'None');
    const selectedSlugs = verifyCheckboxes.filter(c => c.checked).map(c => c.value);
    const selectedLabels = verifyCheckboxes.filter(c => c.checked).map(c => c.getAttribute('data-label'));
    const oralReady = Boolean(oralEl.checked);
    oralWarnEl.style.display = oralReady ? 'none' : 'block';

    const payload = {
      tier: code,
      core,
      scope,
      tools,
      verify: selectedLabels.length ? selectedLabels : ['Human review'],
      oral: oralReady
    };
    if (project) payload.project = project;

    const verifyUrl = buildVerifyUrl(payload);
    currentVerifyUrl = verifyUrl;
    verifyPreviewLink.href = verifyUrl;
    verifyPreviewLink.textContent = verifyUrl;

    const verifySummary = selectedLabels.length ? selectedLabels.join(' + ') : 'Line-by-line review';

    outMd.textContent =
`[![AI Policy: TM-AIP v1.1](https://img.shields.io/badge/AI_Policy-AIP--${t.num}-${t.color}?style=flat-square)](${verifyUrl})

> **AI Transparency Declaration (\`${code}\` | [TM-AIP v1.1](https://tahamajlesi.me/ai-policy/))**${project ? ` — *${project}*` : ''}
> - **Human-Authored Core:** ${core}.
> - **AI-Assisted Periphery:** ${isZero ? 'None (Human-Only).' : `${scope} (\`${tools}\`).`}
> - **Verification & Defensibility:** ${verifySummary}; ${oralReady ? 'author is ready for oral defense of all components.' : 'pending oral defense check.'}`;

    outTex.textContent =
`\\aidisclosure{${t.num}}
  {${escapeLatex(core)}}
  {${escapeLatex(scope)}}
  {${escapeLatex(tools)}}
  {${escapeLatex(verifySummary)}}`;

    outGit.textContent =
`AI-Policy: ${code} (https://tahamajlesi.me/ai-policy/)
Human-Core: ${core}
AI-Assisted: ${isZero ? 'none' : `${scope} (${tools})`}
Human-Verified: ${selectedSlugs.join('+') || 'diff'}`;

    const manifest = {
      "$schema": "https://tahamajlesi.me/ai-policy/schema-v1.1.json"
    };
    if (project) manifest.project = project;
    manifest.policy_version = "TM-AIP-1.1";
    manifest.tier = code;
    manifest.human_authored_core = splitList(core);
    manifest.ai_assisted_periphery = isZero ? [] : splitList(scope);
    manifest.tools = isZero ? [] : splitList(tools);
    manifest.verification = selectedSlugs.length ? selectedSlugs : ["line-by-line-diff"];
    manifest.oral_defense_ready = oralReady;
    manifest.confidential_data_shared = false;

    outJson.textContent = JSON.stringify(manifest, null, 2);
  }

  function validateManifest() {
    if (!validatorInput || !validatorResult) return;
    const raw = validatorInput.value.trim();
    if (!raw) {
      validatorResult.className = 'validator-result fail';
      validatorResult.textContent = 'FAIL: Paste an ai-policy.json manifest first.';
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
      const unknownKeys = Object.keys(d).filter(k => !ALLOWED_KEYS.has(k));
      if (unknownKeys.length > 0) errors.push(`unknown fields not in schema-v1.1: ${unknownKeys.join(', ')}`);
      if (d.policy_version !== 'TM-AIP-1.1') errors.push('policy_version must be "TM-AIP-1.1"');
      if (!VALID_TIERS.has(String(d.tier || ''))) errors.push('tier must be AIP-0 through AIP-4');
      if (d.oral_defense_ready !== true) errors.push('oral_defense_ready must be true');
      if (d.confidential_data_shared !== false) errors.push('confidential_data_shared must be false');
      if (!Array.isArray(d.human_authored_core) || d.human_authored_core.length === 0) {
        errors.push('human_authored_core must be a non-empty array');
      }
      if (!Array.isArray(d.verification) || d.verification.length === 0) {
        errors.push('verification must be a non-empty array');
      }
      if (!Array.isArray(d.ai_assisted_periphery)) {
        errors.push('ai_assisted_periphery must be an array');
      }
      if (!Array.isArray(d.tools)) {
        errors.push('tools must be an array');
      }
      if (d.tier === 'AIP-0' && ((d.tools && d.tools.length > 0) || (d.ai_assisted_periphery && d.ai_assisted_periphery.length > 0))) {
        errors.push('AIP-0 manifests must have empty tools and ai_assisted_periphery arrays');
      }
      if (errors.length === 0) {
        validatorResult.className = 'validator-result pass';
        validatorResult.textContent = `PASS: Valid TM-AIP v1.1 manifest (${d.tier}${d.project ? ` — ${d.project}` : ''}).`;
      } else {
        validatorResult.className = 'validator-result fail';
        validatorResult.textContent = `FAIL: ${errors.join(' · ')}`;
      }
    } catch (err) {
      validatorResult.className = 'validator-result fail';
      validatorResult.textContent = `FAIL: Invalid JSON syntax (${err.message}).`;
    }
  }

  function flashCopied(btn) {
    const original = Array.from(btn.childNodes);
    const checkIcon = document.createElement('i');
    checkIcon.className = 'fas fa-check';
    btn.replaceChildren(checkIcon, document.createTextNode(' Copied'));
    setTimeout(() => {
      btn.replaceChildren(...original);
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

  [projectEl, levelEl, toolsEl, coreEl, scopeEl, oralEl, ...verifyCheckboxes].filter(Boolean).forEach(el => {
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

  document.querySelectorAll('[data-copy]').forEach(btn => {
    bindCopy(btn, () => btn.getAttribute('data-copy') || '');
  });

  window.addEventListener('DOMContentLoaded', () => renderVerifiedCardFromHash(false));
  window.addEventListener('hashchange', () => renderVerifiedCardFromHash(true));
  renderVerifiedCardFromHash(false);
  render();
})();
