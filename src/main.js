import './styles/main.css';
import {
  SAMPLES,
  analyzeText,
  humanizeText,
} from './lib/humanizer.js';
import {
  clearHistory,
  deleteHistoryItem,
  getPreferences,
  getStorageStatus,
  listHistory,
  savePreferences,
  saveRewrite,
} from './lib/supabase.js';

const state = {
  mode: 'standard',
  intensity: 'balanced',
  seed: 0,
  inspectCues: false,
  outputView: 'clean',
  editsExpanded: false,
  lastResult: null,
  history: [],
};

const el = {
  brandLink: document.getElementById('brand-link'),
  supabaseStatusBtn: document.getElementById('supabase-status-btn'),
  supabaseStatusLabel: document.getElementById('supabase-status-label'),
  themeToggleBtn: document.getElementById('theme-toggle-btn'),
  themeIconSun: document.getElementById('theme-icon-sun'),
  themeIconMoon: document.getElementById('theme-icon-moon'),

  modeSelector: document.getElementById('mode-selector'),
  intensitySelector: document.getElementById('intensity-selector'),
  samplePresets: document.getElementById('sample-presets'),

  originalTextarea: document.getElementById('original-textarea'),
  cuesInspectorView: document.getElementById('cues-inspector-view'),
  inspectCuesBtn: document.getElementById('inspect-cues-btn'),
  pasteBtn: document.getElementById('paste-btn'),
  clearBtn: document.getElementById('clear-btn'),
  humanizeBtn: document.getElementById('humanize-btn'),

  inputScoreBadge: document.getElementById('input-score-badge'),
  inputCuesBadge: document.getElementById('input-cues-badge'),
  inputWords: document.getElementById('input-words'),
  inputChars: document.getElementById('input-chars'),
  inputReading: document.getElementById('input-reading'),

  outputScoreBadge: document.getElementById('output-score-badge'),
  scoreDeltaBadge: document.getElementById('score-delta-badge'),
  viewCleanBtn: document.getElementById('view-clean-btn'),
  viewDiffBtn: document.getElementById('view-diff-btn'),
  regenerateBtn: document.getElementById('regenerate-btn'),
  copyBtn: document.getElementById('copy-btn'),
  exportBtn: document.getElementById('export-btn'),
  outputEmptyState: document.getElementById('output-empty-state'),
  outputProseView: document.getElementById('output-prose-view'),
  outputDiffView: document.getElementById('output-diff-view'),
  outputWords: document.getElementById('output-words'),
  outputReading: document.getElementById('output-reading'),
  outputToneTag: document.getElementById('output-tone-tag'),

  telemetryStrip: document.getElementById('telemetry-strip'),
  telemetryScore: document.getElementById('telemetry-score'),
  telemetryScoreSub: document.getElementById('telemetry-score-sub'),
  telemetryBurstiness: document.getElementById('telemetry-burstiness'),
  telemetryBurstinessSub: document.getElementById('telemetry-burstiness-sub'),
  telemetryReadability: document.getElementById('telemetry-readability'),
  telemetryReadabilitySub: document.getElementById('telemetry-readability-sub'),
  telemetryCues: document.getElementById('telemetry-cues'),
  telemetryCuesSub: document.getElementById('telemetry-cues-sub'),
  toggleEditsBtn: document.getElementById('toggle-edits-btn'),
  editsDrawer: document.getElementById('edits-drawer'),
  editsList: document.getElementById('edits-list'),

  historyCount: document.getElementById('history-count'),
  clearHistoryBtn: document.getElementById('clear-history-btn'),
  historyList: document.getElementById('history-list'),

  supabaseModal: document.getElementById('supabase-modal'),
  closeSupabaseModalBtn: document.getElementById('close-supabase-modal-btn'),
  doneSupabaseModalBtn: document.getElementById('done-supabase-modal-btn'),
  copyEnvBtn: document.getElementById('copy-env-btn'),
  modalStatusSummary: document.getElementById('modal-status-summary'),

  toastRegion: document.getElementById('toast-region'),
};

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  el.toastRegion.appendChild(toast);
  window.setTimeout(() => {
    toast.remove();
  }, 2600);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function scoreTierClass(score) {
  if (!score) return 'neutral';
  if (score >= 72) return 'high';
  if (score >= 48) return 'mid';
  return 'low';
}

function applyTheme(theme) {
  const dark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  el.themeToggleBtn.setAttribute('aria-pressed', String(dark));
  el.themeIconSun.classList.toggle('hidden', dark);
  el.themeIconMoon.classList.toggle('hidden', !dark);
}

function syncModeAndIntensityUI() {
  for (const btn of el.modeSelector.querySelectorAll('.seg-btn')) {
    const active = btn.dataset.mode === state.mode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
  for (const btn of el.intensitySelector.querySelectorAll('.seg-btn')) {
    const active = btn.dataset.intensity === state.intensity;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  el.outputToneTag.textContent = `${cap(state.mode)} · ${cap(state.intensity)}`;
}

function renderCueInspector(rawText, cues) {
  if (!rawText.trim()) {
    el.cuesInspectorView.innerHTML =
      '<span style="color: var(--text-muted)">No text to inspect yet. Switch back or paste a draft to detect AI clichés.</span>';
    return;
  }
  if (!cues.length) {
    el.cuesInspectorView.textContent = rawText;
    return;
  }

  let html = '';
  let lastIndex = 0;
  for (const cue of cues) {
    html += escapeHtml(rawText.slice(lastIndex, cue.start));
    html += `<mark class="cue-mark" title="${escapeHtml(cue.label)}">${escapeHtml(rawText.slice(cue.start, cue.end))}</mark>`;
    lastIndex = cue.end;
  }
  html += escapeHtml(rawText.slice(lastIndex));
  el.cuesInspectorView.innerHTML = html;
}

function updateInputMetrics() {
  const raw = el.originalTextarea.value;
  const analysis = analyzeText(raw);

  el.inputWords.textContent = `${analysis.wordCount} ${analysis.wordCount === 1 ? 'word' : 'words'}`;
  el.inputChars.textContent = `${analysis.charCount} ${analysis.charCount === 1 ? 'char' : 'chars'}`;
  el.inputReading.textContent = `${analysis.readingMinutes} read`;

  el.inputScoreBadge.className = `score-pill ${scoreTierClass(analysis.humanScore)}`;
  el.inputScoreBadge.textContent = analysis.wordCount ? `Score ${analysis.humanScore}` : 'Score —';

  el.inputCuesBadge.textContent = `${analysis.cueCount} ${analysis.cueCount === 1 ? 'AI cue' : 'AI cues'}`;
  el.inputCuesBadge.classList.toggle('flagged', analysis.cueCount > 0);

  if (state.inspectCues) {
    renderCueInspector(raw, analysis.cues);
  }
}

function setInspectCues(enabled) {
  state.inspectCues = enabled;
  el.inspectCuesBtn.classList.toggle('active', enabled);
  el.inspectCuesBtn.setAttribute('aria-pressed', String(enabled));
  el.inspectCuesBtn.textContent = enabled ? 'Edit draft' : 'Inspect cues';

  el.originalTextarea.classList.toggle('hidden', enabled);
  el.cuesInspectorView.classList.toggle('hidden', !enabled);

  if (enabled) {
    const analysis = analyzeText(el.originalTextarea.value);
    renderCueInspector(el.originalTextarea.value, analysis.cues);
  } else {
    el.originalTextarea.focus();
  }
}

function renderOutputView() {
  const res = state.lastResult;
  const hasOutput = Boolean(res && res.output);

  el.outputEmptyState.classList.toggle('hidden', hasOutput);
  el.regenerateBtn.disabled = !hasOutput;
  el.copyBtn.disabled = !hasOutput;
  el.exportBtn.disabled = !hasOutput;

  if (!hasOutput) {
    el.outputProseView.classList.add('hidden');
    el.outputDiffView.classList.add('hidden');
    el.outputScoreBadge.className = 'score-pill neutral';
    el.outputScoreBadge.textContent = 'Score —';
    el.scoreDeltaBadge.classList.add('hidden');
    el.outputWords.textContent = '0 words';
    el.outputReading.textContent = '0 sec read';
    el.telemetryStrip.classList.add('hidden');
    return;
  }

  const showDiff = state.outputView === 'diff';
  el.viewCleanBtn.classList.toggle('active', !showDiff);
  el.viewCleanBtn.setAttribute('aria-pressed', String(!showDiff));
  el.viewDiffBtn.classList.toggle('active', showDiff);
  el.viewDiffBtn.setAttribute('aria-pressed', String(showDiff));

  el.outputProseView.classList.toggle('hidden', showDiff);
  el.outputDiffView.classList.toggle('hidden', !showDiff);

  el.outputProseView.textContent = res.output;
  el.outputDiffView.innerHTML = res.diff
    .map((part) => {
      const safe = escapeHtml(part.value);
      if (part.type === 'add') return `<ins class="diff-add">${safe}</ins>`;
      if (part.type === 'remove') return `<del class="diff-del">${safe}</del>`;
      return safe;
    })
    .join('');

  const { originalAnalysis, outputAnalysis, edits } = res;
  const delta = outputAnalysis.humanScore - originalAnalysis.humanScore;

  el.outputScoreBadge.className = `score-pill ${scoreTierClass(outputAnalysis.humanScore)}`;
  el.outputScoreBadge.textContent = `Score ${outputAnalysis.humanScore}`;

  if (delta >= 0) {
    el.scoreDeltaBadge.textContent = `+${delta} pts`;
    el.scoreDeltaBadge.classList.remove('hidden');
  } else {
    el.scoreDeltaBadge.classList.add('hidden');
  }

  el.outputWords.textContent = `${outputAnalysis.wordCount} ${outputAnalysis.wordCount === 1 ? 'word' : 'words'}`;
  el.outputReading.textContent = `${outputAnalysis.readingMinutes} read`;

  // Telemetry strip
  el.telemetryStrip.classList.remove('hidden');
  el.telemetryScore.textContent = `${originalAnalysis.humanScore} -> ${outputAnalysis.humanScore}`;
  el.telemetryScoreSub.textContent = delta > 0 ? `Improved by +${delta} points` : 'Natural phrasing intact';

  el.telemetryBurstiness.textContent = `${outputAnalysis.burstiness}%`;
  el.telemetryBurstinessSub.textContent = outputAnalysis.burstinessLabel;

  el.telemetryReadability.textContent = `Grade ${outputAnalysis.readabilityGrade}`;
  el.telemetryReadabilitySub.textContent = `${outputAnalysis.lexicalDiversity}% unique vocabulary`;

  const cuesCleared = Math.max(0, originalAnalysis.cueCount - outputAnalysis.cueCount);
  el.telemetryCues.textContent = `${cuesCleared} of ${originalAnalysis.cueCount}`;
  el.telemetryCuesSub.textContent = `${edits.length} total phrase & rhythm edits`;

  el.toggleEditsBtn.classList.toggle('hidden', edits.length === 0);
  el.editsList.innerHTML = edits
    .slice(0, 18)
    .map(
      (edit) =>
        `<span class="edit-pill" title="${escapeHtml(edit.label)}"><span class="edit-from">${escapeHtml(edit.from)}</span><span class="edit-arrow">-></span><span class="edit-to">${escapeHtml(edit.to)}</span></span>`,
    )
    .join('');

  el.editsDrawer.classList.toggle('hidden', !(state.editsExpanded && edits.length > 0));
  el.toggleEditsBtn.setAttribute('aria-expanded', String(state.editsExpanded));
  el.toggleEditsBtn.textContent = state.editsExpanded ? 'Hide swaps' : 'View swaps';
}

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return 'Just now';
  }
}

function renderHistory() {
  const items = state.history;
  el.historyCount.textContent = `${items.length} saved`;
  el.clearHistoryBtn.disabled = items.length === 0;

  if (items.length === 0) {
    el.historyList.innerHTML =
      '<div id="history-empty" class="history-empty">No rewrites saved yet. Humanize a draft above and it will appear here automatically.</div>';
    return;
  }

  el.historyList.innerHTML = items
    .map(
      (item) => `
      <article class="history-row" data-id="${escapeHtml(item.id)}">
        <div class="history-main">
          <div class="history-meta">
            <span class="history-tag">${escapeHtml(item.mode)} · ${escapeHtml(item.intensity)}</span>
            <span>Score ${item.originalScore} -> ${item.humanizedScore}</span>
            <span>${escapeHtml(formatTime(item.createdAt))}</span>
          </div>
          <p class="history-snippet">${escapeHtml(item.humanizedText)}</p>
        </div>
        <div class="history-actions">
          <button class="tool-btn" type="button" data-action="load" data-id="${escapeHtml(item.id)}">Load</button>
          <button class="tool-btn" type="button" data-action="copy" data-id="${escapeHtml(item.id)}">Copy</button>
          <button class="tool-btn" type="button" data-action="delete" data-id="${escapeHtml(item.id)}">Delete</button>
        </div>
      </article>`,
    )
    .join('');
}

async function runHumanize({ incrementSeed = false, saveToHistory = true } = {}) {
  const raw = el.originalTextarea.value.trim();
  if (!raw) {
    showToast('Paste some text or select a sample first.');
    el.originalTextarea.focus();
    return;
  }

  if (incrementSeed) {
    state.seed += 1;
  }

  const result = humanizeText(raw, {
    mode: state.mode,
    intensity: state.intensity,
    seed: state.seed,
  });

  state.lastResult = result;
  renderOutputView();

  if (saveToHistory && result.output) {
    await saveRewrite({
      mode: result.mode,
      intensity: result.intensity,
      originalText: raw,
      humanizedText: result.output,
      originalScore: result.originalAnalysis.humanScore,
      humanizedScore: result.outputAnalysis.humanScore,
      cuesRemoved: Math.max(0, result.originalAnalysis.cueCount - result.outputAnalysis.cueCount),
      edits: result.edits,
    });
    state.history = await listHistory();
    renderHistory();
  }
}

function loadSample(sampleId) {
  const sample = SAMPLES.find((s) => s.id === sampleId);
  if (!sample) return;

  for (const btn of el.samplePresets.querySelectorAll('.sample-btn')) {
    btn.classList.toggle('active', btn.dataset.sample === sampleId);
  }

  state.mode = sample.mode;
  state.seed = 0;
  savePreferences({ mode: state.mode });
  syncModeAndIntensityUI();

  if (state.inspectCues) {
    setInspectCues(false);
  }
  el.originalTextarea.value = sample.text;
  updateInputMetrics();
  runHumanize({ saveToHistory: true });
}

function openSupabaseModal() {
  el.supabaseModal.classList.remove('hidden');
  el.closeSupabaseModalBtn.focus();
}

function closeSupabaseModal() {
  el.supabaseModal.classList.add('hidden');
  el.supabaseStatusBtn.focus();
}

function bindEvents() {
  el.themeToggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    applyTheme(next);
    savePreferences({ theme: next });
  });

  el.modeSelector.addEventListener('click', (event) => {
    const btn = event.target.closest('.seg-btn');
    if (!btn) return;
    state.mode = btn.dataset.mode;
    savePreferences({ mode: state.mode });
    syncModeAndIntensityUI();
    if (el.originalTextarea.value.trim() && state.lastResult) {
      runHumanize({ saveToHistory: false });
    }
  });

  el.intensitySelector.addEventListener('click', (event) => {
    const btn = event.target.closest('.seg-btn');
    if (!btn) return;
    state.intensity = btn.dataset.intensity;
    savePreferences({ intensity: state.intensity });
    syncModeAndIntensityUI();
    if (el.originalTextarea.value.trim() && state.lastResult) {
      runHumanize({ saveToHistory: false });
    }
  });

  el.samplePresets.addEventListener('click', (event) => {
    const btn = event.target.closest('.sample-btn');
    if (!btn) return;
    loadSample(btn.dataset.sample);
  });

  el.originalTextarea.addEventListener('input', () => {
    for (const btn of el.samplePresets.querySelectorAll('.sample-btn')) {
      btn.classList.remove('active');
    }
    updateInputMetrics();
  });

  el.originalTextarea.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      runHumanize({ saveToHistory: true });
    }
  });

  el.inspectCuesBtn.addEventListener('click', () => {
    setInspectCues(!state.inspectCues);
  });

  el.pasteBtn.addEventListener('click', async () => {
    try {
      const clip = await navigator.clipboard.readText();
      if (!clip) {
        showToast('Clipboard is empty.');
        return;
      }
      if (state.inspectCues) setInspectCues(false);
      el.originalTextarea.value = clip;
      updateInputMetrics();
      showToast('Pasted from clipboard.');
    } catch {
      el.originalTextarea.focus();
      showToast('Press Ctrl+V / Cmd+V in the draft box to paste.');
    }
  });

  el.clearBtn.addEventListener('click', () => {
    if (state.inspectCues) setInspectCues(false);
    el.originalTextarea.value = '';
    state.lastResult = null;
    for (const btn of el.samplePresets.querySelectorAll('.sample-btn')) {
      btn.classList.remove('active');
    }
    updateInputMetrics();
    renderOutputView();
    el.originalTextarea.focus();
  });

  el.humanizeBtn.addEventListener('click', () => {
    runHumanize({ saveToHistory: true });
  });

  el.regenerateBtn.addEventListener('click', () => {
    runHumanize({ incrementSeed: true, saveToHistory: true });
  });

  el.viewCleanBtn.addEventListener('click', () => {
    state.outputView = 'clean';
    renderOutputView();
  });

  el.viewDiffBtn.addEventListener('click', () => {
    state.outputView = 'diff';
    renderOutputView();
  });

  el.toggleEditsBtn.addEventListener('click', () => {
    state.editsExpanded = !state.editsExpanded;
    renderOutputView();
  });

  el.copyBtn.addEventListener('click', async () => {
    const text = state.lastResult?.output;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      el.copyBtn.textContent = 'Copied';
      showToast('Humanized prose copied to clipboard.');
      window.setTimeout(() => {
        el.copyBtn.textContent = 'Copy';
      }, 1600);
    } catch {
      showToast('Select the output pane and press Ctrl+C / Cmd+C.');
    }
  });

  el.exportBtn.addEventListener('click', () => {
    const text = state.lastResult?.output;
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cadence-humanized-${state.mode}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Exported humanized draft as .txt.');
  });

  el.historyList.addEventListener('click', async (event) => {
    const btn = event.target.closest('button[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;
    const item = state.history.find((entry) => entry.id === id);

    if (action === 'load' && item) {
      state.mode = item.mode;
      state.intensity = item.intensity;
      syncModeAndIntensityUI();
      if (state.inspectCues) setInspectCues(false);
      el.originalTextarea.value = item.originalText;
      updateInputMetrics();
      state.lastResult = humanizeText(item.originalText, {
        mode: item.mode,
        intensity: item.intensity,
        seed: state.seed,
      });
      renderOutputView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('Loaded rewrite into studio.');
    } else if (action === 'copy' && item) {
      try {
        await navigator.clipboard.writeText(item.humanizedText);
        showToast('Copied saved rewrite.');
      } catch {
        showToast('Could not access clipboard.');
      }
    } else if (action === 'delete') {
      state.history = await deleteHistoryItem(id);
      renderHistory();
      showToast('Removed history item.');
    }
  });

  el.clearHistoryBtn.addEventListener('click', async () => {
    state.history = await clearHistory();
    renderHistory();
    showToast('Cleared local history.');
  });

  el.supabaseStatusBtn.addEventListener('click', openSupabaseModal);
  el.closeSupabaseModalBtn.addEventListener('click', closeSupabaseModal);
  el.doneSupabaseModalBtn.addEventListener('click', closeSupabaseModal);
  el.supabaseModal.addEventListener('click', (event) => {
    if (event.target === el.supabaseModal) closeSupabaseModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !el.supabaseModal.classList.contains('hidden')) {
      closeSupabaseModal();
    }
  });

  el.copyEnvBtn.addEventListener('click', async () => {
    const template = 'VITE_SUPABASE_URL=\nVITE_SUPABASE_ANON_KEY=\nVITE_HUMANIZE_API_URL=\n';
    try {
      await navigator.clipboard.writeText(template);
      showToast('Copied .env template.');
    } catch {
      showToast('Could not copy template to clipboard.');
    }
  });
}

async function init() {
  const prefs = getPreferences();
  state.mode = prefs.mode || 'standard';
  state.intensity = prefs.intensity || 'balanced';
  applyTheme(prefs.theme || 'light');
  syncModeAndIntensityUI();

  const status = getStorageStatus();
  el.supabaseStatusLabel.textContent = status.label;
  el.supabaseStatusBtn.classList.toggle('connected', status.connected);
  if (status.connected) {
    el.modalStatusSummary.innerHTML =
      'Supabase environment variables are configured. Finish wiring <code class="inline-code">@supabase/supabase-js</code> in <code class="inline-code">src/lib/supabase.js</code> to persist history to Postgres.';
  }

  state.history = await listHistory();
  renderHistory();
  bindEvents();

  // Preload the Essay sample in the draft box without filling history on initial load
  const initialSample = SAMPLES[0];
  el.originalTextarea.value = initialSample.text;
  state.mode = initialSample.mode;
  syncModeAndIntensityUI();
  updateInputMetrics();
  renderOutputView();
}

init();
