#!/usr/bin/env node
/**
 * Extracts @swagger JSDoc blocks from all service route files
 * and generates a consolidated OpenAPI paths file for the API Gateway.
 */

const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const SERVICES_DIR = path.join(PROJECT_ROOT, 'services');
const OUTPUT_FILE = path.join(SERVICES_DIR, 'api-gateway', 'src', 'docs', 'openapi.paths.ts');

const ROUTE_FILES = [
  'auth-service/src/routes/auth.routes.ts',
  'user-service/src/routes/user.routes.ts',
  'book-service/src/routes/book.routes.ts',
  'category-service/src/routes/category.routes.ts',
  'cart-service/src/routes/cart.routes.ts',
  'order-service/src/routes/order.routes.ts',
  'order-service/src/routes/coupon.routes.ts',
  'payment-service/src/routes/payment.routes.ts',
  'review-service/src/routes/review.routes.ts',
  'notification-service/src/routes/notification.routes.ts',
  'notification-service/src/routes/contact.routes.ts',
  'notification-service/src/routes/cms.routes.ts',
];

function extractSwaggerBlocks(content) {
  const blocks = [];
  const regex = /\/\*\*\s*\n([\s\S]*?)\s*\*\//g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const block = match[1];
    if (block.includes('@swagger')) {
      // Clean up the block: remove leading asterisks and whitespace
      const lines = block.split('\n').map(line => {
        return line.replace(/^\s*\*?\s?/, '');
      });
      // Remove the @swagger tag line
      const cleanLines = lines.filter((line, idx) => {
        if (idx === 0 && line.trim() === '@swagger') return false;
        return true;
      });
      blocks.push(cleanLines.join('\n'));
    }
  }
  return blocks;
}

let allBlocks = [];

for (const routeFile of ROUTE_FILES) {
  const filePath = path.join(SERVICES_DIR, routeFile);
  if (!fs.existsSync(filePath)) {
    console.warn(`Warning: ${filePath} not found`);
    continue;
  }
  const content = fs.readFileSync(filePath, 'utf-8');
  const blocks = extractSwaggerBlocks(content);
  allBlocks = allBlocks.concat(blocks);
  console.log(`Extracted ${blocks.length} swagger blocks from ${routeFile}`);
}

// Build output file
const outputLines = [
  '/**',
  ' * Auto-generated OpenAPI path definitions for the API Gateway.',
  ' * Run: node scripts/extract-swagger.js',
  ' */',
  '',
];

for (const block of allBlocks) {
  outputLines.push('/**');
  outputLines.push(' * @swagger');
  for (const line of block.split('\n')) {
    outputLines.push(` * ${line}`);
  }
  outputLines.push(' */');
  outputLines.push('');
}

fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
fs.writeFileSync(OUTPUT_FILE, outputLines.join('\n'), 'utf-8');

console.log(`\nWrote ${allBlocks.length} swagger blocks to ${OUTPUT_FILE}`);
