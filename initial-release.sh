#!/bin/bash
# initial-release.sh - Deploy clean v0.0.1 release for public beta

set -e

VERSION="0.0.1"
PROJECT_DIR="/Users/jmwallach/src/bluesky-screenshot-extension"
DOWNLOADS_DIR="/Users/jmwallach/Downloads"

echo "🚀 Initial Release Deployment - v${VERSION} Beta"
echo "================================================"
echo ""
echo "⚠️  This script will:"
echo "  1. Create a clean 'main' branch for v${VERSION}"
echo "  2. Create a 'debug' branch with auto-delete feature"
echo "  3. Tag both versions appropriately"
echo "  4. Prepare for GitHub push"
echo ""
read -p "Continue? (y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Aborted."
    exit 1
fi
echo ""

# Navigate to project directory
cd "$PROJECT_DIR"

# Check for zip files
PROD_ZIP="$DOWNLOADS_DIR/bluesky-screenshot-extension-v${VERSION}.zip"
DEBUG_ZIP="$DOWNLOADS_DIR/bluesky-screenshot-extension-v${VERSION}-debug.zip"

if [ ! -f "$PROD_ZIP" ]; then
    echo "❌ Error: Production zip not found at $PROD_ZIP"
    exit 1
fi

if [ ! -f "$DEBUG_ZIP" ]; then
    echo "❌ Error: Debug zip not found at $DEBUG_ZIP"
    exit 1
fi

echo "✓ Found production zip: $(basename $PROD_ZIP)"
echo "✓ Found debug zip: $(basename $DEBUG_ZIP)"
echo ""

# Save any uncommitted changes
if [[ -n $(git status -s) ]]; then
    echo "💾 Saving uncommitted changes..."
    git add .
    git commit -m "WIP: Before v${VERSION} initial release" || true
fi

# ============================================
# Create Main Branch (Production)
# ============================================
echo "🎨 Creating MAIN branch (Production v${VERSION})..."
echo "----------------------------------------"

# Delete main if it exists
if git show-ref --verify --quiet refs/heads/main; then
    echo "Deleting existing main branch..."
    git branch -D main
fi

# Create fresh main branch
git checkout --orphan main

# Clean everything
echo "🧹 Cleaning directory..."
find . -maxdepth 1 ! -name '.git' ! -name '.' ! -name '..' -exec rm -rf {} +

# Extract production version
echo "📦 Extracting production version..."
unzip -q "$PROD_ZIP" -d .

# Commit
echo "💾 Committing initial release..."
git add .
git commit -m "feat: Initial public release v${VERSION}

Bluesky Screenshot Poster - Chrome Extension

Features:
- Screenshot capture of highlighted text
- Compose interface with preview
- Custom captions (up to 300 characters)
- Accessibility-first alt text
- URL attribution
- Draggable modal
- Configurable background opacity
- Export/import credentials

This is the initial public beta release.

Technical Details:
- Manifest V3
- Vanilla JavaScript (no build step)
- Chrome 88+ compatible
- Local credential storage
- Direct Bluesky API integration
"

# Tag
echo "🏷️  Tagging as v${VERSION}..."
git tag -a v${VERSION} -m "Initial public beta release v${VERSION}"

echo "✓ Main branch ready!"
echo ""

# ============================================
# Create Debug Branch
# ============================================
echo "🔧 Creating DEBUG branch..."
echo "----------------------------------------"

# Create debug branch from main
git checkout -b debug

# Clean directory
echo "🧹 Cleaning directory..."
find . -maxdepth 1 ! -name '.git' ! -name '.' ! -name '..' -exec rm -rf {} +

# Extract debug version
echo "📦 Extracting debug version..."
unzip -q "$DEBUG_ZIP" -d .

# Commit
echo "💾 Committing debug version..."
git add .
git commit -m "feat: Debug branch with auto-delete feature

Debug version includes all v${VERSION} features PLUS:
- Automatic post deletion after creation
- Verbose console logging
- Perfect for testing without follower spam

Use this branch for:
- Development and testing
- Trying out features
- Debugging issues

All production features are included.
"

# Tag
echo "🏷️  Tagging as v${VERSION}-debug..."
git tag -a v${VERSION}-debug -m "Debug version with auto-delete"

echo "✓ Debug branch ready!"
echo ""

# Switch back to main
git checkout main

# ============================================
# Summary & Next Steps
# ============================================
echo "============================================"
echo "✅ Initial Release Ready!"
echo "============================================"
echo ""
echo "📊 Created Branches:"
echo "  • main (v${VERSION}) - Production release"
echo "  • debug (v${VERSION}-debug) - Testing release"
echo ""
echo "🏷️  Created Tags:"
echo "  • v${VERSION}"
echo "  • v${VERSION}-debug"
echo ""
echo "📍 Current branch: $(git branch --show-current)"
echo ""
echo "🚀 Next Steps:"
echo ""
echo "1. Review the commit:"
echo "   git log --oneline -2"
echo "   git show v${VERSION}"
echo ""
echo "2. Push to GitHub (AFTER deleting old repo):"
echo "   git remote add origin git@github.com:jmwallach/bluesky-screenshot-extension.git"
echo "   git push -u origin main"
echo "   git push origin debug"
echo "   git push origin v${VERSION}"
echo "   git push origin v${VERSION}-debug"
echo ""
echo "3. Create GitHub releases:"
echo "   - Go to GitHub → Releases → Create new release"
echo "   - Select tag v${VERSION}"
echo "   - Title: 'v${VERSION} - Initial Public Beta'"
echo "   - Description: Copy from RELEASE_NOTES_v0.0.1.md"
echo "   - Attach: bluesky-screenshot-extension-v${VERSION}.zip"
echo "   - Mark as pre-release (beta)"
echo ""
echo "   - Repeat for v${VERSION}-debug (debug branch)"
echo ""
echo "4. Update GitHub repo settings:"
echo "   - Set main as default branch"
echo "   - Add description: 'Chrome extension for posting screenshots to Bluesky'"
echo "   - Add topics: bluesky, chrome-extension, screenshot, social-media"
echo "   - Add website: https://bsky.app"
echo ""
echo "📦 Zip files location:"
echo "  • Production: $PROD_ZIP"
echo "  • Debug: $DEBUG_ZIP"
echo ""
echo "💡 Tip: Keep these zip files for GitHub releases!"
echo ""
