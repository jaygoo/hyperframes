import type { LocalShareSnapshot } from "@hyperframes/studio-server";
import { useT } from "../../i18n";
import { Button } from "../ui";
import { ShareAudience } from "./ShareAudience";
import { Link, ArrowUpRight } from "@phosphor-icons/react";
import type { QuickShareModel } from "./useQuickShare";

type Props = { model: QuickShareModel; snapshot: LocalShareSnapshot };
export function ShareSettings({ model, snapshot }: Props) {
  return <ShareAudience model={model} snapshot={snapshot} />;
}
export function ShareNotices({ model, snapshot }: Props) {
  const t = useT();
  const { share } = snapshot;
  const messages = [
    model.audience === "invite" ? t("share.inviteAfterLink") : null,
    share.changed
      ? t("share.localNotShared")
      : share.changed === null
        ? t("share.autoNotShared")
        : null,
    share.state === "link_off" ? t("share.linkOffNote") : null,
    share.state === "processing" && !model.busy && snapshot.job?.state !== "failed"
      ? t("share.processingNote")
      : null,
    share.state === "unavailable" ? t("share.unavailableNote") : null,
    !snapshot.versionSharing && share.state === "not_shared" ? t("share.accountNotReady") : null,
  ];
  return (
    <>
      {share.state === "failed" && share.failure ? (
        <p role="alert" className="text-step-11 text-text-3">
          {share.failure}
        </p>
      ) : null}
      {messages.filter(Boolean).map((message) => (
        <p key={message} className="text-step-11 text-text-3">
          {message}
        </p>
      ))}
    </>
  );
}
export function ShareActions({ model, snapshot, url }: Props & { url: string | null }) {
  const t = useT();
  if (snapshot.share.state === "not_shared")
    return <CreateShare model={model} snapshot={snapshot} />;
  return (
    <>
      {url ? <CopyShare model={model} snapshot={snapshot} url={url} /> : null}
      {snapshot.versionSharing && snapshot.share.state !== "unavailable" ? (
        <Button
          className="h-9 rounded-lg"
          variant={snapshot.share.changed !== false ? "primary" : "secondary"}
          disabled={model.busy}
          onClick={() => void model.run({ action: "update", includeSource: model.includeSource })}
        >
          {(snapshot.job?.state === "failed" || snapshot.share.state === "failed") &&
          snapshot.share.hasReadyVersion === false
            ? t("share.createLink")
            : t("share.updateShared")}
        </Button>
      ) : null}
      <ManageShare model={model} snapshot={snapshot} url={url} />
    </>
  );
}
function CreateShare({ model, snapshot }: Props) {
  const t = useT();
  const space = snapshot.spaces.find((item) => item.id === model.spaceId);
  const canCreate = snapshot.versionSharing && space?.canCreate && model.audience !== "";
  return (
    <>
      {!space || !space.canCreate ? (
        <p className="text-step-11 text-text-3">{t("share.workspaceBlocked")}</p>
      ) : null}
      <Button
        variant="primary"
        className="h-9 self-end rounded-lg px-3 text-step-13"
        disabled={model.busy || !canCreate}
        onClick={() => {
          if (model.audience)
            void model.run({
              action: "share",
              audience: model.audience,
              space: model.spaceId,
              includeSource: model.includeSource,
            });
        }}
      >
        {t("share.createLink")}
      </Button>
    </>
  );
}
function CopyShare({ model, snapshot, url }: Props & { url: string }) {
  const t = useT();
  const label = model.copied
    ? t("share.copied")
    : snapshot.share.changed !== false
      ? t("share.copyCurrentLink")
      : t("share.copyLink");
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-xl border border-border p-2.5">
      <span
        className="min-w-0 flex-1 truncate rounded-lg bg-press px-2.5 py-2 font-mono text-step-11 text-text-3"
        title={url}
      >
        {url.replace(/^https:\/\//, "")}
      </span>
      <Button
        className="h-9 shrink-0 rounded-lg px-3 text-step-12"
        variant={snapshot.share.changed !== false ? "secondary" : "primary"}
        disabled={model.busy}
        onClick={() => void model.copy(url)}
      >
        <Link size={15} aria-hidden="true" />
        {label}
      </Button>
    </div>
  );
}
function ManageShare({ model, snapshot, url }: Props & { url: string | null }) {
  const t = useT();
  return (
    <div className="flex flex-wrap items-center justify-end gap-1">
      {model.audience && model.audience !== snapshot.share.audience ? (
        <Button
          variant="ghost"
          className="h-8 rounded-full text-step-13"
          disabled={model.busy}
          onClick={() => {
            if (model.audience) void model.run({ action: "access", audience: model.audience });
          }}
        >
          {t("share.saveAccess")}
        </Button>
      ) : null}
      {snapshot.share.state === "link_off" ? (
        <Button disabled={model.busy} onClick={() => void model.run({ action: "on" })}>
          {t("share.turnLinkOn")}
        </Button>
      ) : null}
      {url ? (
        <Button
          variant="ghost"
          className="h-8 rounded-full text-step-13"
          disabled={model.busy}
          onClick={() => void model.run({ action: "off" })}
        >
          {t("share.turnLinkOff")}
        </Button>
      ) : null}
    </div>
  );
}

export function ShareSourceStatus({ model, snapshot }: Props) {
  const t = useT();
  const last = snapshot.job?.result;
  const recover = snapshot.job?.error?.code === "source_unavailable";
  let message = t("share.videoOnlyDefault");
  if (last?.source === "video_only") message = t("share.uploadVideoOnly");
  if (last?.source === "ready")
    message =
      last.state === "ready" ? t("share.uploadWithSource") : t("share.sourceReadyProcessing");
  return (
    <>
      <label className="flex items-start gap-2 text-step-12 text-text-3">
        <input
          type="checkbox"
          checked={model.includeSource}
          disabled={model.busy}
          onChange={(event) => {
            model.setIncludeSource(event.target.checked);
            model.track({ event: "share_source_toggled", enabled: event.target.checked });
          }}
        />
        <span>
          {t("share.includeSource")}
          <span className="block text-step-11">{t("share.includeSourceDetail")}</span>
        </span>
      </label>
      <p className="text-step-11 text-text-3">{message}</p>
      {recover ? (
        <Button
          variant="ghost"
          className="h-8 rounded-full text-step-13"
          disabled={model.busy}
          onClick={() =>
            void model.run({ action: "update", videoOnly: true, includeSource: false })
          }
        >
          {t("share.retryVideoOnly")}
        </Button>
      ) : null}
    </>
  );
}

export function ShareLogin({ model }: { model: QuickShareModel }) {
  const t = useT();
  if (
    !model.errorCode ||
    ![
      "not_configured",
      "unauthenticated",
      "login_expired",
      "login_changed",
      "refresh_failed",
      "device_auth_failed",
    ].includes(model.errorCode)
  )
    return null;
  return (
    <>
      <Button
        variant="primary"
        disabled={model.busy}
        onClick={() => void model.run({ action: "login" })}
      >
        {t("share.signIn")}
      </Button>
      <p className="text-step-11 text-text-3">
        {t("share.loginCliBefore")} <code>hyperframes auth login</code> {t("share.loginCliAfter")}
      </p>
    </>
  );
}

const PRICING_ORIGINS = ["https://hyperframes.dev", "https://dev.hyperframes.dev"];

function isPricingPage(link: string): boolean {
  if (!URL.canParse(link)) return false;
  const url = new URL(link);
  return PRICING_ORIGINS.includes(url.origin) && url.pathname === "/pricing";
}

export function SharePlan({ model, snapshot }: Props) {
  const t = useT();
  const space = snapshot.spaces.find((item) => item.id === model.spaceId);
  const upgrade = space?.upgradeUrl;
  const allowed = upgrade !== undefined && upgrade !== null && isPricingPage(upgrade);
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 text-step-12">
      {space && space.limit !== null && space.used !== null ? (
        <span className="text-text-3 tabular-nums">
          {t("share.freeLinksUsed", { used: space.used, limit: space.limit })}
        </span>
      ) : null}
      {space?.plan === "free" && allowed ? (
        <a
          href={upgrade}
          onClick={() =>
            model.track({
              event: "share_upgrade_clicked",
              reason:
                space.limit !== null && space.used !== null && space.used >= space.limit
                  ? "project_limit"
                  : "sharing_permissions",
            })
          }
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-8 items-center gap-1 rounded-full px-2 font-semibold text-accent hover:bg-hover"
        >
          {t("share.upgradePro")}
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}
