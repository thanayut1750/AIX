// Content script to handle text selection and display summary

let summaryBox = null;
let summarizeButton = null;
let currentSelection = null;

// Create summary box element
function createSummaryBox() {
  const box = document.createElement('div');
  box.id = 'ai-summary-box';
  box.className = 'ai-summary-box';
  box.innerHTML = `
    <div class="ai-summary-header">
      <span class="ai-summary-title">AI Summary</span>
      <button class="ai-summary-close" id="closeSummaryBox">×</button>
    </div>
    <div class="ai-summary-content">
      <div class="ai-summary-loading">
        <div class="loading-spinner"></div>
        <span>Generating summary...</span>
      </div>
      <div class="ai-summary-text" style="display: none;"></div>
      <div class="ai-summary-error" style="display: none;"></div>
    </div>
    <div class="ai-summary-footer" style="display: none;">
      <button class="ai-summary-copy" id="copySummaryBtn">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M13 5.5a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5h7zm-2-3a.5.5 0 0 1 .5.5v1H6a2 2 0 0 0-2 2v7H3a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5h8z" fill="currentColor"/>
        </svg>
        <span class="copy-text">Copy</span>
      </button>
    </div>
  `;
  document.body.appendChild(box);
  
  // Add close button event
  box.querySelector('#closeSummaryBox').addEventListener('click', (e) => {
    e.stopPropagation();
    hideSummaryBox();
  });
  
  // Add copy button event
  box.querySelector('#copySummaryBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    e.preventDefault();
    copySummaryToClipboard();
  });
  
  // Prevent mouseup events inside the summary box from triggering text selection
  box.addEventListener('mouseup', (e) => {
    e.stopPropagation();
  });
  
  // Prevent mousedown events from propagating
  box.addEventListener('mousedown', (e) => {
    e.stopPropagation();
  });
  
  return box;
}

// Position summary box near the selection
function positionSummaryBox(box, selection) {
  const range = selection.getRangeAt(0);
  const rect = range.getBoundingClientRect();
  
  // Position below the selection
  let top = rect.bottom + window.scrollY + 10;
  let left = rect.left + window.scrollX;
  
  // Adjust if box would go off screen
  const boxWidth = 350;
  const boxHeight = 200;
  
  if (left + boxWidth > window.innerWidth + window.scrollX) {
    left = window.innerWidth + window.scrollX - boxWidth - 20;
  }
  
  if (top + boxHeight > window.innerHeight + window.scrollY) {
    top = rect.top + window.scrollY - boxHeight - 10;
  }
  
  box.style.top = `${top}px`;
  box.style.left = `${left}px`;
  box.style.display = 'block';
}

// Show summary box
function showSummaryBox(selectedText) {
  if (!summaryBox) {
    summaryBox = createSummaryBox();
  }
  
  const selection = window.getSelection();
  if (!selection.rangeCount) return;
  
  positionSummaryBox(summaryBox, selection);
  
  // Show loading state
  summaryBox.querySelector('.ai-summary-loading').style.display = 'flex';
  summaryBox.querySelector('.ai-summary-text').style.display = 'none';
  summaryBox.querySelector('.ai-summary-error').style.display = 'none';
  
  // Request summary from background script
  chrome.runtime.sendMessage(
    { action: 'summarize', text: selectedText },
    (response) => {
      if (chrome.runtime.lastError) {
        showError('Error communicating with extension');
        return;
      }
      
      if (response.success) {
        showSummary(response.summary);
      } else {
        showError(response.error || 'Failed to generate summary');
      }
    }
  );
}

// Display the summary
function showSummary(summary) {
  if (!summaryBox) return;
  
  summaryBox.querySelector('.ai-summary-loading').style.display = 'none';
  summaryBox.querySelector('.ai-summary-error').style.display = 'none';
  
  const textElement = summaryBox.querySelector('.ai-summary-text');
  textElement.textContent = summary;
  textElement.style.display = 'block';
  
  // Show footer with copy button
  summaryBox.querySelector('.ai-summary-footer').style.display = 'flex';
}

// Show error message
function showError(error) {
  if (!summaryBox) return;
  
  summaryBox.querySelector('.ai-summary-loading').style.display = 'none';
  summaryBox.querySelector('.ai-summary-text').style.display = 'none';
  summaryBox.querySelector('.ai-summary-footer').style.display = 'none';
  
  const errorElement = summaryBox.querySelector('.ai-summary-error');
  errorElement.innerHTML = `
    <span class="error-icon">⚠️</span>
    <span>${error}</span>
  `;
  errorElement.style.display = 'block';
}

// Copy summary to clipboard
async function copySummaryToClipboard() {
  if (!summaryBox) return;
  
  const textElement = summaryBox.querySelector('.ai-summary-text');
  const summaryText = textElement.textContent;
  const copyBtn = summaryBox.querySelector('#copySummaryBtn');
  const copyTextSpan = copyBtn.querySelector('.copy-text');
  
  try {
    await navigator.clipboard.writeText(summaryText);
    
    // Show success feedback
    const originalText = copyTextSpan.textContent;
    copyTextSpan.textContent = 'Copied!';
    copyBtn.classList.add('copied');
    
    // Reset after 2 seconds
    setTimeout(() => {
      copyTextSpan.textContent = originalText;
      copyBtn.classList.remove('copied');
    }, 2000);
  } catch (err) {
    console.error('Failed to copy:', err);
    
    // Fallback: show error feedback
    const originalText = copyTextSpan.textContent;
    copyTextSpan.textContent = 'Failed';
    
    setTimeout(() => {
      copyTextSpan.textContent = originalText;
    }, 2000);
  }
}

// Hide summary box
function hideSummaryBox() {
  if (summaryBox) {
    summaryBox.style.display = 'none';
  }
  hideSummarizeButton();
}

// Create summarize button
function createSummarizeButton() {
  const button = document.createElement('button');
  button.id = 'ai-summarize-trigger';
  button.className = 'ai-summarize-trigger';
  button.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 3.5A1.5 1.5 0 0 1 3.5 2h9A1.5 1.5 0 0 1 14 3.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 12.5v-9zM4 5h8v1H4V5zm0 2.5h8v1H4v-1zM4 10h5v1H4v-1z" fill="currentColor"/>
    </svg>
    <span>Summarize</span>
  `;
  document.body.appendChild(button);
  
  // Add click handler
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (currentSelection) {
      showSummaryBox(currentSelection);
      hideSummarizeButton();
    }
  });
  
  // Prevent event propagation
  button.addEventListener('mousedown', (e) => {
    e.stopPropagation();
  });
  
  button.addEventListener('mouseup', (e) => {
    e.stopPropagation();
  });
  
  return button;
}

// Position summarize button near selection
function positionSummarizeButton(button, selection) {
  const range = selection.getRangeAt(0);
  const rect = range.getBoundingClientRect();
  
  // Position above the selection
  let top = rect.top + window.scrollY - 45;
  let left = rect.left + window.scrollX + (rect.width / 2) - 60; // Center it
  
  // Adjust if button would go off screen
  if (left < 10) {
    left = 10;
  }
  
  if (left + 120 > window.innerWidth) {
    left = window.innerWidth - 130;
  }
  
  if (top < window.scrollY + 10) {
    top = rect.bottom + window.scrollY + 10;
  }
  
  button.style.top = `${top}px`;
  button.style.left = `${left}px`;
  button.style.display = 'flex';
}

// Show summarize button
function showSummarizeButton(selectedText, selection) {
  if (!summarizeButton) {
    summarizeButton = createSummarizeButton();
  }
  
  currentSelection = selectedText;
  positionSummarizeButton(summarizeButton, selection);
}

// Hide summarize button
function hideSummarizeButton() {
  if (summarizeButton) {
    summarizeButton.style.display = 'none';
  }
}

// Handle text selection
function handleTextSelection() {
  const selection = window.getSelection();
  const selectedText = selection.toString().trim();
  
  // Check if selection is inside the summary box - if so, ignore it
  if (summaryBox && selection.anchorNode) {
    if (summaryBox.contains(selection.anchorNode)) {
      return; // Don't trigger summary for text selected inside the summary box
    }
  }
  
  // Check if selection is inside the summarize button - if so, ignore it
  if (summarizeButton && selection.anchorNode) {
    if (summarizeButton.contains(selection.anchorNode)) {
      return;
    }
  }
  
  // Show summarize button if text is selected and is more than 10 characters
  if (selectedText.length > 10 && selection.rangeCount > 0) {
    showSummarizeButton(selectedText, selection);
  } else {
    hideSummarizeButton();
  }
}

// Listen for mouseup event to detect text selection
document.addEventListener('mouseup', () => {
  setTimeout(handleTextSelection, 10);
});

// Listen for keyboard selection (Shift + Arrow keys)
document.addEventListener('keyup', (e) => {
  if (e.shiftKey || e.key === 'Shift') {
    setTimeout(handleTextSelection, 10);
  }
});

// Hide summary box and button when clicking outside
document.addEventListener('mousedown', (e) => {
  // Don't hide if clicking on the summarize button
  if (summarizeButton && summarizeButton.contains(e.target)) {
    return;
  }
  
  if (summaryBox && !summaryBox.contains(e.target)) {
    const selection = window.getSelection();
    if (!selection.toString().trim()) {
      hideSummaryBox();
      hideSummarizeButton();
    }
  }
  
  // Hide summarize button when clicking elsewhere
  if (summarizeButton && !summarizeButton.contains(e.target)) {
    const selection = window.getSelection();
    if (!selection.toString().trim()) {
      hideSummarizeButton();
    }
  }
});

// Handle scroll - keep summary box visible but hide summarize button
let scrollTimeout;
document.addEventListener('scroll', () => {
  // Hide the summarize button during scroll
  hideSummarizeButton();
  
  if (!summaryBox || summaryBox.style.display === 'none') return;
  
  clearTimeout(scrollTimeout);
  
  // Optional: Add a slight transparency during scroll for better UX
  summaryBox.style.opacity = '0.85';
  
  scrollTimeout = setTimeout(() => {
    summaryBox.style.opacity = '1';
  }, 150);
}, { passive: true });


