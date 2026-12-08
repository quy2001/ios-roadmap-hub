import type { DiagramId } from '../../types/roadmap';

interface ConceptDiagramProps {
  diagramId: DiagramId;
}

export function ConceptDiagram({ diagramId }: ConceptDiagramProps) {
  switch (diagramId) {
    case 'arc-retain-cycle':
      return (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Minh họa trực quan: Strong Reference Cycle vs [weak self]
          </p>
          <svg viewBox="0 0 680 180" className="w-full h-auto max-h-48" role="img" aria-label="ARC Retain Cycle Diagram">
            <rect x="20" y="30" width="130" height="54" rx="10" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
            <text x="85" y="54" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600">ViewController</text>
            <text x="85" y="72" textAnchor="middle" fill="#fda4af" fontSize="10">RC = 1 (Leak!)</text>

            <rect x="210" y="30" width="120" height="54" rx="10" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
            <text x="270" y="54" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600">Closure</text>
            <text x="270" y="72" textAnchor="middle" fill="#fda4af" fontSize="10">Captures self</text>

            <path d="M150 45 L205 45" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#arrow-red)" />
            <text x="178" y="38" textAnchor="middle" fill="#fda4af" fontSize="10">strong</text>
            <path d="M210 70 L155 70" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#arrow-red)" />
            <text x="178" y="88" textAnchor="middle" fill="#fda4af" fontSize="10">strong</text>

            <rect x="370" y="30" width="130" height="54" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
            <text x="435" y="54" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600">ViewController</text>
            <text x="435" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="10">deinit() OK</text>

            <rect x="550" y="30" width="110" height="54" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
            <text x="605" y="54" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600">Closure</text>
            <text x="605" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="10">[weak self]</text>

            <path d="M500 45 L545 45" stroke="#10b981" strokeWidth="2" />
            <text x="523" y="38" textAnchor="middle" fill="#6ee7b7" fontSize="10">strong</text>
            <path d="M550 70 L505 70" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />
            <text x="525" y="88" textAnchor="middle" fill="#7dd3fc" fontSize="10">weak (nil ok)</text>

            <text x="175" y="135" textAnchor="middle" fill="#fb7185" fontSize="11">Khác Dart GC: ARC không tự phá vòng tham chiếu!</text>
            <text x="515" y="135" textAnchor="middle" fill="#34d399" fontSize="11">Dùng weak / unowned để ngắt vòng giữ bộ nhớ</text>
          </svg>
        </div>
      );

    case 'vc-lifecycle':
      return (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Vòng đời UIViewController (So với State của Flutter StatefulWidget)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-xs">
            {[
              { name: 'viewDidLoad()', sub: '1 lần duy nhất (≈ initState)' },
              { name: 'viewWillAppear()', sub: 'Mỗi lần sắp hiện' },
              { name: 'viewIsAppearing()', sub: 'iOS 13+, có geometry' },
              { name: 'viewDidAppear()', sub: 'Đã hiện, chạy animation' },
              { name: 'viewWillDisappear()', sub: 'Sắp ẩn, lưu nháp' },
              { name: 'deinit', sub: 'Giải phóng (≈ dispose)' },
            ].map((step, i) => (
              <div
                key={step.name}
                className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5"
              >
                <div className="text-[10px] text-sky-500 font-bold mb-0.5">Bước {i + 1}</div>
                <div className="font-mono font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {step.name}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{step.sub}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'swiftui-data-flow':
      return (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Luồng dữ liệu chuẩn trong SwiftUI (iOS 17+ @Observable)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="rounded-xl p-3 bg-white dark:bg-slate-900 border border-sky-500/30">
              <div className="font-mono font-bold text-sky-500">@State</div>
              <div className="text-slate-600 dark:text-slate-300 mt-1">State cục bộ của View (hoặc giữ @Observable VM do View tạo)</div>
            </div>
            <div className="rounded-xl p-3 bg-white dark:bg-slate-900 border border-indigo-500/30">
              <div className="font-mono font-bold text-indigo-400">@Binding</div>
              <div className="text-slate-600 dark:text-slate-300 mt-1">Truyền quyền đọc/ghi 2 chiều xuống View con</div>
            </div>
            <div className="rounded-xl p-3 bg-white dark:bg-slate-900 border border-emerald-500/30">
              <div className="font-mono font-bold text-emerald-400">@Observable</div>
              <div className="text-slate-600 dark:text-slate-300 mt-1">Chỉ re-render View nào thực sự đọc property thay đổi</div>
            </div>
            <div className="rounded-xl p-3 bg-white dark:bg-slate-900 border border-amber-500/30">
              <div className="font-mono font-bold text-amber-400">@Environment</div>
              <div className="text-slate-600 dark:text-slate-300 mt-1">Dependency Injection xuyên suốt cây View (≈ InheritedWidget)</div>
            </div>
          </div>
        </div>
      );

    case 'mvvm-tca-flow':
      return (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            So sánh luồng kiến trúc: MVVM-C vs TCA (The Composable Architecture)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-sky-500 mb-1">MVVM + Coordinator</div>
              <div className="text-slate-600 dark:text-slate-300">
                View → gọi action trên ViewModel → gọi UseCase/Repository → cập nhật State → View tự render; Coordinator tách riêng logic điều hướng.
              </div>
            </div>
            <div className="rounded-xl p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-purple-400 mb-1">TCA (≈ Flutter BLoC + Redux)</div>
              <div className="text-slate-600 dark:text-slate-300">
                View gửi Action → Store chạy Reducer thuần túy biến đổi State + trả Effect bất đồng bộ → Effect trả Action mới → 100% deterministic & dễ test.
              </div>
            </div>
          </div>
        </div>
      );

    case 'async-concurrency-model':
      return (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Swift Structured Concurrency: @MainActor → Cooperative Pool → Actor
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 text-xs">
            <div className="flex-1 rounded-xl p-3 bg-white dark:bg-slate-900 border border-sky-500/30">
              <div className="font-mono font-bold text-sky-500">@MainActor (UI Thread)</div>
              <div className="text-slate-500 dark:text-slate-400 mt-1">Cập nhật UI an toàn, không block khi await</div>
            </div>
            <span className="text-slate-400 text-center font-bold">⇄</span>
            <div className="flex-1 rounded-xl p-3 bg-white dark:bg-slate-900 border border-emerald-500/30">
              <div className="font-mono font-bold text-emerald-400">Task / TaskGroup</div>
              <div className="text-slate-500 dark:text-slate-400 mt-1">Chạy song song thật trên đa nhân, tự hủy theo scope</div>
            </div>
            <span className="text-slate-400 text-center font-bold">⇄</span>
            <div className="flex-1 rounded-xl p-3 bg-white dark:bg-slate-900 border border-purple-500/30">
              <div className="font-mono font-bold text-purple-400">actor (Data Isolation)</div>
              <div className="text-slate-500 dark:text-slate-400 mt-1">Chống Data Race ở compile-time (khác Dart single-thread)</div>
            </div>
          </div>
        </div>
      );

    case 'networking-cache-flow':
      return (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Luồng Networking chuẩn Production trên iOS
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="rounded-xl p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="font-semibold text-sky-500">1. Request Builder</div>
              <div className="text-slate-500 dark:text-slate-400 mt-1">Gắn Bearer Token từ Keychain</div>
            </div>
            <div className="rounded-xl p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="font-semibold text-indigo-400">2. URLSession / Actor</div>
              <div className="text-slate-500 dark:text-slate-400 mt-1">Xếp hàng Refresh Token nếu 401</div>
            </div>
            <div className="rounded-xl p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="font-semibold text-emerald-400">3. Codable Decode</div>
              <div className="text-slate-500 dark:text-slate-400 mt-1">Kiểm tra HTTP status & parse JSON</div>
            </div>
            <div className="rounded-xl p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="font-semibold text-amber-400">4. Local Cache</div>
              <div className="text-slate-500 dark:text-slate-400 mt-1">Lưu Core Data / SQLite cho offline</div>
            </div>
          </div>
        </div>
      );

    case 'ci-cd-release-flow':
      return (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Pipeline CI/CD phát hành ứng dụng iOS
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs text-center">
            {[
              'GitHub PR → SwiftLint',
              'XCTest / XCUITest',
              'Fastlane Match (Cert)',
              'Archive & TestFlight',
              'App Store Review',
            ].map((stage, i) => (
              <div
                key={stage}
                className="rounded-xl p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                <div className="text-[10px] text-emerald-500 font-bold">Stage {i + 1}</div>
                <div className="font-medium text-slate-800 dark:text-slate-200 mt-0.5">{stage}</div>
              </div>
            ))}
          </div>
        </div>
      );
  }
}
