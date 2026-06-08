#!/bin/sh
set -e

echo "🔧 Generating Prisma client..."
npx prisma generate

echo "🗄️ Running Prisma migrations..."
npx prisma migrate deploy

echo "🚀 Starting application..."
exec nodemon \
  --watch /app/packages/shared/dist \
  --watch src \
  --watch prisma \
  --ext ts,js,json,prisma \
  --exec ts-node src/server.ts
