import type { RoadmapPhase, RoadmapTopic } from '../types/roadmap';
import { PHASE_01_TOPICS } from './phases/phase01-fundamentals';
import { PHASE_02_TOPICS } from './phases/phase02-xcode-components';
import { PHASE_03_TOPICS } from './phases/phase03-interfaces-navigation';
import { PHASE_04_TOPICS } from './phases/phase04-architecture-reactive';
import { PHASE_05_TOPICS } from './phases/phase05-patterns-async';
import { PHASE_06_TOPICS } from './phases/phase06-storage-serialization';
import { PHASE_07_TOPICS } from './phases/phase07-networking-concurrency';
import { PHASE_08_TOPICS } from './phases/phase08-dependencies-frameworks';
import { PHASE_09_TOPICS } from './phases/phase09-accessibility-services';
import { PHASE_10_TOPICS } from './phases/phase10-quality-testing';
import { PHASE_11_TOPICS } from './phases/phase11-distribution-cicd';
import { PHASE_12_TOPICS } from './phases/phase12-continuous-learning';
import { CAPSTONE_PROJECTS } from './capstoneProjects';

export const ALL_TOPICS: RoadmapTopic[] = [
  ...PHASE_01_TOPICS,
  ...PHASE_02_TOPICS,
  ...PHASE_03_TOPICS,
  ...PHASE_04_TOPICS,
  ...PHASE_05_TOPICS,
  ...PHASE_06_TOPICS,
  ...PHASE_07_TOPICS,
  ...PHASE_08_TOPICS,
  ...PHASE_09_TOPICS,
  ...PHASE_10_TOPICS,
  ...PHASE_11_TOPICS,
  ...PHASE_12_TOPICS,
];

export const TOPICS_BY_ID: Record<string, RoadmapTopic> = Object.fromEntries(
  ALL_TOPICS.map((topic) => [topic.id, topic])
);

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'fundamentals',
    order: 1,
    title: 'Nền tảng Swift & iOS',
    englishTitle: 'The Fundamentals',
    description:
      'Làm chủ Swift hiện đại (bỏ qua Objective-C), hiểu kiến trúc 4 tầng iOS, quản lý bộ nhớ ARC và Git cho Xcode.',
    milestoneSummary: 'Viết được Swift an toàn với Value Types, Optional, Error Handling và không tạo Retain Cycle.',
    topicIds: PHASE_01_TOPICS.map((t) => t.id),
  },
  {
    id: 'xcode-components',
    order: 2,
    title: 'Xcode & Thành phần giao diện',
    englishTitle: 'Xcode & App Components',
    description:
      'Thành thạo Xcode IDE, LLDB Debugger và hai hệ thống UI song song của Apple: UIKit (Auto Layout, VC Lifecycle) & SwiftUI (Declarative State).',
    milestoneSummary: 'Dựng được màn hình danh sách mượt mà bằng cả UIKit lẫn SwiftUI và biết debug bằng Breakpoint/View Hierarchy.',
    topicIds: PHASE_02_TOPICS.map((t) => t.id),
  },
  {
    id: 'interfaces-navigation',
    order: 3,
    title: 'Thiết kế HIG, Điều hướng & Animation',
    englishTitle: 'Interfaces, Navigation & Animation',
    description:
      'Áp dụng chuẩn thiết kế Apple HIG, xử lý điều hướng Push/Modal trên UIKit & NavigationStack trên SwiftUI cùng Core Animation / Lottie.',
    milestoneSummary: 'Xây dựng luồng điều hướng đa màn hình hỗ trợ Deep Link, Pop-to-root và chuyển động mượt 60/120fps.',
    topicIds: PHASE_03_TOPICS.map((t) => t.id),
  },
  {
    id: 'architecture-reactive',
    order: 4,
    title: 'Kiến trúc & Reactive Programming',
    englishTitle: 'Design Architecture & Reactive',
    description:
      'Đánh đổi giữa MVC, MVP, MVVM, MVVM-C, TCA, VIPER và làm chủ luồng dữ liệu phản ứng với Combine & RxSwift.',
    milestoneSummary: 'Tách được hoàn toàn logic nghiệp vụ khỏi View để viết Unit Test và xử lý search/form bằng Combine hoặc RxSwift.',
    topicIds: PHASE_04_TOPICS.map((t) => t.id),
  },
  {
    id: 'patterns-async',
    order: 5,
    title: 'Patterns & Swift Concurrency',
    englishTitle: 'Patterns, Techniques & Async/Await',
    description:
      'Nắm chắc Delegate Pattern, Closure memory capturing, thoát khỏi Callback Hell bằng Swift async/await, TaskGroup và Actor.',
    milestoneSummary: 'Viết code bất đồng bộ đa nhân an toàn không Data Race, không Retain Cycle.',
    topicIds: PHASE_05_TOPICS.map((t) => t.id),
  },
  {
    id: 'storage-serialization',
    order: 6,
    title: 'Lưu trữ cục bộ & JSON/XML',
    englishTitle: 'Storage & Serialization',
    description:
      'Phân biệt đúng nơi lưu dữ liệu (UserDefaults, Keychain, FileManager, Core Data, SQLite) và parse JSON/XML linh hoạt bằng Codable.',
    milestoneSummary: 'Lưu Token bảo mật trong Keychain, cache dữ liệu offline và decode JSON chịu lỗi tốt.',
    topicIds: PHASE_06_TOPICS.map((t) => t.id),
  },
  {
    id: 'networking-concurrency',
    order: 7,
    title: 'Networking & Đa luồng (GCD)',
    englishTitle: 'Networking & Multithreading',
    description:
      'Gọi REST/GraphQL chuẩn production qua URLSession hoặc Alamofire, xử lý 401 Refresh Token và hiểu GCD / Operation Queues.',
    milestoneSummary: 'Xây được APIClient kiểm tra HTTP status, xử lý concurrency và không bao giờ block Main Thread.',
    topicIds: PHASE_07_TOPICS.map((t) => t.id),
  },
  {
    id: 'dependencies-frameworks',
    order: 8,
    title: 'Thư viện phụ thuộc & XCFramework',
    englishTitle: 'Dependency Manager & Frameworks',
    description:
      'Quản lý package bằng Swift Package Manager, CocoaPods, Carthage; hiểu Static vs Dynamic linking và đóng gói SDK bằng XCFramework.',
    milestoneSummary: 'Tách module hóa app bằng Local SPM Package và biết cách build XCFramework đa kiến trúc.',
    topicIds: PHASE_08_TOPICS.map((t) => t.id),
  },
  {
    id: 'accessibility-services',
    order: 9,
    title: 'Accessibility & Apple Frameworks',
    englishTitle: 'Accessibility & Common Services',
    description:
      'Tối ưu VoiceOver, Dynamic Type bằng Accessibility Inspector và khai thác MapKit, Core ML, ARKit, HealthKit, GameKit.',
    milestoneSummary: 'App đạt chuẩn Accessibility và xin quyền Privacy (Info.plist) đúng quy định Apple.',
    topicIds: PHASE_09_TOPICS.map((t) => t.id),
  },
  {
    id: 'quality-testing',
    order: 10,
    title: 'Chất lượng Code, Profiling & Testing',
    englishTitle: 'Code Quality, Debugging & Testing',
    description:
      'Áp dụng SwiftLint/SwiftFormat, soi CPU/Memory Leak với Instruments và viết Unit/UI Test bằng Swift Testing, XCTest, XCUITest.',
    milestoneSummary: 'Tự tin tìm nút thắt hiệu năng trên máy thật và bảo vệ logic cốt lõi bằng Test Plan.',
    topicIds: PHASE_10_TOPICS.map((t) => t.id),
  },
  {
    id: 'distribution-cicd',
    order: 11,
    title: 'CI/CD & Phát hành App Store',
    englishTitle: 'CI/CD & App Distribution',
    description:
      'Thiết lập GitHub Actions/Xcode Cloud chạy test tự động, đồng bộ Code Signing bằng Fastlane Match và đẩy bản build lên TestFlight/App Store.',
    milestoneSummary: 'Tự động hóa quy trình kiểm thử và phát hành app tuân thủ App Store Review Guidelines.',
    topicIds: PHASE_11_TOPICS.map((t) => t.id),
  },
  {
    id: 'continuous-learning',
    order: 12,
    title: 'ASO & Cập nhật liên tục (WWDC)',
    englishTitle: 'Continuous Learning & ASO',
    description:
      'Tối ưu thứ hạng tìm kiếm App Store (ASO) và chiến lược theo dõi WWDC, Swift Evolution, nâng cấp iOS SDK hàng năm.',
    milestoneSummary: 'Biết cách cập nhật công nghệ mới an toàn bằng #available và tối ưu tăng trưởng người dùng tự nhiên.',
    topicIds: PHASE_12_TOPICS.map((t) => t.id),
  },
];

export { CAPSTONE_PROJECTS };
