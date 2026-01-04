import { contextBridge, ipcRenderer } from "electron";

// Expose safe APIs to the renderer process
contextBridge.exposeInMainWorld("electron", {
  dialog: {
    openFile: () => ipcRenderer.invoke("dialog:openFile"),
  },
  platform: process.platform,
  versions: {
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node,
  },
});

// Type definitions for the exposed API
declare global {
  interface Window {
    electron: {
      dialog: {
        openFile: () => Promise<string | null>;
      };
      platform: string;
      versions: {
        electron: string;
        chrome: string;
        node: string;
      };
    };
  }
}

export {};
