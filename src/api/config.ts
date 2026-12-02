/**
 * Which Cargora this build talks to.
 *
 * UAT by default, on purpose. A manager's app showing real customs filings is not something
 * to point at production by accident, so production has to be asked for explicitly - either
 * by setting EXPO_PUBLIC_API_URL when starting Expo, or by editing ENVIRONMENTS below and
 * changing ACTIVE.
 *
 * Note these are two different SERVERS, not two paths on one:
 *    cargoradev.axioralabs.ai -> 103.14.121.15   (UAT, the `main` branch)
 *    cargora.axioralabs.ai    -> 163.128.112.16  (production, the `prod` branch)
 * so pointing at production also means its database, its jobs and its customers.
 */
import * as Updates from "expo-updates";

export const ENVIRONMENTS = {
  uat: "https://cargoradev.axioralabs.ai/api/v1",
  production: "https://cargora.axioralabs.ai/api/v1",
} as const;

export type EnvironmentName = keyof typeof ENVIRONMENTS;

export const ACTIVE: EnvironmentName = "uat";

/**
 * EXPO_PUBLIC_API_URL wins when it is set, which is how you point the app at a backend
 * running on your own machine:
 *
 *    EXPO_PUBLIC_API_URL=http://192.168.1.5:30299/api/v1 npx expo start
 *
 * Use the machine's LAN address, never localhost - on a phone, localhost is the phone.
 */
export const API_BASE_URL: string = resolveApiBaseUrl();

/**
 * The installed build's update CHANNEL decides the server, ahead of the env var.
 *
 * Why: EXPO_PUBLIC_API_URL is baked into the JavaScript when it is bundled. An APK build
 * reads it from its eas.json profile - but an over-the-air `eas update` does NOT read build
 * profiles, so an update published without the variable would quietly fall back to ACTIVE
 * ("uat") and point every production phone at the UAT server. The channel is fixed in the
 * APK itself (eas.json "channel"), so it cannot drift that way.
 */
function resolveApiBaseUrl(): string {
  const channel = Updates.channel;
  if (channel === "production") return ENVIRONMENTS.production;
  if (channel === "uat") return ENVIRONMENTS.uat;
  // Dev client / Expo Go: no channel. The env var (a LAN backend) or ACTIVE applies.
  return process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, "") ?? ENVIRONMENTS[ACTIVE];
}

/** Shown on the Profile screen, so it is always possible to tell which Cargora the numbers
 *  on screen came from without reading the build.
 *
 *  Worked out from the URL that was actually resolved, NOT from whether the env var happens
 *  to be set. The two are not the same thing: every APK EAS builds sets EXPO_PUBLIC_API_URL
 *  from its profile, so asking "was the variable set?" labelled a real production build
 *  "Custom" - and Profile paints Custom in the quiet blue badge rather than the red one that
 *  exists to say "these are live customs filings". The release that most needed the warning
 *  was the one guaranteed not to show it. */
export const API_LABEL: string =
  API_BASE_URL === ENVIRONMENTS.production
    ? "Production"
    : API_BASE_URL === ENVIRONMENTS.uat
      ? "UAT"
      : "Custom";
