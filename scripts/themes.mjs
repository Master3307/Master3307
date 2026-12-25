// Writes light and dark copies of every SVG in data/ and data/stats/.
// The originals use mid-tones readable on both, and stay the README fallback.
import fs from "node:fs/promises";

const themes = {
  light: {
    "#8e58d4": "#7440b8", // text
    "#a566ff": "#7c3aed", // headings, icons
    "#dc8add": "#a3329f", // accent, busiest heatmap level
    "#bd8aff": "#9a5cf5", // icon shine
    "#b879d8": "#9b45bf", // divider shimmer
    "#c49be8": "#7b45a8", // values
    "#fff3ff": "#d946ef", // title shine, comet
    "#9a6bd6": "#2b1f3d", // greeting
    // Heatmap ramp, reversed so that more activity is always more visible.
    "#49305f": "#e3cdf5",
    "#70429a": "#cf9fe6",
    "#a566c0": "#b768cc",
  },
  dark: {
    "#8e58d4": "#a87fe6",
    "#9a6bd6": "#e6def2",
  },
};

const data = new URL("../data/", import.meta.url);

for (const [theme, colors] of Object.entries(themes)) {
  const pattern = new RegExp(Object.keys(colors).join("|"), "gi");

  for (const folder of ["", "stats/"]) {
    const source = new URL(folder, data);
    const output = new URL(`themes/${theme}/${folder}`, data);
    await fs.mkdir(output, { recursive: true });

    for (const file of await fs.readdir(source)) {
      if (!file.endsWith(".svg")) continue;

      const svg = await fs.readFile(new URL(file, source), "utf8");
      await fs.writeFile(
        new URL(file, output),
        svg.replace(pattern, (color) => colors[color.toLowerCase()]),
      );
    }
  }
}
