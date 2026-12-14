const { app, BrowserWindow } = require('electron');
const ffmpeg = require('fluent-ffmpeg');
const {app, BrowserWindow} = require('electron');
const remote = require('@electron/remote/main');
remote.initalize();

app.on('ready', function () {
  console.log('app is ready');
  const mainWindow = new BrowserWindow({
    web
  });
  
  const mainWindow = new BrowserWindow({});
  mainWindow.loadURL(`file://${__dirname}/index.html`);
});
ipcMain.on('video:submit', (event, Path) => {
   ffmepg.ffprobe(Path, (err, metadata) => {
        console.log("video duration is: ", metadata.format.duration);
        event.reply('video:durationAnalyzed', metadata.format.duration);
});
});