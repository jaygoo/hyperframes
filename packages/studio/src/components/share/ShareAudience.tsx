import { CaretDown, Globe, Lock, Users, UserPlus } from "@phosphor-icons/react";
import type { LocalShareAudience, LocalShareSnapshot } from "@hyperframes/studio-server";
import { useT } from "../../i18n";
import type { MessageKey } from "../../i18n/types";
import { translate } from "../../i18n";
import { Menu, MenuRadioGroup, MenuRadioItem } from "../ui";
import { isAudience } from "./localShareClient";
import type { QuickShareModel } from "./useQuickShare";

const AUDIENCE_ICONS = {
  public: Globe,
  team: Users,
  invite: UserPlus,
  private: Lock,
} as const;

export function audienceLabel(audience: LocalShareAudience): string {
  return translate(`share.audience.${audience}.label` as MessageKey);
}

function audienceDetail(audience: LocalShareAudience, t: ReturnType<typeof useT>): string {
  return t(`share.audience.${audience}.detail` as MessageKey);
}

export function ShareAudience({
  model,
  snapshot,
}: {
  model: QuickShareModel;
  snapshot: LocalShareSnapshot;
}) {
  const t = useT();
  const selected = model.audience;
  const Icon = selected ? AUDIENCE_ICONS[selected] : Lock;
  const space = snapshot.spaces.find((item) => item.id === model.spaceId);
  const choices: LocalShareAudience[] = ["public", "team", "invite"];
  if (snapshot.share.state !== "not_shared") choices.push("private");
  return (
    <Menu
      aria-label={t("share.whoCanAccess")}
      className="w-80 max-w-[calc(100vw-2rem)] rounded-xl p-1.5"
      trigger={
        <button
          type="button"
          aria-label={t("share.whoCanAccess")}
          disabled={model.busy || snapshot.share.state === "unavailable"}
          className="flex min-h-11 w-full items-center gap-2.5 rounded-xl px-1.5 py-1.5 text-left text-step-13 hover:bg-hover disabled:opacity-40"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-press text-text-2">
            <Icon size={16} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1 font-semibold">
            {selected ? audienceLabel(selected) : t("share.chooseWhoCanAccess")}
          </span>
          <CaretDown size={14} aria-hidden="true" />
        </button>
      }
    >
      <MenuRadioGroup
        value={model.audience}
        onValueChange={(value) => {
          if (isAudience(value)) model.setAudience(value);
        }}
      >
        {choices.map((value) => {
          const OptionIcon = AUDIENCE_ICONS[value];
          const needsPro = requiresPro(space, value, snapshot.share.audience);
          return (
            <MenuRadioItem
              key={value}
              value={value}
              closeOnClick
              disabled={
                model.busy ||
                (!space?.audiences.includes(value) && value !== snapshot.share.audience)
              }
              className="h-auto min-h-12 rounded-lg px-2 py-2 text-step-13"
            >
              <span className="flex items-center gap-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-press text-text-2">
                  <OptionIcon size={15} aria-hidden="true" />
                </span>
                <span className="min-w-0 leading-snug">
                  <span className="flex items-center gap-2 font-semibold">
                    {audienceLabel(value)}
                    {needsPro ? (
                      <span className="rounded bg-press px-1.5 py-0.5 text-step-10 font-semibold">
                        {t("share.badgePro")}
                      </span>
                    ) : null}
                  </span>
                  <span className="block whitespace-normal text-step-11 text-text-3">
                    {needsPro ? t("share.upgradeForAudience") : audienceDetail(value, t)}
                  </span>
                </span>
              </span>
            </MenuRadioItem>
          );
        })}
      </MenuRadioGroup>
      {space?.plan === "free" &&
      (!space.audiences.includes("team") || !space.audiences.includes("invite")) ? (
        <p className="mx-2 mt-1 border-t border-border px-1 py-2 text-step-11 text-text-2">
          {t("share.freePlanNote")}
        </p>
      ) : null}
    </Menu>
  );
}

function requiresPro(
  space: LocalShareSnapshot["spaces"][number] | undefined,
  value: LocalShareAudience,
  current: LocalShareAudience | null,
) {
  return (
    space?.plan === "free" &&
    !space.audiences.includes(value) &&
    value !== current &&
    (value === "team" || value === "invite")
  );
}
