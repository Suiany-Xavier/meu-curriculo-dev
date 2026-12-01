import { readFile } from "node:fs/promises";
import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";

const root = new URL("..", import.meta.url);

class FakeElement {
  constructor() {
    this._textContent = "";
    this.dateTime = "";
    this.attributes = new Map();
    this.listeners = new Map();
  }

  get textContent() {
    return this._textContent;
  }

  set textContent(value) {
    this._textContent = String(value);
  }

  setAttribute(name, value) {
    this.attributes.set(name, value);
  }

  getAttribute(name) {
    return this.attributes.get(name);
  }

  addEventListener(name, listener) {
    this.listeners.set(name, listener);
  }

  click() {
    this.listeners.get("click")?.();
  }
}

function createScriptContext(storedTheme = null) {
  const themeToggle = new FakeElement();
  const yearElements = [new FakeElement(), new FakeElement()];
  const monthElement = new FakeElement();
  const bodyClasses = new Set();
  const storage = new Map(
    storedTheme ? [["curriculo-theme", storedTheme]] : [],
  );
  const document = {
    body: {
      classList: {
        add: (name) => bodyClasses.add(name),
        toggle: (name) => {
          if (bodyClasses.has(name)) {
            bodyClasses.delete(name);
            return false;
          }
          bodyClasses.add(name);
          return true;
        },
        contains: (name) => bodyClasses.has(name),
      },
    },
    querySelector: (selector) =>
      selector === ".theme-toggle" ? themeToggle : null,
    querySelectorAll: (selector) => {
      if (selector === "[data-current-year]") return yearElements;
      if (selector === "[data-current-month-year]") return [monthElement];
      return [];
    },
    addEventListener: () => {}, // stub para keydown e outros eventos globais
  };
  const context = {
    document,
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
    IntersectionObserver: class {
      observe() {}
    },
    String,
    Date,
  };

  return {
    context,
    themeToggle,
    yearElements,
    monthElement,
    bodyClasses,
    storage,
  };
}

async function loadScript(context) {
  const script = await readFile(new URL("assets/js/script.js", root), "utf8");
  vm.runInNewContext(script, context);
}

test("aplica o tema salvo e alterna o tema pelo botão", async () => {
  const state = createScriptContext("dark");

  await loadScript(state.context);

  assert.equal(state.bodyClasses.has("dark"), true);
  assert.equal(state.themeToggle.getAttribute("aria-pressed"), "true");

  state.themeToggle.click();

  assert.equal(state.bodyClasses.has("dark"), false);
  assert.equal(state.themeToggle.getAttribute("aria-pressed"), "false");
  assert.equal(state.storage.get("curriculo-theme"), "light");
});

test("preenche o ano, o mês e o atributo datetime automaticamente", async () => {
  const state = createScriptContext();
  const now = new Date();
  const expectedYear = String(now.getFullYear());
  const expectedMonth = String(now.getMonth() + 1).padStart(2, "0");

  await loadScript(state.context);

  assert.deepEqual(
    state.yearElements.map((element) => element.textContent),
    [expectedYear, expectedYear],
  );
  assert.equal(
    state.monthElement.textContent,
    `${expectedMonth}.${expectedYear}`,
  );
  assert.equal(state.monthElement.dateTime, `${expectedYear}-${expectedMonth}`);
});

test("mantém o contrato responsivo dos cards e da timeline", async () => {
  const [html, css] = await Promise.all([
    readFile(new URL("index.html", root), "utf8"),
    readFile(new URL("assets/css/responsive.css", root), "utf8"),
  ]);

  assert.match(css, /@media\s*\(max-width:\s*1100px\)/);
  assert.match(css, /\.project-grid\s*\{[\s\S]*?display:\s*block/);
  assert.match(css, /\.timeline-item\s*\{[\s\S]*?grid-template-columns/);
  assert.match(html, /class="project-grid"/);
  assert.equal((html.match(/class="project-card/g) ?? []).length, 4);
  assert.equal((html.match(/class="timeline-item/g) ?? []).length, 3);
});
