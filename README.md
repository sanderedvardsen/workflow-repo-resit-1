# Workflow Resit 1 Repo

A recipe website project with comprehensive testing and code quality tools configured.

## Getting Started

### Installation

Install all project dependencies:

```bash
npm install
```

### Development

Run the development server with Tailwind CSS watch mode:

```bash
npm run dev
```

This will watch for CSS changes and rebuild the stylesheet automatically.

## Code Quality Tools

### ESLint

ESLint is configured to lint JavaScript files. It includes support for test file globals (describe, it, expect, etc.).

```bash
# Lint all files
npm run lint

# Lint and auto-fix issues
npm run lint:fix
```

### Prettier

Prettier is configured for code formatting.

```bash
# Format all files
npm run format
```

### Pre-commit Hooks

The project uses Husky and lint-staged to automatically format and lint staged files before each commit. This ensures code quality is maintained throughout the development process.

- HTML files are formatted with Prettier
- JavaScript files are formatted with Prettier and linted with ESLint

## Testing

### Unit Tests (Vitest)

Unit tests are written using Vitest and cover the following utility functions:

- `calculateTotalCookingTime` - Tests for adding cooking times with various inputs
- `formatRecipeTitle` - Tests for title formatting with different cases
- `createTitle` - Tests for page title creation with various scenarios

```bash
# Run tests in watch mode
npm test

# Run tests once
npm run test:run

# Run tests with UI
npm run test:ui
```

### End-to-End Tests (Playwright)

E2E tests are written using Playwright and test the forgot password flow:

- Navigation from login to forgot password page
- Success scenario with valid email (workflow@noroff.no)
- Error scenario with non-existent email
- Back to login navigation

**Note:** Before running e2e tests, you need a local server running on port 5500.

```bash
# Start the local server (in a separate terminal)
npm run serve

# Then run e2e tests (in another terminal)
npm run test:e2e

# Run e2e tests with UI mode
npm run test:e2e:ui

# Show e2e test report
npm run test:e2e:report
```

## Available Scripts

| Script              | Description                                      |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Run Tailwind CSS in watch mode                   |
| `npm run serve`     | Start local server on port 5500                  |
| `npm run format`    | Format all files with Prettier                   |
| `npm run lint`      | Lint JavaScript files with ESLint                |
| `npm run lint:fix`  | Lint and auto-fix JavaScript files               |
| `npm test`          | Run unit tests in watch mode                     |
| `npm run test:run`  | Run unit tests once                              |
| `npm run test:ui`   | Run unit tests with UI                           |
| `npm run test:e2e`  | Run end-to-end tests with Playwright             |
| `npm run test:e2e:ui` | Run e2e tests with Playwright UI mode          |
| `npm run test:e2e:report` | Show Playwright test report                |

## Project Structure

```
├── css/                    # Stylesheets
├── js/                     # JavaScript modules
│   ├── utils/             # Utility functions
│   │   └── __tests__/     # Unit tests
│   ├── listeners/         # Event listeners
│   └── ui/                # UI components
├── tests/
│   └── e2e/               # End-to-end tests
├── login/                 # Login page
├── register/              # Register page
├── forgot-password/       # Forgot password page
├── recipe/                # Recipe page
└── index.html            # Home page
```

## Development Workflow

1. Make your changes to the code
2. Run tests to ensure functionality: `npm run test:run`
3. Format and lint your code: `npm run format && npm run lint:fix`
4. Commit your changes (pre-commit hooks will run automatically)
5. For e2e testing:
   - Start local server: `npm run serve`
   - In another terminal, run: `npm run test:e2e`

## Technologies Used

- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - JavaScript linting
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **lint-staged** - Run linters on staged files
- **Vitest** - Unit testing framework
- **Playwright** - End-to-end testing framework
