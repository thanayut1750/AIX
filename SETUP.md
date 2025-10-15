# Quick Setup Guide

Follow these steps to get your AI Text Summarizer extension up and running:

## Step 1: Generate Icons

1. Open `generate-icons.html` in your browser
2. Click each download button to get:
   - icon16.png
   - icon48.png
   - icon128.png
3. Save all three icon files in the extension folder (same directory as manifest.json)

## Step 2: Get OpenAI API Key

1. Go to [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)
5. **Important**: Keep this key secure and never share it

## Step 3: Load Extension in Chrome

1. Open Chrome browser
2. Go to `chrome://extensions/`
3. Toggle on **Developer mode** (top-right corner)
4. Click **Load unpacked**
5. Select the `dxtension` folder
6. The extension icon should appear in your toolbar

## Step 4: Configure Extension

1. Click the extension icon (AI icon) in Chrome toolbar
2. Paste your OpenAI API key in the input field
3. Click **Save**
4. You should see a success message

## Step 5: Test It Out!

1. Go to any webpage (try news sites, Wikipedia, etc.)
2. Select some text (at least 10 characters)
3. A beautiful summary box should appear automatically
4. Read the AI-generated summary
5. Click × or outside the box to close it

## Troubleshooting

### Icons not showing up?
- Make sure you generated and saved all three icon files (icon16.png, icon48.png, icon128.png)
- They must be in the same folder as manifest.json

### Extension won't load?
- Check that all files are in the correct location
- Look for errors on the `chrome://extensions/` page
- Try clicking the refresh button on the extension card

### Summary not appearing?
- Verify your API key is saved correctly
- Ensure you have credits in your OpenAI account
- Check that you selected more than 10 characters
- Open Chrome DevTools (F12) and check for errors in Console

### API errors?
- Double-check your API key starts with `sk-`
- Verify you have available credits at [https://platform.openai.com/usage](https://platform.openai.com/usage)
- Check OpenAI's service status if it's still not working

## Cost Information

- Each summary typically costs $0.0001 - $0.001 USD
- You'll need to add payment method to OpenAI account
- Monitor usage at [https://platform.openai.com/usage](https://platform.openai.com/usage)

## Next Steps

- Try summarizing different types of content
- The extension works on any website
- You can adjust the summary length by modifying `max_tokens` in background.js

Enjoy your AI-powered text summarizer! 🚀


