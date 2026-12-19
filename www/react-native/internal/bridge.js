import { NativeModules, NativeEventEmitter } from 'react-native'

const { RNIDV } = NativeModules
var eventManager = new NativeEventEmitter(RNIDV)

export async function exec(name, params) {
    return RNIDV.exec(name, params)
}

export function serializeInterface(value, ctor) {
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

export function _setDidStartSessionCompletion(completion) {
    _setEvent('didStartSessionEvent', completion)
}

export function _setDidEndSessionCompletion(completion) {
    _setEvent('didEndSessionEvent', completion)
}

export function _setDidStartRestoreSessionCompletion(completion) {
    _setEvent('didStartRestoreSessionEvent', completion)
}

export function _setDidContinueRemoteSessionCompletion(completion) {
    _setEvent('didContinueRemoteSessionEvent', completion)
}

export function _setDidReceiveLogEventCompletion(completion) {
    _setEvent('didReceiveLogEventEvent', completion, json => {
        var jsonObject = JSON.parse(json)
        var level = jsonObject["level"]
        var message = jsonObject["message"]
        return [level, message]
    })
}
