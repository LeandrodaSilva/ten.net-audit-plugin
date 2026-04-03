# @leproj/tennet-audit

Audit plugin for the [Ten.net CMS](https://github.com/LeandrodaSilva/ten.net-cms-plugin).
Provides audit logging with TTL-based expiration and widget audit trail.

## Installation

```typescript
import { AuditLogPlugin, WidgetAuditLogger } from "jsr:@leproj/tennet-audit";
```

## Features

- Read-only audit log plugin
- Action tracking: create, update, delete, reorder, duplicate
- 90-day TTL for automatic cleanup
- Widget-specific audit logging
- KV-backed with indexes for action/resource/user

## License

MIT
