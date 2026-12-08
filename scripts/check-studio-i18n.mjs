/**
 * 漏译检测：找出源码里还写死英文、但字典里没有的界面文案。
 *
 * 为什么需要：把字面量换成 t(key) 是手工活，上游还会不断新增英文文案。
 * 没有这个脚本，漏掉的条目会一直以英文出现在中文界面里，且没人发现。
 *
 * 判定方式：用 TypeScript AST 取出「可能显示给用户」的字符串，与 messages/en.ts
 * 里的 value 集合比对。源码里出现、字典里没有的，就是未覆盖项。
 *
 * 用法：
 *   node scripts/check-studio-i18n.mjs            检查，有未覆盖项时退出码 1
 *   node scripts/check-studio-i18n.mjs --report   输出 CSV（key,en,zh-CN,status,file,line）
 *   node scripts/check-studio-i18n.mjs --list     只列未覆盖项，不做翻译工作台输出
 *
 * 与上游 check-studio-copy-dashes.mjs 的关系：遍历方式一致（AST，注释不算），
 * 但目的不同，本脚本只关心 Studio 的界面文案覆盖度。
 */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";
import ts from "typescript";

const ROOT = join(import.meta.dirname, "..");
const STUDIO_SRC = join(ROOT, "packages", "studio", "src");
const MESSAGES_DIR = join(STUDIO_SRC, "i18n", "messages");

/** 可能显示给用户的属性名 */
const VISIBLE_ATTRS = new Set(["title", "placeholder", "aria-label", "alt", "label"]);

/** 只取第一参数为字面量时，视为用户可见文案的调用 */
const VISIBLE_CALLS = new Set(["showToast", "confirm", "alert"]);

/**
 * 豁免清单：确实不该翻译的固定值。
 * 加条目前先确认它不会出现在界面上，或在界面里必须保持原文。
 */
const EXEMPT_TEXTS = new Set([
  // 品牌与协议标识
  "HeyGen",
  "HyperFrames",
  // 单位与格式
  "px",
  "fps",
  "MP4",
  "WebM",
  "PNG",
  "JPEG",
  "JSON",
  "HTML",
  "CSS",
  "JS",
  "SVG",
  "GIF",
  "WebP",
  "AVIF",
  "mov",
  "mp4",
  "webm",
  // 快捷键符号
  "⌘K",
  "⌘S",
  "⌘Z",
  "R",
]);

const EXEMPT_DIRS = [join(STUDIO_SRC, "i18n"), join(STUDIO_SRC, "webmcp", "tools")];

/** 至少两个连续英文字母，且不是纯技术 token */
function looksLikeCopy(text) {
  const value = text.replace(/\s+/g, " ").trim();
  if (value.length < 2 || value.length > 200) return false;
  if (EXEMPT_TEXTS.has(value)) return false;
  if (!/[A-Za-z]{2}/.test(value)) return false;
  // camelCase / snake_case / kebab-case / 全大写标识符 都不是句子
  if (/^[a-z][a-zA-Z0-9]*$/.test(value)) return false;
  if (/^[a-z0-9]+(?:_[a-z0-9]+)+$/.test(value)) return false;
  if (/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(value)) return false;
  if (/^[A-Z0-9_]+$/.test(value)) return false;
  // class 名、路径、URL、颜色、时间格式
  if (/^[.#]?[a-z][a-z0-9-]*(?:[ :][a-z0-9-]+)*$/i.test(value) && !/\s/.test(value)) return false;
  if (/^(https?:)?\/\//.test(value)) return false;
  if (/^#[0-9a-f]{3,8}$/i.test(value)) return false;
  if (/^[\d.]+(?:px|s|ms|fps|%)?$/.test(value)) return false;
  return true;
}

function isExemptFile(file) {
  return EXEMPT_DIRS.some((dir) => file.startsWith(dir));
}

/** 收集一个文件里所有「可能显示给用户」的字面量与所在行号 */
function collectFromFile(file) {
  const source = readFileSync(file, "utf-8");
  const kind = extname(file) === ".tsx" ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sourceFile = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, kind);
  const found = [];
  const rel = relative(ROOT, file).replace(/\\/g, "/");

  function push(text, node) {
    const value = text.replace(/\s+/g, " ").trim();
    if (!looksLikeCopy(value)) return;
    const { line } = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile));
    found.push({ text: value, file: rel, line: line + 1 });
  }

  function visit(node) {
    // JSX 文本
    if (node.kind === ts.SyntaxKind.JsxText) {
      push(node.text, node);
    }
    // 字符串字面量与模板字符串（无插值的部分）
    if (
      node.kind === ts.SyntaxKind.StringLiteral ||
      node.kind === ts.SyntaxKind.NoSubstitutionTemplateLiteral
    ) {
      const parent = node.parent;
      // 属性值：只看用户可见属性
      if (parent && ts.isJsxAttribute(parent)) {
        const name = parent.name?.getText(sourceFile);
        if (name && VISIBLE_ATTRS.has(name)) push(node.text, node);
        ts.forEachChild(node, visit);
        return;
      }
      // 用户可见函数的第一参数
      if (parent && ts.isCallExpression(parent)) {
        const callee = parent.expression?.getText(sourceFile) || "";
        if (VISIBLE_CALLS.has(callee) && parent.arguments[0] === node) push(node.text, node);
        ts.forEachChild(node, visit);
        return;
      }
      // panelRegistry 这类常量表里的 title
      if (parent && ts.isPropertyAssignment(parent)) {
        const key = parent.name?.getText(sourceFile);
        if (key === "title") push(node.text, node);
        ts.forEachChild(node, visit);
        return;
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(sourceFile);
  return found;
}

function listSourceFiles(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      listSourceFiles(full, out);
      continue;
    }
    if (!/\.tsx?$/.test(entry)) continue;
    if (/\.test\./.test(entry)) continue;
    if (isExemptFile(full)) continue;
    out.push(full);
  }
  return out;
}

/** 读出 en.ts / zh-CN.ts 的实际键值，不引入 TS 运行时 */
function readMessages() {
  const files = readdirSync(MESSAGES_DIR).filter((f) => /\.ts$/.test(f));
  const result = { en: new Map(), zh: new Map() };
  for (const file of files) {
    const text = readFileSync(join(MESSAGES_DIR, file), "utf-8");
    const target = file.startsWith("zh") ? result.zh : result.en;
    const re = /"([\w.]+)":\s*("(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)/g;
    let m;
    while ((m = re.exec(text))) {
      const value = m[2].slice(1, -1).replace(/\\(.)/g, "$1");
      target.set(m[1], value);
    }
  }
  return result;
}

const args = new Set(process.argv.slice(2));
const { en, zh } = readMessages();
const enValues = new Set(en.values());

const files = listSourceFiles(STUDIO_SRC);
const all = [];
for (const file of files) all.push(...collectFromFile(file));

if (args.has("--report")) {
  const zhKeys = new Set(zh.keys());
  const rows = [["key", "en", "zh-CN", "status", "file", "line"]];
  for (const [key, value] of en) {
    rows.push([key, value, zh.get(key) || "", zhKeys.has(key) ? "translated" : "MISSING", "", ""]);
  }
  const csv = rows
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  console.log(csv);
  process.exit(0);
}

/** 源码里还有、但字典里没有的（= 尚未接 t() 的英文文案） */
const uncovered = all.filter((item) => !enValues.has(item.text));

/** 去重后按文件分组，方便按批处理 */
const byFile = new Map();
for (const item of uncovered) {
  if (!byFile.has(item.file)) byFile.set(item.file, []);
  byFile.get(item.file).push(item);
}

const uniqueTexts = new Set(uncovered.map((i) => i.text));

console.log(`[studio-i18n] 扫描 ${files.length} 个源文件`);
console.log(
  `[studio-i18n] 疑似界面文案 ${all.length} 处，去重 ${new Set(all.map((i) => i.text)).size} 条`,
);
console.log(`[studio-i18n] 字典已有英文条目 ${en.size} 条，中文已译 ${zh.size} 条`);
console.log(
  `[studio-i18n] 未接入字典 ${uncovered.length} 处，去重 ${uniqueTexts.size} 条，分布在 ${byFile.size} 个文件`,
);

if (args.has("--list") || uncovered.length > 0) {
  const sorted = [...byFile.entries()].sort((a, b) => b[1].length - a[1].length);
  const limit = args.has("--list") ? sorted.length : 20;
  for (const [file, items] of sorted.slice(0, limit)) {
    console.log(`\n${file}  (${items.length})`);
    for (const item of items.slice(0, 10)) {
      console.log(`  ${item.line}: ${item.text.slice(0, 90)}`);
    }
    if (items.length > 10) console.log(`  …还有 ${items.length - 10} 处`);
  }
  if (!args.has("--list") && sorted.length > limit) {
    console.log(`\n…另有 ${sorted.length - limit} 个文件未列出，用 --list 查看全部`);
  }
}

if (uncovered.length > 0 && !process.env.STUDIO_I18N_ALLOW_PARTIAL) {
  console.log(
    "\n[studio-i18n] 存在未接入字典的英文文案。" +
      "迁移过程中可设 STUDIO_I18N_ALLOW_PARTIAL=1 跳过失败，迁移完成后必须清零。",
  );
  process.exit(1);
}
console.log("\n[studio-i18n] ✓ 所有界面文案均已接入字典");
