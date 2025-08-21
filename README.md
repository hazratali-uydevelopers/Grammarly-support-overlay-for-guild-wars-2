## Grammarly Support Overlay for Guild Wars 2

This project provides a floating overlay window for Guild Wars 2 that allows you to compose and correct text using Grammarly (or any other tool), then quickly send it into the game chat. It is built with Electron and uses an AutoHotkey script to automate pasting the composed message into Guild Wars 2.

### Features

- Transparent, always-on-top overlay window for easy access while playing Guild Wars 2
- Simple textarea for composing messages
- Press `Enter` to copy the text and send it to Guild Wars 2 chat
- AutoHotkey script automates pasting and sending the message in-game
- Global shortcut (`Esc`) to show/hide the overlay

### How It Works

1. Type your message in the overlay textarea.
2. Press `Enter` to copy the message to clipboard and trigger the AutoHotkey script.
3. The script activates Guild Wars 2, pastes the message, and sends it in chat.
4. The overlay can be toggled with the `Esc` key.

### Requirements

- [Node.js](https://nodejs.org/)
- [Electron](https://www.electronjs.org/)
- [AutoHotkey](https://www.autohotkey.com/) (for Windows, required for the send.ahk script)
- Guild Wars 2 (running)

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Ensure AutoHotkey is installed** on your system (Windows only).
3. **Start the overlay:**
   ```bash
   npm start
   ```
4. **(Optional) Build for Windows:**
   ```bash
   npm run pack
   ```

### Usage

1. Launch Guild Wars 2 and this overlay app.
2. Type your message in the overlay textarea.
3. Press `Enter` to send the message to Guild Wars 2 chat.
4. Use `Esc` to hide/show the overlay as needed.

### File Overview

- `main.js`: Electron main process, creates the overlay window and handles global shortcuts.
- `index.html`: UI for the overlay (textarea for message input).
- `send.ahk`: AutoHotkey script to automate sending the message to Guild Wars 2.
- `package.json`: Project configuration and scripts.

### Notes

- This tool is designed for Windows, as it relies on AutoHotkey for automation.
