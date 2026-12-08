import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const androidDir = path.join(root, "android");
const resDir = path.join(androidDir, "app", "src", "main", "res");

if (!fs.existsSync(androidDir)) {
  console.error("android/ directory not found. Run `npx cap add android` first.");
  process.exit(1);
}

// 1. Force sensorLandscape in AndroidManifest.xml
const manifestPath = path.join(androidDir, "app", "src", "main", "AndroidManifest.xml");
if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, "utf8");
  if (!manifest.includes("android:screenOrientation")) {
    manifest = manifest.replace(
      /<activity\b([^>]*?)>/,
      (match, attrs) => `<activity${attrs}\n            android:screenOrientation="sensorLandscape">`
    );
    fs.writeFileSync(manifestPath, manifest, "utf8");
    console.log("Updated AndroidManifest.xml with sensorLandscape.");
  }
}

// 2. Enable immersive fullscreen in MainActivity.java
const mainActivityPath = path.join(
  androidDir,
  "app",
  "src",
  "main",
  "java",
  "id",
  "bonebattle",
  "catvsdog",
  "MainActivity.java"
);
if (fs.existsSync(mainActivityPath)) {
  const mainActivityJava = `package id.bonebattle.catvsdog;

import android.os.Bundle;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        hideSystemBars();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            hideSystemBars();
        }
    }

    private void hideSystemBars() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat controller =
            WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (controller != null) {
            controller.setSystemBarsBehavior(
                WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            );
            controller.hide(WindowInsetsCompat.Type.systemBars());
        }
    }
}
`;
  fs.writeFileSync(mainActivityPath, mainActivityJava, "utf8");
  console.log("Updated MainActivity.java for fullscreen immersive mode.");
}

// 3. Apply game icon from www/ or project Files/
const iconCandidates = [
  path.join(root, "www", "icon-256.png"),
  path.join(root, "BoneBattle-Ronde-Uji-v4-HUD RILLLL.capx (1)", "Files", "icon-256.png"),
  path.join(root, "www", "icon-128.png"),
  path.join(root, "BoneBattle-Ronde-Uji-v4-HUD RILLLL.capx (1)", "Files", "icon-128.png")
];
const iconSrc = iconCandidates.find((p) => fs.existsSync(p));

if (iconSrc) {
  const anydpiDir = path.join(resDir, "mipmap-anydpi-v26");
  if (fs.existsSync(anydpiDir)) {
    fs.rmSync(anydpiDir, { recursive: true, force: true });
  }
  const mipmapDirs = [
    "mipmap-mdpi",
    "mipmap-hdpi",
    "mipmap-xhdpi",
    "mipmap-xxhdpi",
    "mipmap-xxxhdpi"
  ];
  for (const dirName of mipmapDirs) {
    const targetDir = path.join(resDir, dirName);
    if (fs.existsSync(targetDir)) {
      fs.copyFileSync(iconSrc, path.join(targetDir, "ic_launcher.png"));
      fs.copyFileSync(iconSrc, path.join(targetDir, "ic_launcher_round.png"));
    }
  }
  console.log(`Applied app icon from ${path.relative(root, iconSrc)}.`);
}
