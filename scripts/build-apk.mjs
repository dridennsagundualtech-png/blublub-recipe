// Builds the offline debug APK: static SPA build -> Capacitor sync -> Gradle.
// Needs JAVA_HOME pointing at JDK 21 and ANDROID_HOME at the Android SDK.
import { execFileSync, execSync } from "node:child_process";
import { copyFileSync } from "node:fs";
import { resolve } from "node:path";

const run = (cmd) => execSync(cmd, { stdio: "inherit" });

run("npx vite build");
// Capacitor serves index.html; TanStack's SPA mode emits the shell as _shell.html.
copyFileSync(".output/public/_shell.html", ".output/public/index.html");
run("npx cap sync android");

const win = process.platform === "win32";
const gradlew = resolve("android", win ? "gradlew.bat" : "gradlew");
// .bat files need a shell on Windows, which then needs the path quoted (spaces).
execFileSync(win ? `"${gradlew}"` : gradlew, ["assembleDebug"], { cwd: "android", stdio: "inherit", shell: win });
console.log("\nAPK: android/app/build/outputs/apk/debug/app-debug.apk");
