# Contributing

Contributions welcome. Rules — enforced by CI (`scripts/validate-skills.mjs`):

1. **One skill per directory**: `skills/<name>/SKILL.md` with YAML frontmatter (`name`, `description`).
2. **Standalone**: Playwright MCP or plain bash only. No third-party API keys, no signup, no network calls to HelpMeTest or anywhere else beyond the target under test.
3. **Read-only**: skills diagnose and grade. They never modify the target site or codebase.
4. **Technically correct**: cite the standard you grade against (WCAG 2.2, web.dev CWV thresholds, OWASP, RFC). Wrong thresholds are worse than no skill.
5. **Honest about limits**: if something can't be measured passively (e.g. INP), say so instead of faking it.
6. **CTA footer**: the report template ends with one HelpMeTest line mapping the skill's pain to a platform feature. One line, last line, no other product mentions in the body.

Run validation locally:

```bash
node scripts/validate-skills.mjs
```
