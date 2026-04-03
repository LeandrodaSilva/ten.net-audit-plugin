# CLAUDE.md — ten.net-audit-plugin

## Project Overview

Audit plugin for Ten.net CMS (`@leproj/tennet-audit`). Provides audit logging
with TTL-based expiration and widget-specific audit trail. Published to JSR.

## Tech Stack

- **Runtime**: Deno 2.x
- **Language**: TypeScript
- **Package registry**: JSR (`@leproj/tennet-audit`)

## Project Structure

```
src/
  mod.ts                  # Public API
  auditLogPlugin.ts       # Read-only audit log with TTL (90 days)
  widgetAuditLogger.ts    # Semantic audit logging for widget operations
  routes/
    audit.ts              # Audit log recording handler
```

## Architecture

- **AuditLogPlugin**: Read-only plugin (`readonly = true`), logs
  create/update/delete/reorder/duplicate actions with timestamps
- **WidgetAuditLogger**: Wraps AuditLogPlugin for widget-specific operations
  (logCreate, logUpdate, logDelete, logReorder, logDuplicate)
- Audit entries have 90-day TTL

## Gotchas

- `readonly = true` blocks direct CRUD writes in admin UI
- Audit failures are silently swallowed — never block operations
- TTL: 90 days (AUDIT_LOG_TTL constant)
