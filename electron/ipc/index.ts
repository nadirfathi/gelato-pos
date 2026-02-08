import { ipcMain } from "electron";

export function registerIpcHandlers() {
  ipcMain.handle("ping", async () => ({ ok: true, ts: new Date().toISOString() }));
}
