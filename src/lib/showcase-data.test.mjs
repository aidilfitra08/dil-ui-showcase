import assert from "node:assert/strict";
import test from "node:test";

import {
  PRESET_META,
  evaluateTerminalCommand,
  isPresetId,
} from "./showcase-data.ts";

test("PRESET_META exposes all six dil-ui 1.2.0 built-in presets", () => {
  assert.deepEqual(
    PRESET_META.map((preset) => preset.id),
    ["editorial", "minimal", "nordic", "neobrutalism", "glassmorphism", "retroterminal"],
  );
  assert.equal(isPresetId("editorial"), true);
  assert.equal(isPresetId("minimal"), true);
  assert.equal(isPresetId("nordic"), true);
  assert.equal(isPresetId("unknown"), false);
});

test("evaluateTerminalCommand handles help, version, presets, theme, clear, and unknown commands", () => {
  const help = evaluateTerminalCommand("help", "editorial", "light");
  assert.equal(help.clear, false);
  assert.match(help.output, /presets/);

  const version = evaluateTerminalCommand("version", "minimal", "dark");
  assert.match(version.output, /1\.2\.0/);

  const theme = evaluateTerminalCommand("theme", "nordic", "dark");
  assert.match(theme.output, /nordic/);
  assert.match(theme.output, /dark/);

  const cleared = evaluateTerminalCommand("clear", "editorial", "light");
  assert.equal(cleared.clear, true);

  const unknown = evaluateTerminalCommand("rm -rf /", "editorial", "light");
  assert.match(unknown.output, /Unknown command/);
});
