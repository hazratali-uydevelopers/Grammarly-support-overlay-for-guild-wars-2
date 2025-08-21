// const { app, BrowserWindow } = require('electron');

// function createWindow() {
//   const win = new BrowserWindow({
//     width: 400,
//     height: 120, 
//     x: 0,
//     y: 560, 
//     titleBarStyle: 'hidden',
//     transparent: true, 
//     webPreferences: {
//       nodeIntegration: true,
//       contextIsolation: false,
//     },
//   });

//   win.setAlwaysOnTop(true, 'screen-saver');
//   win.loadFile('index.html');
//   win.removeMenu();

// }

// app.whenReady().then(createWindow);

// app.on('window-all-closed', () => {
//   if (process.platform !== 'darwin') {
//     app.quit();
//   }
// });

// app.on('activate', () => {
//   if (BrowserWindow.getAllWindows().length === 0) {
//     createWindow();
//   }
// });

const { app, BrowserWindow, globalShortcut } = require('electron');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 400,
    height: 120, 
    x: 0,
    y: 560, 
    titleBarStyle: 'hidden',
    transparent: true, 
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  win.setAlwaysOnTop(true, 'screen-saver');
  win.loadFile('index.html');
  win.removeMenu();

  win.on('minimize', (e) => {
    e.preventDefault();
    win.hide();
  });

  win.on('close', (e) => {
    e.preventDefault();
    win.hide();
  });
}

app.whenReady().then(() => {
  createWindow();

  // Register global shortcut for toggling visibility with 'Esc'
  globalShortcut.register('Esc', () => {
    if (win.isVisible()) {
      win.hide(); // Hide the window if it's visible
    } else {
      win.show(); // Show the window if it's hidden
    }
  });

  app.on('will-quit', () => {
    globalShortcut.unregisterAll();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});