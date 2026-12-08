import type { RoadmapTopic } from '../../types/roadmap';

export const PHASE_11_TOPICS: RoadmapTopic[] = [
  {
    id: 'ios-cicd-pipelines',
    phaseId: 'distribution-cicd',
    title: 'Tự động hóa CI/CD cho dự án iOS',
    englishTitle: 'CI / CD (GitHub Actions, GitLab, CircleCI, Jenkins, Azure DevOps)',
    roadmapNodes: ['CI / CD', 'GitHub Actions', 'GitLab', 'CircleCI', 'Jenkins', 'Azure DevOps'],
    track: 'production',
    level: 'advanced',
    estimatedMinutes: 25,
    summary:
      'Build iOS BẮT BUỘC phải chạy trên macOS Runner (vì cần Xcode). Hiểu cách viết workflow GitHub Actions / GitLab CI chạy Unit Test tự động trên Pull Request và build IPA release giúp team tiết kiệm hàng giờ thao tác tay.',
    keyPoints: [
      'Khác Android/Web chạy được trên Linux Docker rẻ tiền, CI cho iOS bắt buộc dùng `macos-15` / `macos-latest` runner (hoặc Mac mini self-hosted / Xcode Cloud).',
      'Pipeline PR chuẩn: Checkout -> Cache SPM/CocoaPods -> SwiftLint -> `xcodebuild test` (chạy không cần code signing trên Simulator!).',
      'Pipeline Release: Import Certificate/Provisioning Profile (thường qua Fastlane Match hoặc App Store Connect API Key) -> Archive -> Export `.ipa` -> Upload TestFlight.',
      'Các nền tảng phổ biến: GitHub Actions (dễ nhất cho đa số team), Xcode Cloud (chính chủ Apple tích hợp thẳng vào App Store Connect), Bitrise/CircleCI, hoặc Jenkins/GitLab tự host Mac mini.',
    ],
    flutterBridge: {
      equivalent: 'GitHub Actions / Codemagic build `flutter build ipa`',
      keyDifferences: [
        'Cơ chế macOS runner, chọn Xcode version (`xcode-select`), và quản lý signing key trên CI hoàn toàn giống lúc bạn cấu hình CI cho Flutter iOS.',
        'Với Native iOS, bạn dùng trực tiếp `xcodebuild` hoặc `fastlane scan` / `fastlane gym` gọn nhẹ và kiểm soát sâu hơn.',
      ],
      gotchaFromFlutter:
        'Runner macOS trên GitHub Actions đắt gấp ~10 lần Linux runner (tính theo phút). Vì vậy đừng chạy lại SwiftLint hay check chính tả trên macOS nếu không cần, và luôn cache `.build` / `Pods` để giảm thời gian build!',
    },
    diagramId: 'ci-cd-release-flow',
    examples: [
      {
        title: 'GitHub Actions Workflow chạy Unit Test tự động trên mọi Pull Request',
        context: 'Chạy test trên macOS runner mà không cần Certificate ký app',
        language: 'yaml',
        goodCode: `name: iOS CI
on:
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: macos-15
    steps:
      - uses: actions/checkout@v4

      - name: Select Xcode
        run: sudo xcode-select -s /Applications/Xcode_16.2.app

      - name: Run Unit Tests
        run: |
          xcodebuild test \\
            -scheme MyApp \\
            -destination "platform=iOS Simulator,name=iPhone 16" \\
            -resultBundlePath TestResults.xcresult`,
        explanation: [
          'Chạy test trên iOS Simulator không cần Apple Developer Certificate hay Provisioning Profile.',
          'Lưu TestResults.xcresult giúp xem lại chi tiết ảnh chụp màn hình nếu XCUITest fail.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'CI fail vì tên Simulator không tồn tại trên bản Xcode của Runner',
        symptom: 'GitHub Actions báo lỗi `xcodebuild: error: Unable to find a destination matching the provided destination specifier`.',
        rootCause: 'Hardcode `name=iPhone 13` nhưng runner macOS mới chỉ cài sẵn Simulator iPhone 16.',
        solution: 'Kiểm tra danh sách Simulator bằng `xcrun simctl list devices` hoặc dùng `generic/platform=iOS Simulator` khi chỉ build kiểm tra biên dịch.',
        discussionNote: 'Rất hay gặp mỗi dịp tháng 9–10 khi GitHub cập nhật image `macos-latest` lên Xcode mới.',
      },
    ],
    bugHunt: {
      prompt: 'Workflow CI chạy `xcodebuild test` trên GitHub Actions bị lỗi `Unable to find a destination matching name=iPhone 14` sau khi runner nâng cấp Xcode. Cách khắc phục bền vững nhất là gì?',
      buggyCode: `xcodebuild test -scheme MyApp -destination "platform=iOS Simulator,name=iPhone 14"`,
      options: [
        {
          id: 'a',
          label: 'Pin cố định phiên bản Xcode trên runner (xcode-select) hoặc dùng Simulator có sẵn trên image (hoặc tạo Simulator động bằng xcrun simctl)',
          isCorrect: true,
          explanation: 'Chính xác! Pin version Xcode và khớp đúng device/OS của runner image giúp pipeline không bị gãy bất ngờ.',
        },
        {
          id: 'b',
          label: 'Đổi sang `runs-on: ubuntu-latest`',
          isCorrect: false,
          explanation: 'Sai. `xcodebuild` chỉ chạy được trên macOS.',
        },
        {
          id: 'c',
          label: 'Bỏ tham số `-destination`',
          isCorrect: false,
          explanation: 'Sai. Thiếu destination khi chạy test có thể fail hoặc chọn nhầm Mac target.',
        },
      ],
    },
    xcodeLab: {
      title: 'Viết và chạy lệnh `xcodebuild test` từ Terminal trên Mac',
      goal: 'Hiểu các lệnh gốc mà mọi hệ thống CI/CD đều gọi bên dưới.',
      steps: [
        'Mở Terminal tại thư mục chứa `.xcodeproj` hoặc `.xcworkspace`.',
        'Chạy `xcrun simctl list devices available` để xem tên Simulator có sẵn trên máy bạn.',
        'Chạy `xcodebuild test -scheme TenScheme -destination "platform=iOS Simulator,name=..."` và quan sát kết quả.',
      ],
      acceptanceCriteria: [
        'Chạy pass test trực tiếp bằng CLI `xcodebuild` mà không cần bấm nút Play trên giao diện Xcode.',
      ],
      hint: 'Bạn có thể pipe qua `xcbeautify` (`brew install xcbeautify`) để log `xcodebuild` gọn đẹp và dễ đọc gấp nhiều lần.',
    },
    quiz: [
      {
        question: 'Tại sao chạy Unit Test trên Simulator ở CI không cần file Certificate (.p12) hay Provisioning Profile?',
        options: [
          'Vì Simulator chạy kiến trúc Mac local, không yêu cầu Apple Code Signing như máy iPhone thật',
          'Vì GitHub Actions tự động cấp miễn phí Apple Distribution Certificate',
          'Vì xcodebuild bỏ qua bảo mật trên CI',
        ],
        correctIndex: 0,
        explanation: 'Code signing với Apple Developer Certificate chỉ bắt buộc khi archive `.ipa` cho thiết bị thật / TestFlight / App Store.',
      },
      {
        question: 'Dịch vụ CI/CD chính chủ của Apple tích hợp trực tiếp trong Xcode và App Store Connect là gì?',
        options: ['Xcode Cloud', 'Jenkins', 'Travis CI'],
        correctIndex: 0,
        explanation: 'Xcode Cloud được Apple vận hành, tự động đồng bộ Signing và đẩy bản build lên TestFlight.',
      },
    ],
    sources: [
      {
        title: 'Xcode Cloud Overview — Apple Developer',
        url: 'https://developer.apple.com/xcode-cloud/',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Tìm hiểu CI/CD tích hợp sẵn trong hệ sinh thái Xcode.',
      },
      {
        title: 'GitHub Actions: Installing an Apple certificate on macOS runners',
        url: 'https://docs.github.com/en/actions/use-cases-and-examples/deploying/installing-an-apple-certificate-on-macos-runners-for-xcode-development',
        provider: 'GitHub Docs',
        kind: 'official',
        note: 'Hướng dẫn chính thức cách giải mã và nạp Keychain Certificate trên GitHub Actions.',
      },
    ],
  },
  {
    id: 'app-distribution-fastlane',
    phaseId: 'distribution-cicd',
    title: 'Phát hành App với Fastlane, TestFlight & App Store',
    englishTitle: 'App Distribution (Fastlane, TestFlight, App Store Distribution)',
    roadmapNodes: ['App Distribution', 'FastLane', 'TestFlight', 'App Store Distribution'],
    track: 'production',
    level: 'advanced',
    estimatedMinutes: 30,
    summary:
      'Đưa ứng dụng đến tay người dùng qua TestFlight và App Store là bước cuối cùng nhưng dễ kẹt nhất vì Code Signing (Certificates, Provisioning Profiles) và App Store Review Guidelines.',
    keyPoints: [
      'Code Signing cốt lõi: Certificate (danh tính developer/công ty) + App ID (Bundle Identifier) + Provisioning Profile (kết nối Certificate + App ID + danh sách thiết bị/quyền).',
      'Fastlane: Tự động hóa toàn bộ quy trình build & upload chỉ với 1 lệnh (`fastlane beta`). Quan trọng nhất là `fastlane match`: lưu chung Certificate & Profile được mã hóa trên 1 Git repo riêng để cả team và CI dùng chung không bị thu hồi (revoke) nhầm lẫn!',
      'App Store Connect API Key (`.p8`): Cách xác thực hiện đại thay thế cho tài khoản Apple ID + mật khẩu 2FA trên CI.',
      'TestFlight: Internal Testers (thành viên team, có bản build gần như ngay lập tức) vs External Testers (tối đa 10.000 người, phải qua Beta App Review lần đầu).',
      'Chuẩn bị App Review: Privacy Manifest (`PrivacyInfo.xcprivacy`), nút Xóa tài khoản (nếu app có đăng ký tài khoản), tài khoản demo cho Apple Reviewer.',
    ],
    flutterBridge: {
      equivalent: '`flutter build ipa` + Fastlane / Xcode Organizer',
      keyDifferences: [
        'Quy trình Apple Developer Portal, Certificates, Provisioning Profiles, TestFlight và App Store Connect Review hoàn toàn GIỐNG NHAU 100% giữa Flutter iOS và Swift Native.',
        'Nếu bạn đã từng khổ vì lỗi Signing khi release app Flutter, học `fastlane match` và App Store Connect API Key sẽ giải quyết triệt để nỗi đau đó.',
      ],
      gotchaFromFlutter:
        'Tuyệt đối đừng để 2 người trong team bấm "Revoke Certificate" lung tung trên Apple Developer Portal — mỗi lần bấm revoke có thể làm gãy toàn bộ pipeline build của công ty. Hãy dùng `fastlane match` ở chế độ `readonly: true` trên máy dev & CI!',
    },
    examples: [
      {
        title: 'Fastfile tối giản tự động tăng Build Number, Build IPA & Upload TestFlight',
        context: 'Đẩy bản test cho QA bằng một lệnh `bundle exec fastlane beta`',
        language: 'bash',
        goodCode: `# Fastfile
default_platform(:ios)

platform :ios do
  desc "Đẩy bản build mới lên TestFlight"
  lane :beta do
    setup_ci if ENV['CI']
    app_store_connect_api_key(
      key_id: ENV["ASC_KEY_ID"],
      issuer_id: ENV["ASC_ISSUER_ID"],
      key_content: ENV["ASC_KEY_CONTENT"]
    )
    match(type: "appstore", readonly: is_ci)
    increment_build_number(
      build_number: latest_testflight_build_number + 1
    )
    build_app(scheme: "MyApp", export_method: "app-store")
    upload_to_testflight(skip_waiting_for_build_processing: true)
  end
end`,
        explanation: [
          'app_store_connect_api_key dùng API Key (.p8) nên chạy tự động hoàn toàn không bị vướng xác thực 2 lớp (2FA).',
          'latest_testflight_build_number + 1 tránh lỗi trùng Build Number khi upload lên App Store Connect.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Bị App Store Review từ chối vì các lỗi thủ tục phổ biến',
        symptom: 'App code rất tốt nhưng bị reject ở App Store Connect sau 24h chờ đợi.',
        rootCause: 'Các lý do hay gặp nhất: (1) Có chức năng Đăng ký tài khoản nhưng thiếu nút **Delete Account** trong app (Guideline 5.1.1(v)); (2) Quên cung cấp tài khoản demo cho Reviewer; (3) Bán nội dung số (VIP, coin, khóa học trong app) qua cổng ngoài thay vì In-App Purchase (Guideline 3.1.1); (4) Thiếu `PrivacyInfo.xcprivacy` cho các Required Reason API.',
        solution: 'Rà soát Checklist App Store Review Guidelines trước khi nhấn Submit for Review.',
        discussionNote: 'Một checklist rà soát trước khi submit giúp giảm từ 3–4 vòng reject xuống còn pass ngay lần đầu.',
      },
    ],
    bugHunt: {
      prompt: 'Mỗi khi dev mới vào công ty bấm nút "Fix Issue" trong Xcode Signing, bản build Fastlane trên CI lại bị hỏng vì Certificate cũ bị thu hồi (revoked). Giải pháp chuẩn team là gì?',
      buggyCode: `// Mọi người tự tạo Distribution Certificate riêng trên Apple Developer Portal (giới hạn tối đa 2-3 cert/tài khoản!)`,
      options: [
        {
          id: 'a',
          label: 'Áp dụng `fastlane match` lưu chung 1 Distribution Certificate & Profiles đã mã hóa trong repo riêng, và bật `readonly: true` cho dev/CI',
          isCorrect: true,
          explanation: 'Chính xác! `fastlane match` chia sẻ chung một bộ chứng chỉ cho cả team và ngăn dev vô tình tạo/revoke chứng chỉ mới.',
        },
        {
          id: 'b',
          label: 'Tạo thêm 10 tài khoản Apple Developer mới',
          isCorrect: false,
          explanation: 'Sai và vi phạm chính sách quản lý ứng dụng của công ty.',
        },
        {
          id: 'c',
          label: 'Chuyển app sang dùng Ad-Hoc mãi mãi',
          isCorrect: false,
          explanation: 'Sai. Ad-Hoc giới hạn 100 thiết bị và không phát hành lên App Store được.',
        },
      ],
    },
    xcodeLab: {
      title: 'Kiểm tra Privacy Manifest (`PrivacyInfo.xcprivacy`) & Archive bản build',
      goal: 'Chuẩn bị đầy đủ điều kiện kỹ thuật trước khi đưa app lên TestFlight.',
      steps: [
        'Trong Xcode: File -> New -> File -> App Privacy (`PrivacyInfo.xcprivacy`).',
        'Khai báo lý do sử dụng `NSPrivacyAccessedAPICategoryUserDefaults` nếu app dùng `UserDefaults`.',
        'Chọn destination `Any iOS Device (arm64)` -> Product -> Archive -> mở cửa sổ Organizer để xem cấu trúc `.xcarchive` (và Validate App nếu có tài khoản Apple Developer).',
      ],
      acceptanceCriteria: [
        'Archive thành công không có lỗi Missing Privacy Manifest hoặc Missing App Icon.',
      ],
      hint: 'Từ 2024, Apple bắt buộc khai báo Privacy Manifest cho các Required Reason APIs như UserDefaults, FileTimestamp, SystemBootTime.',
    },
    quiz: [
      {
        question: 'Công cụ nào của Fastlane sinh ra để đồng bộ hóa chung Certificates và Provisioning Profiles qua Git mã hóa cho cả team?',
        options: ['fastlane match', 'fastlane snapshot', 'fastlane deliver'],
        correctIndex: 0,
        explanation: 'match giải quyết bài toán chia sẻ code signing theo phương pháp "Code Signing as Code".',
      },
      {
        question: 'Theo App Store Review Guidelines, nếu app của bạn cho phép người dùng tạo tài khoản mới trong app, app BẮT BUỘC phải có gì?',
        options: [
          'Đăng nhập bằng Facebook',
          'Tính năng cho phép người dùng tự Xóa tài khoản (Account Deletion) ngay trong app',
          'Chế độ Dark Mode',
        ],
        correctIndex: 1,
        explanation: 'Guideline 5.1.1(v) yêu cầu mọi app có tạo tài khoản phải hỗ trợ xóa tài khoản trực tiếp trong app.',
      },
    ],
    sources: [
      {
        title: 'App Store Review Guidelines — Apple Developer',
        url: 'https://developer.apple.com/app-store/review/guidelines/',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Đọc kỹ mục 2 (Performance), 3 (Business/IAP), và 5 (Privacy/Account Deletion).',
      },
      {
        title: 'Fastlane Official Documentation & Match Guide',
        url: 'https://github.com/fastlane/fastlane',
        provider: 'Fastlane',
        kind: 'repo',
        note: 'Xem hướng dẫn fastlane match, gym, pilot (TestFlight) và App Store Connect API Key.',
      },
    ],
  },
];
