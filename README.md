# Bluesky Screenshot Poster

> **Beta v0.0.1** - Capture screenshots of highlighted text and post to Bluesky

A Chrome extension that makes sharing visual quotes and snippets on Bluesky effortless. Highlight text on any webpage, right-click, and post a screenshot with custom captions and alt text.

![Chrome](https://img.shields.io/badge/Chrome-88%2B-green?logo=googlechrome)
![License](https://img.shields.io/badge/license-MIT-blue)
![Version](https://img.shields.io/badge/version-0.0.1--beta-orange)

## ✨ Features

- 📸 **Smart Screenshot Capture** - Automatically captures the region around highlighted text
- ✏️ **Compose Interface** - Preview and edit before posting
- 📝 **Custom Captions** - Add your own text (up to 300 characters)
- ♿ **Accessibility First** - Pre-filled alt text with automatic URL attribution
- 🎨 **Customizable UI** - Draggable modal with adjustable background opacity
- 💾 **Easy Upgrades** - Export/import credentials between versions
- 🔒 **Privacy Focused** - All data stored locally, no tracking

## 🚀 Quick Start

### Installation

1. Download the [latest release](https://github.com/jmwallach/bluesky-screenshot-extension/releases/latest)
2. Extract the ZIP file
3. Open Chrome → `chrome://extensions`
4. Enable "Developer mode" (top right toggle)
5. Click "Load unpacked"
6. Select the extracted folder

### Setup

1. Click the extension icon → "Open Settings"
2. Enter your Bluesky handle (e.g., `username.bsky.social`) or email
3. Generate an [app password](https://bsky.app/settings/app-passwords) ⚠️ Not your main password!
4. Enter the app password
5. Click "Test Connection" to verify
6. Click "Save Settings"

### Usage

1. **Highlight** any text on a webpage
2. **Right-click** → "Post to Bluesky"
3. **Compose modal** appears with screenshot preview
4. **Edit** caption and alt text as desired
5. **Click "Post Now"**

Your screenshot posts to Bluesky immediately!

## 📸 Screenshots

*(Coming soon - will add screenshots of the extension in action)*

## 🎨 Customization

### Modal Background Opacity
Adjust the darkness of the overlay behind the compose modal:
- Go to Settings → "Modal Background Opacity"
- Drag slider (0% = transparent, 100% = solid black)
- Click "Preview Opacity" to test
- Automatically saves

### Draggable Modal
The compose modal can be moved anywhere on the page:
- Click and drag the header bar
- Perfect for seeing content underneath
- Position persists during composition

### URL Attribution
- Automatically adds source URL to alt text
- Optional checkbox to include URL in post caption
- Can be toggled on/off per post

## 🔒 Privacy & Security

- ✅ **Local Storage** - Credentials stored on your device only
- ✅ **No Tracking** - Zero analytics or data collection
- ✅ **Direct API** - Communicates only with Bluesky's official API
- ✅ **Open Source** - Full transparency, audit the code yourself
- ✅ **App Passwords** - Never uses your main Bluesky password

## 🛠️ For Developers

### Debug Branch

A `debug` branch is available for testing:
- Auto-deletes posts after creation (no follower spam!)
- Verbose console logging
- All production features included

```bash
git clone https://github.com/jmwallach/bluesky-screenshot-extension.git
git checkout debug
# Load in Chrome as unpacked extension
```

### Building from Source

No build step required - it's vanilla JavaScript!

```bash
git clone https://github.com/jmwallach/bluesky-screenshot-extension.git
cd bluesky-screenshot-extension
# Load the directory in chrome://extensions
```

### Project Structure

```
bluesky-screenshot-extension/
├── manifest.json           # Extension configuration
├── background.js          # Service worker
├── content.js            # Page interaction
├── compose-modal.js      # Compose UI
├── options.html/js       # Settings page
├── popup.html/js         # Extension popup
├── icons/               # Extension icons
└── README.md
```

## 📋 Requirements

- **Browser**: Chrome 88+ or any Chromium-based browser (Edge, Brave, etc.)
- **Account**: Bluesky account
- **Credentials**: App password (not main password)

## 🌐 Browser Compatibility

### Currently Supported
- ✅ **Chrome** 88+
- ✅ **Edge** 88+ (Chromium-based)
- ✅ **Brave**
- ✅ **Vivaldi**
- ✅ **Other Chromium browsers**

### Planned Support

| Browser | Status | Target | Timeline |
|---------|--------|--------|----------|
| **Firefox** | 🔜 In Planning | v0.2.0 | Q2 2026 |
| **Chrome Web Store** | 🔜 Planned | v0.2.0 | Q2 2026 |
| **Firefox Add-ons** | 🔜 Planned | v0.2.0 | Q2 2026 |
| **Edge Add-ons** | 📋 Backlog | v0.2.5 | Q3 2026 |
| **Opera** | 📋 Backlog | v0.3.0 | Future |

## 🗺️ Roadmap

### v0.1.x - Core Features
- [ ] Keyboard shortcuts (Ctrl+Shift+S)
- [ ] Multiple screenshots per post
- [ ] Post templates
- [ ] Better error messages
- [ ] Improved screenshot cropping

### v0.2.x - Distribution & Cross-Browser
- [ ] **Chrome Web Store listing**
  - Official installation channel
  - Automatic updates
  - Public reviews
  - Requirements: Privacy policy, promotional materials, $5 developer fee
- [ ] **Firefox Add-ons (AMO) support**
  - Port to Firefox WebExtensions API
  - Cross-browser compatibility layer
  - Known changes needed:
    - `chrome.*` → `browser.*` API
    - Manifest v2/v3 compatibility
    - Screenshot API differences
- [ ] **Edge Add-ons listing**
  - Compatible with Chrome version
  - Separate store listing

### v0.3.x - Advanced Features
- [ ] Safari Extensions support (if technically feasible)
- [ ] Post scheduling
- [ ] Draft saving
- [ ] Batch operations
- [ ] Screenshot editing (crop, annotate)
- [ ] Video clip capture

## 🔧 Cross-Browser Development Status

### Firefox Port (v0.2.0)
**Progress**: Planning phase

**Required Changes**:
- Replace `chrome.*` API calls with `browser.*` namespace
- Update manifest.json for Firefox compatibility
- Test screenshot capture API on Firefox
- Handle storage API differences (minor)
- Test context menu behavior

**Estimated Effort**: 2-3 weeks
**Help Wanted**: Firefox developers welcome!

### Store Listings

#### Chrome Web Store
**Status**: Preparing submission (Q2 2026)
**Requirements**:
- ✅ Extension code ready
- ⏳ Privacy policy page
- ⏳ Store listing materials (screenshots, descriptions)
- ⏳ $5 one-time developer registration fee
- ⏳ Review process (typically 1-2 weeks)

#### Firefox Add-ons (AMO)
**Status**: Pending Firefox port completion
**Requirements**:
- ⏳ Firefox-compatible code
- ⏳ AMO account setup
- ⏳ Extension signing
- ⏳ Review process

## 🐛 Known Issues

- Modal positioning may need adjustment on some complex websites
- "Open in Bluesky" button is placeholder (future feature)
- Very long alt text (>5000 chars) may cause issues

Report bugs on [GitHub Issues](https://github.com/jmwallach/bluesky-screenshot-extension/issues)

## 🤝 Contributing

Contributions welcome! Areas where we especially need help:

### Priority Areas
- 🦊 **Firefox compatibility** - Help port to Firefox
- 🎨 **Store listing assets** - Screenshots, promotional images
- 📝 **Documentation** - Improve guides and tutorials
- 🐛 **Bug reports** - Test and report issues
- 🌍 **Translations** - Internationalization (future)

### How to Contribute
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines (coming soon).

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

This means you can freely use, modify, and distribute this extension.

## 🙏 Acknowledgments

- Built for the [Bluesky](https://bsky.social) community
- Created with assistance from Claude AI (Anthropic)
- Uses Bluesky's AT Protocol APIs

## 💬 Support & Community

- **Issues**: [GitHub Issues](https://github.com/jmwallach/bluesky-screenshot-extension/issues)
- **Discussions**: [GitHub Discussions](https://github.com/jmwallach/bluesky-screenshot-extension/discussions)
- **Bluesky**: Follow [@jmwallach.bsky.social](https://bsky.app/profile/jmwallach.bsky.social)

## ⚠️ Disclaimer

This is an unofficial third-party extension, not affiliated with or endorsed by Bluesky PBLLC.

---

**Download the latest release** → [Releases Page](https://github.com/jmwallach/bluesky-screenshot-extension/releases)

**Star this repo** if you find it useful! ⭐
