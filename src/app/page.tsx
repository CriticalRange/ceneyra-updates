import { DownloadCard } from "@/components/releases/DownloadCard";
import { ReleaseHero } from "@/components/releases/ReleaseHero";
import { VersionHistory } from "@/components/releases/VersionHistory";
import { getVersionHistory } from "@/lib/releases/history";
import { getLatestRelease } from "@/lib/releases/manifest";
import { getAndroidRelease } from "@/lib/releases/android";
import { formatInstallerSize } from "@/lib/releases/format";

export default function Home() {
  const latestRelease = getLatestRelease();
  const android = getAndroidRelease();
  const versions = getVersionHistory();
  const installerPath = latestRelease?.installer?.path;
  const installerSize = versions.find((entry) => entry.url === installerPath)?.size;

  return (
    <>
      <main className="flex-1">
        <ReleaseHero release={latestRelease} />
        <DownloadCard release={latestRelease} size={installerSize} />
        {android && (
          <section className="content-width mb-12" aria-label="Android sürümü">
            <div className="panel flex flex-wrap items-center justify-between gap-4 p-6 sm:p-8">
              <div>
                <h2 className="text-[15px] font-bold text-ink">Android ARM64</h2>
                <p className="text-[13px] text-muted">Android 7 ve üzeri · v{android.version} · {formatInstallerSize(android.size)}</p>
              </div>
              <a href={android.url} download className="download-button">APK indir</a>
            </div>
            {android.previous.length > 0 && (
              <details className="mt-3 text-sm text-muted">
                <summary className="cursor-pointer">Önceki Android sürümleri</summary>
                <ul className="mt-2 space-y-2">
                  {android.previous.map((release) => (
                    <li key={release.url}><a href={release.url} download className="underline">v{release.version} · APK indir</a></li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        )}
        <VersionHistory versions={versions} />
      </main>
      <footer className="border-t border-line">
        <div className="content-width py-8 text-center text-[13px] text-muted">
          Ceneyra Inner &copy; {new Date().getFullYear()}
        </div>
      </footer>
    </>
  );
}
