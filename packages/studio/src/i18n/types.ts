/**
 * Studio 界面文案的类型定义。
 *
 * 唯一真源是 `messages/en.ts`：它的 key 集合就是 MessageKey，
 * 中文缺条目时回退英文原文。新增文案先加 en，再补 zh-CN。
 */

import { en } from "./messages/en";

/** 支持的语言。外壳内由宿主（工作台）指定，独立运行默认英文。 */
export type Locale = "en" | "zh-CN";

export const SUPPORTED_LOCALES: readonly Locale[] = ["en", "zh-CN"];

/** 文案 key，由英文字典的字段名推导。 */
export type MessageKey = keyof typeof en;

/** 插值变量。字典里写成 `已复制 {count} 个片段`。 */
export type TranslateVars = Record<string, string | number>;

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}
