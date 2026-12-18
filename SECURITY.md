# Security Policy

## Reporting a vulnerability

Please report suspected vulnerabilities privately to:

edithrand505@gmail.com

Include the affected URL or component, a concise description,
the potential impact and minimal reproduction steps.

Do not include passwords, tokens, personal data or unnecessary
exploit material. Do not open a public issue containing sensitive
vulnerability details.

No response-time commitment is currently provided.

## Scope

The current application is a public, static portfolio without
authentication, uploads, a database or a contact API.

Future server-side features require a separate security review,
including input validation, authorization and abuse prevention.

## Current practices

- TypeScript and lint checks
- Project service tests
- Dependency lockfile and dependency audits
- Local environment files excluded from version control
- No secrets in frontend code
- Azure security header configuration
- React text rendering without raw HTML injection

Configuration must be verified on the deployed site.
Successful builds and dependency audits do not guarantee
the absence of vulnerabilities.

## Information handling

Only intended professional information should be published.

Never commit credentials, access tokens, private keys, personal
documents or unredacted infrastructure screenshots.

Public frontend environment variables must not contain secrets.
## Deployment boundary

Only the language preference is persisted. The contact form prepares a mailto link in memory. Sending is handled by the visitor’s email client. The source résumé stays outside Git. Review any public export and its metadata before adding it.

CI runs on pushes and pull requests with read-only contents and no deployment secrets. The optional Azure job runs manually on master and uploads prebuilt static files. Recheck the target and token before use. No active hosting is assumed. CSP restricts scripts, styles and connections to the same origin and blocks framing, plugins and native form submissions. Local Vite does not apply Azure headers.
