import type { RoadmapTopic } from '../../types/roadmap';

export const PHASE_10_TOPICS: RoadmapTopic[] = [
  {
    id: 'code-quality-linting',
    phaseId: 'quality-testing',
    title: 'Chất lượng Code & Linting: SwiftLint, SwiftFormat & Tailor',
    englishTitle: 'Code Quality Tools (SwiftLint, SwiftFormat, Tailor)',
    roadmapNodes: ['Code Quality Tools', 'Linting', 'SwiftLint', 'Tailor', 'SwiftFormat'],
    track: 'production',
    level: 'beginner',
    estimatedMinutes: 20,
    summary:
      'Để codebase nhiều người không biến thành "mỗi người một kiểu", các team iOS kết hợp SwiftLint (bắt lỗi logic/style nguy hiểm như force_unwrap) và SwiftFormat (tự động format code sạch đẹp).',
    keyPoints: [
      'SwiftLint: Kiểm tra quy tắc viết code dựa trên cấu hình `.swiftlint.yml`. Có thể gắn vào Build Phase hoặc SPM Build Tool Plugin để cảnh báo ngay trong Xcode.',
      'Các rule SwiftLint cực kỳ hữu ích thực tế: `force_unwrapping`, `force_cast`, `implicitly_unwrapped_optional`, `cyclomatic_complexity`, `closure_body_length`.',
      'SwiftFormat (Nick Lockwood): Tự động căn lề, sắp xếp import, sửa trailing closure sạch sẽ trước khi commit hoặc chạy trong CI.',
      'Tailor: Công cụ static analysis đời đầu cho Swift (hiện cộng đồng chủ yếu dùng SwiftLint + SwiftFormat + Periphery để tìm dead code).',
    ],
    flutterBridge: {
      equivalent: '`dart analyze` (`analysis_options.yaml`) & `dart format`',
      keyDifferences: [
        '`dart analyze` + `flutter_lints` ↔ `SwiftLint` (`.swiftlint.yml`).',
        '`dart format` ↔ `SwiftFormat` (`.swiftformat`). (Từ Swift 5.9+, Apple cũng có `swift-format` chính thức của swiftlang).',
      ],
      gotchaFromFlutter:
        'Đừng gắn `swiftformat` tự động sửa file trong Xcode Build Phase Run Script mà không kiểm tra — việc sửa file đang build giữa chừng khiến Xcode báo lỗi build lại vô tận hoặc mất undo history!',
    },
    examples: [
      {
        title: 'File .swiftlint.yml thực chiến cho team (chặn force unwrap & ép clean code)',
        context: 'Cấu hình SwiftLint cân bằng giữa độ chặt chẽ và sự thoải mái khi code',
        language: 'yaml',
        goodCode: `disabled_rules:
  - trailing_whitespace
  - todo

opt_in_rules:
  - force_unwrapping
  - empty_count
  - sorted_imports
  - weak_delegate

excluded:
  - Pods
  - DerivedData
  - .build

line_length:
  warning: 120
  error: 150

function_body_length:
  warning: 50
  error: 80`,
        explanation: [
          'opt_in_rules `force_unwrapping` và `weak_delegate` giúp ngăn bug crash và memory leak ngay lúc gõ code.',
          'Luôn exclude Pods/DerivedData/.build để SwiftLint chạy cực nhanh.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Build Xcode bị chậm rõ rệt hoặc sandbox error khi chạy SwiftLint Run Script',
        symptom: 'Từ Xcode 15+, Build Phase script gọi `/opt/homebrew/bin/swiftlint` báo lỗi `Sandbox: swiftlint deny file-read-data`.',
        rootCause: 'Xcode 15+ bật mặc định `ENABLE_USER_SCRIPT_SANDBOXING = YES`.',
        solution: 'Dùng SwiftLint dạng Swift Package Build Tool Plugin (khuyến nghị), hoặc khai báo rõ input/output file paths, hoặc tắt User Script Sandboxing nếu dùng CLI Homebrew.',
        discussionNote: 'Đây là lỗi top đầu mọi người gặp khi nâng cấp lên Xcode 15/16.',
      },
    ],
    bugHunt: {
      prompt: 'Team bật rule `empty_count` trong SwiftLint. Dòng code nào dưới đây sẽ bị SwiftLint cảnh báo và nên sửa thành gì?',
      buggyCode: `if items.count == 0 {
    showEmptyState()
}`,
      options: [
        {
          id: 'a',
          label: 'Dùng `if items.isEmpty` thay vì `items.count == 0` (vì .isEmpty có độ phức tạp O(1) cho cả String và Collection)',
          isCorrect: true,
          explanation: 'Chính xác! Trong Swift, đếm `.count` trên String là O(n), còn `.isEmpty` luôn là O(1) và rõ nghĩa hơn.',
        },
        {
          id: 'b',
          label: 'Đổi thành `items.count < 1`',
          isCorrect: false,
          explanation: 'Sai. Vẫn gọi `.count` không cần thiết.',
        },
        {
          id: 'c',
          label: 'Đổi thành `items == []`',
          isCorrect: false,
          explanation: 'Không tối ưu bằng `.isEmpty`.',
        },
      ],
    },
    xcodeLab: {
      title: 'Cài đặt SwiftLint & bắt lỗi thực tế trong Xcode',
      goal: 'Tích hợp linting tự động vào workflow phát triển iOS.',
      steps: [
        'Cài SwiftLint (`brew install swiftlint`) hoặc thêm package plugin vào project.',
        'Tạo file `.swiftlint.yml` ở thư mục gốc có bật `force_unwrapping` và `weak_delegate`.',
        'Thử viết 1 dòng dùng `!` và chạy `swiftlint` trong Terminal để quan sát cảnh báo chính xác tới từng dòng.',
      ],
      acceptanceCriteria: [
        'Chạy `swiftlint` trả về exit code 0 sau khi sửa sạch cảnh báo.',
      ],
      hint: 'Dùng `swiftlint --strict` trên CI/CD để biến mọi warning thành lỗi chặn PR.',
    },
    quiz: [
      {
        question: 'Tại sao SwiftLint khuyên dùng `.isEmpty` thay cho `.count == 0`?',
        options: [
          'Vì `.isEmpty` luôn O(1) (đặc biệt với String trong Swift không phải O(1) khi gọi .count)',
          'Vì `.count` không dùng được cho Array',
          'Chỉ là sở thích màu mè',
        ],
        correctIndex: 0,
        explanation: 'String trong Swift lưu Unicode grapheme clusters nên đếm `.count` phải duyệt chuỗi O(n), còn `.isEmpty` chỉ check điểm bắt đầu == kết thúc.',
      },
      {
        question: 'Rule opt-in nào của SwiftLint giúp phát hiện sớm lỗi quên `weak` ở khai báo Delegate?',
        options: ['weak_delegate', 'line_length', 'trailing_comma'],
        correctIndex: 0,
        explanation: 'weak_delegate sẽ cảnh báo khi biến tên `*delegate` được khai báo mà không có từ khóa `weak`.',
      },
    ],
    sources: [
      {
        title: 'SwiftLint — Official GitHub Repository',
        url: 'https://github.com/realm/SwiftLint',
        provider: 'Realm / SwiftLint',
        kind: 'repo',
        note: 'Xem phần Installation (SPM Plugin / Homebrew) và Rule Directory.',
      },
      {
        title: 'SwiftFormat — Official GitHub Repository',
        url: 'https://github.com/nicklockwood/SwiftFormat',
        provider: 'Nick Lockwood',
        kind: 'repo',
        note: 'Xem danh sách các rule format code tự động.',
      },
    ],
  },
  {
    id: 'debugging-instruments',
    phaseId: 'quality-testing',
    title: 'Debug nâng cao & Profiling hiệu năng bằng Instruments',
    englishTitle: 'Debugging Techniques & Profiling Instruments',
    roadmapNodes: ['Debugging', 'Debugging Techniques', 'Xcode Debugger', 'Profiling Instruments'],
    track: 'production',
    level: 'advanced',
    estimatedMinutes: 30,
    summary:
      'Khi app bị giật scroll (drop frame), ăn RAM tăng dần hoặc nóng máy, chỉ nhìn code rất khó đoán. Xcode Gauges, Debug Memory Graph và công cụ Instruments (Time Profiler, Leaks, Allocations) giúp soi chính xác từng mili-giây và từng byte bộ nhớ.',
    keyPoints: [
      'Luôn chạy Profiling (Cmd+I -> Instruments) ở cấu hình **Release** trên **thiết bị iPhone thật**, KHÔNG đo hiệu năng bằng bản Debug trên Simulator!',
      'Time Profiler: Ghi lại call stack CPU theo thời gian — dễ dàng phát hiện hàm nào đang chặn Main Thread gây giật UI.',
      'Leaks & Allocations: Theo dõi RAM tăng bất thường và tìm ra các object bị rò rỉ bộ nhớ (retain cycles).',
      'SwiftUI Instruments (từ Xcode 14+): Đo chính xác View nào đang bị re-evaluate body quá nhiều lần do đặt State sai chỗ.',
    ],
    flutterBridge: {
      equivalent: 'Flutter DevTools (Performance CPU Flame Chart & Memory Heap Snapshot)',
      keyDifferences: [
        'Flutter CPU Flame Chart ↔ Instruments **Time Profiler** (bấm Invert Call Tree + Hide System Libraries để thấy ngay hàm Swift của bạn!).',
        'Flutter Memory Snapshot ↔ Xcode **Debug Memory Graph** + Instruments **Leaks/Allocations**.',
      ],
      gotchaFromFlutter:
        'Nhiều người chạy Simulator thấy mượt nhưng lên iPhone thật giật, hoặc chạy Debug build đo tốc độ thấy chậm rồi vội tối ưu sai chỗ. Swift ở chế độ Debug tắt toàn bộ tối ưu hóa compiler (`-Onone`), nên đo hiệu năng BẮT BUỘC phải dùng Profile (Release mode)!',
    },
    examples: [
      {
        title: 'Tối ưu giải mã ảnh & tránh nghẽn Main Thread (Phát hiện qua Time Profiler)',
        context: 'Hiển thị lưới ảnh lớn trong CollectionView / SwiftUI ScrollView không bị khựng',
        language: 'swift',
        badCode: `// Giải mã ảnh 4000x3000px trực tiếp trên Main Thread khi cuộn -> Rớt khung hình nặng!
imageView.image = UIImage(data: hugeImageData)`,
        goodCode: `import UIKit

// Downsample ảnh theo đúng kích thước hiển thị ngoài Main Thread (kỹ thuật WWDC Image Optimization)
func downsample(imageData: Data, to pointSize: CGSize, scale: CGFloat) -> UIImage? {
    let options = [kCGImageSourceShouldCache: false] as CFDictionary
    guard let source = CGImageSourceCreateWithData(imageData as CFData, options) else { return nil }
    let maxDimensionInPixels = max(pointSize.width, pointSize.height) * scale
    let downsampleOptions = [
        kCGImageSourceCreateThumbnailFromImageAlways: true,
        kCGImageSourceShouldCacheImmediately: true,
        kCGImageSourceCreateThumbnailWithTransform: true,
        kCGImageSourceThumbnailMaxPixelSize: maxDimensionInPixels
    ] as CFDictionary
    guard let cgImage = CGImageSourceCreateThumbnailAtIndex(source, 0, downsampleOptions) else { return nil }
    return UIImage(cgImage: cgImage)
}`,
        explanation: [
          'UIImage(data:) giải nén toàn bộ bitmap ảnh gốc vào RAM (một ảnh 12MP tốn ~48MB RAM!).',
          'CGImageSourceCreateThumbnailAtIndex tạo bitmap đúng kích thước ô hiển thị, giảm RAM tiêu thụ tới 80–90% và giữ cuộn 120fps.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Cập nhật DateFormatter() bên trong vòng lặp hoặc cellForRowAt',
        symptom: 'Time Profiler báo chiếm tới 40% CPU Main Thread khi cuộn danh sách giao dịch.',
        rootCause: 'Khởi tạo `DateFormatter()` cực kỳ tốn tài nguyên hệ thống (nạp locale/calendar data).',
        solution: 'Tạo một instance `DateFormatter` dùng chung (static let) hoặc dùng `Date.FormatStyle` mới của Swift (được tối ưu cache sẵn và an toàn đa luồng).',
        discussionNote: 'DateFormatter tạo trong cellForRowAt là lỗi hiệu năng kinh điển thường xuyên bị soi thấy ngay trên Time Profiler.',
      },
    ],
    bugHunt: {
      prompt: 'Bạn mở Instruments -> Time Profiler trên Simulator ở chế độ Debug để đo tốc độ thuật toán sắp xếp và thấy chậm, nhưng thấy toàn hàm lạ của Apple SDK. Cần làm gì để thấy ngay nút thắt cổ chai của code bạn?',
      buggyCode: `// Đang chạy Debug trên Simulator và để mặc định Call Tree trong Time Profiler`,
      options: [
        {
          id: 'a',
          label: 'Bật tùy chọn "Hide System Libraries" và "Invert Call Tree" ở đáy Time Profiler, đồng thời đo bản Release trên thiết bị thật',
          isCorrect: true,
          explanation: 'Chính xác! Hide System Libraries ẩn các hàm tầng thấp và Invert Call Tree đưa hàm tiêu tốn CPU trực tiếp lên trên cùng.',
        },
        {
          id: 'b',
          label: 'Chuyển sang dùng Core Graphics',
          isCorrect: false,
          explanation: 'Sai.',
        },
        {
          id: 'c',
          label: 'Xóa Xcode DerivedData rồi chạy lại chế độ Debug',
          isCorrect: false,
          explanation: 'Không liên quan tới cách đọc biểu đồ Call Tree và chế độ tối ưu hóa Release.',
        },
      ],
    },
    xcodeLab: {
      title: 'Dùng Instruments Time Profiler & SwiftUI View Body Tracker',
      goal: 'Biết cách record và đọc call tree bằng Xcode Instruments.',
      steps: [
        'Trong Xcode, bấm `Cmd + I` (Product -> Profile) để build Release và mở Instruments.',
        'Chọn template **Time Profiler** (hoặc **SwiftUI** nếu app dùng SwiftUI).',
        'Bấm Record, thao tác cuộn/bấm trong app khoảng 10 giây rồi Stop.',
        'Ở bảng dưới, bật Call Tree -> tick `Hide System Libraries` và `Separate by Thread` để kiểm tra Main Thread có bị nghẽn không.',
      ],
      acceptanceCriteria: [
        'Đọc được tên hàm Swift của chính bạn chiếm nhiều % thời gian nhất trong Main Thread.',
      ],
      hint: 'Giữ phím Option (Alt) khi bấm vào một node trong Call Tree để mở rộng toàn bộ nhánh con nóng nhất.',
    },
    quiz: [
      {
        question: 'Tại sao KHÔNG nên dùng chế độ Debug trên Simulator để kết luận hiệu năng CPU/RAM của app iOS?',
        options: [
          'Simulator dùng CPU Mac (nhanh hơn nhiều iPhone ở một số tác vụ, khác GPU) và chế độ Debug tắt tối ưu hóa biên dịch Swift',
          'Simulator không chạy được Swift',
          'Chế độ Debug khóa tốc độ ở 10fps',
        ],
        correctIndex: 0,
        explanation: 'Phải đo hiệu năng ở bản Release (Cmd+I) trên thiết bị iPhone thật để phản ánh đúng trải nghiệm người dùng.',
      },
      {
        question: 'Công cụ nào trong Xcode giúp xem cây tham chiếu giữa các object đang còn trong RAM để tìm Retain Cycle?',
        options: ['Debug Memory Graph', 'Asset Catalog', 'Interface Builder'],
        correctIndex: 0,
        explanation: 'Debug Memory Graph vẽ sơ đồ các object đang sống và đánh dấu chấm than tím ở các leak/retain cycle nghi ngờ.',
      },
    ],
    sources: [
      {
        title: 'Improving Your App’s Performance — Apple Developer Documentation',
        url: 'https://developer.apple.com/documentation/xcode/improving-your-app-s-performance',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Tổng hợp các kỹ thuật dùng Instruments (Time Profiler, Allocations, Hang Detection).',
      },
      {
        title: 'Instruments & SwiftUI Performance — Apple Videos (WWDC)',
        url: 'https://developer.apple.com/videos/',
        provider: 'Apple WWDC',
        kind: 'wwdc',
        note: 'Tìm session "Demystify SwiftUI performance" (WWDC23) và "Analyze hangs with Instruments".',
      },
    ],
  },
  {
    id: 'unit-ui-testing',
    phaseId: 'quality-testing',
    title: 'Testing trên iOS: XCTest, Swift Testing, XCUITest & Test Plan',
    englishTitle: 'Unit & UI Testing (XCTest, XCUITest, Test Plan & Coverage)',
    roadmapNodes: ['Testing', 'Unit & UI Testing', 'XCTest', 'XCUITest', 'Test Plan & Coverage'],
    track: 'production',
    level: 'intermediate',
    estimatedMinutes: 30,
    summary:
      'Testing giúp bạn tự tin refactor mà không làm gãy tính năng cũ. Ngoài XCTest và XCUITest truyền thống, từ Xcode 16 Apple giới thiệu framework Swift Testing (@Test, #expect) cực kỳ hiện đại và súc tích.',
    keyPoints: [
      'XCTest (Unit Test): Test ViewModel, UseCase, Parser theo mô hình Arrange–Act–Assert (AAA) với `XCTAssertEqual`, `XCTAssertThrowsError`.',
      'Swift Testing (mới từ Xcode 16): Dùng macro `@Test`, `#expect(...)`, `#require(...)` — hỗ trợ chạy song song mặc định, parameterized tests (`arguments:`) cực gọn.',
      'XCUITest (UI Automation Test): Chạy app trong process riêng, thao tác bấm nút/nhập liệu qua `XCUIApplication` và `accessibilityIdentifier`.',
      'Xcode Test Plan (`.xctestplan`): Cấu hình bật Code Coverage, lặp test nhiều lần để phát hiện Flaky Test, và chạy test với nhiều ngôn ngữ/vùng khác nhau.',
    ],
    flutterBridge: {
      equivalent: '`flutter_test` (unit/widget test) & `integration_test`',
      keyDifferences: [
        '`test()` + `expect()` trong Flutter ↔ `@Test` + `#expect()` trong Swift Testing (hoặc `XCTestCase` + `XCTAssertEqual`).',
        'Flutter `find.byKey(Key(...))` ↔ XCUITest `app.buttons["login_submit_button"]` dựa trên `accessibilityIdentifier`.',
      ],
      gotchaFromFlutter:
        'Trong Unit Test iOS, nhiều bạn quên rằng nếu App Host đang chạy thật, `AppDelegate` và màn hình Home cũng khởi chạy cùng lúc làm chậm Unit Test! Hãy tách logic vào Swift Package hoặc kiểm tra `ProcessInfo` để test chạy siêu nhanh.',
    },
    examples: [
      {
        title: 'Unit Test ViewModel với Mock Protocol (So sánh XCTest & Swift Testing)',
        context: 'Kiểm tra luồng tải dữ liệu thành công và thất bại không cần mạng thật',
        language: 'swift',
        goodCode: `import Testing
@testable import MyApp

struct MockService: ArticleServiceProtocol {
    var stubResult: Result<[String], Error>
    func fetchArticles() async throws -> [String] {
        try stubResult.get()
    }
}

@MainActor
struct ArticlesViewModelTests {
    @Test("Tải bài viết thành công cập nhật mảng articles")
    func loadSuccess() async {
        let vm = ArticlesViewModel(service: MockService(stubResult: .success(["Swift 6", "SwiftUI"])))
        await vm.load()
        #expect(vm.articles == ["Swift 6", "SwiftUI"])
        #expect(vm.errorMessage == nil)
    }

    @Test("Lỗi mạng hiển thị thông báo lỗi thân thiện")
    func loadFailure() async {
        let vm = ArticlesViewModel(service: MockService(stubResult: .failure(URLError(.notConnectedToInternet))))
        await vm.load()
        #expect(vm.articles.isEmpty)
        #expect(vm.errorMessage != nil)
    }
}`,
        explanation: [
          'Cú pháp @Test và #expect của Swift Testing gọn và đọc tự nhiên hơn XCTAssert* rất nhiều.',
          'MockService giúp test chạy dưới 5 mili-giây và 100% ổn định trên CI.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'XCUITest bị Flaky (lúc pass lúc fail ngẫu nhiên trên CI)',
        symptom: 'Chạy trên máy cá nhân pass nhưng đẩy lên GitHub Actions báo không tìm thấy nút hoặc fail ngẫu nhiên.',
        rootCause: 'Dùng `sleep(2)` cứng để chờ animation/API, hoặc tìm element bằng chữ hiển thị (thay đổi theo ngôn ngữ).',
        solution: 'Luôn dùng `waitForExistence(timeout: 5)` thay cho `sleep()`, gắn `accessibilityIdentifier` cố định, và tắt animation hệ thống (`UIView.setAnimationsEnabled(false)`) khi chạy UI test.',
        discussionNote: 'Tỷ lệ Unit Test : UI Test thực tế nên theo kim tự tháp (70–80% Unit Test nhanh, chỉ giữ 10–15% XCUITest cho các luồng quan trọng như Login/Checkout).',
      },
    ],
    bugHunt: {
      prompt: 'Bài XCUITest dưới đây thường xuyên fail trên máy CI chạy chậm hơn máy local. Cách sửa chuẩn nhất là gì?',
      buggyCode: `func testLoginFlow() {
    let app = XCUIApplication()
    app.launch()
    app.buttons["Đăng nhập"].tap()
    sleep(1) // Chờ API xong...
    XCTAssertTrue(app.staticTexts["Trang chủ"].exists)
}`,
      options: [
        {
          id: 'a',
          label: 'Thay sleep(1) bằng waitForExistence(timeout: 5), dùng accessibilityIdentifier thay cho chữ tiếng Việt, và mock API trong UI Test',
          isCorrect: true,
          explanation: 'Chính xác! waitForExistence trả về ngay khi element xuất hiện (không lãng phí thời gian) và chịu được độ trễ biến thiên của CI.',
        },
        {
          id: 'b',
          label: 'Tăng sleep(1) lên sleep(15)',
          isCorrect: false,
          explanation: 'Làm bộ test chậm khủng khiếp và vẫn dễ fail nếu server thật gặp sự cố.',
        },
        {
          id: 'c',
          label: 'Chuyển sang dùng #expect',
          isCorrect: false,
          explanation: '#expect không thay thế cho việc chờ phần tử UI xuất hiện trong XCUITest (hiện XCUITest vẫn dùng XCTest).',
        },
      ],
    },
    xcodeLab: {
      title: 'Viết bộ Unit Test + Bật Code Coverage bằng Xcode Test Plan',
      goal: 'Đạt tối thiểu 80% coverage cho tầng ViewModel & Parser.',
      steps: [
        'Tạo Unit Testing Bundle target trong Xcode (hoặc dùng target Tests có sẵn).',
        'Viết ít nhất 3 test case bằng Swift Testing (`@Test`, `#expect`) hoặc `XCTestCase` cho ViewModel và Codable model.',
        'Mở Edit Scheme -> Test -> Options -> bật **Code Coverage**, chạy `Cmd + U` và xem báo cáo % phủ code trong Report Navigator (`Cmd + 9`).',
      ],
      acceptanceCriteria: [
        'Toàn bộ test chạy pass xanh khi nhấn Cmd + U.',
        'Xem được thanh phần trăm coverage từng file trong Report Navigator.',
      ],
      hint: 'Nhớ thêm `@testable import TenAppCuaBan` ở đầu file test để truy cập các struct/class `internal`.',
    },
    quiz: [
      {
        question: 'Trong XCUITest, nên dùng hàm nào để chờ một nút xuất hiện trên màn hình một cách ổn định?',
        options: ['sleep(3)', 'element.waitForExistence(timeout: 5)', 'Thread.sleep(forTimeInterval: 3)'],
        correctIndex: 1,
        explanation: 'waitForExistence thăm dò và trả về true ngay khi element xuất hiện trong khoảng timeout.',
      },
      {
        question: 'Từ khóa nào cho phép Unit Test Target truy cập được các kiểu dữ liệu `internal` của App Target?',
        options: ['@testable import MyApp', 'public import MyApp', '@objc import MyApp'],
        correctIndex: 0,
        explanation: '@testable import mở khóa quyền đọc internal (nhưng vẫn giữ private/fileprivate ẩn).',
      },
    ],
    sources: [
      {
        title: 'Swift Testing — Apple Developer Documentation',
        url: 'https://developer.apple.com/documentation/testing',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Tài liệu chính thức cho @Test, #expect, #require và Traits.',
      },
      {
        title: 'XCTest — Apple Developer Documentation',
        url: 'https://developer.apple.com/documentation/xctest',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Tài liệu gốc cho Unit Test truyền thống và XCUITest.',
      },
    ],
  },
];
