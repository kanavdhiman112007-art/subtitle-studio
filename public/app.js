const form = document.getElementById('transcribeForm');
const fileInput = document.getElementById('fileInput');
const recordBtn = document.getElementById('recordBtn');
const recordStatus = document.getElementById('recordStatus');
const recordingList = document.getElementById('recordingList');
const statusEl = document.getElementById('status');
const submitBtn = document.getElementById('submitBtn');
const localDownloadHeader = document.getElementById('localDownloadHeader');
const transcriptText = document.getElementById('transcriptText');
const srtText = document.getElementById('srtText');
const transcriptPreview = document.getElementById('transcriptPreview');
const srtPreview = document.getElementById('srtPreview');
const downloadBtn = document.getElementById('downloadBtn');
const editTranscriptBtn = document.getElementById('editTranscriptBtn');
const editSubtitlesBtn = document.getElementById('editSubtitlesBtn');
const deleteTranscriptBtn = document.getElementById('deleteTranscriptBtn');
const deleteSrtBtn = document.getElementById('deleteSrtBtn');
const saveTranscriptBtn = document.getElementById('saveTranscriptBtn');
const compactOutputMode = document.getElementById('compactOutputMode');
const resultPanel = document.querySelector('.result');
const transcriptEditDialog = document.getElementById('transcriptEditDialog');
const transcriptEditText = document.getElementById('transcriptEditText');
const closeTranscriptEditBtn = document.getElementById('closeTranscriptEditBtn');
const cancelTranscriptEditBtn = document.getElementById('cancelTranscriptEditBtn');
const saveTranscriptDialogBtn = document.getElementById('saveTranscriptDialogBtn');
const transcriptEditMessage = document.getElementById('transcriptEditMessage');
const subtitleEditDialog = document.getElementById('subtitleEditDialog');
const subtitleEditText = document.getElementById('subtitleEditText');
const closeSubtitleEditBtn = document.getElementById('closeSubtitleEditBtn');
const cancelSubtitleEditBtn = document.getElementById('cancelSubtitleEditBtn');
const saveSubtitleDialogBtn = document.getElementById('saveSubtitleDialogBtn');
const subtitleEditMessage = document.getElementById('subtitleEditMessage');
const fixWithChatGptBtn = document.getElementById('fixWithChatGptBtn');
const fixWithClaudeBtn = document.getElementById('fixWithClaudeBtn');
const llmFixStatus = document.getElementById('llmFixStatus');
const hinglishPasteDialog = document.getElementById('hinglishPasteDialog');
const hinglishPasteBox = document.getElementById('hinglishPasteBox');
const hinglishPasteText = document.getElementById('hinglishPasteText');
const applyHinglishPasteBtn = document.getElementById('applyHinglishPasteBtn');
const clearHinglishPasteBtn = document.getElementById('clearHinglishPasteBtn');
const closeHinglishPasteBtn = document.getElementById('closeHinglishPasteBtn');
const promptDialog = document.getElementById('promptDialog');
const closePromptBtn = document.getElementById('closePromptBtn');
const llmPromptText = document.getElementById('llmPromptText');
const selectPromptBtn = document.getElementById('selectPromptBtn');
const originalBlock = document.getElementById('originalBlock');
const originalText = document.getElementById('originalText');
const hinglishEngine = document.getElementById('hinglishEngine');
const accountStatus = document.getElementById('accountStatus');
const settingsBtn = document.getElementById('settingsBtn');
const accountBtn = document.getElementById('accountBtn');
const logoutBtn = document.getElementById('logoutBtn');
const deleteAccountBtn = document.getElementById('deleteAccountBtn');
const authDialog = document.getElementById('authDialog');
const closeAuthBtn = document.getElementById('closeAuthBtn');
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const nameField = document.getElementById('nameField');
const authName = document.getElementById('authName');
const authEmail = document.getElementById('authEmail');
const authPassword = document.getElementById('authPassword');
const submitAuthBtn = document.getElementById('submitAuthBtn');
const googleLoginBtn = document.getElementById('googleLoginBtn');
const authMessage = document.getElementById('authMessage');
const accountDialog = document.getElementById('accountDialog');
const closeAccountBtn = document.getElementById('closeAccountBtn');
const accountName = document.getElementById('accountName');
const accountProvider = document.getElementById('accountProvider');
const accountNameInput = document.getElementById('accountNameInput');
const accountEmailInput = document.getElementById('accountEmailInput');
const saveAccountBtn = document.getElementById('saveAccountBtn');
const accountMessage = document.getElementById('accountMessage');
const settingsDialog = document.getElementById('settingsDialog');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const themeSelect = document.getElementById('themeSelect');
const avatarPreview = document.getElementById('avatarPreview');
const profilePictureInput = document.getElementById('profilePictureInput');
const removeProfilePictureBtn = document.getElementById('removeProfilePictureBtn');
const rememberApiKeys = document.getElementById('rememberApiKeys');
const settingsAssemblyKey = document.getElementById('settingsAssemblyKey');
const settingsOpenAiKey = document.getElementById('settingsOpenAiKey');
const saveSettingsBtn = document.getElementById('saveSettingsBtn');
const clearSavedKeysBtn = document.getElementById('clearSavedKeysBtn');
const settingsMessage = document.getElementById('settingsMessage');
const settingsApiKeyMode = document.getElementById('settingsApiKeyMode');
const settingsStorageStatus = document.getElementById('settingsStorageStatus');
const settingsSyncProvider = document.getElementById('settingsSyncProvider');
const apiKeyMode = document.getElementById('apiKeyMode');
const apiKeyModeHelp = document.getElementById('apiKeyModeHelp');
const apiKeyInput = document.getElementById('apiKey');
const openAiKeyInput = document.getElementById('openAiKey');
const apiKeyGuideBtn = document.getElementById('apiKeyGuideBtn');
const apiKeyGuideDialog = document.getElementById('apiKeyGuideDialog');
const closeApiKeyGuideBtn = document.getElementById('closeApiKeyGuideBtn');
const languageCode = document.getElementById('languageCode');
const captionMode = document.getElementById('captionMode');
const fixedWordsField = document.getElementById('fixedWordsField');
const smartWordsField = document.getElementById('smartWordsField');
const openAiModel = document.getElementById('openAiModel');
const customOpenAiModel = document.getElementById('customOpenAiModel');
const customOpenAiModelField = document.getElementById('customOpenAiModelField');
const loadOpenAiModelsBtn = document.getElementById('loadOpenAiModelsBtn');
const openAiModelStatus = document.getElementById('openAiModelStatus');
const mobileSubmitBtn = document.getElementById('mobileSubmitBtn');
const mobileStatusToast = document.getElementById('mobileStatusToast');
const transcriptHistoryList = document.getElementById('transcriptHistoryList');
const voiceHistoryList = document.getElementById('voiceHistoryList');
const voiceHistoryCount = document.getElementById('voiceHistoryCount');
const voiceHistoryProgress = document.getElementById('voiceHistoryProgress');
const latestVoiceName = document.getElementById('latestVoiceName');
const latestVoiceDate = document.getElementById('latestVoiceDate');
const newRecordingShortcut = document.getElementById('newRecordingShortcut');
const accountView = document.getElementById('accountView');
const accountPageAvatar = document.getElementById('accountPageAvatar');
const accountPageName = document.getElementById('accountPageName');
const accountPageEmail = document.getElementById('accountPageEmail');
const accountPageProvider = document.getElementById('accountPageProvider');
const accountPageRole = document.getElementById('accountPageRole');
const accountPageSyncStatus = document.getElementById('accountPageSyncStatus');
const accountPageNameInput = document.getElementById('accountPageNameInput');
const accountPageEmailInput = document.getElementById('accountPageEmailInput');
const accountPagePictureInput = document.getElementById('accountPagePictureInput');
const accountPageRemovePictureBtn = document.getElementById('accountPageRemovePictureBtn');
const accountPageSaveBtn = document.getElementById('accountPageSaveBtn');
const accountPageLogoutBtn = document.getElementById('accountPageLogoutBtn');
const accountPageLoginBtn = document.getElementById('accountPageLoginBtn');
const accountPageSignupBtn = document.getElementById('accountPageSignupBtn');
const accountPageGoogleBtn = document.getElementById('accountPageGoogleBtn');
const accountPageMessage = document.getElementById('accountPageMessage');
const accountPageSignedOutMessage = document.getElementById('accountPageSignedOutMessage');
const accountOpenSettingsBtn = document.getElementById('accountOpenSettingsBtn');
const accountThemeShortcut = document.getElementById('accountThemeShortcut');
const accountThemeSelect = document.getElementById('accountThemeSelect');
const accountLanguageSelect = document.getElementById('accountLanguageSelect');
const accountClearHistoryBtn = document.getElementById('accountClearHistoryBtn');
const accountPageDeleteBtn = document.getElementById('accountPageDeleteBtn');
const accountStorageProvider = document.getElementById('accountStorageProvider');
const accountStorageBadge = document.getElementById('accountStorageBadge');
const startBuildingBtn = document.getElementById('startBuildingBtn');
const startBuildingTriggers = Array.from(document.querySelectorAll('[data-start-building]'));
const dashboardSettingsBtn = document.getElementById('dashboardSettingsBtn');
const dashboardUploadPanel = document.getElementById('dashboardUploadPanel');
const dashboardUploadName = document.getElementById('dashboardUploadName');
const dashboardUploadMeta = document.getElementById('dashboardUploadMeta');
const dashboardGenerateBtn = document.getElementById('dashboardGenerateBtn');
const dashboardRecentCount = document.getElementById('dashboardRecentCount');
const dashboardExportCount = document.getElementById('dashboardExportCount');
const dashboardDraftCount = document.getElementById('dashboardDraftCount');
const sourcePreviewPanel = document.getElementById('sourcePreviewPanel');
const sourcePreviewVideo = document.getElementById('sourcePreviewVideo');
const sourcePreviewAudio = document.getElementById('sourcePreviewAudio');
const sourcePreviewEmpty = document.getElementById('sourcePreviewEmpty');
const sourcePreviewName = document.getElementById('sourcePreviewName');
const sourcePreviewMeta = document.getElementById('sourcePreviewMeta');
const sourcePreviewPlayBtn = document.getElementById('sourcePreviewPlayBtn');
const sourcePreviewClearBtn = document.getElementById('sourcePreviewClearBtn');
const siteFeedbackFooter = document.querySelector('.siteFeedbackFooter');
const footerFeedbackBtn = document.getElementById('footerFeedbackBtn');
const footerBugBtn = document.getElementById('footerBugBtn');
const feedbackDialog = document.getElementById('feedbackDialog');
const feedbackTitle = document.getElementById('feedbackTitle');
const feedbackPrompt = document.getElementById('feedbackPrompt');
const feedbackText = document.getElementById('feedbackText');
const feedbackEmail = document.getElementById('feedbackEmail');
const feedbackMessage = document.getElementById('feedbackMessage');
const closeFeedbackBtn = document.getElementById('closeFeedbackBtn');
const skipFeedbackBtn = document.getElementById('skipFeedbackBtn');
const sendFeedbackBtn = document.getElementById('sendFeedbackBtn');
const feedbackTabButtons = Array.from(document.querySelectorAll('[data-feedback-type]'));
const appViews = Array.from(document.querySelectorAll('.appView'));
const viewButtons = Array.from(document.querySelectorAll('[data-view-button]'));

let mediaRecorder;
let recordedChunks = [];
let recordedFiles = [];
let activeRecordingIndex = -1;
let latestSrt = '';
let latestFileName = 'subtitles.srt';
let authMode = 'login';
let currentUser = null;
let googleLoginEnabled = false;
let onlineAccountStorage = false;
let onlineStoreProvider = 'local';
let recordingStartedAt = 0;
let activeVoiceAudio = null;
let activeVoiceId = null;
let activeVoiceFrame = null;
let waveformBackfillRunning = false;
let compactOutputModeTouched = false;
let statusToastTimer = null;
let feedbackType = 'feedback';
let feedbackSource = 'footer';
let pendingDashboardUpload = false;
let sourcePreviewUrl = '';
const SIGN_IN_ICON = '<span class="material-symbols-outlined" aria-hidden="true">account_circle</span>';

function formatRoleLabel(role = 'user') {
  return String(role || 'user')
    .replace(/[^a-z]/gi, '')
    .toLowerCase()
    .replace(/^./, (letter) => letter.toUpperCase()) || 'User';
}
const STORAGE_KEYS = {
  theme: 'subtitleStudio.theme',
  rememberKeys: 'subtitleStudio.rememberKeys',
  assemblyMode: 'subtitleStudio.assemblyApiKeyMode',
  assemblyKey: 'subtitleStudio.assemblyApiKey',
  openAiKey: 'subtitleStudio.openAiApiKey',
  transcriptHistory: 'subtitleStudio.transcriptHistory',
  voiceHistory: 'subtitleStudio.voiceHistory',
  latestResult: 'subtitleStudio.latestResult',
  defaultLanguage: 'subtitleStudio.defaultLanguage'
};
const CHUNKED_UPLOAD_THRESHOLD = 2 * 1024 * 1024;
const UPLOAD_CHUNK_SIZE = 2 * 1024 * 1024;
const MAX_UPLOAD_BYTES = 25 * 1024 * 1024;        // hard cap after any local audio extraction
const MAX_RAW_INPUT_BYTES = 500 * 1024 * 1024;    // reject huge raw videos before even decoding
const LOCAL_AUDIO_SAMPLE_RATE = 16000;            // mono 16 kHz is plenty for speech-to-text
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1']);
const isLocalEnvironment = LOCAL_HOSTS.has(window.location.hostname) || window.location.protocol === 'file:';

function initLocalDownloads() {
  if (localDownloadHeader) {
    localDownloadHeader.hidden = true;
  }
}

function initVercelWebAnalytics() {
  if (isLocalEnvironment || document.querySelector('script[data-vercel-analytics]')) return;

  window.va = window.va || function () {
    (window.vaq = window.vaq || []).push(arguments);
  };

  window.va('beforeSend', (event) => {
    if (event.url.includes('/downloads/')) return null;
    return event;
  });

  const script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/insights/script.js';
  script.dataset.vercelAnalytics = 'true';
  document.head.appendChild(script);
}

function trackSiteEvent(name, data = {}) {
  if (typeof window.va !== 'function' || isLocalEnvironment) return;
  window.va('event', { name, data });
}

function setFeedbackType(type = 'feedback') {
  feedbackType = type === 'bug' ? 'bug' : 'feedback';
  feedbackTabButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.feedbackType === feedbackType);
  });

  if (feedbackTitle) feedbackTitle.textContent = feedbackType === 'bug' ? 'Report a bug' : 'Give feedback';
  if (feedbackPrompt) {
    feedbackPrompt.textContent = feedbackType === 'bug'
      ? 'What broke? Add the steps, device, and what you expected.'
      : 'How was your SRT export? What should be better?';
  }
  if (feedbackText) {
    feedbackText.placeholder = feedbackType === 'bug'
      ? 'Example: I clicked Generate SRT on iPhone and the button covered the output...'
      : 'Example: The subtitles were accurate, but the export flow could be faster...';
  }
}

function openFeedbackDialog(type = 'feedback', source = 'footer') {
  if (!feedbackDialog) return;
  feedbackSource = source;
  setFeedbackType(type);
  if (feedbackMessage) feedbackMessage.textContent = '';
  if (feedbackEmail && currentUser?.email && !feedbackEmail.value) {
    feedbackEmail.value = currentUser.email;
  }
  if (!feedbackDialog.open) feedbackDialog.showModal();
  requestAnimationFrame(() => feedbackText?.focus());
}

function closeFeedbackDialog() {
  if (feedbackDialog?.open) feedbackDialog.close();
}

async function submitFeedback() {
  const message = (feedbackText?.value || '').trim();
  if (!message) {
    if (feedbackMessage) feedbackMessage.textContent = feedbackType === 'bug'
      ? 'Write what happened before sending the bug report.'
      : 'Write your feedback before sending.';
    return;
  }

  sendFeedbackBtn.disabled = true;
  if (feedbackMessage) feedbackMessage.textContent = 'Sending...';

  try {
    const response = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        type: feedbackType,
        message,
        email: feedbackEmail?.value || '',
        source: feedbackSource,
        fileName: latestFileName || '',
        page: window.location.href,
        viewport: `${window.innerWidth}x${window.innerHeight}`
      })
    });
    const data = await readJson(response);
    if (!response.ok) throw new Error(data.error || 'Could not send feedback.');

    trackSiteEvent('Feedback Submitted', { type: feedbackType, source: feedbackSource });
    if (feedbackMessage) feedbackMessage.textContent = 'Thanks. Your message was saved.';
    if (feedbackText) feedbackText.value = '';
    window.setTimeout(closeFeedbackDialog, 900);
  } catch (error) {
    if (feedbackMessage) feedbackMessage.textContent = error.message;
  } finally {
    sendFeedbackBtn.disabled = false;
  }
}

initLocalDownloads();
initVercelWebAnalytics();

function setStatus(message) {
  statusEl.textContent = message;
  showMobileStatus(message);
}

function formatElapsedTime(totalSeconds) {
  const safeSeconds = Math.max(0, Math.round(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = String(safeSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function showMobileStatus(message, options = {}) {
  if (!mobileStatusToast) return;
  const text = String(message || '').trim();
  const isGenerating = document.body.classList.contains('is-generating');
  const shouldShow = text && (isGenerating || options.force);

  window.clearTimeout(statusToastTimer);
  mobileStatusToast.hidden = !shouldShow;
  mobileStatusToast.classList.toggle('isError', options.type === 'error');
  mobileStatusToast.classList.toggle('isDone', options.type === 'done');

  const icon = mobileStatusToast.querySelector('.material-symbols-outlined');
  const label = mobileStatusToast.querySelector('strong');
  if (icon) {
    icon.textContent = options.type === 'error'
      ? 'error'
      : options.type === 'done'
        ? 'check_circle'
        : 'hourglass_empty';
  }
  if (label) label.textContent = text;

  const shouldAutoClose = shouldShow && (options.force || !isGenerating);
  if (shouldAutoClose) {
    statusToastTimer = window.setTimeout(() => {
      mobileStatusToast.hidden = true;
    }, options.duration || 5000);
  }
}

function setButtonLabel(button, label) {
  const textNode = Array.from(button.childNodes).find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
  if (textNode) {
    textNode.textContent = label;
  } else {
    button.append(document.createTextNode(label));
  }
}

function setGeneratingState(isGenerating) {
  document.body.classList.toggle('is-generating', isGenerating);
  submitBtn.classList.toggle('isGenerating', isGenerating);
  mobileSubmitBtn.classList.toggle('isGenerating', isGenerating);
  submitBtn.setAttribute('aria-busy', isGenerating ? 'true' : 'false');
  mobileSubmitBtn.setAttribute('aria-busy', isGenerating ? 'true' : 'false');
  setButtonLabel(submitBtn, isGenerating ? 'Generating...' : 'Generate SRT');
  setButtonLabel(mobileSubmitBtn, isGenerating ? 'Generating...' : 'Generate SRT');
  if (!isGenerating && mobileStatusToast && !mobileStatusToast.classList.contains('isDone') && !mobileStatusToast.classList.contains('isError')) {
    mobileStatusToast.hidden = true;
  }
  updateMobileSubmitVisibility();
}

function isMobileLayout() {
  return window.matchMedia('(max-width: 720px)').matches;
}

function isFullDesktopSubmitLayout() {
  return window.matchMedia('(min-width: 1360px) and (min-height: 720px) and (min-aspect-ratio: 16/9)').matches;
}

function updateMobileSubmitVisibility() {
  if (!mobileSubmitBtn || !submitBtn) return;
  const rect = submitBtn.getBoundingClientRect();
  const bottomDockSpace = 96;
  const realButtonVisible = rect.top < (window.innerHeight - bottomDockSpace) && rect.bottom > 0;
  const realButtonStillBelow = rect.top >= (window.innerHeight - bottomDockSpace);
  const canUseFloatingSubmit = !isFullDesktopSubmitLayout();
  const shouldFloat = canUseFloatingSubmit
    && document.body.dataset.view === 'editor'
    && realButtonStillBelow
    && !realButtonVisible;
  mobileSubmitBtn.hidden = !shouldFloat;
  mobileSubmitBtn.classList.toggle('isVisible', shouldFloat);
}

function applyCompactOutputMode() {
  if (!resultPanel || !compactOutputMode) return;
  resultPanel.dataset.outputMode = compactOutputMode.value || 'both';
  keepOutputAtTop();
}

function isMobileOutputLayout() {
  return window.matchMedia('(max-width: 720px)').matches;
}

function chooseDefaultOutputMode(transcript = '', srt = '') {
  if (!compactOutputMode || compactOutputModeTouched || !isMobileOutputLayout()) return;
  if (srt.trim()) {
    compactOutputMode.value = 'srt';
  } else if (transcript.trim()) {
    compactOutputMode.value = 'transcript';
  } else {
    compactOutputMode.value = 'srt';
  }
  applyCompactOutputMode();
}

function setOutputText(transcript = '', srt = '') {
  setTranscriptEditing(false);
  document.body.classList.toggle('has-output', Boolean(transcript.trim() || srt.trim()));
  transcriptText.value = transcript;
  srtText.value = srt;
  transcriptPreview.textContent = transcript;
  srtPreview.textContent = srt;
  transcriptPreview.classList.toggle('empty', !transcript.trim());
  srtPreview.classList.toggle('empty', !srt.trim());
  if (editTranscriptBtn) editTranscriptBtn.disabled = !transcript.trim();
  if (editSubtitlesBtn) editSubtitlesBtn.disabled = !srt.trim();
  if (deleteTranscriptBtn) deleteTranscriptBtn.disabled = !transcript.trim();
  if (deleteSrtBtn) deleteSrtBtn.disabled = !srt.trim();
  chooseDefaultOutputMode(transcript, srt);
  keepOutputAtTop();
}

function setHinglishPasteVisible(isVisible) {
  if (!hinglishPasteDialog) return;
  if (hinglishPasteBox) hinglishPasteBox.hidden = false;

  if (isVisible) {
    if (!hinglishPasteDialog.open) hinglishPasteDialog.showModal();
    requestAnimationFrame(() => hinglishPasteText?.focus());
    return;
  }

  if (hinglishPasteDialog.open) hinglishPasteDialog.close();
}

function setTranscriptEditing(isEditing) {
  if (isEditing) {
    openTranscriptEditor();
    return;
  }
  if (transcriptEditDialog?.open) transcriptEditDialog.close();
  transcriptText.hidden = true;
  transcriptText.readOnly = true;
  transcriptPreview.hidden = false;
  if (editTranscriptBtn) editTranscriptBtn.hidden = false;
  if (saveTranscriptBtn) saveTranscriptBtn.hidden = true;
  document.body.classList.remove('is-transcript-editing');
}

function openTranscriptEditor() {
  const currentTranscript = transcriptText.value || transcriptPreview.textContent || '';
  if (!currentTranscript.trim()) {
    setStatus('Generate or open a transcript before editing.');
    return;
  }

  transcriptEditText.value = currentTranscript;
  transcriptEditMessage.textContent = '';
  document.body.classList.add('is-transcript-editing');
  transcriptEditDialog.showModal();
  requestAnimationFrame(() => {
    transcriptEditText.focus();
    transcriptEditText.setSelectionRange(transcriptEditText.value.length, transcriptEditText.value.length);
  });
}

function openSubtitleEditor() {
  const currentSrt = latestSrt || srtText.value || srtPreview.textContent || '';
  if (!currentSrt.trim()) {
    setStatus('Generate or open SRT subtitles before editing.');
    return;
  }

  subtitleEditText.value = currentSrt;
  if (subtitleEditMessage) subtitleEditMessage.textContent = '';
  subtitleEditDialog.showModal();
  requestAnimationFrame(() => {
    subtitleEditText.focus();
    subtitleEditText.setSelectionRange(subtitleEditText.value.length, subtitleEditText.value.length);
  });
}

function closeSubtitleEditor() {
  if (subtitleEditDialog?.open) subtitleEditDialog.close();
}

function deleteTranscriptOutput() {
  const currentTranscript = transcriptText.value || transcriptPreview.textContent || '';
  if (!currentTranscript.trim()) return;

  const currentSrt = latestSrt || srtText.value || srtPreview.textContent || '';
  latestSrt = currentSrt;
  originalText.value = '';
  originalBlock.hidden = true;
  setOutputText('', currentSrt);
  if (compactOutputMode && currentSrt.trim()) {
    compactOutputMode.value = 'srt';
    applyCompactOutputMode();
  }
  saveCurrentOutput();
  setStatus('Raw transcript deleted.');
}

function deleteSrtOutput() {
  const currentSrt = latestSrt || srtText.value || srtPreview.textContent || '';
  if (!currentSrt.trim()) return;

  const currentTranscript = transcriptText.value || transcriptPreview.textContent || '';
  latestSrt = '';
  setOutputText(currentTranscript, '');
  if (compactOutputMode && currentTranscript.trim()) {
    compactOutputMode.value = 'transcript';
    applyCompactOutputMode();
  }
  downloadBtn.disabled = true;
  saveCurrentOutput();
  setStatus('SRT subtitles deleted.');
}

function parseSrtBlocks(srt = '') {
  return srt
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      const timingLine = lines.find((line) => line.includes('-->'));
      if (!timingLine) return null;
      const text = lines
        .filter((line) => !/^\d+$/.test(line) && !line.includes('-->'))
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
      return {
        timing: timingLine,
        text,
        wordCount: text ? text.split(/\s+/).filter(Boolean).length : 0
      };
    })
    .filter(Boolean);
}

function rebuildSrtFromTranscript(transcript = '', baseSrt = '') {
  const blocks = parseSrtBlocks(baseSrt);
  const words = transcript.replace(/\s+/g, ' ').trim().split(/\s+/).filter(Boolean);
  if (!blocks.length || !words.length) return baseSrt;

  const totalOriginalWords = blocks.reduce((sum, block) => sum + Math.max(1, block.wordCount), 0);
  let cursor = 0;
  const rebuilt = blocks.map((block, index) => {
    const remainingWords = words.length - cursor;
    const remainingBlocks = blocks.length - index;
    const proportionalCount = Math.max(1, Math.round((Math.max(1, block.wordCount) / totalOriginalWords) * words.length));
    const safeCount = index === blocks.length - 1
      ? remainingWords
      : Math.min(remainingWords - Math.max(0, remainingBlocks - 1), proportionalCount);
    const chunk = words.slice(cursor, cursor + Math.max(1, safeCount));
    cursor += chunk.length;
    return [index + 1, block.timing, chunk.join(' ')].join('\n');
  });

  if (cursor < words.length && rebuilt.length) {
    rebuilt[rebuilt.length - 1] += ` ${words.slice(cursor).join(' ')}`;
  }

  return rebuilt.join('\n\n');
}

function saveEditedTranscript() {
  const editedTranscript = (transcriptEditDialog?.open ? transcriptEditText.value : transcriptText.value).trim();
  if (!editedTranscript) {
    const message = 'Transcript is empty. Add text before saving.';
    if (transcriptEditMessage) transcriptEditMessage.textContent = message;
    setStatus(message);
    return;
  }

  const rebuiltSrt = rebuildSrtFromTranscript(editedTranscript, latestSrt || srtText.value);
  latestSrt = rebuiltSrt;
  setOutputText(editedTranscript, rebuiltSrt);
  downloadBtn.disabled = !latestSrt;
  saveCurrentOutput();
  setStatus('Transcript saved and SRT dialogue updated.');
  if (transcriptEditMessage) transcriptEditMessage.textContent = '';
}

function saveEditedSubtitles() {
  const editedSrt = (subtitleEditText?.value || '').trim();
  if (!editedSrt) {
    const message = 'SRT is empty. Add subtitles before saving.';
    if (subtitleEditMessage) subtitleEditMessage.textContent = message;
    setStatus(message);
    return;
  }

  if (!/-->\s*\d{2}:\d{2}:\d{2},\d{3}/.test(editedSrt)) {
    const shouldContinue = confirm('This does not look like standard SRT timing. Save it anyway?');
    if (!shouldContinue) return;
  }

  latestSrt = editedSrt;
  setOutputText(transcriptText.value, editedSrt);
  downloadBtn.disabled = false;
  if (editSubtitlesBtn) editSubtitlesBtn.disabled = false;
  saveCurrentOutput();
  setStatus('Subtitles saved. Download will use this edited SRT.');
  if (subtitleEditMessage) subtitleEditMessage.textContent = '';
  closeSubtitleEditor();
}

function cleanPastedSrt(value = '') {
  let text = value.trim();
  if (text.startsWith('```')) {
    text = text.replace(/^```(?:srt|text)?\s*/i, '').replace(/```$/i, '').trim();
  }
  return text;
}

function makeHinglishFileName(fileName = 'subtitles.srt') {
  if (/-hinglish\.srt$/i.test(fileName)) return fileName;
  return fileName.toLowerCase().endsWith('.srt')
    ? fileName.replace(/\.srt$/i, '-hinglish.srt')
    : `${fileName}-hinglish.srt`;
}

function saveCurrentOutput() {
  try {
    localStorage.setItem(STORAGE_KEYS.latestResult, JSON.stringify({
      text: transcriptText.value || '',
      srt: latestSrt || srtText.value || '',
      originalText: originalText.value || '',
      fileName: latestFileName || 'subtitles.srt',
      savedAt: new Date().toISOString()
    }));
  } catch {
    // Local storage can be unavailable in strict browser privacy modes.
  }
}

function applyPastedHinglishSrt() {
  const pastedSrt = cleanPastedSrt(hinglishPasteText?.value || '');
  if (!pastedSrt) {
    llmFixStatus.textContent = 'Paste the Hinglish SRT from ChatGPT or Claude first.';
    return;
  }

  if (!/^\s*\d+\s*[\r\n]+[\s\S]*?\d{2}:\d{2}:\d{2},\d{3}\s*-->\s*\d{2}:\d{2}:\d{2},\d{3}/m.test(pastedSrt)) {
    llmFixStatus.textContent = 'That does not look like SRT yet. Paste only the corrected subtitle output.';
    return;
  }

  setOutputText(transcriptText.value, pastedSrt);
  latestSrt = pastedSrt;
  latestFileName = makeHinglishFileName(latestFileName);
  downloadBtn.disabled = false;
  saveCurrentOutput();
  llmFixStatus.textContent = 'Hinglish SRT applied. Download .srt will now use this version.';
  setStatus('Hinglish subtitles are ready to download.');
  setHinglishPasteVisible(false);
}

function resetOutputScroll() {
  [transcriptText, srtText, originalText, transcriptPreview, srtPreview].forEach((element) => {
    element.scrollTop = 0;
    element.scrollLeft = 0;
    if ('setSelectionRange' in element) {
      try {
        element.setSelectionRange(0, 0);
      } catch {
        // Readonly textareas in older browsers can refuse selection changes.
      }
    }
  });
}

function keepOutputAtTop() {
  resetOutputScroll();
  requestAnimationFrame(resetOutputScroll);
  window.setTimeout(resetOutputScroll, 120);
}

function saveLatestResult(data, file) {
  try {
    localStorage.setItem(STORAGE_KEYS.latestResult, JSON.stringify({
      text: data.text || '',
      srt: data.srt || '',
      originalText: data.originalText || '',
      fileName: data.fileName || file?.name || 'subtitles.srt',
      savedAt: new Date().toISOString()
    }));
  } catch {
    // Private browsing or full storage should not block generation.
  }
}

function restoreLatestResult() {
  try {
    const latest = JSON.parse(localStorage.getItem(STORAGE_KEYS.latestResult) || 'null');
    if (!latest?.text && !latest?.srt) return;
    setOutputText(latest.text || '', latest.srt || '');
    originalText.value = latest.originalText || '';
    originalBlock.hidden = !(latest.originalText && latest.originalText !== latest.text);
    latestSrt = latest.srt || '';
    latestFileName = latest.fileName || 'subtitles.srt';
    downloadBtn.disabled = !latestSrt;
  } catch {
    localStorage.removeItem(STORAGE_KEYS.latestResult);
  }
}

function buildHinglishFixPrompt() {
  const srt = srtText.value.trim();
  if (!srt) {
    throw new Error('Generate or paste SRT first.');
  }

  return [
    'Convert the subtitle dialogue from Hindi/Devanagari or awkward transliteration into natural spoken Hinglish in Latin script.',
    '',
    'Rules:',
    '- Keep the SRT numbering exactly the same.',
    '- Keep every timestamp exactly the same.',
    '- Preserve blank lines and valid .srt formatting.',
    '- Only change subtitle dialogue lines.',
    '- Keep names, brands, English words, numbers, and punctuation natural.',
    '- Do not add explanations, markdown, notes, or extra text.',
    '- Return only the corrected SRT.',
    '',
    'SRT to fix:',
    srt
  ].join('\n');
}

async function copyPromptAndOpen(url, label) {
  try {
    const prompt = buildHinglishFixPrompt();
    let copied = false;
    try {
      await navigator.clipboard.writeText(prompt);
      copied = true;
    } catch {
      llmPromptText.value = prompt;
      promptDialog.showModal();
      promptDialog.addEventListener('close', () => setHinglishPasteVisible(true), { once: true });
      requestAnimationFrame(() => {
        llmPromptText.focus();
        llmPromptText.select();
      });
    }
    llmFixStatus.textContent = copied
      ? `${label} opened. Prompt copied; paste it in the chat box.`
      : `${label} opened. Copy the selected prompt from the popup and paste it.`;
    if (copied) setHinglishPasteVisible(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  } catch (error) {
    llmFixStatus.textContent = error.message;
  }
}

async function readJson(response) {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    if (response.status === 413) {
      throw new Error('That file was too large for one web upload. The app now uses chunked upload for large files; refresh and try again.');
    }
    throw new Error(`Server returned ${response.status}. Refresh the app and try again.`);
  }
}

function formDataToPlainObject(formData) {
  const payload = {};
  formData.forEach((value, key) => {
    if (key !== 'audio') payload[key] = typeof value === 'string' ? value : '';
  });
  return payload;
}

function makeUploadId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

// ── Local audio extraction ─────────────────────────────────────────────────
// Decodes the audio track from a video file using the browser's AudioContext,
// downmixes to mono and resamples to 16 kHz, then encodes as PCM WAV.
// Result is small enough for speech transcription (a 30-min clip ≈ 55 MB raw
// becomes ≈ 11 MB after extraction), avoiding any server-side ffmpeg work.

function audioBufferToMono16kWav(buffer) {
  const sourceRate = buffer.sampleRate;
  const sourceLen = buffer.length;

  // Downmix all channels to a single mono Float32Array
  const channels = [];
  for (let c = 0; c < buffer.numberOfChannels; c += 1) channels.push(buffer.getChannelData(c));
  const mono = new Float32Array(sourceLen);
  for (let i = 0; i < sourceLen; i += 1) {
    let sum = 0;
    for (let c = 0; c < channels.length; c += 1) sum += channels[c][i];
    mono[i] = sum / channels.length;
  }

  // Linear-interpolation resample to 16 kHz
  const ratio = sourceRate / LOCAL_AUDIO_SAMPLE_RATE;
  const newLen = Math.floor(sourceLen / ratio);
  const resampled = new Float32Array(newLen);
  for (let i = 0; i < newLen; i += 1) {
    const idx = i * ratio;
    const i0 = Math.floor(idx);
    const i1 = Math.min(i0 + 1, sourceLen - 1);
    const frac = idx - i0;
    resampled[i] = mono[i0] * (1 - frac) + mono[i1] * frac;
  }

  // 16-bit PCM mono WAV
  const dataSize = resampled.length * 2;
  const buf = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buf);
  let p = 0;
  const writeStr = (s) => { for (let i = 0; i < s.length; i += 1) view.setUint8(p++, s.charCodeAt(i)); };
  writeStr('RIFF');
  view.setUint32(p, 36 + dataSize, true); p += 4;
  writeStr('WAVE');
  writeStr('fmt ');
  view.setUint32(p, 16, true); p += 4;
  view.setUint16(p, 1, true); p += 2;                       // PCM
  view.setUint16(p, 1, true); p += 2;                       // mono
  view.setUint32(p, LOCAL_AUDIO_SAMPLE_RATE, true); p += 4;
  view.setUint32(p, LOCAL_AUDIO_SAMPLE_RATE * 2, true); p += 4;
  view.setUint16(p, 2, true); p += 2;                       // block align
  view.setUint16(p, 16, true); p += 2;                      // 16-bit
  writeStr('data');
  view.setUint32(p, dataSize, true); p += 4;
  for (let i = 0; i < resampled.length; i += 1) {
    const s = Math.max(-1, Math.min(1, resampled[i]));
    view.setInt16(p, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    p += 2;
  }
  return new Blob([buf], { type: 'audio/wav' });
}

async function extractAudioFromVideo(file, onProgress) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) {
    throw new Error('This browser cannot decode audio locally. Try a Chromium-based browser, or upload an audio file directly.');
  }
  if (typeof onProgress === 'function') onProgress('Reading video file...');
  const arrayBuffer = await file.arrayBuffer();

  if (typeof onProgress === 'function') onProgress('Extracting audio from video...');
  const ctx = new AC();
  let audioBuffer;
  try {
    audioBuffer = await ctx.decodeAudioData(arrayBuffer.slice(0));
  } catch (e) {
    try { await ctx.close(); } catch {}
    throw new Error('Could not extract audio from this video format. Try MP4 / MOV / WebM, or upload the audio track directly.');
  }
  try { await ctx.close(); } catch {}

  if (typeof onProgress === 'function') onProgress('Encoding 16 kHz mono WAV...');
  const wavBlob = audioBufferToMono16kWav(audioBuffer);
  const baseName = (file.name || 'audio').replace(/\.[^/.]+$/, '');
  return new File([wavBlob], `${baseName}.wav`, { type: 'audio/wav' });
}

async function uploadInChunks(file, formData, controller) {
  const uploadId = makeUploadId();
  const total = Math.ceil(file.size / UPLOAD_CHUNK_SIZE);

  for (let index = 0; index < total; index += 1) {
    const start = index * UPLOAD_CHUNK_SIZE;
    const chunk = file.slice(start, Math.min(file.size, start + UPLOAD_CHUNK_SIZE));
    const chunkForm = new FormData();
    chunkForm.set('uploadId', uploadId);
    chunkForm.set('index', String(index));
    chunkForm.set('total', String(total));
    chunkForm.set('fileName', file.name || 'upload');
    chunkForm.set('mimeType', file.type || '');
    chunkForm.set('chunk', chunk, `${file.name || 'upload'}.part${index}`);
    setStatus(`Uploading large file... chunk ${index + 1}/${total}`);

    const chunkResponse = await fetch('/api/upload-chunk', {
      method: 'POST',
      body: chunkForm,
      signal: controller.signal
    });
    const chunkData = await readJson(chunkResponse);
    if (!chunkResponse.ok) throw new Error(chunkData.error || 'Large file upload failed.');
  }

  setStatus('Large file uploaded. Rebuilding it for transcription...');
  const payload = {
    ...formDataToPlainObject(formData),
    uploadId,
    total: String(total),
    fileName: file.name || 'upload',
    mimeType: file.type || ''
  };

  return fetch('/api/transcribe-chunked', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
    signal: controller.signal
  });
}

function readStoredList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function writeStoredList(key, items) {
  localStorage.setItem(key, JSON.stringify(items.slice(0, 10)));
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  }).format(new Date(value));
}

function formatDuration(seconds = 0) {
  const total = Math.max(0, Math.round(Number(seconds) || 0));
  const minutes = Math.floor(total / 60);
  const remainder = String(total % 60).padStart(2, '0');
  return `${minutes}:${remainder}`;
}

function getSrtDurationSeconds(srt = '') {
  const matches = Array.from(srt.matchAll(/-->\s*(\d{2}):(\d{2}):(\d{2}),(\d{3})/g));
  const last = matches.at(-1);
  if (!last) return 0;
  const [, hours, minutes, seconds, milliseconds] = last;
  return (Number(hours) * 3600) + (Number(minutes) * 60) + Number(seconds) + (Number(milliseconds) / 1000);
}

function getLanguageLabel() {
  return languageCode.options[languageCode.selectedIndex]?.textContent || 'Auto detect';
}

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[char]);
}

function makeHistoryPreview(value = '', limit = 96) {
  const clean = String(value || 'Saved transcript').replace(/\s+/g, ' ').trim();
  if (clean.length <= limit) return clean;
  return `${clean.slice(0, limit - 1).trim()}...`;
}

function waveformMarkup(source = '', count = 32) {
  if (Array.isArray(source) && source.length) {
    return source.map((peak) => {
      const height = Math.max(8, Math.min(100, Math.round((Number(peak) || 0) * 100)));
      return `<span style="height:${height}%"></span>`;
    }).join('');
  }

  const seed = source || 'subtitle-studio';
  return Array.from({ length: count }, (_, index) => {
    const code = seed.charCodeAt(index % seed.length) || 17;
    const height = 18 + ((code + index * 11) % 72);
    return `<span style="height:${height}%"></span>`;
  }).join('');
}

function formatFileSize(bytes = 0) {
  if (!bytes) return '0 MB';
  const mb = bytes / 1024 / 1024;
  if (mb < 1) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${mb.toFixed(mb >= 10 ? 0 : 1)} MB`;
}

function updateDashboardStats() {
  const transcripts = readStoredList(STORAGE_KEYS.transcriptHistory);
  const voices = readStoredList(STORAGE_KEYS.voiceHistory);
  const exportsReady = transcripts.filter((item) => (item.srt || '').trim()).length;

  if (dashboardRecentCount) dashboardRecentCount.textContent = String(transcripts.length);
  if (dashboardExportCount) dashboardExportCount.textContent = String(exportsReady);
  if (dashboardDraftCount) dashboardDraftCount.textContent = String(voices.length);
}

function clearSourcePreview() {
  if (sourcePreviewUrl) {
    URL.revokeObjectURL(sourcePreviewUrl);
    sourcePreviewUrl = '';
  }
  if (sourcePreviewVideo) {
    sourcePreviewVideo.pause();
    sourcePreviewVideo.removeAttribute('src');
    sourcePreviewVideo.hidden = true;
    sourcePreviewVideo.load();
  }
  if (sourcePreviewAudio) {
    sourcePreviewAudio.pause();
    sourcePreviewAudio.removeAttribute('src');
    sourcePreviewAudio.hidden = true;
    sourcePreviewAudio.load();
  }
  if (sourcePreviewEmpty) sourcePreviewEmpty.hidden = false;
  if (sourcePreviewPanel) sourcePreviewPanel.hidden = true;
  if (sourcePreviewName) sourcePreviewName.textContent = 'Ready for your upload';
  if (sourcePreviewMeta) sourcePreviewMeta.textContent = 'Choose a video or audio file from the dashboard or editor.';
  if (sourcePreviewPlayBtn) sourcePreviewPlayBtn.disabled = true;
  if (dashboardUploadPanel) dashboardUploadPanel.hidden = true;
  if (dashboardUploadName) dashboardUploadName.textContent = 'No file selected';
  if (dashboardUploadMeta) dashboardUploadMeta.textContent = 'Choose an audio or video file to start a subtitle build.';
  if (dashboardGenerateBtn) dashboardGenerateBtn.disabled = true;
}

function updateSelectedSource(file) {
  if (!file) {
    clearSourcePreview();
    return;
  }

  if (sourcePreviewUrl) URL.revokeObjectURL(sourcePreviewUrl);
  sourcePreviewUrl = URL.createObjectURL(file);
  const isVideo = file.type.startsWith('video/');
  const isAudio = file.type.startsWith('audio/');
  const fileMeta = `${formatFileSize(file.size)} · ${file.type || 'media file'}`;

  if (sourcePreviewPanel) sourcePreviewPanel.hidden = false;
  if (sourcePreviewEmpty) sourcePreviewEmpty.hidden = isVideo || isAudio;
  if (sourcePreviewName) sourcePreviewName.textContent = file.name || 'Selected media';
  if (sourcePreviewMeta) sourcePreviewMeta.textContent = fileMeta;

  if (sourcePreviewVideo) {
    sourcePreviewVideo.hidden = !isVideo;
    if (isVideo) {
      sourcePreviewVideo.src = sourcePreviewUrl;
      sourcePreviewVideo.load();
    } else {
      sourcePreviewVideo.pause();
      sourcePreviewVideo.removeAttribute('src');
    }
  }

  if (sourcePreviewAudio) {
    sourcePreviewAudio.hidden = !isAudio;
    if (isAudio) {
      sourcePreviewAudio.src = sourcePreviewUrl;
      sourcePreviewAudio.load();
    } else {
      sourcePreviewAudio.pause();
      sourcePreviewAudio.removeAttribute('src');
    }
  }

  if (sourcePreviewPlayBtn) sourcePreviewPlayBtn.disabled = !(isVideo || isAudio);
  if (dashboardUploadPanel) dashboardUploadPanel.hidden = false;
  if (dashboardUploadName) dashboardUploadName.textContent = file.name || 'Selected media';
  if (dashboardUploadMeta) dashboardUploadMeta.textContent = fileMeta;
  if (dashboardGenerateBtn) dashboardGenerateBtn.disabled = false;
}

function playSourcePreview() {
  const player = !sourcePreviewVideo?.hidden ? sourcePreviewVideo : (!sourcePreviewAudio?.hidden ? sourcePreviewAudio : null);
  if (!player) return;
  player.play().catch(() => {
    setStatus('Preview is ready. Press play on the media controls if the browser blocks autoplay.');
  });
}

function startBuilding() {
  pendingDashboardUpload = true;
  setView('dashboard');
  setStatus('Choose the video or audio file you want to subtitle.');
  window.setTimeout(() => fileInput.click(), 80);
}

function generateFromDashboardUpload() {
  if (!fileInput.files[0] && !getActiveRecording()) {
    startBuilding();
    return;
  }
  setView('editor');
  window.setTimeout(() => {
    sourcePreviewPanel?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    playSourcePreview();
    if (typeof form.requestSubmit === 'function') {
      form.requestSubmit(submitBtn);
    } else {
      submitBtn.click();
    }
  }, 120);
}

function setView(view) {
  const nextView = ['home', 'dashboard', 'editor', 'transcription', 'voice', 'tutorial', 'account'].includes(view) ? view : 'home';
  appViews.forEach((section) => {
    const isActive = (
      (nextView === 'home' && section.id === 'homeView') ||
      (nextView === 'dashboard' && section.id === 'dashboardView') ||
      (nextView === 'editor' && section.id === 'editorView') ||
      (nextView === 'transcription' && section.id === 'transcriptionHistory') ||
      (nextView === 'voice' && section.id === 'voiceHistory') ||
      (nextView === 'tutorial' && section.id === 'tutorialView') ||
      (nextView === 'account' && section.id === 'accountView')
    );
    section.hidden = !isActive;
  });

  viewButtons.forEach((button) => {
    const buttonView = button.dataset.viewButton;
    button.classList.toggle('active', buttonView === nextView);
  });

  updateMobileSubmitVisibility();
  document.body.dataset.view = nextView;
  trackSiteEvent('View Opened', { view: nextView });

  if (nextView === 'transcription') renderTranscriptHistory();
  if (nextView === 'voice') renderVoiceHistory();
  if (nextView === 'account') renderAccountPage();
  if (nextView === 'dashboard') updateDashboardStats();

  const footerTarget = {
    home: '#homeView',
    dashboard: '#dashboardView .dashboardCanvas',
    editor: '#editorView .result',
    transcription: '#transcriptionHistory .historyCanvas',
    voice: '#voiceHistory .historyCanvas',
    tutorial: '#tutorialView .historyCanvas',
    account: '#accountView .accountCanvas',
  }[nextView];
  const targetPane = footerTarget ? document.querySelector(footerTarget) : null;
  if (siteFeedbackFooter && targetPane && siteFeedbackFooter.parentElement !== targetPane) {
    targetPane.appendChild(siteFeedbackFooter);
  }

  const nextHash = nextView === 'home'
    ? '#home'
    : nextView === 'dashboard'
      ? '#dashboard'
      : nextView === 'editor'
        ? '#editorView'
        : nextView === 'transcription'
          ? '#transcriptionHistory'
          : nextView === 'voice'
            ? '#voiceHistory'
            : nextView === 'tutorial'
              ? '#tutorial'
              : '#account';
  if (location.hash !== nextHash) {
    history.replaceState(null, '', nextHash);
  }
}

function getViewFromHash(hash = location.hash) {
  if (hash === '#home' || hash === '') return 'home';
  if (hash === '#dashboard') return 'dashboard';
  if (hash === '#transcriptionHistory') return 'transcription';
  if (hash === '#voiceHistory') return 'voice';
  if (hash === '#tutorial') return 'tutorial';
  if (hash === '#account') return 'account';
  return 'editor';
}

function openAccountPanel() {
  if (!currentUser) {
    setAuthMode('login');
    authDialog.showModal();
    return;
  }
  setView('account');
}

function isAppleMobileDevice() {
  const ua = navigator.userAgent || '';
  return /iPad|iPhone|iPod/.test(ua)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function triggerBrowserDownload(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function downloadText(text, fileName) {
  if (!text) return;

  const safeFileName = fileName || 'subtitles.srt';
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const isAppleMobile = isAppleMobileDevice();

  try {
    if (isAppleMobile && typeof File === 'function' && navigator.share) {
      const file = new File([blob], safeFileName, { type: 'text/plain' });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: safeFileName,
          text: 'Subtitle Studio SRT file'
        });
        setStatus('Save or share the SRT from the iOS share sheet.');
        openFeedbackDialog('feedback', 'download');
        return;
      }
    }
  } catch (error) {
    if (error?.name === 'AbortError') {
      setStatus('Download canceled.');
      return;
    }
  }

  if (isAppleMobile) {
    const url = URL.createObjectURL(blob);
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (opened) {
      setStatus('SRT opened in a new tab. Use Share, then Save to Files on iPhone.');
      openFeedbackDialog('feedback', 'download');
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      return;
    }
    URL.revokeObjectURL(url);
  }

  triggerBrowserDownload(blob, safeFileName);
  setStatus('Download started.');
  openFeedbackDialog('feedback', 'download');
}

function saveTranscriptHistory(data, sourceFile) {
  const srt = data.srt || '';
  const text = data.text || '';
  if (!srt && !text) return;

  const items = readStoredList(STORAGE_KEYS.transcriptHistory);
  items.unshift({
    id: makeId('transcript'),
    title: sourceFile?.name || data.fileName || 'Untitled transcript',
    fileName: data.fileName || 'subtitles.srt',
    createdAt: new Date().toISOString(),
    language: getLanguageLabel(),
    duration: getSrtDurationSeconds(srt),
    preview: text.replace(/\s+/g, ' ').trim().slice(0, 140),
    text,
    srt
  });
  writeStoredList(STORAGE_KEYS.transcriptHistory, items);
  renderTranscriptHistory();
  updateDashboardStats();
}

function renderTranscriptHistory() {
  const items = readStoredList(STORAGE_KEYS.transcriptHistory);
  if (!items.length) {
    transcriptHistoryList.innerHTML = `
      <div class="emptyHistory">
        <div>
          <span class="material-symbols-outlined">history</span>
          <strong>No saved transcripts yet.</strong>
          <p>Generate an SRT and it will appear here automatically.</p>
        </div>
      </div>`;
    return;
  }

  transcriptHistoryList.innerHTML = items.map((item) => `
    <article class="historyRow" data-id="${escapeHtml(item.id)}">
      <div class="historyFile">
        <span class="historyIcon material-symbols-outlined">movie</span>
        <div>
          <strong>${escapeHtml(item.title)}</strong>
          <p>"${escapeHtml(makeHistoryPreview(item.preview || item.text))}"</p>
        </div>
      </div>
      <div class="historyMeta">
        ${escapeHtml(formatDateTime(item.createdAt))}
        <small>${escapeHtml(item.language || 'Auto detect')}</small>
      </div>
      <div class="historyDuration">${item.duration ? escapeHtml(formatDuration(item.duration)) : 'Unknown'}</div>
      <div class="historyActions">
        <button type="button" title="Open" data-history-action="open-transcript" data-id="${escapeHtml(item.id)}"><span class="material-symbols-outlined">edit_square</span></button>
        <button type="button" title="Rename" data-history-action="rename-transcript" data-id="${escapeHtml(item.id)}"><span class="material-symbols-outlined">edit</span></button>
        <button type="button" title="Download SRT" data-history-action="download-transcript" data-id="${escapeHtml(item.id)}"><span class="material-symbols-outlined">download</span></button>
        <button type="button" class="danger" title="Delete" data-history-action="delete-transcript" data-id="${escapeHtml(item.id)}"><span class="material-symbols-outlined">delete</span></button>
      </div>
    </article>
  `).join('');
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function dataUrlToFile(dataUrl, name, type = 'audio/webm') {
  const [header, base64] = dataUrl.split(',');
  const mime = header.match(/data:(.*?);/)?.[1] || type;
  const binary = atob(base64 || '');
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return new File([bytes], name, { type: mime });
}

async function createAudioPeaks(file, count = 32) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass || !file?.arrayBuffer) return null;

  const context = new AudioContextClass();
  try {
    const buffer = await file.arrayBuffer();
    const audioBuffer = await context.decodeAudioData(buffer.slice(0));
    const channelData = audioBuffer.getChannelData(0);
    const bucketSize = Math.max(1, Math.floor(channelData.length / count));
    const peaks = Array.from({ length: count }, (_, bucketIndex) => {
      const start = bucketIndex * bucketSize;
      const end = bucketIndex === count - 1 ? channelData.length : Math.min(channelData.length, start + bucketSize);
      let sum = 0;
      let samples = 0;
      for (let sampleIndex = start; sampleIndex < end; sampleIndex += 1) {
        sum += Math.abs(channelData[sampleIndex]);
        samples += 1;
      }
      return samples ? sum / samples : 0;
    });
    const maxPeak = Math.max(...peaks, 0.01);
    return peaks.map((peak) => Math.max(0.08, Math.min(1, peak / maxPeak)));
  } catch {
    return null;
  } finally {
    if (context.state !== 'closed') context.close();
  }
}

function resetVoicePlaybackUi() {
  voiceHistoryList.querySelectorAll('[data-history-action="play-voice"]').forEach((button) => {
    button.title = 'Play';
    button.setAttribute('aria-label', 'Play recording');
    const icon = button.querySelector('.material-symbols-outlined');
    if (icon) icon.textContent = 'play_arrow';
  });
  voiceHistoryList.querySelectorAll('.voiceRow').forEach((row) => row.classList.remove('playing'));
  voiceHistoryList.querySelectorAll('[data-voice-current]').forEach((element) => {
    element.textContent = '0:00';
  });
  voiceHistoryList.querySelectorAll('[data-voice-progress]').forEach((element) => {
    element.style.width = '0%';
  });
}

function getVoiceRow(id) {
  return Array.from(voiceHistoryList.querySelectorAll('.voiceRow')).find((row) => row.dataset.id === id) || null;
}

function updateActiveVoicePlayback() {
  if (!activeVoiceAudio || !activeVoiceId) return;
  const row = getVoiceRow(activeVoiceId);
  if (!row) return;

  const duration = Number.isFinite(activeVoiceAudio.duration) && activeVoiceAudio.duration > 0
    ? activeVoiceAudio.duration
    : Number(row.dataset.duration) || 0;
  const progress = duration ? Math.min(100, (activeVoiceAudio.currentTime / duration) * 100) : 0;
  const current = row.querySelector('[data-voice-current]');
  const progressBar = row.querySelector('[data-voice-progress]');
  if (current) current.textContent = formatDuration(activeVoiceAudio.currentTime);
  if (progressBar) progressBar.style.width = `${progress}%`;

  activeVoiceFrame = requestAnimationFrame(updateActiveVoicePlayback);
}

function stopActiveVoicePlayback(reset = true) {
  if (activeVoiceFrame) {
    cancelAnimationFrame(activeVoiceFrame);
    activeVoiceFrame = null;
  }
  if (activeVoiceAudio) {
    activeVoiceAudio.pause();
    activeVoiceAudio.currentTime = 0;
  }
  activeVoiceAudio = null;
  activeVoiceId = null;
  if (reset) resetVoicePlaybackUi();
}

function playVoiceHistoryItem(item) {
  if (activeVoiceId === item.id && activeVoiceAudio && !activeVoiceAudio.paused) {
    stopActiveVoicePlayback(true);
    return;
  }

  stopActiveVoicePlayback(true);
  activeVoiceId = item.id;
  activeVoiceAudio = new Audio(item.dataUrl);

  const row = getVoiceRow(item.id);
  const button = row?.querySelector('[data-history-action="play-voice"]');
  const icon = button?.querySelector('.material-symbols-outlined');
  row?.classList.add('playing');
  if (button) {
    button.title = 'Pause';
    button.setAttribute('aria-label', 'Pause recording');
  }
  if (icon) icon.textContent = 'pause_circle';

  activeVoiceAudio.addEventListener('ended', () => stopActiveVoicePlayback(true), { once: true });
  activeVoiceAudio.addEventListener('pause', () => {
    if (activeVoiceAudio && activeVoiceAudio.ended) stopActiveVoicePlayback(true);
  });
  activeVoiceAudio.play()
    .then(() => updateActiveVoicePlayback())
    .catch((error) => {
      stopActiveVoicePlayback(true);
      setStatus(`Could not play recording: ${error.message}`);
    });
}

async function backfillMissingVoiceWaveforms(items) {
  const missingItems = items.filter((item) => item.dataUrl && (!Array.isArray(item.waveform) || !item.waveform.length));
  if (!missingItems.length || waveformBackfillRunning) return;

  waveformBackfillRunning = true;
  try {
    let changed = false;
    const nextItems = readStoredList(STORAGE_KEYS.voiceHistory);
    for (const item of missingItems) {
      const index = nextItems.findIndex((candidate) => candidate.id === item.id);
      if (index === -1 || nextItems[index].waveform?.length) continue;
      const file = dataUrlToFile(item.dataUrl, item.fileName || `${item.name}.webm`, item.type);
      const waveform = await createAudioPeaks(file);
      if (waveform?.length) {
        nextItems[index] = { ...nextItems[index], waveform };
        changed = true;
      }
    }
    if (changed) {
      writeStoredList(STORAGE_KEYS.voiceHistory, nextItems);
      renderVoiceHistory();
    }
  } finally {
    waveformBackfillRunning = false;
  }
}

async function saveVoiceHistory(file, durationSeconds) {
  try {
    const dataUrl = await fileToDataUrl(file);
    const waveform = await createAudioPeaks(file);
    const items = readStoredList(STORAGE_KEYS.voiceHistory);
    items.unshift({
      id: makeId('voice'),
      name: `Take ${String(items.length + 1).padStart(2, '0')} - Voice recording`,
      fileName: file.name,
      createdAt: new Date().toISOString(),
      duration: durationSeconds,
      size: file.size,
      type: file.type,
      dataUrl,
      waveform
    });
    writeStoredList(STORAGE_KEYS.voiceHistory, items);
    renderVoiceHistory();
    updateDashboardStats();
  } catch (error) {
    recordStatus.textContent = `Voice saved for this session only. History storage failed: ${error.message}`;
  }
}

function renderVoiceHistory() {
  const items = readStoredList(STORAGE_KEYS.voiceHistory);
  voiceHistoryCount.textContent = String(items.length);
  if (voiceHistoryProgress) {
    const progress = Math.min(100, Math.max(0, (items.length / 10) * 100));
    voiceHistoryProgress.style.setProperty('--voice-progress', `${progress}%`);
  }
  latestVoiceName.textContent = items[0]?.name || 'No clips yet';
  latestVoiceDate.textContent = items[0] ? formatDateTime(items[0].createdAt) : 'Record from the editor';
  const playingId = activeVoiceId;

  if (!items.length) {
    stopActiveVoicePlayback(false);
    voiceHistoryList.innerHTML = `
      <div class="emptyHistory">
        <div>
          <span class="material-symbols-outlined">mic_none</span>
          <strong>No saved voice recordings yet.</strong>
          <p>Record voice in the editor and your latest 10 takes will appear here.</p>
        </div>
      </div>`;
    return;
  }

  voiceHistoryList.innerHTML = items.map((item) => `
    <article class="voiceRow${playingId === item.id ? ' playing' : ''}" data-id="${escapeHtml(item.id)}" data-duration="${escapeHtml(item.duration || 0)}">
      <div class="voiceFile">
        <span class="voiceIcon material-symbols-outlined">graphic_eq</span>
        <div>
          <strong>${escapeHtml(item.name)}</strong>
          <small>${escapeHtml(((item.size || 0) / 1024 / 1024).toFixed(2))} MB</small>
        </div>
      </div>
      <div class="historyMeta">${escapeHtml(formatDateTime(item.createdAt))}</div>
      <div class="historyDuration">${escapeHtml(formatDuration(item.duration))}</div>
      <div class="voiceWaveform">
        <div class="voiceWaveformHeader">
          <span data-voice-current>0:00</span>
          <span>${escapeHtml(formatDuration(item.duration))}</span>
        </div>
        <div class="waveBars">${waveformMarkup(item.waveform || item.id)}</div>
        <div class="voiceProgressTrack"><i data-voice-progress style="width:0%"></i></div>
      </div>
      <div class="historyActions">
        <button type="button" title="${playingId === item.id ? 'Pause' : 'Play'}" aria-label="${playingId === item.id ? 'Pause recording' : 'Play recording'}" data-history-action="play-voice" data-id="${escapeHtml(item.id)}"><span class="material-symbols-outlined">${playingId === item.id ? 'pause_circle' : 'play_arrow'}</span></button>
        <button type="button" title="Use for transcription" data-history-action="use-voice" data-id="${escapeHtml(item.id)}"><span class="material-symbols-outlined">subtitles</span></button>
        <button type="button" title="Rename" data-history-action="rename-voice" data-id="${escapeHtml(item.id)}"><span class="material-symbols-outlined">edit</span></button>
        <button type="button" class="danger" title="Delete" data-history-action="delete-voice" data-id="${escapeHtml(item.id)}"><span class="material-symbols-outlined">delete</span></button>
      </div>
    </article>
  `).join('');
  backfillMissingVoiceWaveforms(items);
}

function updateStoredItem(key, id, updater) {
  const items = readStoredList(key);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;
  items[index] = updater(items[index]);
  writeStoredList(key, items);
  return items[index];
}

document.addEventListener('click', (event) => {
  const scrollButton = event.target.closest('[data-scroll-target]');
  if (scrollButton) {
    event.preventDefault();
    const target = document.querySelector(scrollButton.dataset.scrollTarget);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  const viewButton = event.target.closest('[data-view-button]');
  if (viewButton) {
    event.preventDefault();
    setView(viewButton.dataset.viewButton);
  }
});

transcriptHistoryList.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-history-action]');
  if (!button) return;
  const items = readStoredList(STORAGE_KEYS.transcriptHistory);
  const item = items.find((candidate) => candidate.id === button.dataset.id);
  if (!item) return;

  if (button.dataset.historyAction === 'open-transcript') {
    setOutputText(item.text || '', item.srt || '');
    latestSrt = item.srt || '';
    latestFileName = item.fileName || 'subtitles.srt';
    downloadBtn.disabled = !latestSrt;
    setStatus(`Opened ${item.title}`);
    setView('editor');
  }

  if (button.dataset.historyAction === 'rename-transcript') {
    const name = prompt('Rename transcript', item.title);
    if (!name) return;
    updateStoredItem(STORAGE_KEYS.transcriptHistory, item.id, (current) => ({ ...current, title: name.trim() || current.title }));
    renderTranscriptHistory();
  }

  if (button.dataset.historyAction === 'download-transcript') {
    await downloadText(item.srt || '', item.fileName || `${item.title || 'subtitles'}.srt`);
  }

  if (button.dataset.historyAction === 'delete-transcript') {
    writeStoredList(STORAGE_KEYS.transcriptHistory, items.filter((candidate) => candidate.id !== item.id));
    renderTranscriptHistory();
    updateDashboardStats();
  }
});

voiceHistoryList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-history-action]');
  if (!button) return;
  const items = readStoredList(STORAGE_KEYS.voiceHistory);
  const item = items.find((candidate) => candidate.id === button.dataset.id);
  if (!item) return;

  if (button.dataset.historyAction === 'play-voice') {
    playVoiceHistoryItem(item);
  }

  if (button.dataset.historyAction === 'use-voice') {
    const file = dataUrlToFile(item.dataUrl, item.fileName || `${item.name}.webm`, item.type);
    recordedFiles.unshift(file);
    recordedFiles = recordedFiles.slice(0, 5);
    activeRecordingIndex = 0;
    fileInput.value = '';
    updateSelectedSource(file);
    recordStatus.textContent = `Using ${item.name}`;
    renderRecordingList();
    setView('editor');
  }

  if (button.dataset.historyAction === 'rename-voice') {
    const name = prompt('Rename recording', item.name);
    if (!name) return;
    updateStoredItem(STORAGE_KEYS.voiceHistory, item.id, (current) => ({ ...current, name: name.trim() || current.name }));
    renderVoiceHistory();
  }

  if (button.dataset.historyAction === 'delete-voice') {
    if (activeVoiceId === item.id) stopActiveVoicePlayback(true);
    writeStoredList(STORAGE_KEYS.voiceHistory, items.filter((candidate) => candidate.id !== item.id));
    renderVoiceHistory();
    updateDashboardStats();
  }
});

function updateOptionalFields() {
  const engine = hinglishEngine.value;
  document.querySelectorAll('.openAiOption').forEach((element) => {
    element.hidden = engine !== 'openai';
  });
  document.querySelectorAll('.ollamaOption').forEach((element) => {
    element.hidden = engine !== 'ollama';
  });
}

function updateCaptionFields() {
  const smartMode = captionMode.value !== 'fixed';
  smartWordsField.hidden = !smartMode;
  fixedWordsField.hidden = smartMode;
}

function updateOpenAiModelField() {
  customOpenAiModelField.hidden = openAiModel.value !== 'custom';
}

function updateApiKeyMode() {
  const usingAppKey = apiKeyMode.value === 'app';
  apiKeyInput.disabled = usingAppKey;
  apiKeyInput.placeholder = usingAppKey ? 'Using free app API key for now' : 'Paste your own AssemblyAI key';
  apiKeyModeHelp.textContent = usingAppKey
    ? 'App API key is free for now and stored privately on the server. Your browser will not see it.'
    : 'Your own key uses your AssemblyAI account credits or billing.';
  localStorage.setItem(STORAGE_KEYS.assemblyMode, apiKeyMode.value);
}

hinglishEngine.addEventListener('change', updateOptionalFields);
captionMode.addEventListener('change', updateCaptionFields);
openAiModel.addEventListener('change', updateOpenAiModelField);
apiKeyMode.addEventListener('change', updateApiKeyMode);
updateOptionalFields();
updateCaptionFields();
updateOpenAiModelField();
updateApiKeyMode();

function applyTheme(theme) {
  const nextTheme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  themeSelect.value = nextTheme;
  if (accountThemeSelect) accountThemeSelect.value = nextTheme;
  localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
}

function applyDefaultLanguage(value = '') {
  const nextLanguage = ['en', 'hi'].includes(value) ? value : '';
  languageCode.value = nextLanguage;
  if (accountLanguageSelect) accountLanguageSelect.value = nextLanguage;
  localStorage.setItem(STORAGE_KEYS.defaultLanguage, nextLanguage);
}

function loadSettings() {
  applyTheme(localStorage.getItem(STORAGE_KEYS.theme) || 'dark');
  applyDefaultLanguage(localStorage.getItem(STORAGE_KEYS.defaultLanguage) || '');
  const shouldRemember = localStorage.getItem(STORAGE_KEYS.rememberKeys) === 'true';
  rememberApiKeys.checked = shouldRemember;
  apiKeyMode.value = localStorage.getItem(STORAGE_KEYS.assemblyMode) || 'app';
  if (settingsApiKeyMode) settingsApiKeyMode.value = apiKeyMode.value;
  settingsAssemblyKey.value = shouldRemember ? localStorage.getItem(STORAGE_KEYS.assemblyKey) || '' : '';
  settingsOpenAiKey.value = shouldRemember ? localStorage.getItem(STORAGE_KEYS.openAiKey) || '' : '';
  apiKeyInput.value = settingsAssemblyKey.value;
  openAiKeyInput.value = settingsOpenAiKey.value;
  updateApiKeyMode();
  applyAvatar();
  syncCloudStatus();
}

function syncCloudStatus() {
  const activeText = onlineAccountStorage
    ? 'Profile backup ready'
    : 'Profile saved on this device';

  if (accountPageSyncStatus) accountPageSyncStatus.textContent = activeText;
  if (accountStorageProvider) {
    accountStorageProvider.textContent = onlineAccountStorage
      ? 'Your account details are ready when you come back.'
      : 'Your profile is saved in this browser for now.';
  }
  if (accountStorageBadge) {
    accountStorageBadge.textContent = onlineAccountStorage ? 'Ready' : 'Device only';
    accountStorageBadge.classList.toggle('inactive', !onlineAccountStorage);
  }
  if (settingsStorageStatus) settingsStorageStatus.textContent = onlineAccountStorage ? 'Profile backup ready' : 'Saved on this device';
  if (settingsSyncProvider) {
    settingsSyncProvider.textContent = onlineAccountStorage
      ? 'Sign-in details are kept ready for your next visit.'
      : 'Sign in to keep your profile available later.';
  }
}

function setAccountMessage(message) {
  if (accountMessage) accountMessage.textContent = message;
  if (accountPageMessage) accountPageMessage.textContent = message;
  if (accountPageSignedOutMessage && !currentUser) accountPageSignedOutMessage.textContent = message;
}

function renderAccountPage() {
  document.body.classList.toggle('is-signed-in', Boolean(currentUser));
  document.body.classList.toggle('is-signed-out', !currentUser);
  if (accountThemeSelect) accountThemeSelect.value = themeSelect.value;
  if (accountLanguageSelect) accountLanguageSelect.value = languageCode.value;
  syncCloudStatus();
  applyAvatar();
}

function getFallbackInitials() {
  const text = currentUser?.name || accountStatus.textContent || 'Subtitle Studio';
  return text.replace(/\(.+\)/, '').trim().slice(0, 2).toUpperCase() || 'SS';
}

function safeCssImageUrl(url) {
  if (!url || url.includes('"') || url.includes('\\')) return '';
  return url;
}

function applyAvatar(initials = getFallbackInitials()) {
  const image = safeCssImageUrl(currentUser?.profilePicture || '');
  document.body.classList.toggle('is-signed-in', Boolean(currentUser));
  document.body.classList.toggle('is-signed-out', !currentUser);

  accountBtn.classList.toggle('signedOut', !currentUser);
  accountBtn.classList.toggle('hasImage', Boolean(currentUser && image));
  accountBtn.style.backgroundImage = currentUser && image ? `url("${image}")` : '';
  accountBtn.innerHTML = currentUser
    ? (image ? '' : initials)
    : SIGN_IN_ICON;
  accountBtn.title = currentUser ? 'Account settings' : 'Sign in';
  accountBtn.setAttribute('aria-label', currentUser ? 'Open account settings' : 'Sign in');

  avatarPreview.classList.toggle('hasImage', Boolean(currentUser && image));
  avatarPreview.style.backgroundImage = currentUser && image ? `url("${image}")` : '';
  avatarPreview.textContent = currentUser ? (image ? '' : initials) : 'SS';

  if (accountPageAvatar) {
    accountPageAvatar.classList.toggle('hasImage', Boolean(currentUser && image));
    accountPageAvatar.style.backgroundImage = currentUser && image ? `url("${image}")` : '';
    accountPageAvatar.textContent = currentUser ? (image ? '' : initials) : 'SS';
  }

  accountName.textContent = currentUser?.name || 'Profile';
  accountProvider.textContent = currentUser ? `Signed in with ${currentUser.provider}` : 'Sign in to add a profile picture';
  accountNameInput.value = currentUser?.name || '';
  accountEmailInput.value = currentUser?.email || '';

  if (accountPageName) accountPageName.textContent = currentUser?.name || 'Profile';
  if (accountPageEmail) accountPageEmail.textContent = currentUser?.email || 'Sign in to sync your studio profile';
  if (accountPageProvider) {
    accountPageProvider.innerHTML = currentUser
      ? `<span class="material-symbols-outlined" aria-hidden="true">cloud_done</span>${currentUser.provider}`
      : '<span class="material-symbols-outlined" aria-hidden="true">cloud_off</span>Signed out';
  }
  if (accountPageRole) {
    const role = currentUser?.role || 'user';
    accountPageRole.hidden = !currentUser;
    accountPageRole.dataset.role = role;
    accountPageRole.innerHTML = `<span class="material-symbols-outlined" aria-hidden="true">verified_user</span>${formatRoleLabel(role)}`;
  }
  if (accountPageNameInput) accountPageNameInput.value = currentUser?.name || '';
  if (accountPageEmailInput) accountPageEmailInput.value = currentUser?.email || '';
  syncCloudStatus();
}

async function saveAccountProfile() {
  if (!currentUser) {
    setAccountMessage('Sign in before editing account details.');
    return;
  }

  const usingAccountPage = accountView && !accountView.hidden;
  const nameInput = usingAccountPage && accountPageNameInput ? accountPageNameInput : accountNameInput;
  const emailInput = usingAccountPage && accountPageEmailInput ? accountPageEmailInput : accountEmailInput;

  setAccountMessage('Saving account...');
  saveAccountBtn.disabled = true;
  if (accountPageSaveBtn) accountPageSaveBtn.disabled = true;

  try {
    const response = await fetch('/api/auth/profile', {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        name: nameInput.value.trim(),
        email: emailInput.value.trim()
      })
    });
    const data = await readJson(response);
    if (!response.ok) throw new Error(data.error || 'Could not save account.');
    currentUser = data.user;
    accountStatus.textContent = `${currentUser.name} (${currentUser.provider})`;
    applyAvatar(currentUser.name ? currentUser.name.slice(0, 2).toUpperCase() : undefined);
    setAccountMessage('Account updated.');
  } catch (error) {
    setAccountMessage(error.message);
  } finally {
    saveAccountBtn.disabled = false;
    if (accountPageSaveBtn) accountPageSaveBtn.disabled = false;
  }
}

function saveSettings() {
  try {
    const shouldRemember = rememberApiKeys.checked;
    localStorage.setItem(STORAGE_KEYS.rememberKeys, shouldRemember ? 'true' : 'false');
    applyTheme(themeSelect.value);
    if (settingsApiKeyMode) {
      apiKeyMode.value = settingsApiKeyMode.value;
      localStorage.setItem(STORAGE_KEYS.assemblyMode, settingsApiKeyMode.value);
      updateApiKeyMode();
    }

    if (shouldRemember) {
      localStorage.setItem(STORAGE_KEYS.assemblyKey, settingsAssemblyKey.value.trim());
      localStorage.setItem(STORAGE_KEYS.openAiKey, settingsOpenAiKey.value.trim());
      apiKeyInput.value = settingsAssemblyKey.value.trim();
      openAiKeyInput.value = settingsOpenAiKey.value.trim();
      settingsMessage.textContent = 'Settings saved on this device.';
    } else {
      localStorage.removeItem(STORAGE_KEYS.assemblyKey);
      localStorage.removeItem(STORAGE_KEYS.openAiKey);
      settingsAssemblyKey.value = '';
      settingsOpenAiKey.value = '';
      settingsMessage.textContent = 'Key remembering is off. Saved keys were cleared.';
    }
  } catch {
    settingsMessage.textContent = 'Could not save settings (storage unavailable).';
  }
  syncCloudStatus();
}

function clearSavedKeys() {
  localStorage.removeItem(STORAGE_KEYS.assemblyKey);
  localStorage.removeItem(STORAGE_KEYS.openAiKey);
  localStorage.setItem(STORAGE_KEYS.rememberKeys, 'false');
  rememberApiKeys.checked = false;
  settingsAssemblyKey.value = '';
  settingsOpenAiKey.value = '';
  apiKeyInput.value = '';
  openAiKeyInput.value = '';
  settingsMessage.textContent = 'Saved keys cleared.';
}

function clearTranscriptHistoryFromAccount() {
  if (!confirm('Clear saved transcript history from this device?')) return;
  localStorage.removeItem(STORAGE_KEYS.transcriptHistory);
  renderTranscriptHistory();
  setAccountMessage('Saved transcript history cleared on this device.');
}

async function deleteAccount() {
  if (!currentUser) {
    setAccountMessage('Sign in before deleting an account.');
    return;
  }

  const confirmed = confirm('Delete this account permanently? This removes your saved account profile from the database.');
  if (!confirmed) return;

  setAccountMessage('Deleting account...');
  if (deleteAccountBtn) deleteAccountBtn.disabled = true;
  if (accountPageDeleteBtn) accountPageDeleteBtn.disabled = true;

  try {
    const response = await fetch('/api/auth/account', { method: 'DELETE' });
    const data = await readJson(response);
    if (!response.ok) throw new Error(data.error || 'Could not delete account.');
    currentUser = null;
    if (accountDialog.open) accountDialog.close();
    await refreshAccount();
    setView('account');
    setAccountMessage('Account deleted.');
  } catch (error) {
    setAccountMessage(error.message);
  } finally {
    if (deleteAccountBtn) deleteAccountBtn.disabled = false;
    if (accountPageDeleteBtn) accountPageDeleteBtn.disabled = false;
  }
}

async function loadOpenAiModels() {
  openAiModelStatus.textContent = 'Loading models...';
  loadOpenAiModelsBtn.disabled = true;

  try {
    const response = await fetch('/api/openai/models', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ openAiKey: openAiKeyInput.value.trim() })
    });
    const data = await readJson(response);
    if (!response.ok) throw new Error(data.error || 'Could not load models.');

    const current = openAiModel.value;
    const modelIds = Array.from(new Set([...(data.models || []), current].filter(Boolean)));
    openAiModel.innerHTML = '';
    modelIds.forEach((modelId) => {
      const option = document.createElement('option');
      option.value = modelId;
      option.textContent = modelId;
      openAiModel.appendChild(option);
    });
    const custom = document.createElement('option');
    custom.value = 'custom';
    custom.textContent = 'Custom model ID';
    openAiModel.appendChild(custom);
    openAiModel.value = modelIds.includes(current) ? current : modelIds[0] || 'custom';
    updateOpenAiModelField();
    openAiModelStatus.textContent = `${modelIds.length} available text models loaded.`;
  } catch (error) {
    openAiModelStatus.textContent = error.message;
  } finally {
    loadOpenAiModelsBtn.disabled = false;
  }
}

async function saveProfilePictureData(profilePicture) {
  const response = await fetch('/api/auth/profile-picture', {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ profilePicture })
  });
  const data = await readJson(response);
  if (!response.ok) throw new Error(data.error || 'Could not save profile picture.');
  currentUser = data.user;
  accountStatus.textContent = `${currentUser.name} (${currentUser.provider})`;
  applyAvatar(currentUser.name.slice(0, 2).toUpperCase());
}

function saveProfilePicture(file) {
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    setAccountMessage('Choose an image file.');
    return;
  }
  if (file.size > 2 * 1024 * 1024) {
    setAccountMessage('Profile picture must be under 2 MB.');
    return;
  }

  const reader = new FileReader();
  reader.onload = async () => {
    if (!currentUser) {
      setAccountMessage('Sign in before adding a profile picture.');
      return;
    }
    setAccountMessage('Saving profile picture...');
    try {
      await saveProfilePictureData(reader.result);
      setAccountMessage('Profile picture saved for this account.');
    } catch (error) {
      setAccountMessage(error.message);
    }
  };
  reader.readAsDataURL(file);
}

settingsBtn.addEventListener('click', () => {
  settingsMessage.textContent = '';
  if (settingsApiKeyMode) settingsApiKeyMode.value = apiKeyMode.value;
  settingsAssemblyKey.value = rememberApiKeys.checked ? apiKeyInput.value : '';
  settingsOpenAiKey.value = rememberApiKeys.checked ? openAiKeyInput.value : '';
  syncCloudStatus();
  settingsDialog.showModal();
});

accountBtn.addEventListener('click', () => {
  openAccountPanel();
});
closeAccountBtn.addEventListener('click', () => accountDialog.close());
closeSettingsBtn.addEventListener('click', () => settingsDialog.close());
themeSelect.addEventListener('change', () => applyTheme(themeSelect.value));
languageCode.addEventListener('change', () => applyDefaultLanguage(languageCode.value));
if (accountThemeSelect) accountThemeSelect.addEventListener('change', () => applyTheme(accountThemeSelect.value));
if (accountLanguageSelect) accountLanguageSelect.addEventListener('change', () => applyDefaultLanguage(accountLanguageSelect.value));
if (settingsApiKeyMode) settingsApiKeyMode.addEventListener('change', () => {
  apiKeyMode.value = settingsApiKeyMode.value;
  updateApiKeyMode();
});
profilePictureInput.addEventListener('change', () => saveProfilePicture(profilePictureInput.files[0]));
if (accountPagePictureInput) accountPagePictureInput.addEventListener('change', () => saveProfilePicture(accountPagePictureInput.files[0]));
removeProfilePictureBtn.addEventListener('click', () => {
  profilePictureInput.value = '';
  if (!currentUser) {
    setAccountMessage('Sign in before changing profile picture.');
    return;
  }
  setAccountMessage('Removing profile picture...');
  saveProfilePictureData('')
    .then(() => {
      setAccountMessage('Profile picture removed.');
    })
    .catch((error) => {
      setAccountMessage(error.message);
    });
});
if (accountPageRemovePictureBtn) accountPageRemovePictureBtn.addEventListener('click', () => {
  if (accountPagePictureInput) accountPagePictureInput.value = '';
  removeProfilePictureBtn.click();
});
saveAccountBtn.addEventListener('click', saveAccountProfile);
if (accountPageSaveBtn) accountPageSaveBtn.addEventListener('click', saveAccountProfile);
if (accountPageDeleteBtn) accountPageDeleteBtn.addEventListener('click', deleteAccount);
saveSettingsBtn.addEventListener('click', saveSettings);
clearSavedKeysBtn.addEventListener('click', clearSavedKeys);
if (accountClearHistoryBtn) accountClearHistoryBtn.addEventListener('click', clearTranscriptHistoryFromAccount);
if (editTranscriptBtn) editTranscriptBtn.addEventListener('click', () => setTranscriptEditing(true));
if (editSubtitlesBtn) editSubtitlesBtn.addEventListener('click', openSubtitleEditor);
if (deleteTranscriptBtn) deleteTranscriptBtn.addEventListener('click', deleteTranscriptOutput);
if (deleteSrtBtn) deleteSrtBtn.addEventListener('click', deleteSrtOutput);
if (saveTranscriptBtn) saveTranscriptBtn.addEventListener('click', saveEditedTranscript);
if (compactOutputMode) {
  compactOutputMode.addEventListener('change', () => {
    compactOutputModeTouched = true;
    applyCompactOutputMode();
  });
}
if (closeTranscriptEditBtn) closeTranscriptEditBtn.addEventListener('click', () => setTranscriptEditing(false));
if (cancelTranscriptEditBtn) cancelTranscriptEditBtn.addEventListener('click', () => setTranscriptEditing(false));
if (saveTranscriptDialogBtn) saveTranscriptDialogBtn.addEventListener('click', saveEditedTranscript);
if (closeSubtitleEditBtn) closeSubtitleEditBtn.addEventListener('click', closeSubtitleEditor);
if (cancelSubtitleEditBtn) cancelSubtitleEditBtn.addEventListener('click', closeSubtitleEditor);
if (saveSubtitleDialogBtn) saveSubtitleDialogBtn.addEventListener('click', saveEditedSubtitles);
if (deleteAccountBtn) deleteAccountBtn.addEventListener('click', deleteAccount);
loadOpenAiModelsBtn.addEventListener('click', loadOpenAiModels);
apiKeyInput.addEventListener('input', () => {
  if (rememberApiKeys.checked) settingsAssemblyKey.value = apiKeyInput.value;
});
openAiKeyInput.addEventListener('input', () => {
  if (rememberApiKeys.checked) settingsOpenAiKey.value = openAiKeyInput.value;
});
apiKeyGuideBtn.addEventListener('click', () => apiKeyGuideDialog.showModal());
closeApiKeyGuideBtn.addEventListener('click', () => apiKeyGuideDialog.close());
loadSettings();

function setAuthMode(mode) {
  authMode = mode;
  const isSignup = mode === 'signup';
  nameField.hidden = !isSignup;
  loginTab.classList.toggle('active', !isSignup);
  signupTab.classList.toggle('active', isSignup);
  submitAuthBtn.textContent = isSignup ? 'Create account' : 'Login';
  authMessage.textContent = '';
}

async function loadAuthConfig() {
  try {
    const response = await fetch('/api/auth/config');
    const data = await readJson(response);
    googleLoginEnabled = Boolean(data.googleLoginEnabled);
    onlineAccountStorage = Boolean(data.onlineAccountStorage);
    onlineStoreProvider = data.onlineStoreProvider || (onlineAccountStorage ? 'online' : 'local');
    googleLoginBtn.hidden = !googleLoginEnabled;
    if (accountPageGoogleBtn) accountPageGoogleBtn.hidden = !googleLoginEnabled;
    syncCloudStatus();
  } catch {
    googleLoginEnabled = false;
    onlineAccountStorage = false;
    onlineStoreProvider = 'local';
    googleLoginBtn.hidden = true;
    if (accountPageGoogleBtn) accountPageGoogleBtn.hidden = true;
    syncCloudStatus();
  }
}

async function refreshAccount() {
  try {
    const response = await fetch('/api/auth/me');
    const data = await readJson(response);

    if (data.user) {
      currentUser = data.user;
      accountStatus.textContent = `${data.user.name} (${data.user.provider})`;
      accountStatus.classList.remove('signedOutStatus');
      applyAvatar(data.user.name.slice(0, 2).toUpperCase());
    } else {
      currentUser = null;
      accountStatus.textContent = 'Signed out';
      accountStatus.classList.add('signedOutStatus');
      applyAvatar();
      if (accountDialog.open) accountDialog.close();
    }
  } catch {
    currentUser = null;
    accountStatus.textContent = 'Signed out';
    accountStatus.classList.add('signedOutStatus');
    applyAvatar();
    if (accountDialog.open) accountDialog.close();
  } finally {
    document.body.classList.remove('auth-loading');
    if (document.body.dataset.view === 'account') renderAccountPage();
  }
}

async function startGoogleLogin(messageEl = authMessage) {
  if (!googleLoginEnabled) {
    messageEl.textContent = 'Google sign in is not set up yet. Use email login for now.';
    return;
  }

  messageEl.textContent = 'Opening Google sign in...';
  window.location.href = '/api/auth/google';
}

async function logoutAccount() {
  await fetch('/api/auth/logout', { method: 'POST' });
  await refreshAccount();
  setView('account');
}

async function submitAuth() {
  authMessage.textContent = '';
  const endpoint = authMode === 'signup' ? '/api/auth/signup' : '/api/auth/login';
  const payload = {
    name: authName.value,
    email: authEmail.value,
    password: authPassword.value
  };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await readJson(response);
    if (!response.ok) throw new Error(data.error || 'Authentication failed.');
    authDialog.close();
    authName.value = '';
    authPassword.value = '';
    await refreshAccount();
  } catch (error) {
    authMessage.textContent = error.message;
  }
}

closeAuthBtn.addEventListener('click', () => authDialog.close());
loginTab.addEventListener('click', () => setAuthMode('login'));
signupTab.addEventListener('click', () => setAuthMode('signup'));
submitAuthBtn.addEventListener('click', submitAuth);
googleLoginBtn.addEventListener('click', () => startGoogleLogin(authMessage));
if (accountPageGoogleBtn) accountPageGoogleBtn.addEventListener('click', () => startGoogleLogin(accountPageSignedOutMessage));
if (accountPageLoginBtn) accountPageLoginBtn.addEventListener('click', () => {
  setAuthMode('login');
  authDialog.showModal();
});
if (accountPageSignupBtn) accountPageSignupBtn.addEventListener('click', () => {
  setAuthMode('signup');
  authDialog.showModal();
});
if (accountOpenSettingsBtn) accountOpenSettingsBtn.addEventListener('click', () => settingsBtn.click());
if (accountThemeShortcut) accountThemeShortcut.addEventListener('click', () => settingsBtn.click());
logoutBtn.addEventListener('click', () => logoutAccount().catch(() => {}));
if (accountPageLogoutBtn) accountPageLogoutBtn.addEventListener('click', () => logoutAccount().catch(() => {}));
setAuthMode('login');
loadAuthConfig().catch(() => {});
refreshAccount().catch(() => {});

function getActiveRecording() {
  return activeRecordingIndex >= 0 ? recordedFiles[activeRecordingIndex] : null;
}

function updateRecordingControls() {
  const isRecording = mediaRecorder && mediaRecorder.state === 'recording';
  document.body.classList.toggle('is-recording', Boolean(isRecording));
  recordBtn.classList.toggle('isRecording', Boolean(isRecording));
  recordBtn.disabled = !isRecording && recordedFiles.length >= 5;
  recordBtn.textContent = isRecording ? 'Stop recording' : 'Start recording';
  recordBtn.setAttribute(
    'data-tip',
    isRecording
      ? 'Tap to stop and save this voice take below.'
      : 'Tap once to start recording. Tap again to stop and save the voice take below.'
  );

  if (recordedFiles.length >= 5 && !isRecording) {
    recordStatus.textContent = 'Recording limit reached. Delete one to record again.';
  }
}

function renderRecordingList() {
  recordingList.innerHTML = '';

  if (!recordedFiles.length) {
    activeRecordingIndex = -1;
    updateRecordingControls();
    return;
  }

  recordedFiles.forEach((file, index) => {
    const item = document.createElement('div');
    item.className = `recordingItem${index === activeRecordingIndex ? ' active' : ''}`;

    const name = document.createElement('span');
    name.className = 'recordingName';
    name.textContent = `Voice ${index + 1} · ${(file.size / 1024 / 1024).toFixed(2)} MB`;

    const useBtn = document.createElement('button');
    useBtn.type = 'button';
    useBtn.className = 'miniBtn';
    useBtn.textContent = index === activeRecordingIndex ? 'Using' : 'Use';
    useBtn.disabled = index === activeRecordingIndex;
    useBtn.addEventListener('click', () => {
      activeRecordingIndex = index;
      fileInput.value = '';
      updateSelectedSource(file);
      recordStatus.textContent = `Using Voice ${index + 1}`;
      renderRecordingList();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'miniBtn';
    deleteBtn.textContent = 'Del';
    deleteBtn.addEventListener('click', () => {
      recordedFiles.splice(index, 1);
      if (activeRecordingIndex === index) {
        activeRecordingIndex = recordedFiles.length ? Math.min(index, recordedFiles.length - 1) : -1;
      } else if (activeRecordingIndex > index) {
        activeRecordingIndex -= 1;
      }
      if (activeRecordingIndex >= 0) {
        updateSelectedSource(recordedFiles[activeRecordingIndex]);
      } else if (!fileInput.files[0]) {
        clearSourcePreview();
      }
      recordStatus.textContent = recordedFiles.length ? `Saved ${recordedFiles.length}/5 recordings` : 'No recording yet';
      renderRecordingList();
    });

    item.append(name, useBtn, deleteBtn);
    recordingList.appendChild(item);
  });

  updateRecordingControls();
}

recordBtn.addEventListener('click', async () => {
  try {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
      updateRecordingControls();
      recordStatus.textContent = 'Saving recording...';
      return;
    }

    if (recordedFiles.length >= 5) {
      recordStatus.textContent = 'You can save up to 5 voice recordings.';
      return;
    }

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recordedChunks = [];
    const mimeType = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : (MediaRecorder.isTypeSupported('audio/ogg') ? 'audio/ogg' : '');
    const ext = mimeType.includes('ogg') ? 'ogg' : 'webm';
    mediaRecorder = new MediaRecorder(stream, mimeType ? { mimeType } : {});

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) recordedChunks.push(event.data);
    };

    mediaRecorder.onstop = () => {
      const recordedFile = new File(recordedChunks, `voice-${recordedFiles.length + 1}-${Date.now()}.${ext}`, { type: mimeType || 'audio/webm' });
      const durationSeconds = recordingStartedAt ? (Date.now() - recordingStartedAt) / 1000 : 0;
      recordedFiles.push(recordedFile);
      activeRecordingIndex = recordedFiles.length - 1;
      stream.getTracks().forEach((track) => track.stop());
      fileInput.value = '';
      updateSelectedSource(recordedFile);
      recordStatus.textContent = `Voice ${recordedFiles.length} saved.`;
      renderRecordingList();
      saveVoiceHistory(recordedFile, durationSeconds);
    };

    recordingStartedAt = Date.now();
    mediaRecorder.start();
    updateRecordingControls();
    recordStatus.textContent = 'Recording...';
  } catch (error) {
    recordStatus.textContent = `Mic error: ${error.message}`;
  }
});

newRecordingShortcut.addEventListener('click', () => {
  setView('editor');
  window.setTimeout(() => {
    if (!recordBtn.disabled) recordBtn.click();
  }, 80);
});

fileInput.addEventListener('change', () => {
  if (fileInput.files[0]) {
    activeRecordingIndex = -1;
    recordStatus.textContent = 'Using uploaded file';
    renderRecordingList();
    updateSelectedSource(fileInput.files[0]);
    if (pendingDashboardUpload) {
      pendingDashboardUpload = false;
      setView('dashboard');
      dashboardUploadPanel?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
});

[startBuildingBtn, ...startBuildingTriggers].filter(Boolean).forEach((button) => {
  button.addEventListener('click', startBuilding);
});

if (dashboardGenerateBtn) dashboardGenerateBtn.addEventListener('click', generateFromDashboardUpload);
if (dashboardSettingsBtn) dashboardSettingsBtn.addEventListener('click', () => settingsBtn.click());
if (sourcePreviewPlayBtn) sourcePreviewPlayBtn.addEventListener('click', playSourcePreview);
if (sourcePreviewClearBtn) {
  sourcePreviewClearBtn.addEventListener('click', () => {
    fileInput.value = '';
    activeRecordingIndex = -1;
    renderRecordingList();
    clearSourcePreview();
    setStatus('Selected media cleared.');
  });
}

window.addEventListener('focus', () => {
  window.setTimeout(() => {
    if (pendingDashboardUpload && !fileInput.files[0]) {
      pendingDashboardUpload = false;
      setStatus('No file selected yet.');
    }
  }, 250);
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  latestSrt = '';
  downloadBtn.disabled = true;
  setOutputText('', '');
  setHinglishPasteVisible(false);
  if (hinglishPasteText) hinglishPasteText.value = '';
  llmFixStatus.textContent = '';
  originalText.value = '';
  originalBlock.hidden = true;

  let file = fileInput.files[0] || getActiveRecording();
  if (!file) {
    setStatus('Upload a file or record your voice first.');
    showMobileStatus('Upload a file or record your voice first.', { type: 'error', force: true });
    return;
  }
  const analyticsSource = fileInput.files[0] ? 'upload' : 'recording';

  // Reject absurdly large raw files before we even try to decode them.
  if (file.size > MAX_RAW_INPUT_BYTES) {
    const mb = (file.size / 1024 / 1024).toFixed(0);
    const msg = `File is too large (${mb} MB). Maximum input is 500 MB — try a shorter clip.`;
    setStatus(msg);
    showMobileStatus(msg, { type: 'error', force: true });
    return;
  }

  // If the source is a video, extract the audio track locally in the browser
  // so we only ship the (much smaller) audio to the server.
  if (file.type && file.type.startsWith('video/')) {
    try {
      file = await extractAudioFromVideo(file, (msg) => {
        setStatus(msg);
        showMobileStatus(msg, { type: 'info' });
      });
    } catch (e) {
      setStatus(e.message);
      showMobileStatus(e.message, { type: 'error', force: true });
      return;
    }
  }

  // Final 25 MB cap on what actually gets uploaded.
  if (file.size > MAX_UPLOAD_BYTES) {
    const mb = (file.size / 1024 / 1024).toFixed(1);
    const msg = `Audio is ${mb} MB after extraction. The 25 MB upload cap means you need a shorter clip (or split it).`;
    setStatus(msg);
    showMobileStatus(msg, { type: 'error', force: true });
    return;
  }

  const formData = new FormData(form);
  if (openAiModel.value === 'custom') {
    formData.set('openAiModel', customOpenAiModel.value.trim());
  }
  formData.set('audio', file);
  formData.set('languageDetection', document.getElementById('languageDetection').checked ? 'true' : 'false');
  formData.set('speakerLabels', document.getElementById('speakerLabels').checked ? 'true' : 'false');
  formData.set('hinglishOutput', document.getElementById('hinglishOutput').checked ? 'true' : 'false');
  formData.set('englishWordsInLatin', document.getElementById('englishWordsInLatin')?.checked ? 'true' : 'false');
  formData.set('shortCaptions', document.getElementById('shortCaptions').checked ? 'true' : 'false');
  formData.set('noiseReduction', document.getElementById('noiseReduction').checked ? 'true' : 'false');

  submitBtn.disabled = true;
  mobileSubmitBtn.disabled = true;
  setGeneratingState(true);
  const generationStartedAt = performance.now();
  setStatus('Working... 0:00. Keep this tab open.');
  trackSiteEvent('Generate Started', {
    source: analyticsSource,
    language: languageCode?.value || 'auto',
    captionMode: captionMode?.value || 'smart'
  });
  let elapsedSeconds = 0;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 22 * 60 * 1000);
  const progressTimer = setInterval(() => {
    elapsedSeconds += 1;
    const elapsedLabel = formatElapsedTime(elapsedSeconds);
    setStatus(elapsedSeconds < 15
      ? `Working... ${elapsedLabel}. Keep this tab open.`
      : `Still working... ${elapsedLabel}. Large files can take a few minutes.`);
  }, 1000);

  try {
    const useChunkedUpload = file.size > CHUNKED_UPLOAD_THRESHOLD;
    const response = useChunkedUpload
      ? await uploadInChunks(file, formData, controller)
      : await fetch('/api/transcribe', {
          method: 'POST',
          body: formData,
          signal: controller.signal
        });
    const data = await readJson(response);

    if (!response.ok) throw new Error(data.error || 'Transcription failed.');

    const generatedText = data.text || '';
    const generatedSrt = data.srt || '';
    if (!generatedText.trim() && !generatedSrt.trim()) {
      throw new Error('AssemblyAI finished, but no speech was detected. Try a clearer audio file or turn on noise reduction.');
    }

    setOutputText(generatedText, generatedSrt);
    originalText.value = data.originalText || '';
    originalBlock.hidden = !(data.originalText && data.originalText !== data.text);
    latestSrt = generatedSrt;
    latestFileName = data.fileName || 'subtitles.srt';
    downloadBtn.disabled = !latestSrt;
    saveLatestResult(data, file);
    saveTranscriptHistory(data, file);
    trackSiteEvent('Generate Completed', {
      source: analyticsSource,
      hadTranscript: generatedText.trim() ? 'yes' : 'no',
      hadSrt: generatedSrt.trim() ? 'yes' : 'no'
    });
    const finishedIn = formatElapsedTime((performance.now() - generationStartedAt) / 1000);
    setStatus(data.mediaNotice
      ? `Done in ${finishedIn}. ${data.mediaNotice} Download the SRT and import it into Premiere Pro.`
      : `Done in ${finishedIn}. Download the SRT and import it into Premiere Pro.`);
    showMobileStatus(`Done in ${finishedIn}. SRT is ready.`, { type: 'done', force: true });
  } catch (error) {
    trackSiteEvent('Generate Failed', {
      source: analyticsSource,
      reason: error.name === 'AbortError' ? 'timeout' : 'error'
    });
    setStatus(error.name === 'AbortError'
      ? 'This transcription took too long and was stopped. Try a shorter file or retry.'
      : error.message);
    showMobileStatus(error.name === 'AbortError'
      ? 'This took too long. Try a shorter file or retry.'
      : error.message, { type: 'error', force: true });
  } finally {
    clearTimeout(timeout);
    clearInterval(progressTimer);
    submitBtn.disabled = false;
    mobileSubmitBtn.disabled = false;
    setGeneratingState(false);
  }
});

downloadBtn.addEventListener('click', async () => {
  if (!latestSrt) return;
  trackSiteEvent('Download SRT');
  await downloadText(latestSrt, latestFileName || 'subtitles.srt');
});

fixWithChatGptBtn.addEventListener('click', () => {
  copyPromptAndOpen('https://chatgpt.com/', 'ChatGPT');
});

fixWithClaudeBtn.addEventListener('click', () => {
  copyPromptAndOpen('https://claude.ai/new', 'Claude');
});

if (applyHinglishPasteBtn) {
  applyHinglishPasteBtn.addEventListener('click', applyPastedHinglishSrt);
}

if (clearHinglishPasteBtn) {
  clearHinglishPasteBtn.addEventListener('click', () => {
    if (hinglishPasteText) hinglishPasteText.value = '';
    llmFixStatus.textContent = 'Paste area cleared.';
  });
}

if (closeHinglishPasteBtn) {
  closeHinglishPasteBtn.addEventListener('click', () => setHinglishPasteVisible(false));
}

if (footerFeedbackBtn) footerFeedbackBtn.addEventListener('click', () => openFeedbackDialog('feedback', 'footer'));
if (footerBugBtn) footerBugBtn.addEventListener('click', () => openFeedbackDialog('bug', 'footer'));
feedbackTabButtons.forEach((button) => {
  button.addEventListener('click', () => setFeedbackType(button.dataset.feedbackType));
});
if (closeFeedbackBtn) closeFeedbackBtn.addEventListener('click', closeFeedbackDialog);
if (skipFeedbackBtn) skipFeedbackBtn.addEventListener('click', closeFeedbackDialog);
if (sendFeedbackBtn) sendFeedbackBtn.addEventListener('click', submitFeedback);

closePromptBtn.addEventListener('click', () => promptDialog.close());
selectPromptBtn.addEventListener('click', () => {
  llmPromptText.focus();
  llmPromptText.select();
});

renderTranscriptHistory();
renderVoiceHistory();
restoreLatestResult();
chooseDefaultOutputMode(transcriptText.value, srtText.value);
applyCompactOutputMode();
window.addEventListener('resize', () => {
  chooseDefaultOutputMode(transcriptText.value, srtText.value);
  updateMobileSubmitVisibility();
});
window.addEventListener('scroll', () => {
  updateMobileSubmitVisibility();
}, { passive: true });

if ('IntersectionObserver' in window && submitBtn) {
  const submitObserver = new IntersectionObserver(() => {
    updateMobileSubmitVisibility();
  }, {
    root: null,
    threshold: [0, 0.15, 0.75, 1]
  });
  submitObserver.observe(submitBtn);
}

window.addEventListener('load', () => {
  updateMobileSubmitVisibility();
});
window.addEventListener('pageshow', () => {
  chooseDefaultOutputMode(transcriptText.value, srtText.value);
  updateMobileSubmitVisibility();
});
window.setTimeout(() => {
  chooseDefaultOutputMode(transcriptText.value, srtText.value);
  updateMobileSubmitVisibility();
}, 250);
window.addEventListener('hashchange', () => setView(getViewFromHash()));
setView(getViewFromHash());
