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

  function splitList(raw) {
    return raw.split(',').map(s => s.trim()).filter(Boolean);
  }

  function encodeTmAipPayload(payload) {
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    let binary = '';
    for (const b of bytes) binary += String.fromCharCode(b);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeTmAipPayload(encoded) {
    if (!encoded || encoded.length > 4096) return null;
    const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const utf8 = new TextDecoder().decode(bytes);
    let data;
    try {
      data = JSON.parse(utf8);
    } catch {
      // Fallback for legacy URI-encoded Base64 payloads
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

  function renderVerifiedDeclaration(data) {
    if (!verifyCard) return;
    verifyCard.replaceChildren();

    const head = document.createElement('div');
    head.className = 'verify-banner-head';

    const titleWrap = document.createElement('div');
    titleWrap.style.display = 'flex';
    titleWrap.style.flexWrap = 'wrap';
    titleWrap.style.alignItems = 'center';
    titleWrap.style.gap = '.65rem';

    const badge = document.createElement('span');
    badge.className = 'verify-badge-live';
    badge.textContent = `VERIFIED ${String(data.tier)}`;

    const heading = document.createElement('h3');
    heading.style.color = '#fff';
    heading.style.fontSize = '1.08rem';
    heading.textContent = data.project
      ? `TM-AIP v1.1 Declaration — ${String(data.project).slice(0, 140)}`
      : 'Verified TM-AIP v1.1 Declaration';

    titleWrap.appendChild(badge);
    titleWrap.appendChild(heading);

    const clearBtn = document.createElement('button');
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
      span.textContent = String(value ?? '—').slice(0, 500);
      p.append(strong, span);
      rows.appendChild(p);
    };

    const coreText = Array.isArray(data.core) ? data.core.join(', ') : String(data.core || '');
    const scopeText = Array.isArray(data.scope) ? data.scope.join(', ') : String(data.scope || '');
    const toolsText = Array.isArray(data.tools) ? data.tools.join(', ') : String(data.tools || 'None');
    const verifyText = Array.isArray(data.verify) ? data.verify.join(' + ') : String(data.verify || '');

    addRow('Human-Authored Core', coreText || '—');
    addRow('AI-Assisted Periphery', `${scopeText || '—'} (${toolsText})`);
    addRow('Verification', verifyText || 'Human diff review');
    addRow(
      'Oral Defensibility',
      data.oral === false
        ? 'Not yet attested as oral-defense ready'
        : 'Author attests full comprehension and readiness to explain and modify all parts without AI.'
    );

    verifyCard.appendChild(rows);
    verifyCard.hidden = false;
  }

  function renderVerifiedCardFromHash() {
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
      renderVerifiedDeclaration(parsed);
    } catch {
      if (verifyCard) {
        verifyCard.hidden = true;
        verifyCard.replaceChildren();
      }
    }
  }

  let currentVerifyUrl = '';

  function render() {
    const code = levelEl.value;
    const t = TIERS[code];
    const tools = toolsEl.value.trim() || 'None';
    const core = coreEl.value.trim() || 'Problem formulation, mathematical proofs, and core algorithm design';
    const scope = scopeEl.value.trim() || 'None';
    const selectedSlugs = verifyCheckboxes.filter(c => c.checked).map(c => c.value);
    const selectedLabels = verifyCheckboxes.filter(c => c.checked).map(c => c.getAttribute('data-label'));
    const oralReady = Boolean(oralEl.checked);
    oralWarnEl.style.display = oralReady ? 'none' : 'block';

    const verifyUrl = buildVerifyUrl({
      tier: code,
      core,
      scope,
      tools,
      verify: selectedLabels.length ? selectedLabels : ['Human review'],
      oral: oralReady
    });
    currentVerifyUrl = verifyUrl;
    verifyPreviewLink.href = verifyUrl;
    verifyPreviewLink.textContent = verifyUrl;

    const verifySummary = selectedLabels.length ? selectedLabels.join(' + ') : 'Line-by-line review';

    outMd.textContent =
`[![AI Policy: TM-AIP v1.1](https://img.shields.io/badge/AI_Policy-AIP--${t.num}-${t.color}?style=flat-square)](${verifyUrl})

> **AI Transparency Declaration (\`${code}\` | [TM-AIP v1.1](https://tahamajlesi.me/ai-policy/))**
> - **Human-Authored Core:** ${core}.
> - **AI-Assisted Periphery:** ${scope} (\`${tools}\`).
> - **Verification & Defensibility:** ${verifySummary}; ${oralReady ? 'author is ready for oral defense of all components.' : 'pending oral defense check.'}`;

    outTex.textContent =
`\\aidisclosure{${t.num}}
  {${core}}
  {${scope}}
  {${tools}}
  {${verifySummary}}`;

    outGit.textContent =
`AI-Policy: ${code} (https://tahamajlesi.me/ai-policy/)
Human-Core: ${core}
AI-Assisted: ${scope} (${tools})
Human-Verified: ${selectedSlugs.join('+') || 'diff'}`;

    outJson.textContent = JSON.stringify({
      "$schema": "https://tahamajlesi.me/ai-policy/schema-v1.1.json",
      "policy_version": "TM-AIP-1.1",
      "tier": code,
      "human_authored_core": splitList(core),
      "ai_assisted_periphery": code === 'AIP-0' ? [] : splitList(scope),
      "tools": code === 'AIP-0' ? [] : splitList(tools),
      "verification": selectedSlugs.length ? selectedSlugs : ["line-by-line-diff"],
      "oral_defense_ready": oralReady,
      "confidential_data_shared": false
    }, null, 2);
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
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(getter());
      flashCopied(btn);
    });
  }

  [levelEl, toolsEl, coreEl, scopeEl, oralEl, ...verifyCheckboxes].forEach(el => {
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

  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.getAttribute('data-copy') || '');
      flashCopied(btn);
    });
  });

  window.addEventListener('DOMContentLoaded', renderVerifiedCardFromHash);
  window.addEventListener('hashchange', renderVerifiedCardFromHash);
  renderVerifiedCardFromHash();
  render();
})();
