// Background script to handle API calls to OpenAI

const OPENAI_API_ENDPOINT = 'https://api.openai.com/v1/chat/completions';
const MODEL = 'gpt-4o-mini'; // Using gpt-4o-mini as it's the latest mini model

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'summarize') {
    handleSummarizeRequest(request.text, sendResponse);
    return true; // Keep the message channel open for async response
  }
});

// Handle summarization request
async function handleSummarizeRequest(text, sendResponse) {
  try {
    // Get API key from storage
    const result = await chrome.storage.sync.get(['openaiApiKey']);
    const apiKey = result.openaiApiKey;
    
    if (!apiKey) {
      sendResponse({
        success: false,
        error: 'Please set your OpenAI API key in the extension popup'
      });
      return;
    }
    
    // Call OpenAI API
    const summary = await generateSummary(text, apiKey);
    
    sendResponse({
      success: true,
      summary: summary
    });
  } catch (error) {
    console.error('Error generating summary:', error);
    sendResponse({
      success: false,
      error: error.message || 'Failed to generate summary'
    });
  }
}

// Call OpenAI API to generate summary
async function generateSummary(text, apiKey) {
  const response = await fetch(OPENAI_API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: 'You are an expert in content summarization and deep interpretation. Your task is to analyze and summarize any given content strictly following these steps: 1. **One-Sentence Summary:** * Capture the *complete essence* of the content in **exactly one sentence** (max. 50 words). * Be concise, powerful, and communicate the absolute core message clearly. 2. **Key Points:** * Extract the **5-7 most critical points** (max. 20 words per point). * Present them using **● bullet points** for easy scanning. * Focus on novel information, central connections, or crucial facts revealed.'
        },
        {
          role: 'user',
          content: `Please summarize the following text:\n\n${text}`
        }
      ],
      temperature: 0.5,
      max_tokens: 150
    })
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'API request failed');
  }
  
  const data = await response.json();
  return data.choices[0].message.content.trim();
}


