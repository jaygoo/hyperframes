import { useSyncExternalStore } from "react";
import {
  type ComboEvent,
  comboClashKey,
  comboText,
  formatCombo,
  matchCombo,
  parseCombo,
} from "@hyperframes/core/key-combo";

import { translate } from "../../i18n";
import { DEFAULT_STUDIO_KEYS, type StudioKeyAction, type StudioKeys } from "./studioKeyDefaults";

export { DEFAULT_STUDIO_KEYS, type StudioKeyAction, type StudioKeys } from "./studioKeyDefaults";

const SHARED_BY_DESIGN: ReadonlyArray<readonly [StudioKeyAction, StudioKeyAction]> = [
  ["pause", "addKeyframe"],
  ["seekToIn", "exitRazor"],
  ["split", "snap"],
  ["audioGain", "grid"],
  ["playPause", "pickupClip"],
  ["frameBack", "nudgeLeft"],
  ["frameForward", "nudgeRight"],
  ["frameBackTen", "nudgeLeftTen"],
  ["frameForwardTen", "nudgeRightTen"],
  ["nudgeUp", "pickupUp"],
  ["nudgeDown", "pickupDown"],
  ["deleteSelectedAlt", "resetKeyframes"],
];

let current: StudioKeys = DEFAULT_STUDIO_KEYS;
const listeners = new Set<() => void>();

const sharedByDesign = (a: StudioKeyAction, b: StudioKeyAction) =>
  SHARED_BY_DESIGN.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

function findClash(keys: StudioKeys): string | null {
  const actions = Object.keys(keys) as StudioKeyAction[];
  const clashKey = (action: StudioKeyAction) => comboClashKey(parseCombo(keys[action])!);
  for (const [i, a] of actions.entries()) {
    for (const b of actions.slice(i + 1)) {
      if (clashKey(a) === clashKey(b) && !sharedByDesign(a, b))
        return `${a} and ${b} both on "${keys[a]}"`;
    }
  }
  return null;
}

export function studioKeyClash(
  action: StudioKeyAction,
  text: string,
  keys: StudioKeys = current,
): StudioKeyAction | null {
  const wanted = parseCombo(text);
  const holds = (other: StudioKeyAction) => {
    const held = parseCombo(keys[other]);
    return !!held && !!wanted && comboClashKey(held) === comboClashKey(wanted);
  };
  const keyed = Object.keys(keys) as StudioKeyAction[];
  return keyed.find((o) => o !== action && !sharedByDesign(action, o) && holds(o)) ?? null;
}

function resolve(overrides: Partial<Record<StudioKeyAction, string>>): StudioKeys {
  const next: Record<string, string> = { ...DEFAULT_STUDIO_KEYS };
  for (const [action, text] of Object.entries(overrides)) {
    const combo = typeof text === "string" ? parseCombo(text) : null;
    if (!Object.hasOwn(DEFAULT_STUDIO_KEYS, action) || !combo) {
      console.warn(
        `Studio keys: using defaults, "${action}" is not a known action with a valid combo`,
      );
      return DEFAULT_STUDIO_KEYS;
    }
    next[action] = comboText(combo);
  }
  const clash = findClash(next as StudioKeys);
  if (!clash) return next as StudioKeys;
  console.warn(`Studio keys: using defaults, ${clash}`);
  return DEFAULT_STUDIO_KEYS;
}

/** Replaces the host key map; a bad map is refused whole. null restores the defaults. */
export function setStudioKeys(overrides: Partial<Record<StudioKeyAction, string>> | null) {
  current = overrides ? resolve(overrides) : DEFAULT_STUDIO_KEYS;
  for (const listener of listeners) listener();
}

export const getStudioKeys = (): StudioKeys => current;
export const getStudioKey = (action: StudioKeyAction): string => current[action];

export function subscribeStudioKeys(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const useStudioKeys = (): StudioKeys =>
  useSyncExternalStore(subscribeStudioKeys, getStudioKeys);

export function useShortcutSections(host?: readonly ShortcutSection[]): readonly ShortcutSection[] {
  const keys = useStudioKeys();
  return host ?? buildShortcutSections(keys);
}

export interface ShortcutHint {
  key: string;
  label: string;
}

export interface ShortcutSection {
  title: string;
  hints: readonly ShortcutHint[];
}

export const keyHint = (action: StudioKeyAction, keys: StudioKeys = current) =>
  formatCombo(parseCombo(keys[action])!);

export const matchesKey = (e: ComboEvent, action: StudioKeyAction) =>
  matchCombo(e, parseCombo(current[action])!);

export function buildShortcutSections(keys: StudioKeys): readonly ShortcutSection[] {
  const k = (action: StudioKeyAction) => keyHint(action, keys);
  return [
    {
      title: translate("shortcuts.section.playback"),
      hints: [
        { key: k("playPause"), label: translate("shortcuts.hint.playPause") },
        { key: k("shuttleBack"), label: translate("shortcuts.hint.playBackward") },
        { key: k("pause"), label: translate("shortcuts.hint.stop") },
        { key: k("shuttleForward"), label: translate("shortcuts.hint.playForward") },
        { key: k("mute"), label: translate("shortcuts.hint.toggleMute") },
        { key: k("loop"), label: translate("shortcuts.hint.toggleLoop") },
        {
          key: `${k("frameBack")}/${k("frameForward")}`,
          label: translate("shortcuts.hint.step1Frame"),
        },
        {
          key: `${k("frameBackTen")}/${k("frameForwardTen")}`,
          label: translate("shortcuts.hint.step10Frames"),
        },
        { key: k("fullscreen"), label: translate("shortcuts.hint.toggleFullscreen") },
      ],
    },
    {
      title: translate("shortcuts.section.keyframes"),
      hints: [
        { key: k("addKeyframe"), label: translate("shortcuts.hint.addRemoveKeyframe") },
        { key: k("deleteSelected"), label: translate("shortcuts.hint.deleteKeyframe") },
        { key: k("record"), label: translate("shortcuts.hint.recordGesture") },
      ],
    },
    {
      title: translate("shortcuts.section.editing"),
      hints: [
        { key: k("undo"), label: translate("shortcuts.hint.undo") },
        { key: k("redo"), label: translate("shortcuts.hint.redo") },
        { key: k("copy"), label: translate("shortcuts.hint.copyElement") },
        { key: k("paste"), label: translate("shortcuts.hint.pasteElement") },
        { key: k("cut"), label: translate("shortcuts.hint.cutElement") },
        { key: k("split"), label: translate("shortcuts.hint.splitClip") },
        { key: k("zoomSelection"), label: translate("shortcuts.hint.zoomSelection") },
        { key: k("audioGain"), label: translate("shortcuts.hint.audioGain") },
        { key: "⇧Click", label: translate("shortcuts.hint.razorAllTracks") },
        { key: k("selectLeftward"), label: translate("shortcuts.hint.selectLeftward") },
        { key: k("selectRightward"), label: translate("shortcuts.hint.selectRightward") },
        { key: k("group"), label: translate("shortcuts.hint.group") },
        { key: k("ungroup"), label: translate("shortcuts.hint.ungroup") },
        { key: k("deleteSelected"), label: translate("shortcuts.hint.deleteElement") },
      ],
    },
    {
      title: translate("shortcuts.section.gesture"),
      hints: [
        { key: "Drag", label: translate("shortcuts.hint.recordXY") },
        { key: "Scroll", label: translate("shortcuts.hint.recordZ") },
        { key: "⇧ Drag", label: translate("shortcuts.hint.recordRotationXY") },
        { key: "⌥ Drag", label: translate("shortcuts.hint.recordRotation") },
        { key: "⌘ Drag↕", label: translate("shortcuts.hint.recordOpacity") },
        { key: "⌘ Scroll", label: translate("shortcuts.hint.recordScale") },
      ],
    },
    {
      title: translate("shortcuts.section.canvas"),
      hints: [
        { key: "Drag", label: translate("shortcuts.hint.moveOrKeyframe") },
        { key: "⌥ Drag", label: translate("shortcuts.hint.movePath") },
        { key: "⇧ Drag", label: translate("shortcuts.hint.uniformResize") },
      ],
    },
    {
      title: translate("shortcuts.section.crop"),
      hints: [
        { key: "Drag edge", label: translate("shortcuts.hint.cropSide") },
        { key: "Drag center", label: translate("shortcuts.hint.repositionCrop") },
      ],
    },
    {
      title: translate("shortcuts.section.panels"),
      hints: [
        { key: k("tabCompositions"), label: translate("shortcuts.hint.tabCompositions") },
        { key: k("tabAssets"), label: translate("shortcuts.hint.tabAssets") },
        { key: k("shortcuts"), label: translate("shortcuts.hint.togglePanel") },
      ],
    },
    {
      title: translate("shortcuts.section.workArea"),
      hints: [
        { key: k("inPoint"), label: translate("shortcuts.hint.setInPoint") },
        { key: k("clearInPoint"), label: translate("shortcuts.clearInPoint") },
        { key: k("outPoint"), label: translate("shortcuts.hint.setOutPoint") },
        { key: k("clearOutPoint"), label: translate("shortcuts.clearOutPoint") },
        { key: k("seekToIn"), label: translate("shortcuts.hint.jumpToIn") },
        { key: k("seekToOut"), label: translate("shortcuts.hint.jumpToOut") },
      ],
    },
  ];
}

export const getShortcutSections = () => buildShortcutSections(current);

export const DEFAULT_SHORTCUT_SECTIONS: readonly ShortcutSection[] =
  buildShortcutSections(DEFAULT_STUDIO_KEYS);
