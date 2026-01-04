/**
 * Safely gets data from localStorage with JSON parsing
 */
export function getFromStorage<T>(key: string, defaultValue: T): T {
    if (typeof window === 'undefined') return defaultValue;

    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error(`Error reading from localStorage key "${key}":`, error);
        return defaultValue;
    }
}

/**
 * Safely sets data to localStorage with JSON stringification
 */
export function setToStorage<T>(key: string, value: T): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error(`Error writing to localStorage key "${key}":`, error);
    }
}

/**
 * Removes item from localStorage
 */
export function removeFromStorage(key: string): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.error(`Error removing from localStorage key "${key}":`, error);
    }
}

/**
 * Clears all localStorage
 */
export function clearStorage(): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.clear();
    } catch (error) {
        console.error('Error clearing localStorage:', error);
    }
}

// Storage keys constants
export const STORAGE_KEYS = {
    CLIENTES: 'locadora_clientes',
    VEICULOS: 'locadora_veiculos',
    CONTRATOS: 'locadora_contratos',
    REVISOES: 'locadora_revisoes',
    DEVOLUCOES: 'locadora_devolucoes',
    MULTAS: 'locadora_multas',
    FINANCEIRO: 'locadora_financeiro',
    DESPESAS_FIXAS: 'locadora_despesas_fixas',
    RESERVAS: 'locadora_reservas',
    USUARIOS: 'locadora_usuarios',
    CONFIG: 'locadora_config',
    THEME: 'locadora_theme',
    IDENTITY: 'locadora_identity',
    AUTH_USER: 'locadora_auth_user',
} as const;
