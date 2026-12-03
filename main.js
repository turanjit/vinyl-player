const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

function createWindow() {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({
    width: 480,
    height: 760,
    useContentSize: true,
    autoHideMenuBar: true,
    backgroundColor: '#cfc3b2',
    title: 'Vinyl Player',
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: { backgroundThrottling: false }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
