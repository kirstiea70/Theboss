# Theboss

A TypeScript/Node.js project scaffold with testing, linting, and CI configured.

## Getting Started

### Prerequisites
- Node.js 20+ (or your preferred LTS version)
- npm 9+

### Installation

```bash
npm ci
```

### Development

Run the main program:
```bash
npm run dev
```

### Building

Compile TypeScript to JavaScript:
```bash
npm run build
```

Output is in the `dist/` directory.

### Testing

Run unit tests with Vitest:
```bash
npm test
```

Run tests with coverage:
```bash
npm run test:coverage
```

### Code Quality

Lint the codebase:
```bash
npm run lint
```

Format files with Prettier:
```bash
npm run format
```

## Project Structure

```
.
├── src/                      # Source code
│   └── index.ts             # Entry point
├── test/                    # Unit tests
│   └── index.test.ts        # Tests for src/index.ts
├── dist/                    # Compiled output (generated)
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vitest.config.ts         # Vitest configuration
├── .eslintrc.json           # ESLint configuration
├── .prettierrc               # Prettier configuration
└── .github/workflows/       # CI/CD workflows
    └── ci.yml               # GitHub Actions CI
```

## CI/CD

GitHub Actions runs on every push and PR:
- **Linting** checks code style (ESLint)
- **Tests** run unit tests and build the project (Vitest)

View workflows in `.github/workflows/`.

## License

MIT