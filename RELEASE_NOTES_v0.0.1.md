# Release Notes - v0.0.1 Beta

**Initial Public Release** - January 30, 2026

## 🎉 Welcome to Bluesky Screenshot Poster!

This is the **initial public beta** of the Bluesky Screenshot Poster Chrome extension. After extensive development and testing, we're ready for the community to try it out!

## ✨ Features

### Core Functionality
- **Screenshot Capture** - Highlight any text, right-click, and capture a screenshot
- **Compose Modal** - Preview and edit before posting
- **Custom Captions** - Add text up to 300 characters
- **Alt Text Support** - Pre-filled with selected text for accessibility
- **URL Attribution** - Automatically includes source URL in alt text

### User Experience
- **Draggable Modal** - Move the compose window anywhere on the page
- **Adjustable Opacity** - Configure background darkness (0-100%)
- **Live Preview** - Test opacity settings before saving
- **Export/Import** - Save and restore credentials easily

### Technical Features
- **Manifest V3** - Modern Chrome extension architecture
- **Local Storage** - All credentials stored on your device
- **Direct API** - Communicates only with Bluesky's official API
- **No Build Step** - Pure vanilla JavaScript

## 📦 Two Versions

### Production (main branch)
- All features listed above
- Posts remain on your Bluesky profile
- Best for regular use

### Debug (debug branch)
- All features PLUS auto-delete
- Posts are automatically deleted after creation
- Perfect for testing without spamming followers
- Verbose console logging

## 🚀 Installation

1. Download the appropriate ZIP file:
   - `bluesky-screenshot-extension-v0.0.1.zip` (production)
   - `bluesky-screenshot-extension-v0.0.1-debug.zip` (testing)
2. Extract to a folder
3. Open Chrome → `chrome://extensions`
4. Enable "Developer mode"
5. Click "Load unpacked"
6. Select the extracted folder

## ⚙️ Setup

1. Click extension icon → "Open Settings"
2. Enter your Bluesky handle or email
3. Generate an [app password](https://bsky.app/settings/app-passwords)
4. Enter the app password (NOT your main password!)
5. Click "Test Connection"
6. Click "Save Settings"

## 📝 Usage

1. Highlight text on any webpage
2. Right-click → "Post to Bluesky"
3. Modal appears with screenshot preview
4. Edit caption and alt text
5. Click "Post Now"

## 🔒 Privacy & Security

- ✅ Local credential storage only
- ✅ No tracking or analytics
- ✅ No data sent to third parties
- ✅ Open source code
- ✅ Uses Bluesky app passwords (not main password)

## 🐛 Known Issues

- Modal positioning may need adjustment on complex websites
- "Open in Bluesky" button is non-functional (future feature)
- Very long alt text (>5000 characters) may cause issues

Please report bugs on [GitHub Issues](https://github.com/jmwallach/bluesky-screenshot-extension/issues)

## 🗺️ What's Next?

### v0.1.x (Next Minor Release)
- Keyboard shortcuts
- Multiple screenshots per post
- Post templates
- Better error handling

### v0.2.x (Major Update - Cross-Browser)
- **Firefox support** - Full Mozilla compatibility
- **Chrome Web Store** - Official distribution
- **Firefox Add-ons** - AMO listing
- Automated builds for multiple browsers

### v0.3.x (Future)
- Edge Add-ons support
- Safari extension (if feasible)
- Advanced features (scheduling, batch operations)
- Cloud sync for settings

## 📋 Requirements

- Chrome 88+ or Chromium-based browser
- Bluesky account
- App password (not main password)

## 🌐 Browser Compatibility

**Currently Supported:**
- ✅ Chrome 88+
- ✅ Edge 88+ (Chromium)
- ✅ Brave
- ✅ Vivaldi

**Planned Support:**
- 🔜 Firefox (v0.2.0) - Q2 2026
- 🔜 Chrome Web Store (v0.2.0) - Q2 2026
- 🔜 Firefox Add-ons (v0.2.0) - Q2 2026

## 🤝 Contributing

We welcome contributions! Priority areas:

- 🦊 Firefox compatibility testing
- 🎨 Store listing assets (screenshots, descriptions)
- 📝 Documentation improvements
- 🐛 Bug reports
- 🌍 Translation/internationalization

See the [repository](https://github.com/jmwallach/bluesky-screenshot-extension) for more info.

## 📄 License

MIT License - Free to use, modify, and distribute

## 🙏 Acknowledgments

- Built for the Bluesky community
- Created with assistance from Claude AI (Anthropic)
- Thanks to early testers for feedback

## ⚠️ Beta Disclaimer

This is a **beta release**. While extensively tested, you may encounter issues:
- Please report bugs on GitHub
- Export your credentials regularly
- The debug branch is recommended for testing

## 💬 Feedback

We'd love to hear from you!
- **Issues**: [GitHub Issues](https://github.com/jmwallach/bluesky-screenshot-extension/issues)
- **Discussions**: [GitHub Discussions](https://github.com/jmwallach/bluesky-screenshot-extension/discussions)
- **Bluesky**: [@jmwallach.bsky.social](https://bsky.app/profile/jmwallach.bsky.social)

---

**Download**: [Releases Page](https://github.com/jmwallach/bluesky-screenshot-extension/releases/tag/v0.0.1)

**Main Branch** (Production): For regular use  
**Debug Branch** (Auto-delete): For testing

Thank you for being an early adopter! 🎉
