// swift-tools-version: 5.9

import PackageDescription

let reactHeaders: [Target.Dependency] = [
    .product(name: "ReactHeaders", package: "ReactNative"),
    .product(name: "ReactNativeHeaders", package: "ReactNative"),
    .product(name: "ReactNativeDependenciesHeaders", package: "ReactNative"),
    .product(name: "ReactAppHeaders", package: "React-GeneratedCode"),
]

// Both targets use `path: "."`, so SwiftPM would otherwise scan the whole repo (including
// example/ and node_modules/) for resources and fail on duplicate `.lproj` files.
let excluded = ["android", "example", "lib", "node_modules", "plugin", "src"]

let package = Package(
    name: "react-native-orientation-director",
    platforms: [.iOS("15.1")],
    products: [
        .library(
            name: "react-native-orientation-director",
            targets: ["OrientationDirector", "OrientationDirectorObjC"]
        ),
    ],
    dependencies: [
        .package(name: "ReactNative", path: "../../../../xcframeworks"),
        .package(name: "React-GeneratedCode", path: "../../../ios"),
    ],
    targets: [
        .target(
            name: "OrientationDirector",
            path: ".",
            exclude: excluded + ["spm"],
            sources: [
                "ios/SharedOrientationDirectorImpl.swift",
                "ios/implementation",
            ]
        ),
        .target(
            name: "OrientationDirectorObjC",
            dependencies: reactHeaders,
            path: ".",
            exclude: excluded,
            sources: ["ios/OrientationDirector.mm"],
            publicHeadersPath: "spm/include",
            cSettings: [.headerSearchPath("ios")],
            cxxSettings: [
                .headerSearchPath("ios"),
                .define("RCT_NEW_ARCH_ENABLED", to: "1"),
            ]
        ),
    ],
    cxxLanguageStandard: .cxx20
)
