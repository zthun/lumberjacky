# Lumberjacky

Lumberjacky gives frontend and backend code a shared way to write logs. Build
entries in one format and inject a logger that sends them to the console,
NestJS, Sentry, or several destinations.

## Packages

| Package                                                                | Purpose                                                                                     |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [`@zthun/lumberjacky-log`](./packages/lumberjacky-log/README.md)       | Browser and Node.js library with the shared interface, entry builder, and built-in loggers. |
| [`@zthun/lumberjacky-nest`](./packages/lumberjacky-nest/README.md)     | Node.js library with a NestJS adapter and dependency injection module.                      |
| [`@zthun/lumberjacky-sentry`](./packages/lumberjacky-sentry/README.md) | Node.js library that sends entries to Sentry as events.                                     |

## Development

The repository uses Yarn workspaces and Lerna. Use the Node.js LTS release used
by the [Dockerfile](./Dockerfile). With Corepack installed, enable it and
install the dependencies from the repository root.

```sh
corepack enable
yarn install
```

| Command      | Purpose                                                   |
| ------------ | --------------------------------------------------------- |
| `yarn lint`  | Run ESLint.                                               |
| `yarn check` | Check TypeScript types.                                   |
| `yarn test`  | Run Vitest with coverage.                                 |
| `yarn build` | Build the three packages with Lerna and Vite.             |
| `yarn make`  | Clean generated files, then lint, check, test, and build. |

Each package exposes its API through `src/index.mts` and keeps unit tests
alongside source files. Builds emit ES modules, CommonJS, and TypeScript
declarations into each package's `dist/` directory. The Husky commit hook checks
messages using the Angular Conventional Commits format.

## CI and releases

[CircleCI](./.circleci/config.yml) runs lint, type checking, and tests in
separate Docker stages. Branches other than `latest` also run a build job. On
`latest`, the release job waits for the three checks and builds the packages as
part of the release stage.

The release stage uses Lerna to version the packages and update changelogs from
conventional commits. It refreshes the Yarn lockfile and pushes the commits and
tags before publishing package versions missing from npm. CircleCI supplies Git
credentials and the npm OIDC token as BuildKit secrets. The Docker publish step
sets `CIRCLECI=true` so Lerna detects the provider and exchanges the OIDC token
for an npm publishing credential.

## License

Licensed under the [MIT License](./LICENSE).
