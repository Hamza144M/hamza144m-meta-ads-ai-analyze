/**
 * Digital Asset Links: proves to Android that the Play Store app and this site belong together,
 * so the app opens full-screen with no browser address bar.
 *
 * ANDROID_PACKAGE_NAME      defaults to the package used in apps/android.
 * ANDROID_CERT_SHA256       comma-separated SHA-256 certificate fingerprints. Add the
 *                           "App signing key" fingerprint from Play Console > Test and release >
 *                           App integrity here; the upload key fingerprint is built in.
 */
const DEFAULT_PACKAGE = "io.github.hamza144m.metaadsanalyzer";
const UPLOAD_KEY_SHA256 =
  "88:14:A2:87:3B:D4:98:96:C4:14:FA:02:F3:D4:77:27:A1:06:09:7A:CC:9C:20:8F:7B:8E:75:4E:4B:AE:1E:F9";

export const dynamic = "force-static";

export function GET() {
  const pkg = process.env.ANDROID_PACKAGE_NAME?.trim() || DEFAULT_PACKAGE;
  const extra = (process.env.ANDROID_CERT_SHA256 || "")
    .split(",")
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);
  const fingerprints = Array.from(new Set([UPLOAD_KEY_SHA256, ...extra]));
  const body = [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: { namespace: "android_app", package_name: pkg, sha256_cert_fingerprints: fingerprints },
    },
  ];
  return Response.json(body, { headers: { "Cache-Control": "public, max-age=3600" } });
}
