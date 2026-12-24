#!/usr/bin/env node
/**
 * Zero-dependency Figma 300 DPI Print Size & Bleed Pixel Calculator CLI.
 * Dedicated to the public domain under CC0 1.0 Universal.
 *
 * Interactive web calculator (12 languages, no signup):
 *   https://www.hldlens.com/tools/print-size-calculator
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MM_PER_INCH = 25.4;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.resolve(__dirname, "../data/paper-sizes-300dpi.json");

function mmToPx(mm, dpi) {
  return Math.max(1, Math.round((mm / MM_PER_INCH) * dpi));
}

function parseLengthMm(raw, defaultUnit = "mm") {
  const match = String(raw).trim().match(/^(\d+(?:\.\d+)?)\s*(mm|cm|in|inch|inches)?$/i);
  if (!match) {
    throw new Error(`Invalid length "${raw}". Examples: 210mm, 8.5in, 3mm, 0.125in`);
  }
  const value = Number(match[1]);
  const unit = (match[2] || defaultUnit).toLowerCase();
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`Length must be a non-negative number: "${raw}"`);
  }
  if (unit === "in" || unit === "inch" || unit === "inches") return value * MM_PER_INCH;
  if (unit === "cm") return value * 10;
  return value;
}

function loadPresets() {
  const payload = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  return payload.presets;
}

function printHelp() {
  console.log(`Figma Print Size, DPI & Bleed Pixel Calculator (Zero-Dependency CLI)

Usage:
  node scripts/calc-print-px.mjs --preset <id> [--dpi 300] [--bleed 3mm] [--landscape] [--json]
  node scripts/calc-print-px.mjs --width <len> --height <len> [--dpi 300] [--bleed 3mm] [--json]
  node scripts/calc-print-px.mjs --list

Examples:
  node scripts/calc-print-px.mjs --preset a4
  node scripts/calc-print-px.mjs --preset us-letter --dpi 300 --bleed 0.125in
  node scripts/calc-print-px.mjs --width 90mm --height 54mm --dpi 300 --bleed 3mm
  node scripts/calc-print-px.mjs --preset a3 --landscape --json

Online interactive calculator (no signup, 12 languages):
  https://www.hldlens.com/tools/print-size-calculator`);
}

function parseArgs(argv) {
  const opts = { dpi: 300, landscape: false, json: false, list: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") opts.help = true;
    else if (arg === "--list") opts.list = true;
    else if (arg === "--landscape") opts.landscape = true;
    else if (arg === "--json") opts.json = true;
    else if (arg === "--preset" || arg === "-p") opts.preset = argv[++i];
    else if (arg === "--width" || arg === "-w") opts.width = argv[++i];
    else if (arg === "--height" || arg === "-H") opts.height = argv[++i];
    else if (arg === "--dpi" || arg === "-d") opts.dpi = Number(argv[++i]);
    else if (arg === "--bleed" || arg === "-b") opts.bleed = argv[++i];
    else throw new Error(`Unknown option: ${arg}`);
  }
  return opts;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || (!opts.list && !opts.preset && (!opts.width || !opts.height))) {
    printHelp();
    process.exit(opts.help ? 0 : 1);
  }

  const presets = loadPresets();
  if (opts.list) {
    console.log("Available presets:\n");
    for (const p of presets) {
      console.log(
        `  ${p.id.padEnd(14)} ${p.name.padEnd(30)} ${p.width_mm} x ${p.height_mm} mm  (300 DPI: ${p.trim_300dpi_w} x ${p.trim_300dpi_h} px)`,
      );
    }
    return;
  }

  if (!Number.isFinite(opts.dpi) || opts.dpi < 36 || opts.dpi > 2400) {
    throw new Error(`Invalid --dpi "${opts.dpi}". Common values: 72, 150, 300.`);
  }

  let label = "Custom";
  let widthMm;
  let heightMm;
  let defaultBleedMm = 3;

  if (opts.preset) {
    const found = presets.find((p) => p.id.toLowerCase() === opts.preset.toLowerCase());
    if (!found) {
      throw new Error(`Unknown preset "${opts.preset}". Run with --list to see all ${presets.length} presets.`);
    }
    label = found.name;
    widthMm = found.width_mm;
    heightMm = found.height_mm;
    defaultBleedMm = found.standard === "ANSI" || found.id.includes("us") || found.id.includes("in") ? 3.175 : 3;
  } else {
    widthMm = parseLengthMm(opts.width);
    heightMm = parseLengthMm(opts.height);
  }

  if (opts.landscape && widthMm < heightMm) {
    [widthMm, heightMm] = [heightMm, widthMm];
  }

  const bleedMm = opts.bleed !== undefined ? parseLengthMm(opts.bleed) : defaultBleedMm;
  const trimW = mmToPx(widthMm, opts.dpi);
  const trimH = mmToPx(heightMm, opts.dpi);
  const bleedPx = bleedMm <= 0 ? 0 : Math.round((bleedMm / MM_PER_INCH) * opts.dpi);
  const totalW = trimW + bleedPx * 2;
  const totalH = trimH + bleedPx * 2;

  const result = {
    label,
    orientation: widthMm > heightMm ? "landscape" : "portrait",
    dpi: opts.dpi,
    physical_mm: { width: Math.round(widthMm * 100) / 100, height: Math.round(heightMm * 100) / 100 },
    physical_in: {
      width: Math.round((widthMm / MM_PER_INCH) * 100) / 100,
      height: Math.round((heightMm / MM_PER_INCH) * 100) / 100,
    },
    bleed_mm_per_side: Math.round(bleedMm * 1000) / 1000,
    bleed_px_per_side: bleedPx,
    trim_px: { width: trimW, height: trimH },
    total_with_bleed_px: { width: totalW, height: totalH },
    calculator_url: "https://www.hldlens.com/tools/print-size-calculator",
  };

  if (opts.json) {
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  console.log(`${result.label} (${result.orientation}, ${result.dpi} DPI)`);
  console.log(`  Physical trim : ${result.physical_mm.width} x ${result.physical_mm.height} mm (${result.physical_in.width} x ${result.physical_in.height} in)`);
  console.log(`  Bleed / side  : ${result.bleed_mm_per_side} mm (${result.bleed_px_per_side} px)`);
  console.log(`  Figma Trim    : ${trimW.toLocaleString("en-US")} x ${trimH.toLocaleString("en-US")} px`);
  console.log(`  With Bleed    : ${totalW.toLocaleString("en-US")} x ${totalH.toLocaleString("en-US")} px`);
  console.log(`\nInteractive visual preview & 1-click copy: https://www.hldlens.com/tools/print-size-calculator`);
}

try {
  main();
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
