/**
 * Audit plugin for Ten.net CMS — audit logging with TTL and widget audit trail.
 *
 * @module
 */

export { AuditLogPlugin } from "./src/auditLogPlugin.ts";
export type { AuditAction, AuditLogEntry } from "./src/auditLogPlugin.ts";
export { WidgetAuditLogger } from "./src/widgetAuditLogger.ts";
