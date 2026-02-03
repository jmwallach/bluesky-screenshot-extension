// options.js - Settings page functionality

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('settingsForm');
  const identifierInput = document.getElementById('identifier');
  const passwordInput = document.getElementById('password');
  const testButton = document.getElementById('testButton');
  const exportButton = document.getElementById('exportButton');
  const importButton = document.getElementById('importButton');
  const importFile = document.getElementById('importFile');
  const modalOpacitySlider = document.getElementById('modalOpacity');
  const opacityValue = document.getElementById('opacityValue');
  const previewOpacityButton = document.getElementById('previewOpacity');
  const statusMessage = document.getElementById('statusMessage');

  // Load saved settings
  loadSettings();

  // Handle form submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    await saveSettings();
  });

  // Handle test connection
  testButton.addEventListener('click', async () => {
    await testConnection();
  });

  // Handle export
  exportButton.addEventListener('click', () => {
    exportCredentials();
  });

  // Handle import
  importButton.addEventListener('click', () => {
    importFile.click();
  });

  importFile.addEventListener('change', async (e) => {
    if (e.target.files.length > 0) {
      await importCredentials(e.target.files[0]);
      e.target.value = ''; // Reset file input
    }
  });

  // Handle opacity slider
  modalOpacitySlider.addEventListener('input', () => {
    const value = modalOpacitySlider.value;
    opacityValue.textContent = `${value}%`;
    
    // Save immediately
    chrome.storage.sync.set({ modalOpacity: parseInt(value) });
  });

  // Handle preview opacity
  previewOpacityButton.addEventListener('click', () => {
    showOpacityPreview();
  });

  /**
   * Load settings from storage
   */
  async function loadSettings() {
    try {
      const { blueskyIdentifier, blueskyPassword, modalOpacity } = await chrome.storage.sync.get([
        'blueskyIdentifier',
        'blueskyPassword',
        'modalOpacity',
      ]);

      if (blueskyIdentifier) {
        identifierInput.value = blueskyIdentifier;
      }

      if (blueskyPassword) {
        passwordInput.value = blueskyPassword;
      }

      if (modalOpacity !== undefined) {
        modalOpacitySlider.value = modalOpacity;
        opacityValue.textContent = `${modalOpacity}%`;
      }
    } catch (error) {
      showStatus('Failed to load settings', 'error');
    }
  }

  /**
   * Save settings to storage
   */
  async function saveSettings() {
    let identifier = identifierInput.value.trim();
    const password = passwordInput.value.trim();

    // Remove @ symbol if present
    if (identifier.startsWith('@')) {
      identifier = identifier.substring(1);
    }

    if (!identifier || !password) {
      showStatus('Please fill in all fields', 'error');
      return;
    }

    try {
      await chrome.storage.sync.set({
        blueskyIdentifier: identifier,
        blueskyPassword: password,
      });

      showStatus('Settings saved successfully! ✓', 'success');

      // Auto-hide success message after 3 seconds
      setTimeout(() => {
        hideStatus();
      }, 3000);
    } catch (error) {
      showStatus('Failed to save settings: ' + error.message, 'error');
    }
  }

  /**
   * Test Bluesky connection
   */
  async function testConnection() {
    let identifier = identifierInput.value.trim();
    const password = passwordInput.value.trim();

    // Remove @ symbol if present
    if (identifier.startsWith('@')) {
      identifier = identifier.substring(1);
    }

    if (!identifier || !password) {
      showStatus('Please fill in all fields first', 'error');
      return;
    }

    // Disable button and show loading state
    testButton.disabled = true;
    testButton.textContent = 'Testing...';

    try {
      const response = await fetch('https://bsky.social/xrpc/com.atproto.server.createSession', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          identifier: identifier,
          password: password,
        }),
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Invalid credentials. Please check your handle/email and app password.');
        } else if (response.status === 429) {
          throw new Error('Too many requests. Please wait a moment and try again.');
        } else {
          throw new Error(`Connection failed (${response.status}). Please try again.`);
        }
      }

      const data = await response.json();

      if (data.accessJwt) {
        showStatus('✓ Connection successful! Your credentials are valid.', 'success');
      } else {
        throw new Error('Unexpected response from Bluesky.');
      }
    } catch (error) {
      if (error.message.includes('fetch')) {
        showStatus('Network error. Please check your internet connection.', 'error');
      } else {
        showStatus('Test failed: ' + error.message, 'error');
      }
    } finally {
      testButton.disabled = false;
      testButton.textContent = 'Test Connection';
    }
  }

  /**
   * Show status message
   */
  function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    statusMessage.style.display = 'block';
  }

  /**
   * Hide status message
   */
  function hideStatus() {
    statusMessage.style.display = 'none';
  }

  /**
   * Show opacity preview
   */
  function showOpacityPreview() {
    const opacity = parseInt(modalOpacitySlider.value);
    
    // Create preview overlay
    const preview = document.createElement('div');
    preview.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, ${opacity / 100});
      z-index: 999999;
      display: flex;
      justify-content: center;
      align-items: center;
      backdrop-filter: blur(2px);
      animation: fadeIn 0.2s ease-out;
    `;

    const message = document.createElement('div');
    message.style.cssText = `
      background: white;
      padding: 30px 40px;
      border-radius: 16px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
      text-align: center;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    `;
    message.innerHTML = `
      <div style="font-size: 48px; margin-bottom: 16px;">👁️</div>
      <div style="font-size: 20px; font-weight: 600; margin-bottom: 8px;">
        ${opacity}% Opacity Preview
      </div>
      <div style="font-size: 14px; color: #666; margin-bottom: 20px;">
        This is how your compose modal background will look
      </div>
      <button id="closePreview" style="
        padding: 12px 24px;
        background: #0085ff;
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      ">Close Preview</button>
    `;

    preview.appendChild(message);
    document.body.appendChild(preview);

    // Close on click
    const closeBtn = document.getElementById('closePreview');
    const closePreview = () => preview.remove();
    closeBtn.addEventListener('click', closePreview);
    preview.addEventListener('click', (e) => {
      if (e.target === preview) closePreview();
    });
  }

  /**
   * Export credentials to JSON file
   */
  function exportCredentials() {
    chrome.storage.sync.get(['blueskyIdentifier', 'blueskyPassword'], (result) => {
      if (!result.blueskyIdentifier || !result.blueskyPassword) {
        showStatus('No credentials to export. Please save settings first.', 'error');
        return;
      }

      const data = {
        version: '0.2.0',
        exportDate: new Date().toISOString(),
        credentials: {
          identifier: result.blueskyIdentifier,
          password: result.blueskyPassword,
        },
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `bluesky-credentials-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);

      showStatus('✓ Credentials exported successfully!', 'success');
      setTimeout(hideStatus, 3000);
    });
  }

  /**
   * Import credentials from JSON file
   */
  async function importCredentials(file) {
    try {
      const text = await file.text();
      const data = JSON.parse(text);

      if (!data.credentials || !data.credentials.identifier || !data.credentials.password) {
        throw new Error('Invalid credentials file format');
      }

      // Set the credentials
      identifierInput.value = data.credentials.identifier;
      passwordInput.value = data.credentials.password;

      // Save automatically
      await chrome.storage.sync.set({
        blueskyIdentifier: data.credentials.identifier,
        blueskyPassword: data.credentials.password,
      });

      showStatus('✓ Credentials imported and saved successfully!', 'success');
      setTimeout(hideStatus, 3000);
    } catch (error) {
      console.error('Import error:', error);
      showStatus('❌ Failed to import credentials: ' + error.message, 'error');
    }
  }
});
