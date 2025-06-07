#!/usr/bin/env ts-node

import { readFileSync, existsSync } from 'fs';
import { resolve, join } from 'path';

// Simple color functions to avoid ESM/CJS issues
const colors = {
  blue: (text: string) => `\x1b[34m${text}\x1b[0m`,
  green: (text: string) => `\x1b[32m${text}\x1b[0m`,
  yellow: (text: string) => `\x1b[33m${text}\x1b[0m`,
  red: (text: string) => `\x1b[31m${text}\x1b[0m`,
  gray: (text: string) => `\x1b[90m${text}\x1b[0m`,
  bold: (text: string) => `\x1b[1m${text}\x1b[0m`
};

const PROJECT_ROOT = resolve(__dirname, '../..');

interface StructureBlock {
  file: string;
  line: number;
  content: string;
}

interface StructureCheck {
  file: string;
  blocks: StructureBlock[];
  warnings: string[];
}

const STRUCTURE_FILES = [
  'docs/architecture/project-structure.md',
  'docs/development/testing-guide.md',
  'docs/development/visual-testing.md',
  'docs/development/setup.md'
];

const PRIMARY_STRUCTURE_FILE = 'docs/architecture/project-structure.md';

/**
 * Extract structure blocks from markdown content
 */
function extractStructureBlocks(content: string, filename: string): StructureBlock[] {
  const blocks: StructureBlock[] = [];
  const lines = content.split('\n');
  
  let inCodeBlock = false;
  let codeBlockStart = 0;
  let codeBlockContent: string[] = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    if (line.match(/^```(txt|bash|text)?$/)) {
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeBlockStart = i + 1;
        codeBlockContent = [];
      } else {
        // End of code block
        const blockText = codeBlockContent.join('\n');
        if (blockText.includes('├──') || blockText.includes('└──') || blockText.includes('/')) {
          blocks.push({
            file: filename,
            line: codeBlockStart,
            content: blockText.trim()
          });
        }
        inCodeBlock = false;
      }
    } else if (inCodeBlock) {
      codeBlockContent.push(line);
    }
  }
  
  return blocks;
}

/**
 * Check if a structure block is a subset of the primary structure
 */
function isValidSubset(subset: string, primary: string): boolean {
  const subsetLines = subset.split('\n').filter(line => line.trim());
  const primaryLines = primary.split('\n').filter(line => line.trim());
  
  // For each line in subset, check if it exists in primary
  for (const subsetLine of subsetLines) {
    const cleanSubsetLine = subsetLine.replace(/[├└─│]/g, '').trim();
    if (!cleanSubsetLine) continue;
    
    let found = false;
    for (const primaryLine of primaryLines) {
      const cleanPrimaryLine = primaryLine.replace(/[├└─│]/g, '').trim();
      if (cleanPrimaryLine.includes(cleanSubsetLine) || cleanSubsetLine.includes(cleanPrimaryLine)) {
        found = true;
        break;
      }
    }
    
    if (!found && cleanSubsetLine.length > 2) {
      return false;
    }
  }
  
  return true;
}

/**
 * Check if file contains reference to primary structure doc
 */
function hasReferenceToMainDoc(content: string): boolean {
  return content.includes('project-structure.md') || 
         content.includes('Project Structure') ||
         content.includes('complete project structure');
}

/**
 * Main checking function
 */
function checkStructureSync(): void {
  console.log(colors.bold(colors.blue('\n📋 Checking project structure documentation sync...\n')));
  
  const checks: StructureCheck[] = [];
  let primaryBlocks: StructureBlock[] = [];
  
  // First, read the primary structure file
  const primaryFilePath = join(PROJECT_ROOT, PRIMARY_STRUCTURE_FILE);
  if (existsSync(primaryFilePath)) {
    const primaryContent = readFileSync(primaryFilePath, 'utf-8');
    primaryBlocks = extractStructureBlocks(primaryContent, PRIMARY_STRUCTURE_FILE);
  }
  
  // Read all files
  for (const file of STRUCTURE_FILES) {
    const filePath = join(PROJECT_ROOT, file);
    
    if (!existsSync(filePath)) {
      console.log(colors.red(`❌ File not found: ${file}`));
      continue;
    }
    
    const content = readFileSync(filePath, 'utf-8');
    const blocks = extractStructureBlocks(content, file);
    const warnings: string[] = [];
    
    if (file === PRIMARY_STRUCTURE_FILE) {
      // Primary file - no checks needed
    } else {
      // Check if secondary docs reference the primary doc
      if (!hasReferenceToMainDoc(content)) {
        warnings.push('Missing reference to primary project structure documentation');
      }
      
      // Check if structure blocks are valid subsets
      for (const block of blocks) {
        let isValid = false;
        for (const primaryBlock of primaryBlocks) {
          if (isValidSubset(block.content, primaryBlock.content)) {
            isValid = true;
            break;
          }
        }
        
        if (!isValid && block.content.length > 50) {
          warnings.push(`Structure at line ${block.line} may be out of sync`);
        }
      }
    }
    
    checks.push({ file, blocks, warnings });
  }
  
  // Report results
  let hasIssues = false;
  
  for (const check of checks) {
    if (check.file === PRIMARY_STRUCTURE_FILE) {
      console.log(colors.green(`✅ ${check.file} - Primary reference (${check.blocks.length} structure blocks)`));
    } else if (check.warnings.length === 0) {
      console.log(colors.green(`✅ ${check.file} - In sync (${check.blocks.length} structure blocks)`));
    } else {
      hasIssues = true;
      console.log(colors.yellow(`⚠️  ${check.file} - ${check.warnings.length} warning(s):`));
      check.warnings.forEach(warning => {
        console.log(colors.yellow(`   - ${warning}`));
      });
    }
  }
  
  // Summary
  console.log('\n' + colors.bold(colors.blue('Summary:')));
  if (!hasIssues) {
    console.log(colors.green('✅ All documentation is in sync!'));
  } else {
    console.log(colors.yellow('⚠️  Some documentation may need updating.'));
    console.log(colors.gray('\nRecommendations:'));
    console.log(colors.gray('1. Ensure all structure examples are subsets of project-structure.md'));
    console.log(colors.gray('2. Add references to project-structure.md for complete details'));
    console.log(colors.gray('3. Keep only relevant structure examples in each doc'));
  }
  
  process.exit(hasIssues ? 1 : 0);
}

// Run the check
checkStructureSync();