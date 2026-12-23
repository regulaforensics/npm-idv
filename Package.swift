// swift-tools-version: 5.9

import PackageDescription

// React Native builds plugins through symlinks in <app>/ios/build/generated/autolinking/libs.
let isReactNative = Context.packageDirectory.contains("/autolinking/libs/")

let package = Package(
    name: "idv",
    platforms: [.iOS(.v16)],
    products: [.library(name: "idv", targets: ["idv"])],
    dependencies: [
        .package(url: "https://github.com/regulaforensics/IDVSDK-Swift-Package", exact: "4.0.2262-nightly"),
        // Cordova and Capacitor rewrite the cordova-ios dependency, keep it on one line.
        isReactNative
            ? .package(name: "ReactNative", path: "../../../../xcframeworks")
            : .package(url: "https://github.com/apache/cordova-ios.git", branch: "master")
    ],
    targets: [
        .target(
            name: "idv",
            dependencies: [
                .product(name: "IDVSDK", package: "IDVSDK-Swift-Package"),
                isReactNative ? "idv-objc" : .product(name: "Cordova", package: "cordova-ios")
            ],
            path: "ios",
            exclude: ["RNIDV.m", isReactNative ? "CDVIDV.swift" : "RNIDV.swift"]
        )
    ]
)

// Swift and Objective-C can't be in one target.
if isReactNative {
    package.targets.append(.target(
        name: "idv-objc",
        dependencies: [.product(name: "ReactHeaders", package: "ReactNative")],
        path: "ios",
        sources: ["RNIDV.m"],
        publicHeadersPath: "."
    ))
}
