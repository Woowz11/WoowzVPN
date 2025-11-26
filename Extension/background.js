console.log("Фоновый скрипт запущен!");

let ProxyActive = false;

async function SetProxy(IPandPort) {
  try {
    const [IP, Port] = IPandPort.split(":");
    if (!IP || !Port) {
      throw new Error("Неверный формат IP:PORT!");
    }

    const Port__ = parseInt(Port, 10);
    if (isNaN(Port__) || Port__ < 1 || Port__ > 65535) {
      throw new Error("Неверный порт!");
    }

    await browser.proxy.settings.set({
      value: {
        mode: "fixed_servers",
        rules: {
          singleProxy: {
            scheme: "http",
            host: IP,
            port: Port__,
          },
          bypassList: ["localhost", "127.0.0.1"],
        },
      },
    });

    ProxyActive = true;
    return { success: true, message: "Proxy установлен!" };
  } catch (e) {
    return { success: false, message: `Ошибка: ${e.message}` };
  }
}

async function ResetProxy() {
  try {
    if (!ProxyActive) {
      throw new Error("Proxy не установлен!");
    }

    await browser.proxy.settings.set({
      value: {
        mode: "direct",
      },
    });

    ProxyActive = false;
    return { success: true, message: "Proxy отключён!" };
  } catch (e) {
    return { success: false, message: `Ошибка: ${e.message}` };
  }
}

browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "SetProxy") {
    SetProxy(request.IPandPort).then(sendResponse);
    return true;
  } else if (request.action === "ResetProxy") {
    ResetProxy().then(sendResponse);
    return true;
  }
});