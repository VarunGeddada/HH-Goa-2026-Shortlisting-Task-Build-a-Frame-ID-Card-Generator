// Hacker House Goa 2026 - Main Application Controller

import confetti from 'canvas-confetti';
import heic2any from 'heic2any';
import { getRandomTitle } from './titleGenerator.js';
import { renderFormatA, renderFormatB } from './canvasRenderer.js';

// Application State
const state = {
  activeFormat: 'A', // 'A' or 'B'
  userImage: null,
  currentObjectUrl: null, // Track object URL for cleanup
  
  // Image Transforms
  panX: 0,
  panY: 0,
  zoom: 1,
  rotation: 0,

  // Format A (PFP)
  styleA: 'sunset',
  customTitleA: 'HACKER HOUSE GOA 2026',

  // Format B (Builder ID)
  themeB: 'sunset',
  nameB: 'SATOSHI NAKAMOTO',
  handleB: '@satoshi',
  titleB: 'Solana Sunset Wizard 🌅',
  roleB: 'VIP HACKER',
  stackB: 'Solana • Rust • Anchor',
  mottoB: 'Building the future of decentralized web in paradise.',

  // Mouse / Touch Dragging State
  isDragging: false,
  dragStartX: 0,
  dragStartY: 0,
  initialPanX: 0,
  initialPanY: 0
};

// DOM Cache
const canvas = document.getElementById('render-canvas');
const canvasWrapper = document.getElementById('canvas-wrapper');

// Format Tabs
const tabA = document.getElementById('tab-format-a');
const tabB = document.getElementById('tab-format-b');
const optionsA = document.getElementById('format-a-options');
const optionsB = document.getElementById('format-b-options');

// Upload & Controls
const dropZone = document.getElementById('drop-zone');
const photoInput = document.getElementById('photo-input');
const adjusterTools = document.getElementById('adjuster-tools');
const zoomSlider = document.getElementById('zoom-slider');
const zoomVal = document.getElementById('zoom-val');
const btnRotateLeft = document.getElementById('btn-rotate-left');
const btnRotateRight = document.getElementById('btn-rotate-right');
const btnResetTransform = document.getElementById('btn-reset-transform');

// Format A Inputs
const inputCustomTitleA = document.getElementById('pfp-custom-title');
const styleButtonsA = document.querySelectorAll('.style-btn');

// Format B Inputs
const inputNameB = document.getElementById('id-name');
const inputHandleB = document.getElementById('id-handle');
const inputTitleB = document.getElementById('id-title');
const selectRoleB = document.getElementById('id-role');
const inputStackB = document.getElementById('id-stack');
const inputMottoB = document.getElementById('id-motto');
const btnRandomTitle = document.getElementById('btn-random-title');
const themeButtonsB = document.querySelectorAll('.theme-btn');

// Step Indicators
const step1 = document.getElementById('step-indicator-1');
const step2 = document.getElementById('step-indicator-2');
const step3 = document.getElementById('step-indicator-3');
const step4 = document.getElementById('step-indicator-4');

// Actions & Export
const btnDownload = document.getElementById('btn-download');
const btnShareX = document.getElementById('btn-share-x');
const btnCopyClipboard = document.getElementById('btn-copy-clipboard');
const resIndicator = document.getElementById('res-indicator');
const tweetPreviewText = document.getElementById('tweet-preview-text');
const toastEl = document.getElementById('toast');

/**
 * Trigger Canvas Render
 */
function updateCanvas() {
  if (state.activeFormat === 'A') {
    resIndicator.textContent = '1200 x 1200 PX';
    renderFormatA(canvas, {
      image: state.userImage,
      style: state.styleA,
      panX: state.panX,
      panY: state.panY,
      zoom: state.zoom,
      rotation: state.rotation,
      customTitle: state.customTitleA
    });
  } else {
    resIndicator.textContent = '1080 x 1350 PX';
    renderFormatB(canvas, {
      image: state.userImage,
      name: state.nameB,
      handle: state.handleB,
      title: state.titleB,
      role: state.roleB,
      stack: state.stackB,
      motto: state.mottoB,
      theme: state.themeB,
      panX: state.panX,
      panY: state.panY,
      zoom: state.zoom,
      rotation: state.rotation
    });
  }

  updateTweetPreview();
}

/**
 * Update Step Indicators
 */
function updateStepProgress() {
  step1.classList.toggle('active', !!state.userImage);
  step2.classList.add('active');
  step3.classList.add('active');
  step4.classList.toggle('active', !!state.userImage);
}

/**
 * Update Pre-filled Tweet Caption Preview
 */
function updateTweetPreview() {
  let caption = "";
  if (state.activeFormat === 'A') {
    caption = `I'm ready for Hacker House Goa 2026! 🌊🌴 Frame your photo & join the vibe in paradise. #FrameInGoa @HackerHouseGoa`;
  } else {
    caption = `Claimed my Official Builder Pass for Hacker House Goa 2026! 🪪✨ ${state.titleB} | Stack: ${state.stackB}. See you in Goa! 🏖️ #FrameInGoa @HackerHouseGoa`;
  }
  tweetPreviewText.textContent = caption;
}

/**
 * Toast Notification Utility
 */
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 3500);
}

/**
 * Parse & Load Photo with HEIC/HEIF Conversion and Object URL Revocation
 */
async function handleFile(file) {
  if (!file) return;

  showToast("Processing photo...");

  try {
    let processedFile = file;

    // Convert HEIC / HEIF from iPhone
    if (file.name.match(/\.(heic|heif)$/i) || file.type === 'image/heic' || file.type === 'image/heif') {
      const converted = await heic2any({
        blob: file,
        toType: 'image/jpeg',
        quality: 0.9
      });
      processedFile = Array.isArray(converted) ? converted[0] : converted;
    }

    // Revoke previous object URL to prevent memory leaks
    if (state.currentObjectUrl) {
      URL.revokeObjectURL(state.currentObjectUrl);
    }

    state.currentObjectUrl = URL.createObjectURL(processedFile);
    const img = new Image();

    img.onload = () => {
      state.userImage = img;
      state.panX = 0;
      state.panY = 0;
      state.zoom = 1;
      state.rotation = 0;
      zoomSlider.value = 1;
      zoomVal.textContent = '1.0x';

      adjusterTools.classList.remove('hidden');
      updateStepProgress();
      updateCanvas();
      showToast("Photo loaded cleanly! 🚀");
    };

    img.onerror = () => {
      showToast("Could not load image format. Try JPG or PNG.");
    };

    img.src = state.currentObjectUrl;
  } catch (err) {
    console.error("File loading error:", err);
    showToast("Failed to process photo format.");
  }
}

/**
 * Initialize Event Listeners
 */
function initEvents() {
  // Format Tab Switching
  tabA.addEventListener('click', () => {
    state.activeFormat = 'A';
    tabA.classList.add('active');
    tabB.classList.remove('active');
    tabA.setAttribute('aria-selected', 'true');
    tabB.setAttribute('aria-selected', 'false');
    optionsA.classList.remove('hidden');
    optionsB.classList.add('hidden');
    updateCanvas();
  });

  tabB.addEventListener('click', () => {
    state.activeFormat = 'B';
    tabB.classList.add('active');
    tabA.classList.remove('active');
    tabB.setAttribute('aria-selected', 'true');
    tabA.setAttribute('aria-selected', 'false');
    optionsB.classList.remove('hidden');
    optionsA.classList.add('hidden');
    updateCanvas();
  });

  // File Upload Handlers
  dropZone.addEventListener('click', () => photoInput.click());
  dropZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      photoInput.click();
    }
  });

  photoInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  });

  ['dragenter', 'dragover'].forEach(name => {
    dropZone.addEventListener(name, (e) => {
      e.preventDefault();
      dropZone.classList.add('dragover');
    });
  });

  ['dragleave', 'drop'].forEach(name => {
    dropZone.addEventListener(name, (e) => {
      e.preventDefault();
      dropZone.classList.remove('dragover');
    });
  });

  dropZone.addEventListener('drop', (e) => {
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  });

  // Transforms
  zoomSlider.addEventListener('input', (e) => {
    state.zoom = parseFloat(e.target.value);
    zoomVal.textContent = `${state.zoom.toFixed(1)}x`;
    updateCanvas();
  });

  btnRotateLeft.addEventListener('click', () => {
    state.rotation = (state.rotation - 90) % 360;
    updateCanvas();
  });

  btnRotateRight.addEventListener('click', () => {
    state.rotation = (state.rotation + 90) % 360;
    updateCanvas();
  });

  btnResetTransform.addEventListener('click', () => {
    state.panX = 0;
    state.panY = 0;
    state.zoom = 1;
    state.rotation = 0;
    zoomSlider.value = 1;
    zoomVal.textContent = '1.0x';
    updateCanvas();
  });

  // Mouse / Touch Dragging on Canvas for Pan Offset
  const startDrag = (clientX, clientY) => {
    state.isDragging = true;
    state.dragStartX = clientX;
    state.dragStartY = clientY;
    state.initialPanX = state.panX;
    state.initialPanY = state.panY;
  };

  const moveDrag = (clientX, clientY) => {
    if (!state.isDragging) return;
    const deltaX = clientX - state.dragStartX;
    const deltaY = clientY - state.dragStartY;
    const rect = canvas.getBoundingClientRect();
    const scaleFactor = canvas.width / rect.width;
    state.panX = state.initialPanX + deltaX * scaleFactor;
    state.panY = state.initialPanY + deltaY * scaleFactor;
    updateCanvas();
  };

  const endDrag = () => {
    state.isDragging = false;
  };

  canvasWrapper.addEventListener('mousedown', (e) => startDrag(e.clientX, e.clientY));
  window.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY));
  window.addEventListener('mouseup', endDrag);

  canvasWrapper.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }
  });

  window.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1) {
      moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }
  });

  window.addEventListener('touchend', endDrag);

  // Format A Controls
  inputCustomTitleA.addEventListener('input', (e) => {
    state.customTitleA = e.target.value;
    updateCanvas();
  });

  styleButtonsA.forEach(btn => {
    btn.addEventListener('click', () => {
      styleButtonsA.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.styleA = btn.dataset.style;
      updateCanvas();
    });
  });

  // Format B Controls
  themeButtonsB.forEach(btn => {
    btn.addEventListener('click', () => {
      themeButtonsB.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.themeB = btn.dataset.theme;
      updateCanvas();
    });
  });

  inputNameB.addEventListener('input', (e) => { state.nameB = e.target.value; updateCanvas(); });
  inputHandleB.addEventListener('input', (e) => { state.handleB = e.target.value; updateCanvas(); });
  inputTitleB.addEventListener('input', (e) => { state.titleB = e.target.value; updateCanvas(); });
  selectRoleB.addEventListener('change', (e) => { state.roleB = e.target.value; updateCanvas(); });
  inputStackB.addEventListener('input', (e) => { state.stackB = e.target.value; updateCanvas(); });
  inputMottoB.addEventListener('input', (e) => { state.mottoB = e.target.value; updateCanvas(); });

  btnRandomTitle.addEventListener('click', () => {
    state.titleB = getRandomTitle();
    inputTitleB.value = state.titleB;
    updateCanvas();
    showToast("Generated new title! 🎲");
  });

  // Download Action
  btnDownload.addEventListener('click', () => {
    const filename = state.activeFormat === 'A' 
      ? `HH-Goa-2026-PFP-Frame.png` 
      : `HH-Goa-2026-Builder-Badge-${state.nameB.replace(/\s+/g, '-')}.png`;

    const dataUrl = canvas.toDataURL('image/png', 1.0);
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    link.click();

    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 }
    });

    showToast("Downloaded HD Graphic! 🎉");
  });

  // Copy to Clipboard Action
  btnCopyClipboard.addEventListener('click', () => {
    try {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        showToast("Copied image to clipboard! 📋 Paste into X.");
      });
    } catch (err) {
      console.error("Clipboard copy error:", err);
      showToast("Clipboard image copy not supported in this browser.");
    }
  });

  // Share to X Action
  btnShareX.addEventListener('click', () => {
    const caption = tweetPreviewText.textContent.trim();

    // Try Web Share API (native file sharing on mobile iOS/Android)
    if (navigator.canShare) {
      canvas.toBlob(async (blob) => {
        const file = new File([blob], 'HH-Goa-2026-Graphic.png', { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              title: 'Hacker House Goa 2026',
              text: caption,
              files: [file]
            });
            return;
          } catch (err) {
            // Fallback if cancelled
          }
        }
        openTweetIntent(caption);
      });
    } else {
      // Desktop Fallback: Copy image to clipboard + open tweet intent
      try {
        canvas.toBlob(async (blob) => {
          if (blob && navigator.clipboard && window.ClipboardItem) {
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          }
        });
      } catch (e) {
        // Ignore clipboard fallback error
      }
      openTweetIntent(caption);
    }
  });
}

function openTweetIntent(caption) {
  const url = `https://x.com/intent/tweet?text=${encodeURIComponent(caption)}`;
  window.open(url, '_blank');
  showToast("Opening X! Image copied to clipboard — paste into tweet 🚀");
}

// Initial Launch
document.addEventListener('DOMContentLoaded', () => {
  initEvents();
  updateStepProgress();
  updateCanvas();
});
