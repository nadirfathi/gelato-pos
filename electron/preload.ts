import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("pos", {
  ping: () => ipcRenderer.invoke("ping"),
});
