#!/usr/bin/env bash
#
# Boiferi Backend - Complete Development Setup Script
# Usage: bash scripts/setup.sh
#

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
COMPOSE_FILE="${PROJECT_ROOT}/docker-compose.dev.yml"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

log_info()  { echo -e "${BLUE}[INFO]${NC}  $*"; }
log_ok()    { echo -e "${GREEN}[OK]${NC}   $*"; }
log_warn()  { echo -e "${YELLOW}[WARN]${NC} $*"; }
log_err()   { echo -e "${RED}[ERR]${NC}  $*" >&2; }

cd "${PROJECT_ROOT}"

# ─── Pre-flight checks ──────────────────────────────────────────────
log_info "Checking prerequisites..."

command -v node >/dev/null 2>&1 || { log_err "Node.js is not installed. Required: >=20.0.0"; exit 1; }
command -v docker >/dev/null 2>&1 || { log_err "Docker is not installed."; exit 1; }
if ! command -v docker-compose >/dev/null 2>&1 && ! docker compose version >/dev/null 2>&1; then
    log_err "Docker Compose is not installed."
    exit 1
fi

NODE_VERSION=$(node -v | sed 's/v//')
log_ok "Node.js ${NODE_VERSION} found"
log_ok "Docker found"
log_ok "Docker Compose found"

# ─── Step 1: Environment file ─────────────────────────────────────────
log_info "Step 1/6 — Environment setup"
if [[ -f "${PROJECT_ROOT}/.env" ]]; then
    log_warn ".env already exists, skipping creation"
else
    if [[ -f "${PROJECT_ROOT}/.env.example" ]]; then
        cp "${PROJECT_ROOT}/.env.example" "${PROJECT_ROOT}/.env"
        log_ok ".env created from .env.example"
    else
        log_warn ".env.example not found — please create .env manually"
    fi
fi

# ─── Step 2: Install dependencies ───────────────────────────────────
log_info "Step 2/4 — Installing npm dependencies"
npm install
log_ok "Dependencies installed"

# ─── Step 3: Build shared package ───────────────────────────────────
log_info "Step 3/4 — Building @boiferi/shared package"
npm run build:shared
log_ok "Shared package built"

# ─── Step 4: Start Docker containers ────────────────────────────────
log_info "Step 4/4 — Starting Docker containers (Prisma migrate & generate run automatically)"
docker compose -f "${COMPOSE_FILE}" up --build -d
log_ok "Containers started"

# ─── Health check ───────────────────────────────────────────────────
log_info "Running health checks..."
sleep 20

HEALTH_ENDPOINTS=(
    "8080:API Gateway"
    "4001:Auth Service"
    "4002:User Service"
    "4003:Book Service"
    "4004:Category Service"
    "4005:Cart Service"
    "4006:Order Service"
    "4007:Payment Service"
    "4008:Review Service"
    "4009:Notification Service"
)

ALL_HEALTHY=true
for entry in "${HEALTH_ENDPOINTS[@]}"; do
    IFS=':' read -r port name <<< "${entry}"
    CODE=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:${port}/health" 2>/dev/null || echo "000")
    if [[ "${CODE}" == "200" ]]; then
        log_ok "${name} (:${port}) — healthy"
    else
        log_err "${name} (:${port}) — unhealthy (HTTP ${CODE})"
        ALL_HEALTHY=false
    fi
done

# ─── Summary ────────────────────────────────────────────────────────
echo ""
if ${ALL_HEALTHY}; then
    echo -e "${GREEN}╔════════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║              All services are up and running!                  ║${NC}"
    echo -e "${GREEN}╠════════════════════════════════════════════════════════════════╣${NC}"
    echo -e "${GREEN}║  API Gateway:  http://localhost:8080                             ║${NC}"
    echo -e "${GREEN}║  Swagger Docs: http://localhost:8080/docs                        ║${NC}"
    echo -e "${GREEN}╚════════════════════════════════════════════════════════════════╝${NC}"
else
    echo -e "${YELLOW}╔════════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${YELLOW}║  Some services are not healthy yet. Check logs:                ║${NC}"
    echo -e "${YELLOW}║  docker compose -f ${COMPOSE_FILE} logs -f        ║${NC}"
    echo -e "${YELLOW}╚════════════════════════════════════════════════════════════════╝${NC}"
    exit 1
fi
