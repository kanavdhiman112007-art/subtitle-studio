const { app, BrowserWindow, shell } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

let server;
const appIconPath = path.join(__dirname, 'public', 'app-icon.ico');

app.setName('Subtitle Studio');
if (process.platform === 'win32') {
  app.setAppUserModelId('com.subtitle.studio.desktop');
}

async function startServer() {
  process.env.PORT = process.env.PORT || '3210';
  process.env.SUBTITLE_STUDIO_DATA_DIR = path.join(app.getPath('userData'), 'data');
  process.env.SUBTITLE_STUDIO_UPLOADS_DIR = path.join(app.getPath('userData'), 'uploads');
  await import(pathToFileURL(path.join(__dirname, 'server.js')).href);
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 980,
    minHeight: 640,
    title: 'Subtitle Studio',
    icon: appIconPath,
    backgroundColor: '#0b1020',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.on('page-title-updated', (event) => {
    event.preventDefault();
    win.setTitle('Subtitle Studio');
  });

  win.loadURL(`http://localhost:${process.env.PORT || 3210}`);
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(async () => {
  await startServer();
  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
