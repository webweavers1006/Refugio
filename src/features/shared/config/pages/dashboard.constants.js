/**
 * Dashboard UI configuration.
 * Enforces Config-Driven UI — no hardcoded strings in the dashboard page.
 */

export const DASHBOARD_CONFIG = {
  // Dashboard does not require a specific permission slug — any authenticated
  // user can access it. checkPageAccess() without arguments defaults to allow.
  PERMISSIONS: {
    VIEW: null,
  },
  METADATA: {
    DESCRIPTION: "Panel de inicio del sistema",
  },
  UI: {
    LABELS: {
      TITLE: "Panel de Administración",
      LOGGED_IN_AS: "Has iniciado sesión como:",
      SYSTEM_STATUS: "Estado del Sistema",
      ONLINE: "En Línea",
      DB_CONNECTION: "Conexión estable con la base de datos",
    },
  },
};
