# Contributing to Morfosi

First off, thank you for considering contributing to Morfosi!

Morfosi is an open-source mobile application built with React Native. We welcome contributions from developers, designers, testers, documentation writers, and anyone interested in improving the project.

Whether you are fixing a bug, implementing a feature, improving performance, or updating documentation, your contributions are valuable.

We appreciate every effort that helps make Morfosi better.

## Table of Contents

- [Getting Started](#getting-started)
- [Development Requirements](#development-requirements)
- [Setting Up the Project](#setting-up-the-project)
- [Project Architecture](#project-architecture)
- [Development Guidelines](#development-guidelines)
- [Coding Standards](#coding-standards)
- [React Native Guidelines](#react-native-guidelines)
- [Native Development](#native-development)
- [Data and Privacy](#data-and-privacy)
- [Testing](#testing)
- [Commit Message Guidelines](#commit-message-guidelines)
- [Pull Request Process](#pull-request-process)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)
- [Security](#security)
- [Community Guidelines](#community-guidelines)

## Getting Started

Before contributing:

1. Check existing GitHub issues and pull requests.
2. Read the project documentation.
3. Review our [Code of Conduct](CODE_OF_CONDUCT.md).
4. Understand the existing application architecture.
5. Discuss significant changes with maintainers before implementation.

For major features, architectural changes, or new dependencies, we encourage opening an issue first.

This helps avoid duplicated work and ensures proposed changes align with the project's direction.

## Development Requirements

To contribute to Morfosi, you should have the following installed:

- Node.js (use the version specified by the project configuration).
- npm.
- Git.
- Android Studio.
- Android SDK.
- Java Development Kit (JDK).
- React Native CLI development environment.
- Xcode (required for iOS development on macOS).

An Android emulator or physical Android device is recommended.

For additional setup information, refer to the official [React Native environment setup documentation](https://reactnative.dev/docs/set-up-your-environment).

## Setting Up the Project

### 1. Fork the Repository

Fork the Morfosi repository to your GitHub account.

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/morfosi.git

cd morfosi
```

### 3. Add the Upstream Repository

```bash
git remote add upstream https://github.com/ordo-chao/morfosi.git
```

### 4. Install Dependencies

```bash
npm install
```

Use the package manager and lockfile established by the project.

### 5. Configure Environment Variables

Configure the environment variables required by the application.

Never commit your local `.env` file, API keys, Firebase credentials, analytics tokens, or other sensitive information.

If an `.env.example` file exists, use it as a reference.

### 6. Configure Android Development

Ensure Android Studio and the required Android SDK components are installed.

Connect an Android device or start an emulator.

Start the Metro development server:

```bash
npm start
```

In another terminal, build and install the Android application:

```bash
npx react-native run-android
```

### 7. Configure iOS Development

iOS development requires macOS and Xcode.

Install the CocoaPods dependencies:

```bash
cd ios

pod install

cd ..
```

Run the application:

```bash
npx react-native run-ios
```

Follow the project's existing native build configuration when making platform-specific changes.

## Project Architecture

Morfosi uses React Native CLI for native mobile application development.

Contributors should respect the existing architecture and organize new functionality according to its responsibility.

General architectural guidelines:

| Component | Responsibility |
|---|---|
| Screens | Application screens and page-level components. |
| Components | Reusable UI components. |
| Navigation | Application navigation and routing. |
| Services | API communication and external integrations. |
| Hooks | Reusable React hooks and application logic. |
| Utils | Shared utility functions and helpers. |
| Assets | Images, fonts, icons, and other static resources. |
| Database | Local database configuration and operations. |
| Context/State | Shared application state management. |

The table describes architectural responsibilities. Follow the actual directory structure when contributing rather than creating duplicate directories.

Avoid placing unrelated business logic inside UI components.

## Development Guidelines

### 1. Keep Changes Focused

Each contribution should address a specific feature, bug, or improvement.

Avoid combining unrelated changes in a single pull request.

### 2. Follow Existing Patterns

Before introducing a new implementation:

- Examine existing components.
- Review existing hooks and services.
- Understand navigation patterns.
- Check how application state is managed.
- Follow established database access patterns.

Consistency is more important than introducing unnecessary architectural complexity.

### 3. Maintain Component Reusability

Where appropriate:

- Build reusable components.
- Avoid unnecessary component duplication.
- Keep components focused on specific responsibilities.
- Separate presentation from application logic.

### 4. Maintain Performance

Consider mobile performance when introducing new functionality.

Avoid:

- Unnecessary component re-renders.
- Expensive operations on the JavaScript thread.
- Unnecessary database queries.
- Memory leaks.
- Unoptimized images and assets.
- Unnecessary background operations.

### 5. Handle Errors Properly

Provide appropriate error handling for:

- Network failures.
- Database operations.
- Authentication failures.
- Invalid user input.
- External service integrations.
- Native module operations.

Avoid exposing internal errors or sensitive information to users.

## Coding Standards

Contributors are expected to write clean, readable, and maintainable code.

General guidelines:

- Use JavaScript and follow the existing module conventions.
- Use JSX for React Native components.
- Use meaningful variable and function names.
- Keep functions and components focused.
- Use functional components and React hooks where appropriate.
- Avoid unnecessary dependencies.
- Remove unused imports and debugging statements.
- Avoid hardcoded credentials and configuration.
- Follow existing formatting and linting conventions.
- Add comments when implementation details are not immediately obvious.

### Naming Conventions

Use consistent naming throughout the project.

Examples:

```javascript
// Components
UserProfile.jsx

// Screens
HomeScreen.jsx

// Hooks
useAuthentication.js

// Services
authenticationService.js

// Utilities
formatDate.js
```

Follow the existing naming conventions where they differ.

## React Native Guidelines

Morfosi uses React Native CLI rather than Expo.

Contributors should:

1. Avoid introducing Expo-specific dependencies or workflows unless explicitly approved.
2. Ensure components work across supported platforms.
3. Consider different screen sizes and device configurations.
4. Handle Android and iOS differences appropriately.
5. Avoid unnecessary native dependencies.
6. Follow React Native performance recommendations.
7. Ensure navigation and application state remain consistent.
8. Test changes on physical devices or emulators where possible.

When introducing native modules, document any additional Android or iOS configuration requirements.

## Native Development

Changes to native Android or iOS code should be handled carefully.

For Android:

- Follow existing Gradle configuration.
- Maintain compatibility with the project's supported Android SDK versions.
- Avoid unnecessary changes to native build files.
- Document additional permissions and native dependencies.

For iOS:

- Follow existing Xcode configuration.
- Maintain appropriate CocoaPods dependencies.
- Document required permissions and native configuration changes.

Never commit generated build artifacts or local machine-specific configuration files unless explicitly required.

## Data and Privacy

Morfosi values user privacy and responsible data handling.

Contributors must:

- Avoid collecting unnecessary user information.
- Handle authentication tokens securely.
- Protect sensitive information stored locally.
- Avoid exposing credentials through application logs.
- Respect user consent when implementing analytics.
- Avoid introducing unauthorized tracking.
- Handle network communication securely.
- Consider data synchronization and offline behavior when modifying database functionality.

Changes involving Firebase, PostHog, local databases, or other external integrations should be reviewed carefully.

Never introduce functionality that collects or transmits user information without appropriate authorization and disclosure.

## Testing

All contributions should be tested before submission.

Depending on the changes, testing may include:

- Component testing.
- Unit testing.
- Integration testing.
- Navigation testing.
- API integration testing.
- Local database testing.
- Android device testing.
- iOS device testing.
- Application build verification.

Run the available test suite:

```bash
npm test
```

Run linting if configured:

```bash
npm run lint
```

The commands above depend on the scripts available in `package.json`.

For UI changes, verify that:

- The interface renders correctly.
- Navigation works as expected.
- Loading and error states are handled.
- Different screen sizes are considered.
- Existing functionality is not broken.

For native changes, verify that the application builds successfully.

Contributors should include relevant testing information in their pull requests.

## Commit Message Guidelines

We recommend using Conventional Commits.

Format:

```text
<type>(<scope>): <description>
```

Common commit types:

| Type | Description |
|---|---|
| `feat` | Introduces a new feature. |
| `fix` | Fixes a bug. |
| `docs` | Documentation changes. |
| `refactor` | Code restructuring. |
| `style` | UI or formatting changes without functional changes. |
| `test` | Adds or updates tests. |
| `perf` | Performance improvements. |
| `security` | Security improvements. |
| `chore` | Maintenance and dependency updates. |
| `ci` | CI/CD changes. |

Examples:

```bash
feat(auth): implement biometric authentication

fix(navigation): resolve screen transition issue

refactor(database): improve local database operations

feat(analytics): integrate application session tracking

fix(android): resolve native build configuration

test(components): add profile component tests

docs(readme): update development instructions
```

Keep commit messages descriptive and concise.

## Pull Request Process

We use pull requests to review and integrate contributions.

### 1. Create a Branch

Start from the latest upstream development branch.

```bash
git checkout main

git pull upstream main

git checkout -b feat/your-feature-name
```

Recommended branch prefixes:

- `feat/` — New features.
- `fix/` — Bug fixes.
- `refactor/` — Code restructuring.
- `docs/` — Documentation.
- `test/` — Testing improvements.
- `security/` — Security improvements.
- `ci/` — CI/CD changes.

### 2. Implement Your Changes

Follow the existing architecture, coding standards, and development guidelines.

### 3. Test Your Changes

Run the available tests and verify that your implementation works.

### 4. Commit Your Changes

```bash
git add .

git commit -m "feat(scope): describe your change"
```

### 5. Push Your Branch

```bash
git push origin feat/your-feature-name
```

### 6. Open a Pull Request

Submit your pull request against the appropriate upstream branch.

Your pull request should include:

- A descriptive title.
- A summary of the changes.
- The problem being addressed.
- Relevant issue references.
- Testing performed.
- Screenshots or recordings for UI changes.
- Any native configuration changes.
- Additional dependencies introduced.
- Breaking changes, if applicable.

### 7. Code Review

Maintainers will review submitted contributions.

You may be asked to:

- Address requested changes.
- Fix failing tests.
- Improve implementation quality.
- Update documentation.
- Resolve performance or security concerns.

Once approved, a maintainer may merge your contribution.

## Reporting Bugs

If you discover a bug, open an issue in the Morfosi GitHub repository.

Include:

- A clear description of the problem.
- Steps to reproduce the issue.
- Expected behavior.
- Actual behavior.
- Device and operating system information.
- React Native version, where relevant.
- Relevant error messages or screenshots.

Do not include authentication tokens, private credentials, or sensitive personal information in bug reports.

## Suggesting Features

Feature suggestions are welcome.

When proposing a feature, explain:

1. The problem it addresses.
2. Why it would benefit Morfosi.
3. How the feature could work.
4. Whether it requires backend or native changes.
5. Any additional dependencies or integrations.
6. Potential performance, privacy, or compatibility considerations.

Significant architectural changes should be discussed with maintainers before implementation.

## Security

Security is a priority for Morfosi.

If you discover a security vulnerability:

- Do not publicly disclose the vulnerability through GitHub issues.
- Do not publish exploit details or sensitive user information.
- Contact the project maintainers privately.
- Provide sufficient information to help reproduce and investigate the issue.

For additional information, refer to [SECURITY.md](SECURITY.md).

## Community Guidelines

All contributors are expected to follow the project's [Code of Conduct](CODE_OF_CONDUCT.md).

We encourage:

- Respectful technical discussions.
- Constructive code reviews.
- Knowledge sharing.
- Collaboration across experience levels.
- Responsible software development.
- Respect for intellectual property and third-party licenses.

We believe open-source development should be an opportunity for everyone to learn, contribute, and build meaningful software.

## Thank You!

Thank you for contributing to Morfosi.

Every bug report, feature suggestion, documentation improvement, code review, and pull request helps move the project forward.

**Build with purpose. Collaborate with respect. Create with Morfosi.**

The Morfosi Maintainers

[ordo-chao/morfosi](https://github.com/ordo-chao/morfosi)
