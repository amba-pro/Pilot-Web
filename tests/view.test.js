import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { BalloonGameView, TARGET_DIAMETER } from "../src/extension/BalloonGameView.js";
import { ORNAMENTS, ORNAMENT_STYLE } from "../src/extension/Ornaments.js";

test("Pilot-Web extension manifest maps to IOpenspaceView", () => {
  const manifest = JSON.parse(fs.readFileSync(new URL("../src/extension/extensions.config.json", import.meta.url)));
  assert.equal(manifest.extension.name, "balloon_pop_demo");
  assert.equal(manifest.extension.entry, "balloon-pop.js");
  assert.equal(manifest.version, "1.8.0");
  assert.deepEqual(manifest.extension.modules, [{
    ngModuleName: "BalloonGameView",
    exposedInterface: "IOpenspaceView<PageContext>"
  }]);
  const view = new BalloonGameView();
  assert.equal(view.getViewId(), "balloon-pop-demo-view");
  assert.equal(typeof view.getView, "function");
  assert.equal(typeof view.dispose, "function");
  view.dispose();
});

test("seven distinct offline holiday sprites replace photographic assets", () => {
  assert.equal(ORNAMENTS.length, 7);
  assert.equal(new Set(ORNAMENTS.map(o => o.kind)).size, 7);
  for (const ornament of ORNAMENTS) {
    assert.ok(ornament.label);
    assert.ok(ORNAMENT_STYLE.includes(".ornament." + ornament.kind));
  }
  assert.doesNotMatch(ORNAMENT_STYLE, /url\(|https?:|data:image/);
  assert.equal(fs.existsSync(new URL("../src/extension/HeadAssets.js", import.meta.url)), false);
});

test("game creates particle explosions and does not import old image assets", () => {
  const js = fs.readFileSync(new URL("../src/extension/BalloonGameView.js", import.meta.url), "utf8");
  assert.match(js, /const explode = \(element\) =>/);
  assert.match(js, /explode\(b\.element\)/);
  assert.match(js, /className = "particle"/);
  assert.doesNotMatch(js, /FACE_SOURCES|FaceAssets|HEAD_SOURCES|HeadAssets/);
});

test("all moving ornaments have one circular 104px target size", () => {
  assert.equal(TARGET_DIAMETER, 104);
  const source = fs.readFileSync(new URL("../src/extension/BalloonGameView.js", import.meta.url), "utf8");
  assert.match(source, /const size = TARGET_DIAMETER;/);
  assert.match(source, /element\.style\.width = size \+ "px";/);
  assert.match(source, /element\.style\.height = size \+ "px";/);
  assert.match(source, /\.balloon\{[^"\n]*border-radius:50%/);
  assert.match(source, /sprite.className = "ornament " \+ ornament.kind/);
  assert.doesNotMatch(source, /Math\.round\(Math\.random\(\) \* 58\)/);
});

test("game targets use transparent circular hit boxes with no colored disk", () => {
  const js = fs.readFileSync(new URL("../src/extension/BalloonGameView.js", import.meta.url), "utf8");
  assert.match(js, /\.balloon\{[^"\n]*background:transparent/);
  assert.match(js, /sprite.setAttribute\("aria-hidden", "true"\)/);
  assert.doesNotMatch(js, /radial-gradient\(circle at 28% 22%/);
});


test("festive title is consistent across manifest, launcher, tile and preview", () => {
  for (const path of ["src/extension/extensions.config.json", "src/extension/BalloonGameView.js", "src/extension/PilotLauncher.js", "src/extension/StartScreenTile.js", "preview/index.html"]) {
    const source = fs.readFileSync(new URL("../" + path, import.meta.url), "utf8");
    assert.match(source, /НИЦ КИ: Лопни до курантов!/);
    assert.doesNotMatch(source, /Лопни шарик|по головам/);
  }
});

test("round clock uses elapsed time, not capped animation time", () => {
  const source = fs.readFileSync(new URL("../src/extension/BalloonGameView.js", import.meta.url), "utf8");
  assert.match(source, /secondsLeft - elapsedMs \/ 1000/);
  assert.match(source, /spawn\(true\)/);
});
