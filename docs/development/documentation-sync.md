# Documentation Sync Guidelines - SMS Perkasa B2B Platform v2.2

This guide explains how project structure documentation is organized to maintain consistency and avoid duplication across the SMS Perkasa B2B Platform documentation.

**Last Updated**: January 2025  
**Version**: 2.2  
**Audience**: Documentation maintainers, developers

## 📑 Table of Contents

1. [Overview](#-overview)
2. [Documentation Files](#-documentation-files)
3. [Maintaining Consistency](#-maintaining-consistency)
4. [Best Practices](#-best-practices)
5. [Technical Implementation](#-technical-implementation)
6. [Troubleshooting](#-troubleshooting)
7. [Resources](#-resources)
8. [Changelog](#-changelog)

## 🎯 Overview

To prevent project structure documentation from becoming out of sync across multiple files, we follow a single source of truth approach:

1. **Primary Reference**: `docs/architecture/project-structure.md` contains the complete, detailed project structure
2. **Secondary References**: Other documentation files contain only relevant subsets and link to the primary reference

## 📄 Documentation Files

### Primary Structure Documentation

**File**: `docs/architecture/project-structure.md`

- Contains the complete project structure
- Includes all directories, configurations, and explanations
- Must be updated FIRST when structure changes

### Secondary Documentation

These files contain only structure examples relevant to their specific topic:

1. **`docs/development/testing-guide.md`**
   - Shows only testing-specific structure (test file locations, naming conventions)
   - References project-structure.md for complete details

2. **`docs/development/visual-testing.md`**
   - Shows only Storybook and Playwright structure
   - References project-structure.md for complete details

3. **`docs/development/setup.md`**
   - Provides high-level overview only
   - References project-structure.md for complete details

4. **`README.md`**
   - Contains minimal architecture overview
   - Links to project-structure.md for full details

5. **`CLAUDE.md`**
   - Contains documentation guidelines
   - References all relevant documentation

## 🔄 Maintaining Consistency

### When Changing Project Structure

1. Update `docs/architecture/project-structure.md` FIRST
2. Update relevant sections in other docs if needed:
   - Only update testing structure in testing-guide.md
   - Only update visual testing structure in visual-testing.md
   - Keep examples minimal and focused
3. Run `npm run docs:check-sync` to verify consistency
4. Update CHANGELOG.md with structure changes

### Documentation Sync Check

We have an automated script to check documentation consistency:

```bash
npm run docs:check-sync
```

This script:

- Verifies all structure examples in secondary docs are valid subsets of the primary doc
- Checks that secondary docs reference the primary structure documentation
- Reports any potential sync issues
- Validates markdown formatting consistency

### Example Output

```txt
📋 Checking project structure documentation sync...

✅ docs/architecture/project-structure.md - Primary reference (4 structure blocks)
✅ docs/development/testing-guide.md - In sync (13 structure blocks)
✅ docs/development/visual-testing.md - In sync (5 structure blocks)
✅ docs/development/setup.md - In sync (1 structure blocks)

Summary:
✅ All documentation is in sync!
```

## ✨ Best Practices

### Content Organization

1. **Keep Examples Minimal**: In secondary docs, show only the structure relevant to that topic
2. **Always Reference**: Include a link to project-structure.md for readers who need complete details
3. **Run Sync Check**: Before committing documentation changes, run the sync check
4. **Update Checklist**: Follow the documentation update checklist in CLAUDE.md

### Documentation Standards

1. **Consistent Formatting**: Use the standardized template for all docs:
   - Metadata section (Version, Last Updated, Audience)
   - Table of Contents with emoji icons
   - Section headers with emoji icons
   - Changelog at the end

2. **Cross-References**: Always link to related documentation:
   - Use relative paths for internal docs
   - Include section anchors for specific topics

3. **Code Examples**:
   - Use appropriate language identifiers in code blocks
   - Keep examples concise and relevant
   - Test all commands and code snippets

### Version Control

1. **Atomic Updates**: Update all related docs in a single commit
2. **Clear Messages**: Reference doc updates in commit messages
3. **Review Process**: Include doc changes in PR reviews

## 🛠 Technical Implementation

The sync check script (`scripts/docs/check-structure-sync.ts`) works by:

### Implementation Details

1. **Structure Extraction**:
   - Parses markdown files using regex patterns
   - Extracts code blocks with structure examples
   - Identifies directory tree representations

2. **Validation Process**:
   - Loads primary structure from project-structure.md
   - Compares secondary structures as subsets
   - Validates path references and completeness

3. **Reference Checking**:
   - Ensures secondary docs link to primary
   - Validates link targets exist
   - Checks for broken references

4. **Reporting**:
   - Provides detailed sync status for each file
   - Highlights specific issues with line numbers
   - Suggests fixes for common problems

### Script Configuration

The sync check can be configured in `package.json`:

```json
{
  "scripts": {
    "docs:check-sync": "ts-node --project tsconfig.scripts.json scripts/docs/check-structure-sync.ts",
    "docs:check-sync:fix": "ts-node --project tsconfig.scripts.json scripts/docs/check-structure-sync.ts --fix"
  }
}
```

## 🐛 Troubleshooting

### Common Issues

1. **Sync Check Fails**
   - Ensure primary doc is updated first
   - Check for typos in structure examples
   - Verify all paths are valid

2. **Missing References**
   - Add link to project-structure.md
   - Use proper markdown link syntax
   - Check relative path accuracy

3. **Structure Mismatch**
   - Compare with primary structure
   - Remove outdated examples
   - Keep only relevant subset

### Getting Help

- Check existing GitHub issues
- Review this guide thoroughly
- Ask in team Slack #documentation channel

## 📚 Resources

### Internal Documentation

- [Project Structure](../architecture/project-structure.md) - Primary structure reference
- [Setup Guide](./setup.md) - Development environment setup
- [Testing Guide](./testing-guide.md) - Testing documentation standards
- [CLAUDE.md](../../CLAUDE.md) - AI assistant guidelines

### External Resources

- [Markdown Guide](https://www.markdownguide.org/) - Markdown syntax reference
- [Documentation Best Practices](https://www.writethedocs.org/guide/) - General documentation guidelines

## 📝 Changelog

### v2.2 (January 2025)

- Standardized documentation format with metadata and emojis
- Enhanced sync check script with better validation
- Added troubleshooting section
- Improved best practices guidelines

### v2.1 (December 2024)

- Added automated sync check script
- Established single source of truth approach
- Created documentation update checklist

### v2.0 (November 2024)

- Initial documentation sync guidelines
- Basic structure organization principles
