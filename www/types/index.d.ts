import { TokenConnectionConfig } from './config/token_connection_config'
import { CredentialsConnectionConfig } from './config/credentials_connection_config'
import { ApiKeyConnectionConfig } from './config/api_key_connection_config'
import { PrepareWorkflowConfig } from './config/prepare_workflow_config'
import { StartWorkflowConfig } from './config/start_workflow_config'
import { StartSessionConfig } from './config/start_session_config'
import { SendDataConfig } from './config/send_data_config'
import { LoginConfig } from './config/login_config'
import { Workflow } from './model/workflow'
import { WorkflowResult } from './model/workflow_result'
import { WorkflowStep } from './model/workflow_step'
export {
    TokenConnectionConfig,
    CredentialsConnectionConfig,
    ApiKeyConnectionConfig,
    PrepareWorkflowConfig,
    StartWorkflowConfig,
    StartSessionConfig,
    SendDataConfig,
    LoginConfig,
    Workflow,
    WorkflowResult,
    WorkflowStep,
}

/** Entry point of the Regula IDV. */
export class IDV {
    /**
     * The only instance of singleton class {@link IDV}.
     */
    static get instance(): IDV
    private constructor()

    setListener(options?: IDVListenerOptions): void

    set sessionRestoreMode(value: SessionRestoreMode)

    /**
     * Sets up the log level of the console output.
     * To receive logs without printing them, use `didReceiveLogEvent` of {@link setListener}.
     *
     * Default: empty set.
     */
    set logLevel(value: Set<IdvLogLevel>)

    getCurrentSessionId(): Promise<string | null>

    initialize(): Promise<[boolean, string | null]>

    deinitialize(): Promise<[boolean, string | null]>

    configureWithToken(config: TokenConnectionConfig): Promise<[string[] | null, string | null]>

    configureWithCredentials(config: CredentialsConnectionConfig): Promise<[boolean, string | null]>

    configureWithApiKey(config: ApiKeyConnectionConfig): Promise<[boolean, string | null]>

    prepareWorkflow(config: PrepareWorkflowConfig): Promise<[Workflow | null, string | null]>

    startWorkflow(config?: StartWorkflowConfig): Promise<[WorkflowResult | null, string | null]>

    /**
     * Returns `true` while the workflow launched by {@link startWorkflow} is not completed.
     */
    isWorkflowInProgress(): Promise<boolean>

    /**
     * Brings the running workflow back without restarting it.
     * Use it when the app is reopened (e.g. by a deep link from an external app) during the workflow.
     *
     * Returns `false` if there is no workflow in progress.
     */
    resumeWorkflow(): Promise<boolean>

    getWorkflows(): Promise<[Workflow[] | null, string | null]>

    startSession(config: StartSessionConfig): Promise<[string | null, string | null]>

    sendData(config: SendDataConfig): Promise<[boolean, string | null]>

    startLogin(config: LoginConfig): Promise<[string | null, string | null]>
}

/** Describes rules how IDV restores the latest unfinished session. */
export enum SessionRestoreMode {
    /** IDV tries to restore the latest unfinished session. */
    ENABLED,
    /** IDV always starts a new session. */
    DISABLED,
}

export interface IDVListenerOptions {
    didStartSession?: () => void
    didEndSession?: () => void
    didStartRestoreSession?: () => void
    didContinueRemoteSession?: () => void
    /** Invoked for each log entry. */
    didReceiveLogEvent?: IdvLogEventCompletion
}

export type IdvLogEventCompletion = (level: IdvLogLevel, message: string) => void;

export enum IdvLogLevel {
    DEBUG,
    INFO,
    WARNING,
    ERROR,
}
