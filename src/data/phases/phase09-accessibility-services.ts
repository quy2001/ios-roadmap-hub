import type { RoadmapTopic } from '../../types/roadmap';

export const PHASE_09_TOPICS: RoadmapTopic[] = [
  {
    id: 'ios-accessibility',
    phaseId: 'accessibility-services',
    title: 'Accessibility trên iOS: VoiceOver, Dynamic Type & Inspector',
    englishTitle: 'Accessibility (Accessibility Inspector, VoiceOver, Dynamic Type)',
    roadmapNodes: ['Accessibility', 'Accessibility Inspector', 'Voice Over', 'Dynamic Type'],
    track: 'production',
    level: 'intermediate',
    estimatedMinutes: 20,
    summary:
      'Apple rất coi trọng Accessibility (khả năng tiếp cận cho người khiếm thị hoặc thị lực kém). Hỗ trợ tốt VoiceOver và Dynamic Type vừa nâng tầm chất lượng app, vừa giúp viết UI Test (XCUITest) dễ dàng hơn nhờ accessibilityIdentifier.',
    keyPoints: [
      'VoiceOver: Đọc to mô tả thành phần UI. Gán `.accessibilityLabel(...)`, `.accessibilityHint(...)`, và nhóm nhiều element nhỏ thành 1 cụm với `.accessibilityElement(children: .combine)`.',
      'Dynamic Type: Hỗ trợ người dùng tăng cỡ chữ hệ thống lên 200%+. Dùng text styles (`.body`, `.headline`) và `@ScaledMetric` cho icon/khoảng cách đi kèm.',
      'Accessibility Inspector (công cụ đi kèm Xcode: Xcode -> Open Developer Tool -> Accessibility Inspector) giúp audit toàn bộ màn hình: kiểm tra độ tương phản màu, kích thước chữ và mô phỏng VoiceOver.',
      'Mẹo thực tế: `accessibilityIdentifier` không bị đọc bởi VoiceOver nhưng là móc nối (hook) ổn định nhất để `XCUITest` tìm nút bấm mà không phụ thuộc ngôn ngữ hiển thị.',
    ],
    flutterBridge: {
      equivalent: 'Flutter `Semantics(...)` widget & `MediaQuery.textScaler`',
      keyDifferences: [
        'Flutter cần bọc `Semantics(label: ...)` quanh widget. SwiftUI và UIKit có sẵn các thuộc tính `.accessibilityLabel` và `.accessibilityAddTraits(.isButton)` ngay trên mọi view.',
        'Trong SwiftUI, dùng `@ScaledMetric` để tự động scale kích thước icon/padding đồng bộ với cỡ chữ Dynamic Type.',
      ],
      gotchaFromFlutter:
        'Hay gán nhầm `.accessibilityLabel` cho chữ "Button" (vd: `.accessibilityLabel("Lưu button")`) — VoiceOver tự đọc thêm trait `.isButton` thành "Lưu button, button" bị lặp từ!',
    },
    examples: [
      {
        title: 'Gộp Accessibility Element & Scale UI theo Dynamic Type trong SwiftUI',
        context: 'Thẻ thông tin giá tiền: VoiceOver đọc 1 câu mạch lạc, chữ to vẫn không vỡ layout',
        language: 'swift',
        badCode: `HStack {
    Image(systemName: "star.fill") // VoiceOver đọc thừa là "Favorite, image" trước khi đọc số!
    Text("4.9")
    Text("(120 đánh giá)")
}
.font(.system(size: 14)) // Cố định size 14 -> Bỏ qua Dynamic Type của người dùng!`,
        goodCode: `struct RatingBadge: View {
    @ScaledMetric(relativeTo: .subheadline) private var iconSize: CGFloat = 14

    var body: some View {
        HStack(spacing: 4) {
            Image(systemName: "star.fill")
                .font(.system(size: iconSize))
                .accessibilityHidden(true)
            Text("4.9")
                .fontWeight(.semibold)
            Text("(120 đánh giá)")
                .foregroundStyle(.secondary)
        }
        .font(.subheadline) // Tự co giãn theo Dynamic Type
        .accessibilityElement(children: .combine)
        .accessibilityLabel("Đánh giá 4.9 sao từ 120 lượt")
    }
}`,
        explanation: [
          'accessibilityHidden(true) ẩn icon trang trí khỏi VoiceOver.',
          'accessibilityElement(children: .combine) gom 2 Text thành 1 điểm chạm duy nhất khi người dùng vuốt VoiceOver.',
          '@ScaledMetric tự phóng icon tương xứng với cỡ chữ subheadline.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Vỡ giao diện (Text bị cắt thành "...") khi bật cỡ chữ Accessibility lớn',
        symptom: 'Đặt 2–3 nút hoặc nhãn nằm ngang trong HStack với height cố định; khi user tăng chữ to trong Settings iPhone, chữ bị cắt mất nghĩa.',
        rootCause: 'Dùng `.frame(height: 44)` cứng hoặc `HStack` không chuyển sang `VStack` khi cỡ chữ lớn.',
        solution: 'Dùng `ViewThatFits` hoặc kiểm tra `@Environment(\\.dynamicTypeSize)` (`dynamicTypeSize.isAccessibilitySize`) để đổi `HStack` sang `VStack` trên cỡ chữ cực đại.',
        discussionNote: 'App chuẩn Apple hoặc các app fintech/y tế đều bắt buộc qua vòng audit Accessibility Inspector trước khi release.',
      },
    ],
    bugHunt: {
      prompt: 'QA dùng VoiceOver kiểm tra nút Lưu có icon đĩa mềm và chữ "Lưu" đặt cạnh nhau, nhưng VoiceOver lại bắt người dùng phải vuốt qua 2 lần ("Save icon, image" rồi mới tới "Lưu, button"). Sửa thế nào?',
      buggyCode: `Button(action: save) {
    HStack {
        Image(systemName: "square.and.arrow.down")
        Text("Lưu")
    }
}`,
      options: [
        {
          id: 'a',
          label: 'Ẩn icon trang trí khỏi VoiceOver bằng .accessibilityHidden(true) (hoặc dùng Label("Lưu", systemImage: ...))',
          isCorrect: true,
          explanation: 'Chính xác! Label(...) của SwiftUI vừa gọn vừa tự tối ưu Accessibility, hoặc ẩn icon trang trí để VoiceOver chỉ đọc "Lưu, button".',
        },
        {
          id: 'b',
          label: 'Xóa bỏ icon ra khỏi nút',
          isCorrect: false,
          explanation: 'Không cần xóa icon giao diện thị giác, chỉ cần ẩn khỏi cây Accessibility.',
        },
        {
          id: 'c',
          label: 'Thêm .accessibilityIdentifier("save_btn")',
          isCorrect: false,
          explanation: 'accessibilityIdentifier chỉ phục vụ UI Test, không thay đổi nội dung VoiceOver đọc.',
        },
      ],
    },
    xcodeLab: {
      title: 'Audit một màn hình bằng Accessibility Inspector',
      goal: 'Phát hiện và sửa 2 lỗi Accessibility thực tế.',
      steps: [
        'Mở Xcode -> Menu Xcode -> Open Developer Tool -> Accessibility Inspector.',
        'Chọn mục tiêu là Simulator đang chạy app của bạn, bấm tab Audit -> Run Audit.',
        'Khắc phục các cảnh báo (ví dụ: Hit area nhỏ hơn 44x44 hoặc thiếu accessibilityLabel cho nút chỉ có icon).',
      ],
      acceptanceCriteria: [
        'Audit không còn cảnh báo nghiêm trọng về Hit Region và Element Description.',
      ],
      hint: 'Bạn cũng có thể mở "Environment Overrides" ngay trên thanh debug của Xcode để kéo thanh trượt Dynamic Type trực tiếp khi app đang chạy.',
    },
    quiz: [
      {
        question: 'Thuộc tính nào được thiết kế để gắn ID cho UI Testing (XCUITest) mà không bị VoiceOver đọc lên cho người dùng?',
        options: ['accessibilityLabel', 'accessibilityIdentifier', 'accessibilityHint'],
        correctIndex: 1,
        explanation: 'accessibilityIdentifier dành riêng cho automation/UI tests.',
      },
      {
        question: 'Property Wrapper nào giúp kích thước icon hoặc padding trong SwiftUI tự co giãn tương ứng khi người dùng chỉnh cỡ chữ hệ thống?',
        options: ['@ScaledMetric', '@AppStorage', '@FocusState'],
        correctIndex: 0,
        explanation: '@ScaledMetric tự động scale giá trị CGFloat theo Dynamic Type.',
      },
    ],
    sources: [
      {
        title: 'Accessibility — Apple Human Interface Guidelines',
        url: 'https://developer.apple.com/design/human-interface-guidelines/accessibility',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Đọc các nguyên tắc VoiceOver, Dynamic Type và Color Contrast.',
      },
      {
        title: 'Accessibility in SwiftUI — Apple Developer Documentation',
        url: 'https://developer.apple.com/documentation/swiftui/view-accessibility',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Danh sách đầy đủ các modifier accessibility.',
      },
    ],
  },
  {
    id: 'apple-system-frameworks',
    phaseId: 'accessibility-services',
    title: 'Hệ sinh thái Apple Frameworks: MapKit, Core ML, ARKit, HealthKit & GameKit',
    englishTitle: 'Common Services & Frameworks (MapKit, Core ML, ARKit, HealthKit, GameKit)',
    roadmapNodes: ['Common Services', 'Frameworks', 'ARKit', 'HealthKit', 'GameKit', 'MapKit', 'Core ML'],
    track: 'production',
    level: 'intermediate',
    estimatedMinutes: 25,
    summary:
      'Sức mạnh lớn nhất của lập trình iOS Native là truy cập trực tiếp, không độ trễ vào các framework phần cứng & AI độc quyền của Apple như MapKit, Core ML (Neural Engine), ARKit và HealthKit.',
    keyPoints: [
      'MapKit: Tích hợp bản đồ Apple Maps miễn phí không giới hạn API key như Google Maps, hỗ trợ SwiftUI `Map` + `Annotation` từ iOS 17 rất mượt.',
      'Core ML & Vision: Chạy mô hình Machine Learning (.mlmodel / .mlpackage) ngay trên thiết bị (on-device) tận dụng Neural Engine — không tốn phí server, bảo mật riêng tư.',
      'ARKit: Kết hợp camera và cảm biến chuyển động (LiDAR) dựng trải nghiệm Thực tế tăng cường (AR).',
      'HealthKit: Đọc/ghi dữ liệu sức khỏe (bước chân, nhịp tim) vào Apple Health — yêu cầu Entitlement riêng và Apple Review kiểm tra cực gắt mục đích sử dụng.',
      'GameKit: Kết nối Game Center (Bảng xếp hạng, Thành tựu, Ghép trận Multiplayer).',
    ],
    flutterBridge: {
      equivalent: 'google_maps_flutter, tflite_flutter, health, ar_flutter_plugin',
      keyDifferences: [
        'Trên Flutter bạn phải cài plugin trung gian (dễ lệch version iOS SDK mới); trên iOS Native bạn import thẳng `MapKit`, `CoreML`, `HealthKit` chạy 100% tính năng mới nhất từ ngày đầu ra mắt.',
        'Mọi truy cập phần cứng nhạy cảm (Vị trí, Camera, HealthKit) trên iOS BẮT BUỘC phải khai báo mô tả rõ ràng trong `Info.plist` (Usage Description), nếu không app sẽ crash ngay khi gọi xin quyền!',
      ],
      gotchaFromFlutter:
        'Nếu thiếu `NSLocationWhenInUseUsageDescription` hoặc `NSHealthShareUsageDescription` trong `Info.plist`, iOS kill app ngay lập tức lúc gọi popup xin quyền chứ không trả về `denied`!',
    },
    examples: [
      {
        title: 'Hiển thị bản đồ SwiftUI MapKit hiện đại (iOS 17+) & Dự đoán Core ML',
        context: 'Hiển thị vị trí cửa hàng trên MapKit không cần UIViewRepresentable',
        language: 'swift',
        goodCode: `import MapKit
import SwiftUI

struct StoreMapView: View {
    let storeCoordinate = CLLocationCoordinate2D(latitude: 10.7769, longitude: 106.7009)

    var body: some View {
        Map {
            Marker("Chi nhánh Trung tâm", coordinate: storeCoordinate)
                .tint(.blue)
        }
        .mapControls {
            MapUserLocationButton()
            MapCompass()
        }
    }
}`,
        explanation: [
          'Từ iOS 17, MapKit cung cấp cú pháp Map { Marker(...) } thuần SwiftUI rất ngắn gọn.',
          'MapUserLocationButton() chỉ hoạt động khi đã xin quyền Location và có NSLocationWhenInUseUsageDescription trong Info.plist.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'App bị từ chối App Store khi xin quyền HealthKit hoặc Location nhưng Info.plist viết chung chung',
        symptom: 'Gửi bản build lên App Store Connect bị từ chối với lý do Guideline 5.1.1 (Privacy - Data Collection and Storage).',
        rootCause: 'Chuỗi Usage Description trong Info.plist viết qua loa kiểu "App needs location" hoặc bật Entitlement HealthKit nhưng không sử dụng rõ ràng.',
        solution: 'Giải thích cụ thể lợi ích cho người dùng (vd: "Cho phép truy cập vị trí để tìm cửa hàng gần bạn nhất trong bán kính 5km") và chuẩn bị video demo nếu dùng HealthKit/ARKit.',
        discussionNote: 'Rất nhiều dev lần đầu tích hợp HealthKit bị reject 2–3 lần do thiếu giải thích rõ ràng hoặc thiếu Privacy Policy link hợp lệ.',
      },
    ],
    bugHunt: {
      prompt: 'Khi người dùng bấm nút "Đo bước chân" gọi `HKHealthStore().requestAuthorization(...)`, app đột ngột crash ngay lập tức trên iPhone thật. Nguyên nhân đầu tiên cần kiểm tra là gì?',
      buggyCode: `let healthStore = HKHealthStore()
let stepType = HKQuantityType(.stepCount)
try await healthStore.requestAuthorization(toShare: [], read: [stepType])`,
      options: [
        {
          id: 'a',
          label: 'Thiếu Capability "HealthKit" trong Signing & Capabilities hoặc thiếu key `NSHealthShareUsageDescription` trong Info.plist',
          isCorrect: true,
          explanation: 'Chính xác! iOS cưỡng chế thoát app (TCC crash) nếu gọi API xin quyền riêng tư mà Info.plist thiếu mô tả Usage Description hoặc thiếu Entitlement.',
        },
        {
          id: 'b',
          label: 'Do HKHealthStore phải chạy trong SwiftUI View',
          isCorrect: false,
          explanation: 'Sai. HKHealthStore hoàn toàn dùng được từ Service class.',
        },
        {
          id: 'c',
          label: 'Do thiếu thư viện Alamofire',
          isCorrect: false,
          explanation: 'Sai hoàn toàn.',
        },
      ],
    },
    xcodeLab: {
      title: 'Tích hợp MapKit SwiftUI & Khai báo Privacy Info.plist đúng chuẩn',
      goal: 'Dựng bản đồ có Marker và nút định vị người dùng.',
      steps: [
        'Tạo View mới import MapKit và hiển thị `Map` với 2–3 `Marker` tại các tọa độ nổi tiếng.',
        'Mở Target -> Info -> thêm key `Privacy - Location When In Use Usage Description` với nội dung tiếng Việt rõ ràng.',
        'Dùng `CLLocationManager().requestWhenInUseAuthorization()` và chạy trên Simulator (Features -> Location -> City Run) để test.',
      ],
      acceptanceCriteria: [
        'Popup xin quyền vị trí hiển thị đúng câu mô tả đã cấu hình và không crash.',
      ],
      hint: 'Trong Simulator, bạn có thể giả lập tọa độ GPS bất kỳ qua menu Features -> Location -> Custom Location.',
    },
    quiz: [
      {
        question: 'Framework nào cho phép chạy các mô hình AI/ML ngay trên chip Neural Engine của iPhone mà không cần gửi dữ liệu lên server?',
        options: ['Core ML', 'GameKit', 'MapKit'],
        correctIndex: 0,
        explanation: 'Core ML tối ưu thực thi mô hình học máy trực tiếp trên CPU/GPU/Neural Engine của thiết bị Apple.',
      },
      {
        question: 'Điều gì xảy ra nếu app gọi xin quyền Camera hoặc Location mà quên thêm mô tả `NSCameraUsageDescription` / `NSLocationWhenInUseUsageDescription` vào Info.plist?',
        options: [
          'Hệ điều hành tự điền câu mặc định',
          'App bị hệ điều hành chấm dứt (crash) ngay lập tức',
          'App Store tự động thêm giúp khi upload',
        ],
        correctIndex: 1,
        explanation: 'Privacy crash (TCC) xảy ra ngay lúc runtime để ngăn app thu thập quyền trái phép.',
      },
    ],
    sources: [
      {
        title: 'MapKit for SwiftUI — Apple Developer Documentation',
        url: 'https://developer.apple.com/documentation/mapkit/mapkit_for_swiftui',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Xem hướng dẫn dựng Map, Marker, Annotation và MapCameraPosition.',
      },
      {
        title: 'Core ML — Apple Developer Documentation',
        url: 'https://developer.apple.com/documentation/coreml',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Tìm hiểu tích hợp .mlpackage và công cụ Create ML.',
      },
    ],
  },
];
