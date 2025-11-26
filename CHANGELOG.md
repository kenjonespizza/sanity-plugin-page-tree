# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2024-11-26

### Breaking Changes

#### Minimum Requirements
- **Node.js 18+** now required (previously 14+)
- **React 18 or 19** peer dependency
- **Sanity Studio v4** required
- **styled-components 5 or 6** peer dependency

#### Dependency Updates
Major version bumps for core dependencies:
- React 18 → 19
- ESLint 8 → 9 (migrated to flat config)
- TypeScript ESLint 6 → 8
- Vitest 2 → 4

#### Configuration Changes
- **ESLint**: Migrated from `.eslintrc` to flat config (`eslint.config.mjs`)
- Package now uses `"type": "commonjs"` in package.json

### Migration Guide

#### For Sanity Studio v3 users
Please continue using version `1.7.0` of this plugin. Version 2.0.0 requires Sanity Studio v4.

#### For upgrading from 1.x to 2.0.0

1. **Update Node.js**: Ensure you're running Node.js 18 or higher
   ```bash
   node --version  # Should be 18.x or higher
   ```

2. **Update peer dependencies**: Ensure your project meets the new peer dependency requirements:
   ```json
   {
     "react": "^18 || ^19",
     "sanity": "^4",
     "styled-components": "^5 || ^6"
   }
   ```

3. **Update the plugin**:
   ```bash
   npm install @q42/sanity-plugin-page-tree@^2.0.0
   ```

### Added
- Support for React 19
- Support for Next.js 15 and 16 in examples
- Improved type safety with latest TypeScript

### Changed
- Modernized package exports configuration
- Updated all dev dependencies to latest versions
- Improved build tooling with latest @sanity/pkg-utils

### Fixed
- Next.js 15+ async `params` handling in examples
- Component export patterns for Next.js App Router compatibility
- Type safety improvements across the codebase

## [1.7.0] - Previous Release

For changes in version 1.7.0 and earlier, please refer to the git commit history.
