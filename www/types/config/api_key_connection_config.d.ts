export interface ApiKeyConnectionConfig {
    baseUrl: string
    /** Personal API key to authenticate the user. */
    apiKey: string
    /** Lifetime of the authenticity token, in minutes. */
    ttl?: number
    httpTimeoutMs?: number
}
