const { app, BrowserWindow, Menu, protocol, net, shell, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');
const { pathToFileURL } = require('url');

const isSmokeTest = process.argv.includes('--smoke-test');

if (process.platform === 'win32') {
  app.setAppUserModelId('id.ac.ub.filkom.sislinstudio');
}

// Register custom secure scheme BEFORE app.whenReady so ES modules, WebGL, KaTeX fonts & localStorage work 100% natively without any TCP server
protocol.registerSchemesAsPrivileged([
  {
    scheme: 'app',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      stream: true,
    },
  },
]);

const gotLock = isSmokeTest ? true : app.requestSingleInstanceLock();
if (!gotLock) {
  app.exit(0);
}

let mainWindow = null;
let managedOllamaChild = null;

/** Check whether Ollama API is already listening on 127.0.0.1:11434 */
async function isOllamaReachable() {
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 1500);
    try {
      const res = await fetch('http://127.0.0.1:11434/api/tags', { signal: controller.signal });
      return res.ok;
    } finally {
      clearTimeout(t);
    }
  } catch {
    return false;
  }
}

/** Auto-start installed local ollama.exe serve silently (with GTX 1650 compatible cuda_v12 default if unset) */
async function ensureLocalOllamaRunning() {
  if (await isOllamaReachable()) return { started: false, reachable: true };
  if (process.platform !== 'win32') return { started: false, reachable: false };

  const localAppData = process.env.LOCALAPPDATA || '';
  const candidates = [
    path.join(localAppData, 'Programs', 'Ollama', 'ollama.exe'),
    'C:\\Program Files\\Ollama\\ollama.exe',
  ];
  const ollamaExe = candidates.find((p) => p && fs.existsSync(p));
  if (!ollamaExe) return { started: false, reachable: false };

  if (!managedOllamaChild || managedOllamaChild.killed) {
    const env = {
      ...process.env,
      OLLAMA_ORIGINS:
        process.env.OLLAMA_ORIGINS ||
        'http://127.0.0.1:*,http://localhost:*,app://*',
      // On Turing GPUs like GTX 1650 (no Tensor Cores), cuda_v12 runs ~55 tok/s cleanly whereas cuda_v13 can stall
      OLLAMA_LLM_LIBRARY: process.env.OLLAMA_LLM_LIBRARY || 'cuda_v12',
    };
    try {
      managedOllamaChild = spawn(ollamaExe, ['serve'], {
        env,
        windowsHide: true,
        stdio: 'ignore',
      });
      managedOllamaChild.on('exit', () => {
        managedOllamaChild = null;
      });
    } catch {
      managedOllamaChild = null;
      return { started: false, reachable: false };
    }
  }

  // Wait up to 6 seconds for Ollama HTTP listener to come online
  for (let i = 0; i < 12; i++) {
    await new Promise((r) => setTimeout(r, 500));
    if (await isOllamaReachable()) {
      return { started: true, reachable: true };
    }
  }
  return { started: true, reachable: false };
}

/** Reliably raise & focus window on Windows 11 even when launched over another maximized app or Search bar */
function bringWindowToFront(win) {
  if (!win || win.isDestroyed()) return;
  if (win.isMinimized()) win.restore();
  if (!win.isVisible()) win.show();
  win.setAlwaysOnTop(true);
  win.moveTop();
  win.focus();
  setTimeout(() => {
    if (win && !win.isDestroyed()) {
      win.setAlwaysOnTop(false);
    }
  }, 200);
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1380,
    height: 860,
    minWidth: 1024,
    minHeight: 680,
    center: true,
    title: 'SISLIN Studio — Media Pembelajaran Sistem Linier (FILKOM UB)',
    backgroundColor: '#141415',
    icon: path.join(__dirname, '../build/icon.png'),
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  if (!isSmokeTest) {
    mainWindow.once('ready-to-show', () => {
      bringWindowToFront(mainWindow);
    });
    setTimeout(() => {
      if (mainWindow && !mainWindow.isDestroyed() && !mainWindow.isVisible()) {
        bringWindowToFront(mainWindow);
      }
    }, 1500);
  }

  const menuTemplate = [
    {
      label: 'Aplikasi',
      submenu: [
        {
          label: 'Cetak Lembar Rumus / Halaman',
          accelerator: 'CmdOrCtrl+P',
          click: () => mainWindow && mainWindow.webContents.print(),
        },
        { type: 'separator' },
        { label: 'Muat Ulang', role: 'reload' },
        { label: 'Keluar', role: 'quit' },
      ],
    },
    {
      label: 'Tampilan',
      submenu: [
        { label: 'Perbesar', role: 'zoomIn' },
        { label: 'Perkecil', role: 'zoomOut' },
        { label: 'Ukuran Normal', role: 'resetZoom' },
        { type: 'separator' },
        { label: 'Layar Penuh', role: 'togglefullscreen' },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(menuTemplate));

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  if (isSmokeTest) {
    const errors = [];
    mainWindow.webContents.on('console-message', (event) => {
      if (event.level === 'error') errors.push(event.message);
    });
    mainWindow.webContents.on('did-fail-load', (_e, code, desc) => {
      errors.push(`did-fail-load ${code}: ${desc}`);
    });
    mainWindow.webContents.on('did-finish-load', async () => {
      setTimeout(async () => {
        try {
          const info = await mainWindow.webContents.executeJavaScript(`({
            title: document.title,
            rootHtmlLen: (document.getElementById('root')?.innerHTML || '').length,
            katexCount: document.querySelectorAll('.katex').length,
            h1: document.querySelector('h1')?.textContent || ''
          })`);
          console.log('SMOKE_TEST_RESULT:', JSON.stringify({ ...info, errors }));
          app.exit(info.rootHtmlLen > 1000 && errors.length === 0 ? 0 : 1);
        } catch (err) {
          console.error('SMOKE_TEST_ERR:', err);
          app.exit(1);
        }
      }, 1500);
    });
  }

  mainWindow.loadURL('app://sislin-studio/index.html');

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

if (gotLock) {
  app.on('second-instance', () => {
    if (!mainWindow || mainWindow.isDestroyed()) {
      createMainWindow();
    } else {
      bringWindowToFront(mainWindow);
    }
  });

  app.whenReady().then(() => {
    const distDir = path.join(__dirname, '../dist');

    // Auto-start local Ollama engine silently in background when running interactively
    if (!isSmokeTest) {
      ensureLocalOllamaRunning().catch(() => {});
    }

    ipcMain.handle('ai:ensureOllama', async () => ensureLocalOllamaRunning());

    // CORS-free HTTPS/localhost AI proxy for Ollama, Gemini, LM Studio, or OpenAI-compatible APIs
    ipcMain.handle('ai:request', async (_event, payload) => {
      try {
        const url = String(payload?.url || '');
        if (!url.startsWith('https://') && !url.startsWith('http://localhost') && !url.startsWith('http://127.0.0.1')) {
          return { ok: false, status: 400, text: 'URL endpoint harus diawali https:// atau http://localhost / http://127.0.0.1' };
        }
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 120000);
        try {
          const method = String(payload?.method || 'POST').toUpperCase();
          const fetchOpts = {
            method,
            headers: payload?.headers || (method === 'GET' ? {} : { 'Content-Type': 'application/json' }),
            signal: controller.signal,
          };
          if (method !== 'GET' && payload?.body !== undefined) {
            fetchOpts.body = String(payload.body);
          }
          const res = await fetch(url, fetchOpts);
          const text = await res.text();
          return { ok: res.ok, status: res.status, text };
        } finally {
          clearTimeout(timer);
        }
      } catch (err) {
        return {
          ok: false,
          status: 0,
          text: err instanceof Error ? err.message : 'Gagal menghubungi server model AI',
        };
      }
    });

    protocol.handle('app', (request) => {
      const reqUrl = new URL(request.url);
      let relPath = decodeURIComponent(reqUrl.pathname || '/index.html');
      if (relPath === '/' || relPath === '') relPath = '/index.html';
      const fullPath = path.join(distDir, relPath);
      if (!fullPath.startsWith(distDir)) {
        return new Response('Forbidden', { status: 403 });
      }
      return net.fetch(pathToFileURL(fullPath).toString());
    });

    createMainWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createMainWindow();
      } else {
        bringWindowToFront(mainWindow);
      }
    });
  });

  app.on('will-quit', () => {
    if (managedOllamaChild && !managedOllamaChild.killed) {
      try {
        managedOllamaChild.kill();
      } catch {
        // ignore
      }
      managedOllamaChild = null;
    }
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });
}
