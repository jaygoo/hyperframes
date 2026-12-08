// @vitest-environment happy-dom

import { afterEach, describe, expect, it } from "vitest";
import { createTranslator, resolveLocale, resetModuleTranslatorForTest, translate } from "./index";
import { en } from "./messages/en";
import { zhCN } from "./messages/zh-CN";

const MESSAGE_KEYS = Object.keys(en) as (keyof typeof en)[];

/**
 * happy-dom 在本仓库的 Node 版本下不带 localStorage，而 resolveLocale 会读它。
 * 补一个最小的替身，顺便让「存储兜底」这条优先级可测。
 */
const storage: Storage = (() => {
  const existing = (globalThis as { localStorage?: Storage }).localStorage;
  if (existing) return existing;
  const map = new Map<string, string>();
  const stub: Storage = {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (key) => map.get(key) ?? null,
    key: (index) => [...map.keys()][index] ?? null,
    removeItem: (key) => {
      map.delete(key);
    },
    setItem: (key, value) => {
      map.set(key, String(value));
    },
  };
  Object.defineProperty(window, "localStorage", { value: stub, configurable: true });
  return stub;
})();

afterEach(() => {
  resetModuleTranslatorForTest();
  storage.clear();
  delete (window as { hfHost?: unknown }).hfHost;
  window.history.replaceState({}, "", "/");
});

describe("i18n 字典完整性", () => {
  it("中文不包含英文里没有的 key", () => {
    const unknown = Object.keys(zhCN).filter((key) => !(key in en));
    expect(unknown).toEqual([]);
  });

  it("中英文案都不含破折号（上游 check:studio-copy-dashes 会拦）", () => {
    const dashed = MESSAGE_KEYS.filter((key) => /[\u2013\u2014]/.test(String(en[key])));
    const dashedZh = Object.keys(zhCN).filter((key) =>
      /[\u2013\u2014]/.test(String(zhCN[key as keyof typeof zhCN])),
    );
    expect(dashed).toEqual([]);
    expect(dashedZh).toEqual([]);
  });

  it("所有 key 非空", () => {
    const empty = MESSAGE_KEYS.filter((key) => !String(en[key]).trim());
    expect(empty).toEqual([]);
  });
});

describe("createTranslator", () => {
  it("英文取英文值", () => {
    const t = createTranslator("en");
    expect(t.t("panel.preview")).toBe("Preview");
  });

  it("中文取中文值", () => {
    const t = createTranslator("zh-CN");
    expect(t.t("panel.preview")).toBe("预览");
  });

  it("缺中文条目时回退英文原文，不显示 key", () => {
    const t = createTranslator("zh-CN");
    const key = "panel.motionBlur" as const;
    const value = t.t(key);
    expect(value === zhCN[key] || value === en[key]).toBe(true);
    expect(value).not.toBe(key);
  });

  it("支持 {name} 插值", () => {
    const t = createTranslator("zh-CN");
    expect(t.t("empty.elementsSelected", { count: 3 })).toContain("3");
  });

  it("缺少插值变量时保留原样，不报错", () => {
    const t = createTranslator("zh-CN");
    expect(t.t("empty.elementsSelected")).toContain("{count}");
  });
});

describe("resolveLocale 优先级", () => {
  it("没有宿主、没有 URL、没有存储时默认英文", () => {
    expect(resolveLocale()).toBe("en");
  });

  it("URL ?lang=zh-CN 生效", () => {
    window.history.replaceState({}, "", "/?lang=zh-CN");
    expect(resolveLocale()).toBe("zh-CN");
  });

  it("宿主 hfHost.locale 优先于 URL", () => {
    window.history.replaceState({}, "", "/?lang=en");
    (window as { hfHost?: { locale?: string } }).hfHost = { locale: "zh-CN" };
    expect(resolveLocale()).toBe("zh-CN");
  });

  it("非法语言值被忽略", () => {
    window.history.replaceState({}, "", "/?lang=fr");
    expect(resolveLocale()).toBe("en");
  });

  it("localStorage 作为兜底", () => {
    storage.setItem("hf-locale", "zh-CN");
    expect(resolveLocale()).toBe("zh-CN");
  });
});

describe("模块级 translate", () => {
  it("按解析出的语言返回文案", () => {
    window.history.replaceState({}, "", "/?lang=zh-CN");
    resetModuleTranslatorForTest();
    expect(translate("panel.timeline")).toBe("时间轴");
  });
});
