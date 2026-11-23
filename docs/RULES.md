# Rules

| id | severity | summary |
| --- | --- | --- |
| `no-trailing-space` | warning | line ends with whitespace |
| `heading-increment` | error | heading level skipped (`h1` then `h3`) |

## no-trailing-space

```
alpha   
```
reports `warning no-trailing-space trailing whitespace`.

Two trailing spaces produce a hard line break in CommonMark, so files that rely
on that behaviour should silence the rule:

```markdown
<!-- mdlint-disable no-trailing-space -->
```

## heading-increment

```markdown
# Title
### Skipped
```

reports `error heading-increment heading jumped from h1 to h3`.

Note: `mdlint` only reads the first 6 heading levels and does not parse fenced
code blocks in this release (tracked as issue #41).

## Exit codes

- `0` — no error-severity findings
- `1` — at least one error-severity finding
