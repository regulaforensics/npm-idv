export interface StartWorkflowConfig {
    /**
     * Locale identifier, e.g. `en-GB`.
     *
     * @deprecated Use `PrepareWorkflowConfig.locale` instead.
     */
    locale?: string
    metadata?: Record<string, any>
}
