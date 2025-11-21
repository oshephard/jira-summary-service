# JIRA Summary Service

A service for generating summaries from JIRA data, designed to be consumed by multiple clients including Slack apps, web applications, and CLI tools.

## Prerequisites

- Node.js (LTS version)
- Yarn package manager

## Quick Start

### Installation

```bash
yarn install
```

### Environment Configuration

Set the following environment variables:

```bash
export JIRA_BASE_URL=https://your-domain.atlassian.net
export JIRA_API_TOKEN=your_api_token
export JIRA_EMAIL=your_email@example.com
export NODE_ENV=development
export LOG_LEVEL=info
```

### Build

```bash
yarn build
```

## Development

This project follows strict development principles defined in [`.specify/memory/constitution.md`](.specify/memory/constitution.md).

Key principles:
- **Service-First Architecture**: Clean API interfaces for multiple client types
- **Test-Driven Development**: Unit tests (Jest) required for all complex functions
- **Effective Error Handling**: Structured logging with correlation IDs
- **Code Clarity**: Self-documenting code, minimal comments
- **Observability**: Comprehensive metrics and health checks

## Testing

```bash
yarn test
yarn test:coverage
```

Unit test coverage must exceed 80% for library functions.

## Code Quality

```bash
yarn lint
yarn format
```

ESLint and Prettier are enforced via pre-commit hooks.

## Project Structure

```
src/
├── models/       # Data models
├── services/     # Business logic
└── lib/          # Reusable library functions

tests/
├── unit/         # Unit tests (Jest)
├── integration/  # Integration tests
└── contract/     # API contract tests
```

## Constitution

All development must comply with the project constitution at `.specify/memory/constitution.md`. The constitution defines:
- Core architectural principles
- Technical standards
- Development workflow
- Governance rules

## Contributing

1. All changes must go through pull requests
2. Tests must be written before implementation (TDD)
3. Code reviews must verify constitution compliance
4. Breaking changes require major version bump

## Versioning

Follows semantic versioning (MAJOR.MINOR.PATCH):
- **MAJOR**: Breaking API changes
- **MINOR**: Backward-compatible features
- **PATCH**: Bug fixes

## License

[Add license information]

