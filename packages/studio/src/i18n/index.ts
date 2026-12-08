/**
 * Studio 界面的国际化入口。
 *
 * 设计要点：
 *   · 英文是唯一真源（messages/en.ts）。中文缺条目回退英文原文，绝不显示 key。
 *   · 语言优先级：宿主握手的 locale（Issue 08）→ URL ?lang= → localStorage → 默认 en。
 *     「外壳内为中文、浏览器直开仍为英文」靠这个默认值实现，不需要构建期分支。
 *   · React 组件用 useT()；非组件代码（toast、常量表）用 translate()，共用同一个 translator。
 *   · 插值只做 {name} 简单替换，不引入 ICU 复数规则。
 */

import { createContext, createElement, useContext, useMemo, type ReactNode } from "react";
import { en } from "./messages/en";
import { zhCN } from "./messages/zh-CN";
import { isLocale, type Locale, type MessageKey, type TranslateVars } from "./types";

export type { Locale, MessageKey, TranslateVars } from "./types";
export { SUPPORTED_LOCALES, isLocale } from "./types";

const MESSAGES: Record<Locale, Partial<Record<MessageKey, string>>> = {
  en,
  "zh-CN": zhCN,
};

const STORAGE_KEY = "hf-locale";

export type Translator = {
  locale: Locale;
  /** 取一条文案，缺条目回退英文，再缺则返回 key 本身（便于发现漏配）。 */
  t: (key: MessageKey, vars?: TranslateVars) => string;
};

function interpolate(template: string, vars?: TranslateVars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (whole, name: string) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : whole,
  );
}

export function createTranslator(locale: Locale): Translator {
  const table = MESSAGES[locale] || en;
  return {
    locale,
    t(key, vars) {
      const text = table[key] ?? en[key];
      if (typeof text !== "string") return key;
      return interpolate(text, vars);
    },
  };
}

function readHostLocale(): Locale | undefined {
  // Issue 08：外壳经握手把语言带进来，宿主可写在 window.hfHost.locale 上。
  const host = (window as { hfHost?: { locale?: unknown } }).hfHost;
  return isLocale(host?.locale) ? host.locale : undefined;
}

function readUrlLocale(): Locale | undefined {
  try {
    const raw = new URLSearchParams(window.location.search).get("lang");
    return isLocale(raw) ? raw : undefined;
  } catch {
    return undefined;
  }
}

function readStoredLocale(): Locale | undefined {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return isLocale(raw) ? raw : undefined;
  } catch {
    return undefined;
  }
}

/**
 * 解析本次启动使用的语言。
 * 独立运行（浏览器直开）没有宿主，默认英文，与改造前一致。
 */
export function resolveLocale(): Locale {
  return readHostLocale() ?? readUrlLocale() ?? readStoredLocale() ?? "en";
}

const I18nContext = createContext<Translator | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const translator = useMemo(() => createTranslator(resolveLocale()), []);

  // 让浏览器知道界面语言，中文字体与断行规则才会正确生效。
  if (typeof document !== "undefined" && document.documentElement.lang !== translator.locale) {
    document.documentElement.lang = translator.locale;
  }

  return createElement(I18nContext.Provider, { value: translator }, children);
}

const fallback = createTranslator("en");

/** React 组件里取翻译函数。不在 Provider 内时按英文处理，不抛错。 */
export function useT(): Translator["t"] {
  return useContext(I18nContext)?.t ?? fallback.t;
}

/** 非组件代码（toast 工具、常量表）用这个。宿主语言在启动时已确定。 */
let moduleTranslator: Translator | null = null;

export function translate(key: MessageKey, vars?: TranslateVars): string {
  if (!moduleTranslator && typeof window !== "undefined") {
    moduleTranslator = createTranslator(resolveLocale());
  }
  return (moduleTranslator ?? fallback).t(key, vars);
}

/** 测试用：重置模块级 translator，让下一次 translate 重新解析语言。 */
export function resetModuleTranslatorForTest(): void {
  moduleTranslator = null;
}
