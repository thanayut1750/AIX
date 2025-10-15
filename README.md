# AI Text Summarizer Chrome Extension

A Chrome extension that provides instant AI-powered summaries of selected text using OpenAI's GPT-4o-mini model.

## Features

- 🎯 **Instant Summaries**: Select any text on a webpage to get an AI-generated summary
- 🤖 **Powered by OpenAI**: Uses GPT-4o-mini for fast and accurate summaries
- 💅 **Beautiful UI**: Modern, gradient design with smooth animations
- ⚡ **Fast & Lightweight**: Minimal impact on browser performance
- 🔒 **Secure**: API key stored locally in Chrome's secure storage

## Installation

1. **Get an OpenAI API Key**
   - Visit [OpenAI Platform](https://platform.openai.com/api-keys)
   - Create an account or sign in
   - Generate a new API key

2. **Load the Extension**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (top right corner)
   - Click "Load unpacked"
   - Select the extension folder

3. **Configure the Extension**
   - Click the extension icon in Chrome toolbar
   - Paste your OpenAI API key
   - Click "Save"

## Usage

1. Navigate to any webpage
2. Select text you want to summarize (minimum 10 characters)
3. A summary box will automatically appear near your selection
4. Read the AI-generated summary
5. Click the × button or click outside to close

## Files Structure

```
dxtension/
├── manifest.json       # Extension configuration
├── content.js          # Content script for text selection
├── background.js       # Service worker for API calls
├── popup.html          # Settings popup UI
├── popup.js            # Settings logic
├── styles.css          # Summary box styles
└── README.md          # This file
```

## API Costs

This extension uses OpenAI's API which requires payment. The cost is very low:
- GPT-4o-mini: ~$0.00015 per request (for typical text selections)
- Most summaries cost less than $0.001

## Privacy

- Your API key is stored locally in Chrome's sync storage
- Only selected text is sent to OpenAI
- No data is collected or stored by this extension

## Troubleshooting

**Summary box doesn't appear:**
- Make sure you've saved your API key in the extension popup
- Ensure you selected more than 10 characters
- Check your internet connection

**"API request failed" error:**
- Verify your API key is correct
- Check that you have credits in your OpenAI account
- Ensure you're not hitting rate limits

**Extension not loading:**
- Make sure all files are in the correct location
- Check Chrome's extension page for error messages
- Try disabling and re-enabling the extension

## Development

To modify the extension:

1. Edit the relevant files
2. Go to `chrome://extensions/`
3. Click the reload icon on the extension card
4. Test your changes

## License

MIT License - feel free to modify and distribute!

## Credits

Built with ❤️ using OpenAI's GPT-4o-mini model.


