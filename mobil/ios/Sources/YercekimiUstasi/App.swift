import SwiftUI
import UIKit
import WebKit

private let sky = Color(red: 248 / 255, green: 235 / 255, blue: 223 / 255)

@main struct YercekimiUstasiApp: App {
    var body: some Scene {
        WindowGroup {
            ZStack {
                sky.ignoresSafeArea()
                GameView()
            }
        }
    }
}

struct GameView: UIViewRepresentable {
    func makeCoordinator() -> Coordinator { Coordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(context.coordinator, forURLScheme: "oyun")
        config.allowsInlineMediaPlayback = true
        let web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = context.coordinator
        web.uiDelegate = context.coordinator
        web.isOpaque = false
        web.backgroundColor = .clear
        web.scrollView.isScrollEnabled = false
        web.scrollView.bounces = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.load(URLRequest(url: URL(string: "oyun://yerel/index.html")!))
        return web
    }

    func updateUIView(_ web: WKWebView, context: Context) {}
}

/// Oyun dosyaları uygulamanın içindeki www klasöründen "oyun://" adresiyle sunulur.
@MainActor
final class Coordinator: NSObject, WKURLSchemeHandler, WKNavigationDelegate, WKUIDelegate {
    private static let types = [
        "html": "text/html", "js": "text/javascript", "png": "image/png",
        "jpg": "image/jpeg", "woff2": "font/woff2", "txt": "text/plain",
    ]

    func webView(_ webView: WKWebView, start task: any WKURLSchemeTask) {
        guard let url = task.request.url,
              let root = Bundle.main.resourceURL?.appendingPathComponent("www"),
              let data = try? Data(contentsOf: root.appendingPathComponent(url.path))
        else {
            task.didFailWithError(URLError(.fileDoesNotExist))
            return
        }
        let type = Self.types[url.pathExtension] ?? "application/octet-stream"
        let headers = ["Content-Type": "\(type); charset=utf-8", "Content-Length": "\(data.count)"]
        task.didReceive(HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: headers)!)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: any WKURLSchemeTask) {}

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping @MainActor @Sendable (WKNavigationActionPolicy) -> Void) {
        if let url = action.request.url, url.scheme == "https" {
            UIApplication.shared.open(url)
            decisionHandler(.cancel)
        } else {
            decisionHandler(.allow)
        }
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = action.request.url { UIApplication.shared.open(url) }
        return nil
    }

    func webView(_ webView: WKWebView, requestDeviceOrientationAndMotionPermissionFor origin: WKSecurityOrigin,
                 initiatedByFrame frame: WKFrameInfo,
                 decisionHandler: @escaping @MainActor @Sendable (WKPermissionDecision) -> Void) {
        decisionHandler(.grant)
    }
}
