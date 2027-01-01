// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "YercekimiUstasi",
    platforms: [.iOS(.v16)],
    products: [.library(name: "YercekimiUstasi", targets: ["YercekimiUstasi"])],
    targets: [.target(name: "YercekimiUstasi")]
)
