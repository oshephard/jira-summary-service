# Contributing to JIRA Summary Service

## Constitution

All contributions MUST comply with the project constitution defined in [`.specify/memory/constitution.md`](.specify/memory/constitution.md).

## Development Setup

### Prerequisites

- Node.js (LTS version, >=18.0.0)
- Yarn (>=1.22.0)

### Installation

```bash
yarn install
```

### Environment Setup

Copy the environment variables template and fill in your values:

Required variables:
- `JIRA_BASE_URL`: Your JIRA instance URL
- `JIRA_API_TOKEN`: Your JIRA API token
- `JIRA_EMAIL`: Your JIRA email

## Development Workflow

### 1. Create Feature Branch

```bash
git checkout -b ###-feature-name
```

Branch names MUST follow the format: `###-feature-name`

### 2. Write Tests First (TDD)

This project follows strict Test-Driven Development (Constitution Principle III):

1. Write unit tests for complex library functions
2. Confirm tests fail (Red)
3. Implement the feature (Green)
4. Refactor (Refactor)

```bash
yarn test:watch
```

### 3. Implementation Guidelines

#### Code Clarity (Principle V)
- Use clear, descriptive names for functions and variables
- Minimize comments - code should be self-documenting
- Add comments only for complex business logic or non-obvious decisions
- Break complex logic into smaller, well-named functions

#### Error Handling (Principle IV)
- Use `ServiceError` or its subclasses for all errors
- Include correlation IDs for traceability
- Log all errors with structured context
- Never log PII or sensitive data

#### Testing Requirements (Principle III)
- Unit test coverage MUST exceed 80%
- All complex library functions MUST have unit tests
- Use Jest for all tests
- Mock external dependencies (JIRA API)

### 4. Running Tests

```bash
yarn test
yarn test:coverage
```

Coverage must exceed 80% for library functions.

### 5. Code Quality Checks

```bash
yarn lint
yarn format:check
```

Pre-commit hooks will automatically run linting and formatting.

### 6. TypeScript Requirements

- Strict mode MUST be enabled
- No `any` types allowed
- All functions MUST have explicit return types
- All public APIs MUST have JSDoc documentation

### 7. Pull Request Process

1. Ensure all tests pass
2. Ensure linting passes
3. Ensure coverage meets threshold (80%)
4. Update documentation if needed
5. Create pull request with description including:
   - What changed
   - Why it changed
   - Constitution compliance verification
   - Breaking changes (if any)

## Constitution Compliance Checklist

Before submitting a PR, verify:

- [ ] Service interface is clean and consumable by multiple clients
- [ ] API contracts are documented
- [ ] Tests written before implementation (TDD)
- [ ] Unit tests exist for all complex library functions
- [ ] Error handling includes correlation IDs
- [ ] Structured logging used (JSON format in production)
- [ ] No PII logged
- [ ] Code is self-documenting with minimal comments
- [ ] Dependencies pinned in package.json
- [ ] TypeScript strict mode enabled
- [ ] ESLint and Prettier checks pass

## Versioning

Follow semantic versioning:
- **MAJOR**: Breaking API changes
- **MINOR**: Backward-compatible features
- **PATCH**: Bug fixes

## Questions?

- Review the constitution: `.specify/memory/constitution.md`
- Check existing code examples in `src/lib/`
- Look at test examples in `tests/unit/`

