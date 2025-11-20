const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    },
    titleBarStyle: 'hiddenInset', // Mac-style title bar
    backgroundColor: '#1e1e1e'
  });

  mainWindow.loadFile('index.html');
  // Open the DevTools.
  // mainWindow.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('open-file-dialog', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openFile'],
    filters: [{ name: 'Markdown', extensions: ['md', 'markdown'] }]
  });

  if (result.canceled) {
    return null;
  } else {
    const filePath = result.filePaths[0];
    const content = fs.readFileSync(filePath, 'utf-8');

    try {
      const { marked } = await import('marked');
      const html = marked.parse(content);
      return { filePath, html };
    } catch (error) {
      console.error('Error parsing markdown:', error);
      return { filePath, html: `<p style="color:red">Error parsing markdown: ${error.message}</p>` };
    }
  }
});
