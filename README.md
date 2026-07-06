# Free QA Skills for Claude Code — by HelpMeTest

Free, standalone QA diagnostic skills for Claude Code. No signup, no API keys, no telemetry — just Claude Code. Five skills are pure bash (`openssl`, `dig`, `curl`) and need no MCP at all; the web skills use Playwright MCP (included with Claude Code).

All skills are **read-only**: they find and grade problems, they never change your code or your site.

## Install

```bash
# Install all 16 QA skills
npx skills add help-me-test/free-qa-skills

# Or install one focused skill
npx skills add help-me-test/free-qa-skills/ssl-cert-check
npx skills add help-me-test/free-qa-skills/dns-email-auth
npx skills add help-me-test/free-qa-skills/auth-flow-audit
```

Then use in Claude Code:

```
/ssl-cert-check https://mysite.com
/dns-email-auth mysite.com
/accessibility-check https://mysite.com
```

`npx skills add` is the recommended install path — it installs for every AI agent on your machine (Claude Code, Codex, and more) and keeps the skills visible on [skills.sh](https://www.skills.sh/).

## Skills

### Infrastructure & domain (pure bash — no MCP needed)

| Skill | What it checks |
|---|---|
| **ssl-cert-check** | Certificate expiry, chain validity, protocol versions, weak ciphers |
| **dns-email-auth** | SPF, DKIM, DMARC — is your domain spoofable? |
| **domain-health-check** | DNS records, WHOIS expiry, redirect chains, www/apex sanity |
| **security-headers-check** | CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy |
| **api-smoke-check** | Endpoint reachability, status codes, latency, error body hygiene |

### Web quality (Playwright MCP)

| Skill | What it checks |
|---|---|
| **auth-flow-audit** | Login flow fragility, session persistence, logout, 2FA hygiene |
| **email-flow-check** | Signup/verification email delivery and content |
| **mobile-viewport-audit** | Layout breaks at mobile widths, touch targets, horizontal scroll |
| **accessibility-check** | WCAG violations — alt text, headings, keyboard nav, ARIA, contrast |
| **core-web-vitals** | TTFB, FCP, LCP, CLS against current Google thresholds |
| **broken-link-scan** | 404s, redirect chains, dead links |
| **console-error-scan** | JS errors, failed requests, deprecation warnings |
| **responsive-screenshots** | Screenshots at 5 viewports, flag layout breaks |
| **seo-check** | Meta tags, Open Graph, structured data, heading hierarchy |
| **form-validation-scan** | Client-side validation gaps, error-state UX |

### Test code quality (pure Claude Code)

| Skill | What it checks |
|---|---|
| **flaky-selector-scan** | Brittle selectors in your test suite — XPath, nth-child, generated classes |

## Who makes this

[HelpMeTest](https://helpmetest.com) — AI-driven end-to-end testing: real browsers, real mobile devices, self-healing tests, scheduled monitoring. These skills are one-shot diagnostics; the platform runs them (and much more) continuously.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Every skill must be standalone, read-only, and technically correct — see the validation rules in `scripts/validate-skills.mjs`.

## License

MIT
