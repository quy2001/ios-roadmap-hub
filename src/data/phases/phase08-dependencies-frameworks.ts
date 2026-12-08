import type { RoadmapTopic } from '../../types/roadmap';

export const PHASE_08_TOPICS: RoadmapTopic[] = [
  {
    id: 'dependency-managers',
    phaseId: 'dependencies-frameworks',
    title: 'Quản lý thư viện: Swift Package Manager, CocoaPods & Carthage',
    englishTitle: 'Dependency Manager (SPM, CocoaPods, Carthage)',
    roadmapNodes: ['Dependency Manager', 'Swift Package Manager', 'CocoaPods', 'Carthage'],
    track: 'production',
    level: 'intermediate',
    estimatedMinutes: 25,
    summary:
      'Swift Package Manager (SPM) tích hợp sẵn trong Xcode là tiêu chuẩn hiện tại. Tuy nhiên người làm iOS (đặc biệt dev Flutter từng sửa Podfile!) vẫn cần hiểu CocoaPods và Carthage để xử lý các SDK legacy.',
    keyPoints: [
      'Swift Package Manager (SPM): Công cụ chính chủ của Apple tích hợp thẳng vào Xcode (`Package.swift`), không cần cài Ruby/Gem, dùng đồng thời để chia module nội bộ cho app lớn.',
      'CocoaPods: Quản lý qua file `Podfile` (Ruby) và sinh ra `.xcworkspace` — bạn BẮT BUỘC phải mở file `.xcworkspace` thay vì `.xcodeproj`!',
      'Carthage: Phân tán (decentralized), build sẵn binary framework mà không sửa cấu trúc project Xcode — hiện ít dùng dần khi đã có SPM + XCFramework.',
      'Lưu ý cho các thư viện nặng như Firebase: dùng SPM hoặc precompiled XCFrameworks giúp CI build nhanh hơn nhiều so với biên dịch mã nguồn từ đầu.',
    ],
    flutterBridge: {
      equivalent: 'pubspec.yaml (`flutter pub get`) & Podfile trong thư mục `ios/`',
      keyDifferences: [
        '`Package.swift` (SPM) tương đương `pubspec.yaml` + `Package.resolved` tương đương `pubspec.lock`.',
        'Flutter iOS thực chất vẫn dùng CocoaPods (đang chuyển dần sang SPM trong các bản Flutter mới). Khi bạn gặp lỗi `pod install` ở Flutter thì nguyên lý giống hệt dự án iOS CocoaPods.',
      ],
      gotchaFromFlutter:
        'Khi dự án dùng CocoaPods mà mở nhầm file `.xcodeproj` thay vì `.xcworkspace`, Xcode sẽ báo lỗi "No such module ..." cho toàn bộ thư viện!',
    },
    tradeoffs: {
      caption: 'So sánh 3 Dependency Managers trên iOS',
      headers: ['Công cụ', 'Ưu điểm', 'Nhược điểm', 'Trạng thái hiện tại'],
      rows: [
        ['Swift Package Manager', 'Tích hợp sẵn Xcode, không cần Ruby, tách local module cực tốt', 'Một số SDK đóng cũ chưa hỗ trợ hoặc build từ source hơi lâu', 'Khuyến nghị mặc định'],
        ['CocoaPods', 'Hệ sinh thái cũ cực lớn, tích hợp tốt với Flutter/RN', 'Phụ thuộc Ruby, sửa Xcode project thành .xcworkspace', 'Dùng cho dự án cũ / Flutter'],
        ['Carthage', 'Không đụng vào .xcodeproj', 'Cấu hình tay rườm rà trên Apple Silicon', 'Hạn chế dùng mới'],
      ],
    },
    examples: [
      {
        title: 'Khai báo Local Feature Module trong Package.swift (SPM)',
        context: 'Tách tính năng Networking hoặc Auth thành module độc lập dễ test',
        language: 'swift',
        goodCode: `// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "CoreKit",
    platforms: [.iOS(.v16)],
    products: [
        .library(name: "CoreNetworking", targets: ["CoreNetworking"])
    ],
    dependencies: [
        .package(url: "https://github.com/Alamofire/Alamofire.git", from: "5.9.0")
    ],
    targets: [
        .target(
            name: "CoreNetworking",
            dependencies: ["Alamofire"]
        ),
        .testTarget(
            name: "CoreNetworkingTests",
            dependencies: ["CoreNetworking"]
        )
    ]
)`,
        explanation: [
          'Tách feature thành Local Swift Package giúp tăng tốc độ incremental build và ép ranh giới phụ thuộc rõ ràng.',
          'Package.resolved nên được commit lên Git để mọi thành viên và CI dùng đúng cùng một phiên bản thư viện.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Xung đột phiên bản Package hoặc lỗi cache SPM trên Xcode',
        symptom: 'Thêm package mới hoặc pull branch đồng đội xong Xcode báo lỗi "Package resolution failed" hoặc treo ở Fetching.',
        rootCause: 'Cache `.swiftpm` hoặc `DerivedData` cũ lệch với `Package.resolved`.',
        solution: 'Trong Xcode: File -> Packages -> Reset Package Caches, hoặc Resolve Package Versions. Trên CI dùng cờ `-clonedSourcePackagesDirPath` để cache ổn định.',
        discussionNote: 'Lỗi "duplicate symbols" cũng thường xảy ra nếu vô tình link cùng một thư viện qua cả SPM lẫn CocoaPods.',
      },
    ],
    bugHunt: {
      prompt: 'Đồng đội vừa thêm thư viện qua CocoaPods. Bạn pull code về, chạy `pod install` thành công nhưng mở Xcode bấm Cmd+B vẫn báo "No such module SnapKit". Nguyên nhân hay gặp nhất là gì?',
      buggyCode: `open MyApp.xcodeproj # Mở nhầm file này sau khi chạy pod install!`,
      options: [
        {
          id: 'a',
          label: 'Mở nhầm file MyApp.xcodeproj thay vì file MyApp.xcworkspace mà CocoaPods tạo ra',
          isCorrect: true,
          explanation: 'Chính xác! CocoaPods gắn target Pods vào .xcworkspace; mở .xcodeproj sẽ không thấy thư viện Pods.',
        },
        {
          id: 'b',
          label: 'Do chưa cài Ruby bản mới nhất',
          isCorrect: false,
          explanation: 'Sai. `pod install` đã chạy thành công rồi.',
        },
        {
          id: 'c',
          label: 'Do SnapKit không chạy trên Xcode',
          isCorrect: false,
          explanation: 'Sai.',
        },
      ],
    },
    xcodeLab: {
      title: 'Tạo Local Swift Package để modularize logic trong Xcode',
      goal: 'Trải nghiệm cách các team lớn tách app thành nhiều module sạch sẽ với SPM.',
      steps: [
        'Trong project Xcode hiện tại, chọn File -> New -> Package -> đặt tên `CoreUtils`.',
        'Kéo thư mục `CoreUtils` vào project và thêm vào phần Frameworks, Libraries, and Embedded Content của App Target.',
        'Viết một struct `CurrencyFormatter` (nhớ từ khóa `public`) trong `CoreUtils` rồi `import CoreUtils` ở App chính.',
      ],
      acceptanceCriteria: [
        'App chính gọi được hàm từ `CoreUtils` và chạy Unit Test riêng cho `CoreUtilsTests`.',
      ],
      hint: 'Mặc định symbol trong Swift là `internal` — muốn App chính thấy được symbol từ Package thì phải đánh dấu `public`.',
    },
    quiz: [
      {
        question: 'File nào khóa phiên bản chính xác của các thư viện Swift Package Manager để cả team build giống hệt nhau?',
        options: ['Package.resolved', 'Podfile.lock', 'Info.plist'],
        correctIndex: 0,
        explanation: 'Package.resolved ghi chính xác commit hash và version của từng dependency SPM.',
      },
      {
        question: 'Nếu một hàm nằm trong Swift Package `CoreKit`, cần access modifier gì để App Target bên ngoài gọi được?',
        options: ['internal (mặc định)', 'public hoặc open', 'fileprivate'],
        correctIndex: 1,
        explanation: 'Mỗi Swift Package là một module riêng; chỉ symbol `public`/`open` mới nhìn thấy từ module khác.',
      },
    ],
    sources: [
      {
        title: 'Swift Package Manager — Official Documentation',
        url: 'https://www.swift.org/documentation/package-manager/',
        provider: 'Swift.org',
        kind: 'official',
        note: 'Hướng dẫn chính thức tạo Package, khai báo target và quản lý version.',
      },
      {
        title: 'Adding Package Dependencies to Your App — Apple Developer',
        url: 'https://developer.apple.com/documentation/xcode/adding-package-dependencies-to-your-app',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Cách tích hợp và cấu hình SPM ngay trong Xcode.',
      },
    ],
  },
  {
    id: 'frameworks-xcframework',
    phaseId: 'dependencies-frameworks',
    title: 'Frameworks & Libraries: Static, Dynamic & XCFramework',
    englishTitle: 'XCFramework, Static Library & Dynamic Library',
    roadmapNodes: ['Frameworks & Library', 'XCFramework', 'Static Library', 'Dynamic Library'],
    track: 'production',
    level: 'advanced',
    estimatedMinutes: 25,
    summary:
      'Hiểu bản chất Static vs Dynamic linking giúp tối ưu tốc độ mở app (App Launch Time) và biết cách đóng gói SDK iOS chuẩn bằng XCFramework chạy mượt trên cả iPhone thật lẫn Mac Apple Silicon.',
    keyPoints: [
      'Static Library (.a / static framework): Code được gộp thẳng vào file nhị phân chính lúc compile -> Mở app cực nhanh, nhưng làm tăng kích thước app nếu nhiều extension dùng chung.',
      'Dynamic Library (.dylib / dynamic framework): Nạp lúc chạy app (dyld) -> Tốn thời gian khởi động (pre-main time) nếu có quá nhiều dynamic frameworks (> 6–10 cái), nhưng chia sẻ được bộ nhớ giữa App và Widget/Share Extension.',
      'XCFramework (.xcframework): Định dạng đóng gói chính thức của Apple thay thế cho "fat framework" `lipo` cũ. Cho phép gói chung nhiều kiến trúc (arm64 cho iPhone thật + arm64/x86_64 cho Simulator) mà không bị Apple Store từ chối.',
      'Khi phân phối closed-source binary XCFramework, phải bật `BUILD_LIBRARY_FOR_DISTRIBUTION = YES` để đảm bảo Module Stability giữa các phiên bản Swift khác nhau.',
    ],
    flutterBridge: {
      equivalent: 'Flutter.xcframework & Plugin iOS frameworks khi build `.ipa`',
      keyDifferences: [
        'Khi Flutter build app iOS, Flutter engine và các plugin đều được đóng gói thành `.xcframework` hoặc static pods gắn vào Runner.',
        'Nếu bạn từng gặp lỗi "Building for iOS Simulator, but linking in object file built for iOS, for architecture arm64" khi chạy plugin Flutter trên Mac M1/M2/M3 — đó chính là lỗi của `.framework` cũ chưa chuyển sang `.xcframework`!',
      ],
      gotchaFromFlutter:
        'Tuyệt đối không dùng `lipo` gộp binary iOS Device arm64 với Simulator arm64 vì cùng kiến trúc arm64 không thể nằm chung 1 Mach-O binary — bắt buộc dùng `xcodebuild -create-xcframework`!',
    },
    examples: [
      {
        title: 'Lệnh đóng gói XCFramework chuẩn hỗ trợ cả iPhone thật & Simulator Apple Silicon',
        context: 'Xuất SDK nội bộ để các team khác tích hợp qua SPM binaryTarget',
        language: 'bash',
        goodCode: `# 1. Archive cho iPhone thật (arm64)
xcodebuild archive \\
  -scheme MySDK \\
  -destination "generic/platform=iOS" \\
  -archivePath "./build/MySDK-iOS.xcarchive" \\
  SKIP_INSTALL=NO BUILD_LIBRARY_FOR_DISTRIBUTION=YES

# 2. Archive cho iOS Simulator (arm64 + x86_64)
xcodebuild archive \\
  -scheme MySDK \\
  -destination "generic/platform=iOS Simulator" \\
  -archivePath "./build/MySDK-Sim.xcarchive" \\
  SKIP_INSTALL=NO BUILD_LIBRARY_FOR_DISTRIBUTION=YES

# 3. Gộp thành 1 file XCFramework duy nhất
xcodebuild -create-xcframework \\
  -archive "./build/MySDK-iOS.xcarchive" -framework MySDK.framework \\
  -archive "./build/MySDK-Sim.xcarchive" -framework MySDK.framework \\
  -output "./build/MySDK.xcframework"`,
        explanation: [
          'SKIP_INSTALL=NO và BUILD_LIBRARY_FOR_DISTRIBUTION=YES bắt buộc có để xuất đầy đủ .swiftinterface giúp tương thích các phiên bản Swift tương lai.',
          'XCFramework tách biệt folder ios-arm64 và ios-arm64_x86_64-simulator sạch sẽ.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Quá nhiều Dynamic Frameworks làm chậm thời gian khởi động app (Pre-main time)',
        symptom: 'Mở app mất 2–3 giây màn hình trắng LaunchScreen mới vào được UI đầu tiên.',
        rootCause: 'Cài vài chục pod/module để chế độ `use_frameworks!` (dynamic linking), khiến dyld phải nạp và rebase hàng loạt dylib trước khi hàm `main()` chạy.',
        solution: 'Dùng Static linking mặc định (`use_frameworks! :linkage => :static` trong CocoaPods hoặc static product trong SPM) và chỉ dùng Dynamic khi cần chia sẻ cho App Extensions.',
        discussionNote: 'Apple từng khuyến nghị tại WWDC "App Startup Time": giữ số lượng embedded non-system dynamic frameworks dưới 6 để tối ưu launch time.',
      },
    ],
    bugHunt: {
      prompt: 'Team bạn build một file `.xcframework` gửi đối tác, nhưng khi đối tác nâng cấp Xcode mới hơn thì báo lỗi "Compiled with Swift X, cannot be imported by Swift Y". Thiếu cờ nào lúc archive?',
      buggyCode: `xcodebuild archive -scheme PartnerSDK -destination "generic/platform=iOS" -archivePath ./sdk.xcarchive SKIP_INSTALL=NO`,
      options: [
        {
          id: 'a',
          label: 'Thiếu BUILD_LIBRARY_FOR_DISTRIBUTION=YES để sinh file .swiftinterface cho Module Stability',
          isCorrect: true,
          explanation: 'Chính xác! Không có BUILD_LIBRARY_FOR_DISTRIBUTION=YES thì binary framework bị khóa cứng theo đúng bản compiler Swift đã build ra nó.',
        },
        {
          id: 'b',
          label: 'Do thiếu -UseModernBuildSystem=NO',
          isCorrect: false,
          explanation: 'Sai.',
        },
        {
          id: 'c',
          label: 'Do chưa tắt Bitcode',
          isCorrect: false,
          explanation: 'Sai. Bitcode đã bị Apple ngừng hỗ trợ từ Xcode 14.',
        },
      ],
    },
    xcodeLab: {
      title: 'Kiểm tra Mach-O Type & đo Pre-main Launch Time',
      goal: 'Biết cách kiểm tra một framework là Static hay Dynamic trong Xcode.',
      steps: [
        'Mở Build Settings của một Framework target bất kỳ -> tìm `Mach-O Type` (Static Library vs Dynamic Library).',
        'Trong App Scheme -> Run -> Arguments -> Environment Variables, thêm `DYLD_PRINT_STATISTICS` = `1`.',
        'Chạy trên thiết bị thật hoặc kiểm tra Metric Organizer để quan sát thời gian dyld nạp thư viện.',
      ],
      acceptanceCriteria: [
        'Phân biệt được cấu hình Embed & Sign (cho Dynamic) vs Do Not Embed (cho Static).',
      ],
      hint: 'Nếu một framework để Static Library mà bạn lại chọn "Embed & Sign" ở App Target thì Xcode/App Store sẽ báo lỗi cấu trúc bundle.',
    },
    quiz: [
      {
        question: 'Tại sao định dạng `.xcframework` ra đời thay thế cho fat framework tạo bằng `lipo`?',
        options: [
          'Vì trên Mac Apple Silicon cả iPhone thật và Simulator đều dùng kiến trúc arm64, không thể gộp chung 1 Mach-O binary bằng lipo',
          'Vì XCFramework tự động mã hóa source code thành JavaScript',
          'Vì fat framework không hỗ trợ Objective-C',
        ],
        correctIndex: 0,
        explanation: 'XCFramework lưu các slice cho từng platform/architecture trong các thư mục riêng biệt.',
      },
      {
        question: 'Khi tích hợp một Static Library / Static Framework vào App Target trong Xcode, mục Embed phải chọn gì?',
        options: ['Embed & Sign', 'Do Not Embed', 'Embed Without Signing'],
        correctIndex: 1,
        explanation: 'Code static đã được linker nhúng thẳng vào binary của App rồi, không cần copy thư mục framework vào app bundle nữa.',
      },
    ],
    sources: [
      {
        title: 'Creating a multiplatform binary framework bundle — Apple Developer',
        url: 'https://developer.apple.com/documentation/xcode/creating-a-multiplatform-binary-framework-bundle',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Hướng dẫn chính thức tạo XCFramework và bật Library Evolution.',
      },
      {
        title: 'Static vs Dynamic Libraries in Swift',
        url: 'https://www.swiftbysundell.com/articles/static-and-dynamic-libraries-in-swift/',
        provider: 'Swift by Sundell',
        kind: 'community',
        note: 'Giải thích dễ hiểu về tác động tới App Size và Launch Time.',
      },
    ],
  },
];
