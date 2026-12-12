import {Config} from '@remotion/cli/config';
import path from 'path';
import fs from 'fs';
import webpack from 'webpack';
// LOCAL PATCH (2026-11-27, sandbox VM only — kit v2, original in remotion.config.ts.orig):
// - "angle" fails to create a WebGL context here; "swiftshader" maps to the removed
//   --use-gl=swiftshader flag. "swangle" is --use-gl=angle --use-angle=swiftshader,
//   the modern software-GL path (same patch proven in ~/workspace/plugins/animated-shorts/).
// - Software-GL renders are slow: concurrency 1, delay-render timeout 180 s.
// - NO `playwright install chromium` (blocked by policy). Point Remotion at the
//   cached headless shell 1243 (Chrome for Testing 153.0.8010.12, verified --version).
Config.setChromiumOpenGlRenderer('swangle');
Config.setConcurrency(1);
Config.setDelayRenderTimeoutInMilliseconds(180000);
const localShell='/home/hatch/.cache/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
if (fs.existsSync(localShell)) Config.setBrowserExecutable(localShell); // guarded: farm runners use --browser-executable
// @story = src/videos/<VIDEO> (render.command sets VIDEO).
// LIGHT: REMOTION_LOOK=lite (default) | full. "full" swaps engine/chars for engine/chars_full (face light + brush line weight).
Config.overrideWebpackConfig((c) => {
  const v = process.env.VIDEO || '01_example';
  const full = process.env.REMOTION_LOOK === 'full';
  const plugins = full ? [...(c.plugins ?? []), new webpack.NormalModuleReplacementPlugin(/(^|\/)chars\/(rig|charparts|faceLight)$/, (r: any) => { r.request = r.request.replace(/chars\/(rig|charparts|faceLight)$/, 'chars_full/$1'); })] : c.plugins;
  return {...c, plugins, resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.resolve(process.cwd(), 'src/videos', v)}}};
});
