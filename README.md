# Syntax Map — interactive English grammar prototype

An English-grammar classroom prototype originally developed in the Linguistic Communication project context. The problem is helping learners navigate tense relationships visually, practise questions, and revisit their mistakes rather than treating grammar as a static reference book.

[Portfolio case study](https://syedtashfin.com/case-studies/syntaxmap-secure-multitenant-ai) · [Local verification](#local-verification) · [Security and limitations](#security-and-limitations)

## What the repository contains

This is a legacy code snapshot, not an actively operated production service. The source includes React grammar maps, quizzes, notepad and course/question management interfaces, along with Express resource routes and Colyseus room implementations for multiplayer experiments. The presence of those modules does not demonstrate that every workflow is integrated, secure, or deployed.

```text
Learner/teacher interface (React)
       │  HTTP + WebSocket
       ▼
Express resource routes / Colyseus rooms (Node.js)
       │                        │
       ▼                        ▼
PostgreSQL adapter          configurable mail integration
```

| Directory | Purpose |
| --- | --- |
| `SyntaxMap-Front-main 2/` | React 17 frontend built with Create React App 4 |
| `SyntaxMap-Back-main 2/` | Legacy Express, Colyseus, PostgreSQL and JWT code |

The repository preserves original employer-context code; it is not a claim of sole authorship or a new open-source distribution licence. No separate licence grant is supplied in this checkout. Refer to the relevant rights holder before reuse or redistribution.

## Local verification

A complete connected classroom environment is not provided. The safe verification path below uses Node 24, locked npm dependencies, isolated unit tests and syntax checks, with no PostgreSQL database, mail service, classroom records, credentials, or remote application calls. The original frontend declared Node 14; the old Create React App toolchain requires a legacy OpenSSL compatibility option for the local build on modern Node. That option is for compiling the snapshot only, not a production recommendation.

```bash
git clone https://github.com/SyedTashfin/Syntax-Map.git
cd Syntax-Map
(cd 'SyntaxMap-Front-main 2' && npm ci --ignore-scripts --legacy-peer-deps)
(cd 'SyntaxMap-Front-main 2' && CI=true npm test -- --watchAll=false --runInBand)
(cd 'SyntaxMap-Back-main 2' && npm ci --ignore-scripts --legacy-peer-deps)
(cd 'SyntaxMap-Back-main 2' && find . -path './node_modules' -prune -o -name '*.js' -print0 | xargs -0 -n1 node --check)
```

To compile the frontend without starting or deploying it:

```bash
cd 'SyntaxMap-Front-main 2'
REACT_APP_API_URL=http://127.0.0.1:9 \
REACT_APP_API_BASE_URL=http://127.0.0.1:9 \
REACT_APP_TENSEMAP_URL=http://127.0.0.1:9 \
NODE_OPTIONS=--openssl-legacy-provider CI=false npm run build
```

The `CI=false` build compiles a historical source tree while reporting known lint warnings; a strict `CI=true` build currently fails on those warnings. This is not a lint-clean or release-ready application. The local verification workflow does not launch a backend or publish the frontend.

## Security and limitations

- This repository includes aging dependencies and known security advisories. Do not expose the prototype to the Internet or connect it to live student/teacher data. Run `npm audit` in both package directories to inspect current dependency findings. [Security policy](SECURITY.md).
- The backend expects a separately configured PostgreSQL instance and authentication/email settings. Workspace documentation is not a complete schema or provisioning guide; no production connection settings or test-account login are supplied.
- The historical deployment and browser-E2E configuration is retained as provenance, not an invitation to execute it. There is no verified public application deployment from this repository. Do not run old deploy commands against employer systems.
- The local tests cover isolated frontend navigation and syntax/compilation checks; they do not prove role enforcement, authentication security, multiplayer correctness, or application-wide accessibility. No production or end-to-end classroom testing is claimed.
- Credential owner review and retirement of previously committed local TLS material are required; current-tree removal is not revocation or history erasure.
