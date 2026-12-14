const { app, BrowserWindow } = require('electron');

app.on('ready', function () {
  console.log('app is ready');

  const mainWindow = new BrowserWindow({});
  mainWindow.loadURL(`file://${__dirname}/index.html`);
});
