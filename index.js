const { app } = electron;
app.on('ready', function () {
console.log('app is ready', function() {

    const mainWindow = new BrowserWindow({
});
mainWindow.loadURL(`file://${__dirname}/index.html`);

})
