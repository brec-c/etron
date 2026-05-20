const { app, BaseWindow, WebContentsView, ipcMain, Menu } = require('electron');
const path = require('path');

const CHAT_WIDTH = 380;

let mainWindow;
let mainView;
let chatView;
let chatVisible = false;

function layoutViews() {
  const [width, height] = mainWindow.getContentSize();
  const mainWidth = chatVisible ? width - CHAT_WIDTH : width;

  mainView.setBounds({ x: 0, y: 0, width: mainWidth, height });

  if (chatVisible) {
    chatView.setBounds({ x: mainWidth, y: 0, width: CHAT_WIDTH, height });
  }
}

function createWindow() {
  mainWindow = new BaseWindow({ width: 1200, height: 800 });

  mainView = new WebContentsView({
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  chatView = new WebContentsView({
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.contentView.addChildView(mainView);
  mainView.webContents.loadFile('index.html');
  chatView.webContents.loadFile('apps/chat/index.html');

  layoutViews();
  mainWindow.on('resize', layoutViews);

  const menu = Menu.buildFromTemplate([
    { role: 'appMenu' },
    { role: 'fileMenu' },
    { role: 'editMenu' },
    {
      label: 'View',
      submenu: [
        { role: 'reload', click: () => getFocusedWebContents()?.reload() },
        { role: 'forceReload', click: () => getFocusedWebContents()?.reloadIgnoringCache() },
        { type: 'separator' },
        {
          label: 'Toggle Developer Tools',
          accelerator: process.platform === 'darwin' ? 'Alt+Cmd+I' : 'Ctrl+Shift+I',
          click: () => getFocusedWebContents()?.toggleDevTools(),
        },
        {
          label: 'Toggle Chat Developer Tools',
          accelerator: process.platform === 'darwin' ? 'Alt+Cmd+J' : 'Ctrl+Shift+J',
          click: () => chatView.webContents.toggleDevTools({ mode: 'detach' }),
        },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    { role: 'windowMenu' },
  ]);
  Menu.setApplicationMenu(menu);
}

function getFocusedWebContents() {
  const views = mainWindow.contentView.children;
  for (const view of views) {
    if (view.webContents.isFocused()) return view.webContents;
  }
  return mainView.webContents;
}

ipcMain.on('toggle-chat', () => {
  chatVisible = !chatVisible;

  if (chatVisible) {
    mainWindow.contentView.addChildView(chatView);
  } else {
    mainWindow.contentView.removeChildView(chatView);
  }

  layoutViews();
});

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BaseWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
