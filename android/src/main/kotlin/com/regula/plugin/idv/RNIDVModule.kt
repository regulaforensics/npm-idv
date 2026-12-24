@file:Suppress("unused", "UNUSED_PARAMETER")

package com.regula.plugin.idv

import android.app.Activity
import android.content.Context
import android.util.Log
import com.facebook.react.BaseReactPackage
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContext
import com.facebook.react.bridge.ReadableArray
import com.facebook.react.module.model.ReactModuleInfo
import com.facebook.react.module.model.ReactModuleInfoProvider
import com.facebook.react.modules.core.DeviceEventManagerModule

var listenerCount = 0

// Args pass null arguments as nulls, null elements in arrays as nulls,
// but in maps keys with null values are removed.
lateinit var args: List<Any?>
lateinit var binding: ReactContext
val context: Context
    get() = binding.applicationContext
val activity: Activity
    get() = binding.currentActivity!!

fun sendEvent(event: String, data: Any? = "") {
    if (listenerCount <= 0) return
    binding.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java).emit(event, data.toSendable())
}

@Suppress("UNCHECKED_CAST")
fun <T> argsNullable(index: Int): T? = when (val value = args[index]) {
    is Map<*, *> -> value.toJson()
    is List<*> -> value.toJson()
    is Double -> if (value % 1 == 0.0) value.toInt() else value
    else -> value
} as T?

class RNIDVPackage : BaseReactPackage() {
    override fun getModule(name: String, reactContext: ReactApplicationContext) =
        if (name == NativeIDVSpec.NAME) RNIDVModule(reactContext) else null

    override fun getReactModuleInfoProvider() = ReactModuleInfoProvider {
        val name = NativeIDVSpec.NAME
        mapOf(name to ReactModuleInfo(name, name, false, false, false, true))
    }
}

class RNIDVModule(reactContext: ReactApplicationContext) : NativeIDVSpec(reactContext) {
    init {
        binding = reactContext
    }

    override fun addListener(eventName: String) {
        listenerCount += 1
    }

    override fun removeListeners(count: Double) {
        listenerCount -= count.toInt()
    }

    override fun exec(method: String, arguments: ReadableArray, promise: Promise) {
        args = arguments.toArrayList()
        try {
            methodCall(method) { data -> promise.resolve(data.toSendable()) }
        } catch (error: Throwable) {
            Log.e("REGULA", "Caught an exception in \"$method\" function:", error)
            promise.reject(Throwable("Unexpected error, check logs for details"))
        }
    }
}
