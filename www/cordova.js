/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/config/api_key_connection_config.js"
/*!*************************************************!*\
  !*** ./src/config/api_key_connection_config.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ApiKeyConnectionConfig: () => (/* binding */ ApiKeyConnectionConfig)
/* harmony export */ });
class ApiKeyConnectionConfig {
    baseUrl
    apiKey
    ttl
    httpTimeoutMs

    constructor(params) {
        this.baseUrl = params?.baseUrl
        this.apiKey = params?.apiKey
        this.ttl = params?.ttl
        this.httpTimeoutMs = params?.httpTimeoutMs
    }

    static fromJson(jsonObject) {
        if (jsonObject == null) return null
        const result = new ApiKeyConnectionConfig()
        result.baseUrl = jsonObject["baseUrl"]
        result.apiKey = jsonObject["apiKey"]
        result.ttl = jsonObject["ttl"]
        result.httpTimeoutMs = jsonObject["httpTimeoutMs"]
        return result
    }

    toJson() {
        return {
            "baseUrl": this.baseUrl,
            "apiKey": this.apiKey,
            "ttl": this.ttl,
            "httpTimeoutMs": this.httpTimeoutMs,
        }
    }
}


/***/ },

/***/ "./src/config/credentials_connection_config.js"
/*!*****************************************************!*\
  !*** ./src/config/credentials_connection_config.js ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CredentialsConnectionConfig: () => (/* binding */ CredentialsConnectionConfig)
/* harmony export */ });
class CredentialsConnectionConfig {
    baseUrl
    userName
    password
    httpTimeoutMs

    constructor(params) {
        this.baseUrl = params?.baseUrl
        this.userName = params?.userName
        this.password = params?.password
        this.httpTimeoutMs = params?.httpTimeoutMs
    }

    static fromJson(jsonObject) {
        if (jsonObject == null) return null
        const result = new CredentialsConnectionConfig()
        result.baseUrl = jsonObject["baseUrl"]
        result.userName = jsonObject["userName"]
        result.password = jsonObject["password"]
        result.httpTimeoutMs = jsonObject["httpTimeoutMs"]
        return result
    }

    toJson() {
        return {
            "baseUrl": this.baseUrl,
            "userName": this.userName,
            "password": this.password,
            "httpTimeoutMs": this.httpTimeoutMs,
        }
    }
}


/***/ },

/***/ "./src/config/login_config.js"
/*!************************************!*\
  !*** ./src/config/login_config.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoginConfig: () => (/* binding */ LoginConfig)
/* harmony export */ });
class LoginConfig {
    applicationId
    baseUrl
    locale
    metadata
    httpTimeoutMs

    constructor(params) {
        this.applicationId = params?.applicationId
        this.baseUrl = params?.baseUrl
        this.locale = params?.locale
        this.metadata = params?.metadata
        this.httpTimeoutMs = params?.httpTimeoutMs
    }

    static fromJson(jsonObject) {
        if (jsonObject == null) return null
        const result = new LoginConfig()
        result.applicationId = jsonObject["applicationId"]
        result.baseUrl = jsonObject["baseUrl"]
        result.locale = jsonObject["locale"]
        result.metadata = jsonObject["metadata"]
        result.httpTimeoutMs = jsonObject["httpTimeoutMs"]
        return result
    }

    toJson() {
        return {
            "applicationId": this.applicationId,
            "baseUrl": this.baseUrl,
            "locale": this.locale,
            "metadata": this.metadata,
            "httpTimeoutMs": this.httpTimeoutMs,
        }
    }
}


/***/ },

/***/ "./src/config/prepare_workflow_config.js"
/*!***********************************************!*\
  !*** ./src/config/prepare_workflow_config.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PrepareWorkflowConfig: () => (/* binding */ PrepareWorkflowConfig)
/* harmony export */ });
class PrepareWorkflowConfig {
    workflowId
    locale

    constructor(params) {
        this.workflowId = params?.workflowId
        this.locale = params?.locale
    }

    static fromJson(jsonObject) {
        if (jsonObject == null) return null
        const result = new PrepareWorkflowConfig()
        result.workflowId = jsonObject["workflowId"]
        result.locale = jsonObject["locale"]
        return result
    }

    toJson() {
        return {
            "workflowId": this.workflowId,
            "locale": this.locale,
        }
    }
}


/***/ },

/***/ "./src/config/send_data_config.js"
/*!****************************************!*\
  !*** ./src/config/send_data_config.js ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SendDataConfig: () => (/* binding */ SendDataConfig)
/* harmony export */ });
class SendDataConfig {
    sessionId
    step
    data

    constructor(params) {
        this.sessionId = params?.sessionId
        this.step = params?.step
        this.data = params?.data
    }

    static fromJson(jsonObject) {
        if (jsonObject == null) return null
        const result = new SendDataConfig()
        result.sessionId = jsonObject["sessionId"]
        result.step = jsonObject["step"]
        result.data = jsonObject["data"]
        return result
    }

    toJson() {
        return {
            "sessionId": this.sessionId,
            "step": this.step,
            "data": this.data,
        }
    }
}


/***/ },

/***/ "./src/config/start_session_config.js"
/*!********************************************!*\
  !*** ./src/config/start_session_config.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StartSessionConfig: () => (/* binding */ StartSessionConfig)
/* harmony export */ });
class StartSessionConfig {
    workflowId
    metadata

    constructor(params) {
        this.workflowId = params?.workflowId
        this.metadata = params?.metadata
    }

    static fromJson(jsonObject) {
        if (jsonObject == null) return null
        const result = new StartSessionConfig()
        result.workflowId = jsonObject["workflowId"]
        result.metadata = jsonObject["metadata"]
        return result
    }

    toJson() {
        return {
            "workflowId": this.workflowId,
            "metadata": this.metadata,
        }
    }
}


/***/ },

/***/ "./src/config/start_workflow_config.js"
/*!*********************************************!*\
  !*** ./src/config/start_workflow_config.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StartWorkflowConfig: () => (/* binding */ StartWorkflowConfig)
/* harmony export */ });
class StartWorkflowConfig {
    locale
    metadata

    constructor(params) {
        this.locale = params?.locale
        this.metadata = params?.metadata
    }

    static fromJson(jsonObject) {
        if (jsonObject == null) return null
        const result = new StartWorkflowConfig()
        result.locale = jsonObject["locale"]
        result.metadata = jsonObject["metadata"]
        return result
    }

    toJson() {
        return {
            "locale": this.locale,
            "metadata": this.metadata,
        }
    }
}


/***/ },

/***/ "./src/config/token_connection_config.js"
/*!***********************************************!*\
  !*** ./src/config/token_connection_config.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TokenConnectionConfig: () => (/* binding */ TokenConnectionConfig)
/* harmony export */ });
class TokenConnectionConfig {
    url

    constructor(params) {
        this.url = params?.url
    }

    static fromJson(jsonObject) {
        if (jsonObject == null) return null
        const result = new TokenConnectionConfig()
        result.url = jsonObject["url"]
        return result
    }

    toJson() {
        return {
            "url": this.url,
        }
    }
}


/***/ },

/***/ "./src/internal/bridge.js"
/*!********************************!*\
  !*** ./src/internal/bridge.js ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   _setDidContinueRemoteSessionCompletion: () => (/* binding */ _setDidContinueRemoteSessionCompletion),
/* harmony export */   _setDidEndSessionCompletion: () => (/* binding */ _setDidEndSessionCompletion),
/* harmony export */   _setDidReceiveLogEventCompletion: () => (/* binding */ _setDidReceiveLogEventCompletion),
/* harmony export */   _setDidStartRestoreSessionCompletion: () => (/* binding */ _setDidStartRestoreSessionCompletion),
/* harmony export */   _setDidStartSessionCompletion: () => (/* binding */ _setDidStartSessionCompletion),
/* harmony export */   exec: () => (/* binding */ exec),
/* harmony export */   serializeInterface: () => (/* binding */ serializeInterface)
/* harmony export */ });
/* harmony import */ var _cordova__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./cordova */ "./src/internal/cordova.js");


const { RNIDV } = _cordova__WEBPACK_IMPORTED_MODULE_0__.NativeModules
var eventManager = new _cordova__WEBPACK_IMPORTED_MODULE_0__.NativeEventEmitter(RNIDV)

async function exec(name, params) {
    return RNIDV.exec(name, params)
}

function serializeInterface(value, ctor) {
    if (value === undefined) return undefined
    if (value === null) return null
    if (value instanceof ctor) return value.toJson()
    return (new ctor(value)).toJson()
}

function _setEvent(id, completion, fromJson) {
    eventManager.removeAllListeners(id)
    if (completion == null) return
    if (fromJson == null) eventManager.addListener(id, completion)
    else eventManager.addListener(id, data => {
        data = fromJson(data)
        if (data !== null && typeof data[Symbol.iterator] === 'function') completion(...data)
        else completion(data)
    })
}

function _setDidStartSessionCompletion(completion) {
    _setEvent('didStartSessionEvent', completion)
}

function _setDidEndSessionCompletion(completion) {
    _setEvent('didEndSessionEvent', completion)
}

function _setDidStartRestoreSessionCompletion(completion) {
    _setEvent('didStartRestoreSessionEvent', completion)
}

function _setDidContinueRemoteSessionCompletion(completion) {
    _setEvent('didContinueRemoteSessionEvent', completion)
}

function _setDidReceiveLogEventCompletion(completion) {
    _setEvent('didReceiveLogEventEvent', completion, json => {
        var jsonObject = JSON.parse(json)
        var level = jsonObject["level"]
        var message = jsonObject["message"]
        return [level, message]
    })
}


/***/ },

/***/ "./src/internal/cordova.js"
/*!*********************************!*\
  !*** ./src/internal/cordova.js ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NativeEventEmitter: () => (/* binding */ NativeEventEmitter),
/* harmony export */   NativeModules: () => (/* binding */ NativeModules)
/* harmony export */ });
var _exec = (completion, params, errorCallback = null) => cordova.exec(completion, errorCallback, "IDV", "exec", params)

const NativeModules = {
    RNIDV: {
        exec: async (name, params) => new Promise((resolve, reject) => _exec(resolve, [name, ...params], error => reject(new Error(error))))
    }
}

class NativeEventEmitter {
    addListener(id, completion) {
        _exec(completion, ["setEvent", id])
    }

    removeAllListeners(id) {
        _exec(null, ["setEvent", id])
    }
}

/***/ },

/***/ "./src/model/workflow.js"
/*!*******************************!*\
  !*** ./src/model/workflow.js ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Workflow: () => (/* binding */ Workflow)
/* harmony export */ });
class Workflow {
    id
    name
    description
    version
    defaultLocale

    static fromJson(jsonObject) {
        if (jsonObject == null) return null
        const result = new Workflow()
        result.id = jsonObject["id"]
        result.name = jsonObject["name"]
        result.description = jsonObject["description"]
        result.version = jsonObject["version"]
        result.defaultLocale = jsonObject["defaultLocale"]
        return result
    }

    toJson() {
        return {
            "id": this.id,
            "name": this.name,
            "description": this.description,
            "version": this.version,
            "defaultLocale": this.defaultLocale,
        }
    }
}


/***/ },

/***/ "./src/model/workflow_result.js"
/*!**************************************!*\
  !*** ./src/model/workflow_result.js ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorkflowResult: () => (/* binding */ WorkflowResult)
/* harmony export */ });
/* harmony import */ var _workflow_step__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./workflow_step */ "./src/model/workflow_step.js");


class WorkflowResult {
    sessionId
    finalStep

    static fromJson(jsonObject) {
        if (jsonObject == null) return null
        const result = new WorkflowResult()
        result.sessionId = jsonObject["sessionId"]
        result.finalStep = _workflow_step__WEBPACK_IMPORTED_MODULE_0__.WorkflowStep.fromJson(jsonObject["finalStep"])
        return result
    }

    toJson() {
        return {
            "sessionId": this.sessionId,
            "finalStep": this.finalStep?.toJson(),
        }
    }
}


/***/ },

/***/ "./src/model/workflow_step.js"
/*!************************************!*\
  !*** ./src/model/workflow_step.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorkflowStep: () => (/* binding */ WorkflowStep)
/* harmony export */ });
class WorkflowStep {
    id
    name

    static fromJson(jsonObject) {
        if (jsonObject == null) return null
        const result = new WorkflowStep()
        result.id = jsonObject["id"]
        result.name = jsonObject["name"]
        return result
    }

    toJson() {
        return {
            "id": this.id,
            "name": this.name,
        }
    }
}


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ApiKeyConnectionConfig: () => (/* reexport safe */ _config_api_key_connection_config__WEBPACK_IMPORTED_MODULE_3__.ApiKeyConnectionConfig),
/* harmony export */   CredentialsConnectionConfig: () => (/* reexport safe */ _config_credentials_connection_config__WEBPACK_IMPORTED_MODULE_2__.CredentialsConnectionConfig),
/* harmony export */   IDV: () => (/* binding */ IDV),
/* harmony export */   IdvLogLevel: () => (/* binding */ IdvLogLevel),
/* harmony export */   LoginConfig: () => (/* reexport safe */ _config_login_config__WEBPACK_IMPORTED_MODULE_8__.LoginConfig),
/* harmony export */   PrepareWorkflowConfig: () => (/* reexport safe */ _config_prepare_workflow_config__WEBPACK_IMPORTED_MODULE_4__.PrepareWorkflowConfig),
/* harmony export */   SendDataConfig: () => (/* reexport safe */ _config_send_data_config__WEBPACK_IMPORTED_MODULE_7__.SendDataConfig),
/* harmony export */   SessionRestoreMode: () => (/* binding */ SessionRestoreMode),
/* harmony export */   StartSessionConfig: () => (/* reexport safe */ _config_start_session_config__WEBPACK_IMPORTED_MODULE_6__.StartSessionConfig),
/* harmony export */   StartWorkflowConfig: () => (/* reexport safe */ _config_start_workflow_config__WEBPACK_IMPORTED_MODULE_5__.StartWorkflowConfig),
/* harmony export */   TokenConnectionConfig: () => (/* reexport safe */ _config_token_connection_config__WEBPACK_IMPORTED_MODULE_1__.TokenConnectionConfig),
/* harmony export */   Workflow: () => (/* reexport safe */ _model_workflow__WEBPACK_IMPORTED_MODULE_9__.Workflow),
/* harmony export */   WorkflowResult: () => (/* reexport safe */ _model_workflow_result__WEBPACK_IMPORTED_MODULE_10__.WorkflowResult),
/* harmony export */   WorkflowStep: () => (/* reexport safe */ _model_workflow_step__WEBPACK_IMPORTED_MODULE_11__.WorkflowStep)
/* harmony export */ });
/* harmony import */ var _internal_bridge__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./internal/bridge */ "./src/internal/bridge.js");
/* harmony import */ var _config_token_connection_config__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./config/token_connection_config */ "./src/config/token_connection_config.js");
/* harmony import */ var _config_credentials_connection_config__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./config/credentials_connection_config */ "./src/config/credentials_connection_config.js");
/* harmony import */ var _config_api_key_connection_config__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./config/api_key_connection_config */ "./src/config/api_key_connection_config.js");
/* harmony import */ var _config_prepare_workflow_config__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./config/prepare_workflow_config */ "./src/config/prepare_workflow_config.js");
/* harmony import */ var _config_start_workflow_config__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./config/start_workflow_config */ "./src/config/start_workflow_config.js");
/* harmony import */ var _config_start_session_config__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./config/start_session_config */ "./src/config/start_session_config.js");
/* harmony import */ var _config_send_data_config__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./config/send_data_config */ "./src/config/send_data_config.js");
/* harmony import */ var _config_login_config__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./config/login_config */ "./src/config/login_config.js");
/* harmony import */ var _model_workflow__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./model/workflow */ "./src/model/workflow.js");
/* harmony import */ var _model_workflow_result__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./model/workflow_result */ "./src/model/workflow_result.js");
/* harmony import */ var _model_workflow_step__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./model/workflow_step */ "./src/model/workflow_step.js");















class IDV {
    static get instance() { return IDV._instance }
    static _instance = new IDV()

    setListener(options) {
        const value = options ?? {}
        ;(0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__._setDidStartSessionCompletion)(value.didStartSession)
        ;(0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__._setDidEndSessionCompletion)(value.didEndSession)
        ;(0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__._setDidStartRestoreSessionCompletion)(value.didStartRestoreSession)
        ;(0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__._setDidContinueRemoteSessionCompletion)(value.didContinueRemoteSession)
        ;(0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__._setDidReceiveLogEventCompletion)(value.didReceiveLogEvent)
    }

    set sessionRestoreMode(val) {
        (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('setSessionRestoreMode', [val])
    }

    set logLevel(val) {
        (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('setLogLevel', [Array.from(val)])
    }

    async getCurrentSessionId() {
        return await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('getCurrentSessionId', [])
    }

    async initialize() {
        const response = await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('initialize', [])
        return completionFromResponse(response)
    }

    async deinitialize() {
        const response = await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('deinitialize', [])
        return completionFromResponse(response)
    }

    async configureWithToken(config) {
        const response = await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('configureWithToken', [(0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.serializeInterface)(config, _config_token_connection_config__WEBPACK_IMPORTED_MODULE_1__.TokenConnectionConfig)])
        return completionFromResponse(response, success => success?.map(item => String(item)))
    }

    async configureWithCredentials(config) {
        const response = await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('configureWithCredentials', [(0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.serializeInterface)(config, _config_credentials_connection_config__WEBPACK_IMPORTED_MODULE_2__.CredentialsConnectionConfig)])
        return completionFromResponse(response)
    }

    async configureWithApiKey(config) {
        const response = await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('configureWithApiKey', [(0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.serializeInterface)(config, _config_api_key_connection_config__WEBPACK_IMPORTED_MODULE_3__.ApiKeyConnectionConfig)])
        return completionFromResponse(response)
    }

    async prepareWorkflow(config) {
        const response = await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('prepareWorkflow', [(0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.serializeInterface)(config, _config_prepare_workflow_config__WEBPACK_IMPORTED_MODULE_4__.PrepareWorkflowConfig)])
        return completionFromResponse(response, json => _model_workflow__WEBPACK_IMPORTED_MODULE_9__.Workflow.fromJson(json))
    }

    async startWorkflow(config) {
        const response = await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('startWorkflow', [(0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.serializeInterface)(config, _config_start_workflow_config__WEBPACK_IMPORTED_MODULE_5__.StartWorkflowConfig)])
        return completionFromResponse(response, json => _model_workflow_result__WEBPACK_IMPORTED_MODULE_10__.WorkflowResult.fromJson(json))
    }

    async isWorkflowInProgress() {
        return await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('isWorkflowInProgress', [])
    }

    async resumeWorkflow() {
        return await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('resumeWorkflow', [])
    }

    async getWorkflows() {
        const response = await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('getWorkflows', [])
        return completionFromResponse(response, json => {
            const result = []
            if (json != null) for (const item of json) {
                const workflow = _model_workflow__WEBPACK_IMPORTED_MODULE_9__.Workflow.fromJson(item)
                if (workflow != null) result.push(workflow)
            }
            return result
        })
    }

    async startSession(config) {
        const response = await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('startSession', [(0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.serializeInterface)(config, _config_start_session_config__WEBPACK_IMPORTED_MODULE_6__.StartSessionConfig)])
        return completionFromResponse(response)
    }

    async sendData(config) {
        const response = await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('sendData', [(0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.serializeInterface)(config, _config_send_data_config__WEBPACK_IMPORTED_MODULE_7__.SendDataConfig)])
        return completionFromResponse(response)
    }

    async startLogin(config) {
        const response = await (0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.exec)('startLogin', [(0,_internal_bridge__WEBPACK_IMPORTED_MODULE_0__.serializeInterface)(config, _config_login_config__WEBPACK_IMPORTED_MODULE_8__.LoginConfig)])
        return completionFromResponse(response)
    }
}

const SessionRestoreMode = {
    ENABLED: 0,
    DISABLED: 1,
}

const IdvLogLevel = {
    DEBUG: 0,
    INFO: 1,
    WARNING: 2,
    ERROR: 3,
}

function completionFromResponse(response, transform) {
    const jsonObject = JSON.parse(response)
    let success = jsonObject['success']
    const error = jsonObject['error']
    if (transform != null && success != null) success = transform(success)
    return [success, error]
}

})();

const __webpack_export_target__ = exports;
for(var __webpack_i__ in __webpack_exports__) __webpack_export_target__[__webpack_i__] = __webpack_exports__[__webpack_i__];
if(__webpack_exports__.__esModule) Object.defineProperty(__webpack_export_target__, "__esModule", { value: true });
/******/ })()
;