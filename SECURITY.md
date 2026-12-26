# Security and safe use

This is a legacy employer-context prototype, not a production-supported application. Do not expose it to the Internet or use it with real classroom/personal data. Review access controls, dependency updates, deployment configuration and database schema before any connected use.

Previously tracked local TLS material and editor artifacts have been removed from the current source tree. Historical commits may still contain that material; removal does not invalidate a previously exposed key. The credential owner should determine whether it was used anywhere and revoke or replace it if applicable. Do not copy or repost key material in issues, logs, or comments. No history rewrite or employer infrastructure changes are performed by this repository cleanup.

A local dependency audit on 26 December 2026 reported known vulnerabilities in both frontend and backend resolutions. Those findings require a substantial dependency/toolchain migration and application-level security review; they are not suppressed or characterized as fixed. For an updated count, run `npm audit` in each package directory. The dedicated legacy advisory workflow records the audit and fails on findings, independently of offline compilation tests.

Report concerns privately through [GitHub security reporting](https://github.com/SyedTashfin/Syntax-Map/security) if enabled, or contact the maintainer via the [portfolio contact](https://syedtashfin.com). Do not include student records, credentials, or exploit material in public reports.
