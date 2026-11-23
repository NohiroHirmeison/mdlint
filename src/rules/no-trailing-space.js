"use strict";

/**
 * no-trailing-space
 * Flags lines that end with whitespace. Two trailing spaces mean a hard break
 * in Markdown, so the rule is opt-in per file via `mdlint-disable` comments.
 */
module.exports = {
  id: "no-trailing-space",
  description: "Disallow trailing whitespace at the end of a line",
  defaultSeverity: "warning",
  check(lines) {
    const problems = [];
    lines.forEach((line, index) => {
      if (/\s+$/.test(line) && !/^\s*$/.test(line)) {
        problems.push({
          rule: "no-trailing-space",
          line: index + 1,
          message: "trailing whitespace",
        });
      }
    });
    return problems;
  },
};
