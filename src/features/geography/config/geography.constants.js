export const GEOGRAPHY_CONFIG = {
  PATH: '/admin/states',
  TITLE: 'Estados',

  PERMISSIONS: {
    VIEW: 'geography:view',
    READ: 'geography:read',
    READ_ALL: 'geography:read_all',
    WRITE: 'geography:create',
    UPDATE: 'geography:update',
    DELETE: 'geography:delete',
  },

  PAGINATION: {
    DEFAULT_PAGE_SIZE: 10,
    MAX_PAGE_SIZE: 100,
    SEARCH_TAKE: 10,
  },

  UI: {
    ITEMS_PER_PAGE: 10,
    LABELS: {
      CLEAN_BUTTON: 'Limpiar',
      FORM: {
        FIELDS: {
          NAME: 'Nombre',
          CODE: 'Código',
        },
        PLACEHOLDERS: {
          NAME: 'Ej: Zulia',
          CODE: 'Ej: ZUL',
        },
        DELETE_DIALOG: {
          TITLE: '¿Estás seguro?',
          DESCRIPTION: 'Esta acción eliminará el estado. No se puede deshacer.',
          CANCEL: 'Cancelar',
          SUBMIT: 'Eliminar',
        },
        SUBMIT: 'Crear Estado',
        UPDATE: 'Actualizar Estado',
        SAVING: 'Guardando...',
      },
      TABLE: {
        NAME: 'Nombre',
        CODE: 'Código',
        ACTIONS: 'Acciones',
        EMPTY: 'No hay estados registrados.',
        EMPTY_SEARCH: 'No se encontraron estados con los criterios de búsqueda.',
      },
      TOOLBAR: {
        SEARCH_PLACEHOLDER: 'Buscar estados...',
        NEW_BUTTON: 'Nuevo Estado',
        SEARCH_LABEL: 'Búsqueda de Estados',
        DIVIDER_SEARCH: 'Buscar por Nombre o Código',
        DIVIDER_ACTIONS: 'Gestión de Estados',
      },
      DESCRIPTION: 'Administra los estados del sistema.',
      MESSAGES: {
        SUCCESS: {
          CREATE: 'Estado creado exitosamente.',
          UPDATE: 'Estado actualizado exitosamente.',
          DELETE: 'Estado eliminado exitosamente.',
        },
        ERROR: {
          LOAD: 'No se pudieron obtener los estados.',
          CREATE: 'Error al crear el estado.',
          UPDATE: 'Error al actualizar el estado.',
          DELETE: 'Error al eliminar el estado.',
        }
      }
    }
  }
};
