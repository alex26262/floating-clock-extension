# Floating Digital Clock – Edge Extension

A sleek, minimalist floating clock that displays the current time in the top-right corner of every webpage you visit. The clock intelligently moves out of the way when your mouse approaches it, so it never blocks important content.

## Features

- **Always Visible**: Persistent clock display across all tabs and websites
- **Smart Corner Detection**: Automatically moves from top-right to top-left when your mouse approaches the top-right corner
- **Minimal Design**: Elegant typography with hour:minute:second format
- **Lightweight**: Minimal performance impact with efficient JavaScript
- **Universal Support**: Works on all websites in Microsoft Edge

## Installation

### Prerequisites
- Microsoft Edge browser

### Step-by-Step Installation

1. **Download/Prepare the Extension**
   - Ensure you have the `floating-clock-extension` folder containing:
     - `manifest.json`
     - `content.js`
     - `content.css`
     - `icon.png`

2. **Open Edge Extensions**
   - Open Microsoft Edge
   - Type `edge://extensions` in the address bar
   - Press Enter

3. **Enable Developer Mode**
   - Toggle the **"Developer mode"** switch in the top-right corner
   - New options will appear

4. **Load the Extension**
   - Click **"Load unpacked"**
   - Navigate to and select the `floating-clock-extension` folder
   - Click **"Select Folder"**

5. **Done!**
   - The extension is now active
   - Visit any webpage to see the clock in the top-right corner

## Usage

- **View Time**: The clock displays continuously in HH:MM:SS format
- **Avoid Blocking**: Move your mouse to the top-right corner → clock moves to top-left
- **Return to Default**: Move your mouse away → clock returns to top-right

## How to Remove

1. Go to `edge://extensions`
2. Find "Floating Digital Clock"
3. Click **"Remove"**

## How to Temporarily Disable

1. Go to `edge://extensions`
2. Find "Floating Digital Clock"
3. Toggle the **enable/disable switch** to OFF

## Project Structure

```
floating-clock-extension/
├── manifest.json       # Extension configuration
├── content.js          # Clock logic and corner detection
├── content.css         # Clock styling and positioning
├── icon.png           # Extension icon
└── README.md          # This file
```

## Technical Details

### Files Overview

- **manifest.json**: Defines the extension metadata, permissions, and script injection configuration
- **content.js**: Main JavaScript file containing:
  - Clock element creation and time updates
  - Corner detection and swap logic (180px × 60px trigger zone)
  - Event listeners for mouse movement
- **content.css**: Styling for:
  - Clock positioning (top-right/top-left)
  - Typography and appearance
  - Z-index and visibility settings

### How It Works

1. The extension injects a clock widget into the page DOM
2. JavaScript updates the time every second
3. A mouse move listener monitors the top-right corner (180px × 60px trigger zone)
4. When the mouse enters the trigger zone, the clock moves to top-left
5. When the mouse leaves the zone, the clock returns to top-right

## Browser Compatibility

- Microsoft Edge 88+ (with Manifest V3 support)

## Version

Current version: 1.0

## License

This project is provided as-is. See LICENSE file for details.

## Support & Feedback

For issues, suggestions, or improvements, please open an issue on the GitHub repository.

## Contributing

Contributions are welcome! Please feel free to submit pull requests or report issues.

---

**Enjoy your floating clock!** ⏰
