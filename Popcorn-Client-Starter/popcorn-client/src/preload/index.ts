import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('popcorn', {
  getStatus: () => ipcRenderer.invoke('popcorn:status'),
});
