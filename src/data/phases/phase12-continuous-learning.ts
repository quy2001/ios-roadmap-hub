import type { RoadmapTopic } from '../../types/roadmap';

export const PHASE_12_TOPICS: RoadmapTopic[] = [
  {
    id: 'aso-wwdc-continuous-learning',
    phaseId: 'continuous-learning',
    title: 'ASO & Cập nhật công nghệ liên tục theo WWDC / Swift Evolution',
    englishTitle: 'App Store Optimization (ASO) & Keeping Updated with WWDC',
    roadmapNodes: [
      'Continuous Learning',
      'App Store Optimization (ASO)',
      'Keeping Updated with WWDC',
      'Latest Swift Version',
      'Latest iOS SDK',
      'New Feature Announcements',
    ],
    track: 'production',
    level: 'intermediate',
    estimatedMinutes: 20,
    summary:
      'Hệ sinh thái Apple thay đổi hàng năm vào tháng 6 (WWDC) và tháng 9 (ra mắt iPhone/iOS mới). Nắm vững cách tối ưu hiển thị App Store (ASO) và chiến lược cập nhật Swift/iOS SDK giúp sản phẩm luôn tăng trưởng và không tụt hậu.',
    keyPoints: [
      'App Store Optimization (ASO): Tối ưu Title (30 ký tự), Subtitle (30 ký tự) và Keywords (100 ký tự, phân cách bởi dấu phẩy không khoảng trắng), cộng thêm Screenshot rõ giá trị & App Preview Video.',
      'Đừng bỏ qua In-App Ratings (`SKStoreReviewController` / `requestReview`): hỏi đánh giá 5 sao đúng khoảnh khắc người dùng vừa hoàn thành một tác vụ vui (chứ không hỏi ngay lúc vừa mở app!).',
      'Theo dõi WWDC hàng năm (tháng 6): Xem các session "Platforms State of the Union", "What’s new in Swift", "What’s new in SwiftUI / Xcode".',
      'Chiến lược nâng cấp iOS SDK thực tế: Apple thường đặt hạn chót (tháng 4 năm sau) bắt buộc build app bằng Xcode/iOS SDK mới nhất. Hãy dùng `#available(iOS 18, *)` để áp dụng tính năng mới mà vẫn hỗ trợ máy đời cũ (N-1 hoặc N-2, tức iOS hiện tại trừ 1–2 phiên bản).',
    ],
    flutterBridge: {
      equivalent: 'Store Listing Optimization & nâng cấp Flutter SDK / Xcode hàng năm',
      keyDifferences: [
        'Kể cả khi làm Flutter, mỗi năm đến tháng 4 Apple vẫn yêu cầu nâng Xcode SDK mới nhất để nộp app lên App Store — người biết Native WWDC sẽ xử lý thay đổi SDK (như Privacy Manifest hay UIKit deprecation) nhanh hơn hẳn.',
        'Apple cho phép làm A/B Testing icon & screenshot ngay trên App Store Connect thông qua **Product Page Optimization** và **Custom Product Pages**.',
      ],
      gotchaFromFlutter:
        'Trong ô Keywords 100 ký tự trên App Store Connect, đừng viết lại những từ đã có ở App Name hoặc Subtitle, và đừng thêm dấu cách sau dấu phẩy (viết `chi tiêu,ngân sách,sổ thu chi` thay vì `chi tiêu, ngân sách`) để tiết kiệm từng ký tự quý giá!',
    },
    examples: [
      {
        title: 'Kiểm tra phiên bản iOS an toàn (#available) & Xin đánh giá đúng thời điểm',
        context: 'Áp dụng API iOS mới nhưng vẫn hỗ trợ iOS thấp hơn, và gọi xin review hợp lý',
        language: 'swift',
        badCode: `// Xin đánh giá ngay khi vừa mở App -> Gây khó chịu và tỷ lệ 1 sao cao!
struct HomeView: View {
    @Environment(\\.requestReview) var requestReview
    var body: some View {
        Text("Home").onAppear { requestReview() }
    }
}`,
        goodCode: `import StoreKit
import SwiftUI

struct OrderSuccessView: View {
    @Environment(\\.requestReview) private var requestReview
    @AppStorage("completedOrdersCount") private var completedOrdersCount = 0

    var body: some View {
        VStack(spacing: 16) {
            Text("Đặt hàng thành công!")
                .font(.title2.bold())
        }
        .onAppear {
            completedOrdersCount += 1
            // Chỉ gợi ý đánh giá sau khi user đã trải nghiệm thành công vài lần
            if completedOrdersCount == 3 || completedOrdersCount == 10 {
                requestReview()
            }
        }
    }
}`,
        explanation: [
          'Chỉ gọi requestReview() ở "happy moment" (sau khi hoàn thành tác vụ thành công) và giới hạn tần suất (Apple cũng giới hạn tối đa 3 lần/365 ngày).',
          'Khi dùng API mới của iOS mới nhất, bọc bằng `if #available(iOS 18, *) { ... } else { ... }` để giữ tương thích cho người dùng iOS cũ.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Nâng Deployment Target lên quá cao làm mất lượng lớn người dùng chưa nâng cấp iOS',
        symptom: 'Sửa Minimum Deployments lên iOS 18 ngay khi vừa ra mắt khiến 30–40% người dùng không cài/cập nhật được app.',
        rootCause: 'Không kiểm tra tỷ lệ người dùng theo từng bản iOS trước khi nâng Deployment Target.',
        solution: 'Hầu hết sản phẩm thương mại giữ Minimum Deployment ở `N - 2` (hoặc `N - 1` cho app mới) và kiểm tra số liệu thực tế trên App Store Connect Analytics / Firebase trước khi nâng.',
        discussionNote: 'Cuối mỗi năm, cộng đồng iOS thường thảo luận sôi nổi xem có nên nâng lên iOS 16/17 hay chưa dựa trên Adoption Rate của Apple.',
      },
    ],
    bugHunt: {
      prompt: 'Bạn tối ưu 100 ký tự từ khóa (Keywords) cho app "Quản lý Chi Tiêu" trên App Store Connect. Cách điền nào dưới đây tận dụng chuẩn ASO nhất?',
      buggyCode: `App Name: Sổ Chi Tiêu - Quản Lý Tiền
Keywords field: "Sổ Chi Tiêu, Quản Lý Tiền, ví điện tử, tiết kiệm, ngân sách, tài chính cá nhân"`,
      options: [
        {
          id: 'a',
          label: 'Bỏ các từ đã có trong App Name ("Sổ Chi Tiêu", "Quản Lý Tiền") và bỏ khoảng trắng sau dấu phẩy để nhét thêm được nhiều từ khóa mới',
          isCorrect: true,
          explanation: 'Chính xác! App Store tự động đánh chỉ mục từ App Name và Subtitle; lặp lại trong Keywords chỉ làm lãng phí quỹ 100 ký tự.',
        },
        {
          id: 'b',
          label: 'Lặp lại tên App 3 lần trong Keywords để tăng thứ hạng',
          isCorrect: false,
          explanation: 'Sai. Thuật toán App Store không tính điểm cộng khi lặp từ khóa.',
        },
        {
          id: 'c',
          label: 'Đưa tên đối thủ cạnh tranh nổi tiếng vào App Name',
          isCorrect: false,
          explanation: 'Sai và có thể bị Apple từ chối/gỡ app vì vi phạm thương hiệu (Metadata Guideline 2.3).',
        },
      ],
    },
    xcodeLab: {
      title: 'Thực hành tương thích đa phiên bản iOS (#available) & Khai thác WWDC',
      goal: 'Viết View hỗ trợ cả iOS mới lẫn iOS cũ và biết cách tra cứu WWDC.',
      steps: [
        'Đặt Minimum Deployments của project là iOS 16.0.',
        'Sử dụng một API mới của iOS 17+ (ví dụ `.symbolEffect` hoặc `ContentUnavailableView`) và bọc trong `if #available(iOS 17, *)` (hoặc ViewModifier tương ứng).',
        'Truy cập developer.apple.com/videos và tìm 1 session WWDC về SwiftUI hoặc Swift 6 để đọc phần Code Transcript.',
      ],
      acceptanceCriteria: [
        'Project biên dịch sạch không báo warning availability khi Minimum Deployment là iOS 16.0.',
      ],
      hint: 'Trong Apple Developer app (hoặc web developer.apple.com/videos), bạn có thể copy thẳng code snippet từ tab Code của mọi bài nói chuyện WWDC.',
    },
    quiz: [
      {
        question: 'Trong cấu hình ASO trên App Store Connect, trường Keywords cho phép tối đa bao nhiêu ký tự?',
        options: ['50 ký tự', '100 ký tự', '500 ký tự'],
        correctIndex: 1,
        explanation: 'Trường Keywords giới hạn đúng 100 ký tự cho mỗi bản địa hóa (localization).',
      },
      {
        question: 'Cú pháp nào trong Swift dùng để kiểm tra thiết bị đang chạy từ phiên bản iOS trở lên để gọi API mới một cách an toàn?',
        options: ['#if os(iOS)', 'if #available(iOS 17, *)', '@MainActor'],
        correctIndex: 1,
        explanation: '#if os(iOS) kiểm tra nền tảng lúc biên dịch; if #available(iOS 17, *) kiểm tra phiên bản hệ điều hành lúc chạy.',
      },
    ],
    sources: [
      {
        title: 'Apple Developer Videos (WWDC Sessions)',
        url: 'https://developer.apple.com/videos/',
        provider: 'Apple Developer',
        kind: 'wwdc',
        note: 'Nguồn cập nhật chính thức số 1 mỗi năm về Swift, SwiftUI, Xcode và iOS SDK mới.',
      },
      {
        title: 'Swift Evolution Proposals',
        url: 'https://github.com/swiftlang/swift-evolution',
        provider: 'Swift.org',
        kind: 'official',
        note: 'Theo dõi các tính năng ngôn ngữ Swift mới được chấp thuận và sắp ra mắt.',
      },
    ],
  },
];
