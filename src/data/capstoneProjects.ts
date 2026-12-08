import type { CapstoneProject } from '../types/roadmap';

export const CAPSTONE_PROJECTS: CapstoneProject[] = [
  {
    id: 'capstone-expense-tracker',
    level: 'beginner',
    title: 'Smart Expense Tracker (Sổ Thu Chi Cá Nhân)',
    subtitle: 'Áp dụng Giai đoạn 1–3: Swift, SwiftUI, NavigationStack, HIG & Lưu trữ cơ bản',
    estimatedHours: '8–12 giờ',
    stack: ['Swift 6', 'SwiftUI', 'NavigationStack', '@Observable', 'FileManager / UserDefaults'],
    description:
      'Xây dựng ứng dụng ghi chép chi tiêu hàng ngày chuẩn Apple HIG: hỗ trợ Dark Mode, Dynamic Type, lọc theo danh mục, biểu đồ cột đơn giản và màn hình thêm giao dịch bằng Bottom Sheet.',
    flutterParallel:
      'Tương tự app Todo/Expense cơ bản ở Flutter dùng StatefulWidget + GoRouter + shared_preferences, nhưng thay bằng struct, @Observable, NavigationStack và FileManager JSON.',
    features: [
      'Danh sách giao dịch nhóm theo ngày với LazyVStack / List có vuốt xóa.',
      'Thêm / sửa giao dịch qua `.sheet(item:)` với form validation.',
      'Chuyển đổi tiền tệ và lọc danh mục dùng `enum` + Associated Values.',
      'Lưu dữ liệu bền vững xuống file JSON trong Documents directory.',
    ],
    architectureNotes: [
      'Model Transaction là struct tuân thủ Codable, Identifiable, Hashable.',
      'Áp dụng chuẩn HIG: vùng chạm 44×44pt, semantic colors và kiểm tra cỡ chữ lớn.',
    ],
    relatedTopicIds: [
      'swift-variables-types-control',
      'swift-functions-optionals-closures',
      'swift-oop-protocols-generics',
      'memory-management-arc',
      'swiftui-components-layout',
      'swiftui-basics-state',
      'ui-design-apple-hig',
      'swiftui-navigation',
    ],
    deliverables: [
      'Không có force unwrap (!) trong toàn bộ codebase.',
      'Hoạt động mượt ở cả Light Mode & Dark Mode.',
      'Reload app không bị mất giao dịch đã nhập.',
    ],
  },
  {
    id: 'capstone-github-explorer',
    level: 'intermediate',
    title: 'DevPulse — GitHub & Tech News Reader (Offline-First)',
    subtitle: 'Áp dụng Giai đoạn 4–8: MVVM, Combine, Async/Await, URLSession, Keychain & SPM',
    estimatedHours: '15–20 giờ',
    stack: ['SwiftUI + UIKit Interop', 'MVVM', 'URLSession async/await', 'Combine', 'Core Data / SQLite', 'Keychain', 'SPM'],
    description:
      'Ứng dụng tìm kiếm repository GitHub theo thời gian thực (debounce search), lưu bookmark offline, đăng nhập bằng GitHub Personal Token lưu trong Keychain và tách tầng Networking thành Local Swift Package.',
    flutterParallel:
      'Tương đương app Flutter dùng Riverpod/BLoC + Dio + RxDart debounce + Drift/sqflite + flutter_secure_storage.',
    features: [
      'Ô tìm kiếm realtime dùng Combine `.debounce` + `.removeDuplicates` gọi GitHub REST API.',
      'Tầng APIClient viết bằng `actor` + `URLSession async/await`, kiểm tra HTTP status code chuẩn.',
      'Lưu Token cá nhân vào Keychain Services (không dùng UserDefaults).',
      'Cache danh sách yêu thích vào Core Data (có background context) hoặc SQLite để xem khi offline.',
    ],
    architectureNotes: [
      'Tách CoreNetworking thành Local Swift Package riêng để viết Unit Test độc lập bằng MockURLProtocol.',
      'Kiểm chứng không có Retain Cycle bằng Xcode Debug Memory Graph.',
    ],
    relatedTopicIds: [
      'architectural-patterns',
      'reactive-combine',
      'swift-async-await',
      'data-persistence-local',
      'json-xml-codable',
      'ios-networking',
      'dependency-managers',
    ],
    deliverables: [
      'Tách thành công tối thiểu 1 Local Swift Package.',
      'Đạt ít nhất 75% Unit Test coverage cho tầng ViewModel & APIClient.',
      'Xử lý đẹp các trạng thái Loading, Empty, Offline và 401/403 Rate Limit.',
    ],
  },
  {
    id: 'capstone-production-pipeline',
    level: 'advanced',
    title: 'Production Readiness Upgrade & CI/CD Pipeline',
    subtitle: 'Áp dụng Giai đoạn 9–12: Accessibility, Instruments, Testing, SwiftLint, GitHub Actions & Fastlane',
    estimatedHours: '10–14 giờ',
    stack: ['SwiftLint', 'Instruments', 'Swift Testing / XCUITest', 'GitHub Actions', 'Fastlane', 'PrivacyInfo.xcprivacy'],
    description:
      'Nâng cấp một trong 2 app trên lên tiêu chuẩn phát hành thương mại: cài Linting, tối ưu Memory/CPU với Instruments, viết XCUITest cho luồng chính, cấu hình Privacy Manifest và tự động chạy Test trên CI.',
    flutterParallel:
      'Tương tự việc hoàn thiện `dart analyze`, Flutter DevTools profiling, `integration_test`, và pipeline Fastlane/Codemagic đẩy TestFlight cho app Flutter.',
    features: [
      'Cấu hình `.swiftlint.yml` chặn force unwrap & weak delegate.',
      'Kiểm tra toàn bộ màn hình bằng Accessibility Inspector (VoiceOver & Dynamic Type).',
      'Bật Code Coverage trong Xcode Test Plan cho Unit Test và 1 luồng XCUITest quan trọng.',
      'Thêm `PrivacyInfo.xcprivacy` và file `.github/workflows/ios-ci.yml` + `Fastfile`.',
    ],
    architectureNotes: [
      'Đo hiệu năng ở bản Release (Cmd+I) bằng Time Profiler & Leaks Instrument.',
      'Chuẩn bị metadata ASO (App Name, Subtitle, Keywords 100 ký tự).',
    ],
    relatedTopicIds: [
      'ios-accessibility',
      'code-quality-linting',
      'debugging-instruments',
      'unit-ui-testing',
      'ios-cicd-pipelines',
      'app-distribution-fastlane',
      'aso-wwdc-continuous-learning',
    ],
    deliverables: [
      '`swiftlint --strict` trả về 0 lỗi.',
      'Không phát hiện Memory Leak trong Instruments Leaks / Memory Graph.',
      '`xcodebuild test` chạy pass toàn bộ qua CLI.',
    ],
  },
];
