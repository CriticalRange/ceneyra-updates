import "server-only";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { publicDirectory, releaseVersionPattern } from "./shared";

export function getAndroidRelease() {
  const directory = join(publicDirectory, "android");
  try {
    const manifest = JSON.parse(readFileSync(join(directory, "latest.json"), "utf8"));
    if (typeof manifest.version !== "string" || !releaseVersionPattern.test(manifest.version) ||
        typeof manifest.apk !== "string" || !/^[a-z\d][a-z\d._-]*\.apk$/i.test(manifest.apk)) return null;
    const releases = join(directory, "releases");
    const apk = statSync(join(releases, manifest.apk));
    if (!apk.isFile()) return null;
    const previous = readdirSync(releases, { withFileTypes: true }).flatMap((file) => {
      if (!file.isFile() || file.name === manifest.apk) return [];
      const release = /^Ceneyra-Inner-(\d+\.\d+\.\d+)-(\d+)-android-arm64\.apk$/.exec(file.name);
      return release ? [{ version: release[1], code: Number(release[2]), url: `/android/releases/${file.name}` }] : [];
    }).sort((a, b) => b.code - a.code);
    return { version: manifest.version, url: `/android/releases/${manifest.apk}`, size: apk.size, previous };
  } catch {
    return null;
  }
}
