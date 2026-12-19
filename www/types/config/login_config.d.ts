export interface LoginConfig {
    applicationId: string
    baseUrl: string
    /** Locale identifier, e.g. `en-GB`. */
    locale?: string
    metadata?: Record<string, any>
    httpTimeoutMs?: number
}
