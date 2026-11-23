#!/usr/bin/env node
"use strict";

/**
 * mdlint core: walks the given paths, runs every rule and prints findings.
 */
const fs = require("node:fs");
const path = require("node:path");

const rules = [
  require("./rules/no-trailing-space"),
  require("./rules/heading-increment"),
];

function listMarkdown(target) {
  const stat = fs.statSync(target);
  if (stat.isFile()) return target.endsWith(".md") ? [target] : [];
  const out = [];
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    const full = path.join(target, entry.name);
    if (entry.isDirectory()) out.push(...listMarkdown(full));
    else if (entry.name.endsWith(".md")) out.push(full);
  }
  return out;
}

function lintFile(file) {
  const text = fs.readFileSync(file, "utf8");
  if (/mdlint-disable\s+no-trailing-space/.test(text)) {
    return [];
  }
  const lines = text.split(/\r?\n/);
  return rules.flatMap((rule) =>
    rule.check(lines).map((problem) => ({ ...problem, file, severity: rule.defaultSeverity }))
  );
}

function main(argv) {
  const targets = argv.slice(2);
  if (targets.length === 0) targets.push(".");
  const files = targets.flatMap((target) => listMarkdown(target));
  const findings = files.flatMap((file) => lintFile(file));

  for (const finding of findings) {
    const stream = finding.severity === "error" ? process.stderr : process.stdout;
    stream.write(`${finding.file}:${finding.line}: ${finding.severity} ${finding.rule} ${finding.message}\n`);
  }
  const errors = findings.filter((f) => f.severity === "error").length;
  process.stdout.write(`mdlint: ${files.length} file(s), ${findings.length} finding(s)\n`);
  process.exit(errors === 0 ? 0 : 1);
}

if (require.main === module) {
  main(process.argv);
}

module.exports = { lintFile, listMarkdown, rules };
