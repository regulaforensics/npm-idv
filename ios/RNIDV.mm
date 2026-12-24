#import <React/RCTEventEmitter.h>
#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(RNIDV, RCTEventEmitter)

RCT_EXTERN_METHOD(exec: (NSString*)method
                  newArgs:(NSArray*)newArgs
                  resolve:(RCTPromiseResolveBlock)resolve
                  reject:(RCTPromiseRejectBlock)reject)

@end

// The old architecture uses the declarations above, the new one also needs the protocol generated from NativeIDV.ts.
#ifdef RCT_NEW_ARCH_ENABLED
#import <RNIDVSpec/RNIDVSpec.h>

@interface RNIDV (TurboModule) <NativeIDVSpec>
@end

@implementation RNIDV (TurboModule)

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:(const facebook::react::ObjCTurboModule::InitParams &)params {
    return std::make_shared<facebook::react::NativeIDVSpecJSI>(params);
}

@end
#endif
