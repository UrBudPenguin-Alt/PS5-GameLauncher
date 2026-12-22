(function () {
  window.api = {
    isWebApp: true,

    getState: async () => ({
      settings: {
        language: 'en',
        accentColor: '#0070d1',
        bgStyle: 'particles',
        sound: false,
        libraryPath: '',
        autoScan: false,
        minimizeOnLaunch: false
      },
      games: [],
      info: { version: '1.0.0', platform: 'web' },
      running: []
    }),
    setState: async () => {},
    saveSettings: async () => {},
    on: () => {},
    off: () => {},

    minimizeWindow: () => {},
    maximizeWindow: () => {},
    closeWindow: () => {},
    isMaximized: async () => false,

    captureLast: async () => null,
    startCapture: async () => {},
    stopCapture: async () => {},

    downloadsState: async () => ({ items: [] }),
    startDownload: async () => {},
    cancelDownload: async () => {},

    openExternal: (url) => window.open(url, '_blank', 'noopener'),
    launchGame: async () => ({ ok: false, error: 'Not available in web demo' }),
    selectFolder: async () => null,
    selectFile: async () => null
  };
})();
