"use strict";

/**
 * heading-increment
 * Heading levels must not skip: an h3 may only follow h2, not h1 -> h3.
 */
module.exports = {
  id: "heading-increment",
  description: "Heading levels must increase by one",
  defaultSeverity: "error",
  check(lines) {
    const problems = [];
    let previous = 0;
    lines.forEach((line, index) => {
      const match = /^(#{1,6})\s+/.exec(line);
      if (!match) return;
      const level = match[1].length;
      if (previous !== 0 && level > previous + 1) {
        problems.push({
          rule: "heading-increment",
          line: index + 1,
          message: `heading jumped from h${previous} to h${level}`,
        });
      }
      previous = level;
    });
    return problems;
  },
};
