import type { Direction } from "dockview-react";
import { translate } from "../../i18n";

export const PANEL_IDS = [
  "preview",
  "timeline",
  "compositions",
  "assets",
  "code",
  "catalog",
  "design",
  "layers",
  "renders",
  "variables",
  "slideshow",
  "motionBlur",
] as const;

export type PanelId = (typeof PANEL_IDS)[number];
export type PanelZone = "left" | "center" | "right";

export interface PanelDefinition {
  title: string;
  zone: PanelZone;
  /** Where Window > <panel> puts it when it has no saved place: next to `near`. */
  reopen: { near: PanelId; direction: Direction };
  /** Content stays mounted while its tab is hidden (the preview iframe must not reload). */
  keepMounted?: true;
}

/**
 * 面板定义。`title` 用 getter 取值，调用方（dockLayout、Dock、DockStripActions）
 * 写法不变，但会随界面语言给出对应文案。
 */
export const PANEL_DEFINITIONS = {
  preview: {
    get title() {
      return translate("panel.preview");
    },
    zone: "center",
    reopen: { near: "timeline", direction: "above" },
    keepMounted: true,
  },
  timeline: {
    get title() {
      return translate("panel.timeline");
    },
    zone: "center",
    reopen: { near: "preview", direction: "below" },
    keepMounted: true,
  },
  compositions: {
    get title() {
      return translate("panel.compositions");
    },
    zone: "left",
    reopen: { near: "preview", direction: "left" },
  },
  assets: {
    get title() {
      return translate("panel.assets");
    },
    zone: "left",
    reopen: { near: "compositions", direction: "within" },
  },
  code: {
    get title() {
      return translate("panel.code");
    },
    zone: "left",
    reopen: { near: "compositions", direction: "within" },
  },
  catalog: {
    get title() {
      return translate("panel.catalog");
    },
    zone: "left",
    reopen: { near: "compositions", direction: "within" },
  },
  design: {
    get title() {
      return translate("panel.design");
    },
    zone: "right",
    reopen: { near: "preview", direction: "right" },
  },
  layers: {
    get title() {
      return translate("panel.layers");
    },
    zone: "right",
    reopen: { near: "design", direction: "within" },
  },
  renders: {
    get title() {
      return translate("panel.renders");
    },
    zone: "right",
    reopen: { near: "design", direction: "within" },
  },
  variables: {
    get title() {
      return translate("panel.variables");
    },
    zone: "right",
    reopen: { near: "design", direction: "within" },
  },
  slideshow: {
    get title() {
      return translate("panel.slideshow");
    },
    zone: "right",
    reopen: { near: "design", direction: "within" },
  },
  motionBlur: {
    get title() {
      return translate("panel.motionBlur");
    },
    zone: "right",
    reopen: { near: "design", direction: "within" },
  },
} as const satisfies Record<PanelId, PanelDefinition>;

export function isPanelId(value: unknown): value is PanelId {
  return typeof value === "string" && (PANEL_IDS as readonly string[]).includes(value);
}

export function panelsInZone(zone: PanelZone): PanelId[] {
  return PANEL_IDS.filter((id) => PANEL_DEFINITIONS[id].zone === zone);
}
