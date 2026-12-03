(function (global) {
  "use strict";

  const runtime = global.ZSWebRuntime || (global.ZSWebRuntime = {});
  if (runtime.bridge) return;

  const listeners = new Map();
  const commands = new Map();
  const activeMedia = new Set();
  const documentID = "android-" + (global.crypto && global.crypto.randomUUID
    ? global.crypto.randomUUID()
    : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2));
  let sequence = 0;

  function emit(event, namespace, payload) {
    const frame = {
      schema: 1,
      documentID,
      sequence: ++sequence,
      event,
      namespace: namespace || "web",
      payload: payload === undefined ? {} : payload,
      chunk: null
    };
    try {
      const native = global.zscripter;
      if (native && typeof native.postMessage === "function") {
        native.postMessage(JSON.stringify(frame));
      }
    } catch (_) {}
    const callbacks = listeners.get(event);
    if (callbacks) {
      for (const callback of Array.from(callbacks)) {
        try { callback(frame); } catch (_) {}
      }
    }
    return frame.sequence;
  }

  async function receive(input) {
    const frame = typeof input === "string" ? JSON.parse(input) : input;
    if (!frame || frame.schema !== 1 || typeof frame.command !== "string") {
      throw new TypeError("Invalid Android runtime command.");
    }
    const handler = commands.get(frame.command);
    if (!handler) throw new Error("Unsupported Android runtime command: " + frame.command);
    try {
      const result = await handler(frame.payload || {});
      if (frame.requestID) {
        emit("engineMessage", "web", {
          name: "commandResult",
          arguments: { requestID: frame.requestID, ok: true, result: result === undefined ? null : result }
        });
      }
      return result;
    } catch (error) {
      if (frame.requestID) {
        emit("engineMessage", "web", {
          name: "commandResult",
          arguments: { requestID: frame.requestID, ok: false, error: String(error && error.message || error) }
        });
      }
      throw error;
    }
  }

  const bridge = {
    documentID,
    emit(event, payload, namespace) {
      return emit(event, namespace || "web", payload || {});
    },
    engineMessage(namespace, name, args) {
      return emit("engineMessage", namespace || "web", {
        name,
        arguments: args || {}
      });
    },
    on(event, callback) {
      if (typeof callback !== "function") throw new TypeError("Listener must be a function.");
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event).add(callback);
      return () => listeners.get(event)?.delete(callback);
    },
    registerCommand(name, handler) {
      if (!name || typeof handler !== "function") throw new TypeError("Invalid command handler.");
      commands.set(name, handler);
      return () => commands.delete(name);
    },
    receive,
    configure() {},
    get sequence() { return sequence; }
  };

  function captureLocalStorage() {
    const snapshot = {};
    try {
      for (let i = 0; i < global.localStorage.length; i += 1) {
        const key = global.localStorage.key(i);
        if (key !== null) snapshot[key] = global.localStorage.getItem(key);
      }
    } catch (_) {}
    return snapshot;
  }

  function restoreLocalStorage(snapshot) {
    if (!snapshot || typeof snapshot !== "object") return false;
    try {
      global.localStorage.clear();
      for (const [key, value] of Object.entries(snapshot)) {
        if (typeof value === "string") global.localStorage.setItem(key, value);
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  const storage = {
    captureLocalStorage,
    restoreLocalStorage,
    capture() {
      return { localStorage: captureLocalStorage(), capturedAt: Date.now() };
    },
    restore(snapshot) {
      return restoreLocalStorage(snapshot && snapshot.localStorage);
    },
    reset() {
      try { global.localStorage.clear(); } catch (_) {}
    }
  };

  bridge.registerCommand("capturePersistentState", () => storage.capture());
  bridge.registerCommand("restorePersistentState", ({ snapshot }) => storage.restore(snapshot));
  bridge.registerCommand("captureStateSnapshot", () => storage.capture());
  bridge.registerCommand("dispatchInput", payload => {
    global.dispatchEvent(new CustomEvent("zscripter:input", { detail: payload }));
    return true;
  });
  bridge.registerCommand("releaseAllInput", () => {
    global.dispatchEvent(new CustomEvent("zscripter:releaseAllInput"));
    return true;
  });
  bridge.registerCommand("pause", () => {
    global.dispatchEvent(new Event("zscripter:pause"));
    return true;
  });
  bridge.registerCommand("resume", () => {
    global.dispatchEvent(new Event("zscripter:resume"));
    return true;
  });
  bridge.registerCommand("stop", () => {
    global.dispatchEvent(new Event("zscripter:stop"));
    return true;
  });
  bridge.registerCommand("unlockMedia", () => {
    global.dispatchEvent(new Event("zscripter:unlockMedia"));
    return true;
  });
  bridge.registerCommand("suspendMedia", () => {
    activeMedia.clear();
    for (const media of Array.from(global.document.querySelectorAll("audio,video"))) {
      if (!media.paused) activeMedia.add(media);
      try { media.pause(); } catch (_) {}
    }
    return true;
  });
  bridge.registerCommand("resumeMedia", async () => {
    for (const media of Array.from(activeMedia)) {
      try { await media.play(); } catch (_) {}
    }
    activeMedia.clear();
    return true;
  });
  bridge.registerCommand("captureDiagnostics", () => ({
    title: global.document.title,
    url: global.location.href,
    userAgent: global.navigator.userAgent
  }));
  bridge.registerCommand("setLaunchStage", payload => {
    global.dispatchEvent(new CustomEvent("zscripter:launchStage", { detail: payload }));
    return true;
  });

  runtime.schema = 1;
  runtime.version = "android-webview-0.1";
  runtime.bridge = Object.freeze(bridge);
  runtime.storage = Object.freeze(storage);
  runtime.platform = Object.freeze({ name: "android-webview", version: 1 });
  global.ZSWebRuntimeReceive = receive;
})(globalThis);
