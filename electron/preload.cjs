const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('sislinAI', {
  request: (payload) => ipcRenderer.invoke('ai:request', payload),
  ensureOllama: () => ipcRenderer.invoke('ai:ensureOllama'),
});
