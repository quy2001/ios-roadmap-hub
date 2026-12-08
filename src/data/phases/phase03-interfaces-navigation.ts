import type { RoadmapTopic } from '../../types/roadmap';

export const PHASE_03_TOPICS: RoadmapTopic[] = [
  {
    id: 'ui-design-apple-hig',
    phaseId: 'interfaces-navigation',
    title: 'Thiết kế giao diện chuẩn iOS — Apple HIG',
    englishTitle: 'UI Design & Human Interface Guidelines (HIG)',
    roadmapNodes: ['UI Design', 'HIG'],
    track: 'core',
    level: 'beginner',
    estimatedMinutes: 20,
    summary:
      'Người dùng iOS kỳ vọng app tuân thủ ngôn ngữ thiết kế tự nhiên của hệ sinh thái Apple: vùng chạm tối thiểu 44x44pt, tôn trọng Safe Area, hỗ trợ Dark Mode và Dynamic Type.',
    keyPoints: [
      'Hit Target tối thiểu: Mọi nút bấm/vùng tương tác phải đạt ít nhất 44×44 points theo chuẩn HIG.',
      'Semantic Colors: Dùng .label, .secondaryLabel, .systemBackground thay cho màu cứng .black/.white để tự động thích nghi Dark Mode & High Contrast.',
      'Dynamic Type: Dùng text styles chuẩn (.body, .headline, .title3) thay cho font size cố định để chữ tự phóng to/thu nhỏ theo cài đặt người dùng.',
      'Navigation Clarity: Tab Bar dưới đáy dùng cho các mục ngang hàng (3–5 tab); nút Back ở góc trên trái và hỗ trợ vuốt từ cạnh trái để quay lại.',
    ],
    flutterBridge: {
      equivalent: 'Cupertino Widgets & ThemeData / MediaQuery',
      keyDifferences: [
        'Trên Flutter nhiều app dùng Material Design cho cả iOS khiến trải nghiệm hơi "lệch chuẩn" Apple (vd: thiếu vuốt cạnh back, hiệu ứng cuộn không có bounce đặc trưng).',
        'Trong iOS native, các component hệ thống (NavigationStack, TabView, Sheet, Alert) tự động đạt chuẩn HIG, Dark Mode, Dynamic Type và Accessibility sẵn.',
      ],
      gotchaFromFlutter:
        'Đừng cố vẽ lại nút Back tùy chỉnh làm mất thao tác vuốt từ mép trái màn hình (interactivePopGestureRecognizer) — người dùng iOS rất khó chịu khi không vuốt back được!',
    },
    examples: [
      {
        title: 'Tôn trọng Touch Target 44×44pt & Semantic Styling trong SwiftUI',
        context: 'Nút đóng nhỏ hoặc icon action trên thanh công cụ',
        language: 'swift',
        badCode: `Button(action: close) {
    Image(systemName: "xmark")
        .font(.system(size: 14)) // Vùng chạm chỉ ~14x14pt, bấm rất dễ trượt!
}
.foregroundColor(.black) // Tàng hình hoàn toàn khi bật Dark Mode!`,
        goodCode: `Button(action: close) {
    Image(systemName: "xmark")
        .font(.body)
        .frame(minWidth: 44, minHeight: 44)
        .contentShape(Rectangle()) // Mở rộng vùng chạm đủ 44x44pt chuẩn HIG
}
.foregroundStyle(.primary) // Tự đổi màu hợp lý cho cả Light và Dark Mode
.accessibilityLabel("Đóng màn hình")`,
        explanation: [
          'frame(minWidth: 44, minHeight: 44) + contentShape(Rectangle()) đảm bảo vùng nhận chạm đạt chuẩn 44pt dù icon nhỏ.',
          '.foregroundStyle(.primary) tự thích ứng Light/Dark Mode.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Mất thao tác vuốt cạnh Back (Swipe-to-back) khi ẩn thanh Navigation Bar mặc định',
        symptom: 'Custom nút Back riêng bằng navigationBarBackButtonHidden(true) rồi người dùng không vuốt mép trái để quay lại được.',
        rootCause: 'Ẩn navigation bar hoặc back button mặc định làm UIKit/SwiftUI vô hiệu hóa interactivePopGestureRecognizer.',
        solution: 'Ưu tiên dùng thanh navigation chuẩn của Apple; nếu bắt buộc custom trên UIKit, cần gán lại navigationController?.interactivePopGestureRecognizer?.delegate.',
        discussionNote: 'App Store Review hoặc người dùng iOS lâu năm đánh giá rất thấp các app phá hỏng cử chỉ điều hướng hệ thống.',
      },
    ],
    bugHunt: {
      prompt: 'QA báo lỗi: Icon tìm kiếm trên màn hình rất khó bấm trên iPhone thật và mất chữ khi bật Dark Mode. Cách sửa chuẩn HIG là gì?',
      buggyCode: `Button(action: onSearch) {
    Image(systemName: "magnifyingglass")
        .foregroundColor(.black)
}`,
      options: [
        {
          id: 'a',
          label: 'Dùng .foregroundStyle(.primary), đặt .frame(minWidth: 44, minHeight: 44) và .contentShape(Rectangle())',
          isCorrect: true,
          explanation: 'Chính xác! Đáp ứng cả vùng chạm tối thiểu 44x44pt lẫn màu ngữ nghĩa thích ứng Dark Mode.',
        },
        {
          id: 'b',
          label: 'Phóng to icon lên 44pt để chữ to bằng cái đĩa',
          isCorrect: false,
          explanation: 'Sai. Icon có thể giữ kích thước vừa mắt (18–22pt), chỉ cần khung nhận chạm đủ 44x44pt.',
        },
        {
          id: 'c',
          label: 'Cố định toàn bộ app luôn ở Light Mode',
          isCorrect: false,
          explanation: 'Tránh trừ trường hợp bất khả kháng; HIG khuyến khích hỗ trợ đầy đủ Dark Mode.',
        },
      ],
    },
    xcodeLab: {
      title: 'Kiểm tra Dark Mode & Dynamic Type trên SwiftUI Preview',
      goal: 'Đảm bảo màn hình không bị vỡ khi user tăng cỡ chữ lớn.',
      steps: [
        'Mở một SwiftUI View có Text, Button và Card.',
        'Trong #Preview, dùng .preferredColorScheme(.dark) và .environment(\\.dynamicTypeSize, .accessibility2).',
        'Quan sát xem text có bị cắt chữ (...) hay đè lên nhau không.',
      ],
      acceptanceCriteria: [
        'Giao diện vẫn đọc rõ ở cả Light/Dark mode và cỡ chữ lớn.',
      ],
      hint: 'Dùng ViewThatFits hoặc cho phép Text xuống dòng thay vì đặt .frame(height:) cố định.',
    },
    quiz: [
      {
        question: 'Kích thước vùng chạm (tap target) tối thiểu theo Apple Human Interface Guidelines là bao nhiêu?',
        options: ['24 × 24 points', '44 × 44 points', '64 × 64 points'],
        correctIndex: 1,
        explanation: '44 × 44 pt là chuẩn tối thiểu Apple quy định cho mọi nút/phần tử tương tác.',
      },
      {
        question: 'Nên dùng gì thay cho Color.black / UIColor.white để hỗ trợ Dark Mode tự động?',
        options: [
          'Semantic colors (.primary, .systemBackground)',
          'Hex color cố định',
          'Opacity 50%',
        ],
        correctIndex: 0,
        explanation: 'Semantic colors tự động ánh xạ sang bảng màu sáng/tối phù hợp của iOS.',
      },
    ],
    sources: [
      {
        title: 'Apple Human Interface Guidelines (HIG)',
        url: 'https://developer.apple.com/design/human-interface-guidelines/',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Đọc phần Foundations (Color, Typography, Accessibility) và Patterns (Navigation, Modality).',
      },
      {
        title: 'HIG — Layout & Dark Mode Best Practices',
        url: 'https://developer.apple.com/design/human-interface-guidelines/layout',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Quy chuẩn Safe Area, Hit Target 44×44pt, Visual Hierarchy và Adaptive Layout.',
      },
    ],
  },
  {
    id: 'uikit-navigation',
    phaseId: 'interfaces-navigation',
    title: 'Điều hướng trong UIKit (Push, Present & Modal)',
    englishTitle: 'UIKit Navigation (Navigation Controllers, Segues, Modals)',
    roadmapNodes: [
      'UIKit Navigation',
      'Views, View Controllers',
      'Navigation Controllers, Segues',
      'Navigation Stacks',
      'Pushing Presenting',
      'Modals and Navigation',
    ],
    track: 'uikit',
    level: 'beginner',
    estimatedMinutes: 25,
    summary:
      'Phân biệt rạch ròi hai cơ chế điều hướng cốt lõi của UIKit: Push trong Navigation Stack (luồng phân cấp) và Present Modal (tác vụ phụ/tạm thời).',
    keyPoints: [
      'pushViewController(_:animated:): Đẩy màn hình mới vào UINavigationController (đi theo chiều sâu: Danh sách -> Chi tiết), có nút Back và vuốt cạnh.',
      'present(_:animated:): Hiện màn hình dạng Modal (trượt từ dưới lên, dạng Sheet hoặc FullScreen) cho tác vụ độc lập như Tạo mới, Lọc, Đăng nhập.',
      'Tránh lạm dụng Storyboard Segues vì truyền dữ liệu phải ép kiểu trong prepare(for:sender:) rất dễ sai sót; ưu tiên khởi tạo ViewController bằng code (Dependency Injection qua init) hoặc Coordinator.',
      'Nếu muốn màn hình Modal có thanh tiêu đề và nút Đóng/Lưu riêng, hãy bọc nó trong một UINavigationController mới trước khi present.',
    ],
    flutterBridge: {
      equivalent: 'Navigator.push / showModalBottomSheet',
      keyDifferences: [
        'pushViewController ↔ Navigator.push(MaterialPageRoute).',
        'present(vc) với modalPresentationStyle = .pageSheet ↔ showModalBottomSheet(isScrollControlled: true).',
        'Đóng màn hình: popViewController (nếu là push) và dismiss(animated: true) (nếu là present).',
      ],
      gotchaFromFlutter:
        'Trong Flutter bạn chỉ gọi Navigator.pop() cho cả màn hình lẫn dialog/bottom sheet. Trong UIKit, gọi popViewController lên một màn hình đang được present sẽ không có tác dụng — phải gọi dismiss(animated:)!',
    },
    examples: [
      {
        title: 'Push vs Present Modal với Dependency Injection sạch bằng Code',
        context: 'Mở chi tiết sản phẩm (Push) và mở bộ lọc (Modal Sheet)',
        language: 'swift',
        badCode: `// Dùng Storyboard Segue: phụ thuộc String identifier và ép kiểu dễ crash
override func prepare(for segue: UIStoryboardSegue, sender: Any?) {
    if segue.identifier == "showDetail" {
        let vc = segue.destination as! DetailViewController
        vc.productId = selectedId // Nếu quên set productId, DetailVC vẫn mở ra nhưng rỗng!
    }
}`,
        goodCode: `// Cách chuẩn thực tế: Inject thẳng dữ liệu bắt buộc qua init
func openProductDetail(id: String) {
    let detailVC = ProductDetailViewController(productId: id)
    navigationController?.pushViewController(detailVC, animated: true)
}

func openFilterModal() {
    let filterVC = FilterViewController()
    let nav = UINavigationController(rootViewController: filterVC)
    if let sheet = nav.sheetPresentationController {
        sheet.detents = [.medium(), .large()] // Bottom sheet native từ iOS 15+
        sheet.prefersGrabberVisible = true
    }
    present(nav, animated: true)
}`,
        explanation: [
          'Khởi tạo DetailViewController(productId: id) đảm bảo compile-time không thể thiếu dữ liệu đầu vào.',
          'UISheetPresentationController (iOS 15+) hỗ trợ Bottom Sheet nhiều nấc (.medium, .large) cực đẹp tương tự Flutter.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Cảnh báo "Attempt to present VC while a presentation is in progress"',
        symptom: 'Gọi present() hai lần liên tiếp (vd: user bấm nhanh 2 lần hoặc 2 API cùng báo lỗi hiện Alert) làm Alert thứ 2 không hiện.',
        rootCause: 'UIKit chỉ cho phép một ViewController present một modal tại một thời điểm.',
        solution: 'Kiểm tra presentedViewController == nil hoặc gom queue thông báo / disable nút trong lúc đang present.',
        discussionNote: 'Rất thường gặp khi 2 API fail cùng lúc và cùng gọi showErrorAlert() trên màn hình hiện tại.',
      },
    ],
    bugHunt: {
      prompt: 'Bạn vừa mở màn hình LoginViewController bằng `present(loginNav, animated: true)`. Nút "Hủy" bên trong LoginViewController gọi dòng lệnh nào dưới đây nhưng KHÔNG đóng được màn hình?',
      buggyCode: `@objc func didTapCancel() {
    navigationController?.popViewController(animated: true)
}`,
      options: [
        {
          id: 'a',
          label: 'Vì màn hình đang được mở dạng Modal (present) và là root của loginNav nên phải gọi dismiss(animated: true)',
          isCorrect: true,
          explanation: 'Chuẩn xác! popViewController chỉ pop khi có màn hình nằm trước nó trong cùng Navigation Stack; đóng cả modal phải dùng dismiss(animated: true).',
        },
        {
          id: 'b',
          label: 'Do thiếu animated: false',
          isCorrect: false,
          explanation: 'Sai. animated true hay false không ảnh hưởng logic đóng modal.',
        },
        {
          id: 'c',
          label: 'Do chưa gọi super.viewDidDisappear',
          isCorrect: false,
          explanation: 'Sai hoàn toàn.',
        },
      ],
    },
    xcodeLab: {
      title: 'Dựng luồng Push chi tiết & Bottom Sheet Modal trong UIKit',
      goal: 'Thành thạo UINavigationController và UISheetPresentationController.',
      steps: [
        'Tạo RootViewController đặt trong UINavigationController.',
        'Thêm 2 nút: "Xem chi tiết" (dùng pushViewController) và "Mở bộ lọc" (dùng present với sheetPresentationController.detents = [.medium(), .large()]).',
        'Trong FilterVC, thêm nút Đóng gọi dismiss(animated: true).',
      ],
      acceptanceCriteria: [
        'Màn hình chi tiết vuốt cạnh trái để quay lại mượt mà.',
        'Bộ lọc mở dạng bottom sheet kéo lên xuống được và đóng bằng nút Đóng.',
      ],
      hint: 'Trong SceneDelegate, gán window.rootViewController = UINavigationController(rootViewController: RootViewController()).',
    },
    quiz: [
      {
        question: 'API nào của UIKit (từ iOS 15+) dùng để tạo Bottom Sheet kéo nửa màn hình (.medium) hoặc toàn màn hình (.large)?',
        options: ['UISheetPresentationController', 'UIAlertController', 'UITabBarController'],
        correctIndex: 0,
        explanation: 'UISheetPresentationController nằm trên thuộc tính sheetPresentationController của ViewController được present.',
      },
      {
        question: 'Tại sao nhiều team iOS hạn chế dùng Storyboard Segues ở dự án lớn?',
        options: [
          'Segues không hỗ trợ animation',
          'Segues ép kiểu lỏng lẻo trong prepare(for:sender:), khó truyền tham số non-optional qua init và dễ conflict Git',
          'Apple đã xóa Storyboard khỏi Xcode',
        ],
        correctIndex: 1,
        explanation: 'Tạo ViewController bằng code (kèm custom init hoặc Coordinator) an toàn kiểu hơn hẳn.',
      },
    ],
    sources: [
      {
        title: 'UINavigationController — Apple Developer Documentation',
        url: 'https://developer.apple.com/documentation/uikit/uinavigationcontroller',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Đọc phần Managing the Navigation Stack và Displaying a Navigation Bar.',
      },
      {
        title: 'UISheetPresentationController — Apple Developer',
        url: 'https://developer.apple.com/documentation/uikit/uisheetpresentationcontroller',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Cách cấu hình Bottom Sheet chuẩn iOS 15+.',
      },
    ],
  },
  {
    id: 'swiftui-navigation',
    phaseId: 'interfaces-navigation',
    title: 'Điều hướng trong SwiftUI (NavigationStack & Sheets)',
    englishTitle: 'SwiftUI Navigation (NavigationStack, NavigationLink, Modals)',
    roadmapNodes: [
      'SwiftUI Navigation',
      'Navigation Stacks',
      'Navigation View',
      'NavigationLink',
      'Presenting / Dismissing views',
    ],
    track: 'swiftui',
    level: 'intermediate',
    estimatedMinutes: 25,
    summary:
      'Giải thích cách điều hướng màn hình trong SwiftUI hiện đại: vì sao `NavigationView` cũ bị thay bằng `NavigationStack`, cách đẩy màn hình theo kiểu dữ liệu (`NavigationLink(value:)` + `.navigationDestination`), cách quay về trang chủ ngay lập tức, và mở Modal với `.sheet`.',
    concepts: [
      {
        heading: '1. Hai cơ chế chuyển màn hình trong SwiftUI: Push (`NavigationStack`) và Modal (`.sheet`)',
        narrative: [
          'Trong iOS có 2 cách chuyển màn hình chính: **Push** theo chiều sâu (Danh sách -> Chi tiết, có nút Back và vuốt từ mép trái để quay lại) và **Modal** (trượt từ dưới lên che màn hình cũ, dùng cho thao tác phụ như Thêm mới, Lọc, Đăng nhập).',
          'Từ iOS 16+, để làm **Push**, bạn bọc màn hình gốc trong **`NavigationStack`** (không dùng `NavigationView` cũ). Ở mỗi dòng bấm được, bạn dùng `NavigationLink("Xem", value: id)` chỉ truyền **dữ liệu định danh** chứ chưa khởi tạo màn hình đích, rồi khai báo một khối `.navigationDestination(for: String.self) { id in DetailView(id: id) }` ở ngoài danh sách.',
          'Để làm **Modal**, bạn gắn `.sheet(item: $selectedItem)` (trượt nửa/toàn màn hình, người dùng có thể kéo xuống để đóng) hoặc `.fullScreenCover(item: $selectedItem)` (che kín 100%, phải bấm nút đóng).',
        ],
        codeSnippet: `NavigationStack(path: $path) {
    List(items) { item in
        NavigationLink(item.name, value: item) // Chỉ gắn giá trị, rất nhẹ!
    }
    .navigationDestination(for: Item.self) { item in
        ItemDetailView(item: item)
    }
}`,
        codeCaption: 'Cặp bài trùng chuẩn mực: NavigationLink(value:) + navigationDestination(for:)',
      },
      {
        heading: '2. Điều khiển chuyển trang bằng code (`path`) và đóng màn hình (`dismiss`)',
        narrative: [
          'Khi bạn truyền `NavigationStack(path: $path)` với `@State private var path: [Route] = []`, toàn bộ lịch sử các màn hình đang mở chính là một mảng bình thường: muốn mở thêm màn hình chỉ cần `path.append(.checkout)`; muốn lùi 1 bước gọi `path.removeLast()`; muốn **về thẳng trang chủ** sau khi thanh toán xong chỉ cần `path.removeAll()`!',
          'Còn từ bên trong bất kỳ màn hình con nào (dù mở bằng Push hay `.sheet`), để tự đóng chính nó, bạn khai báo `@Environment(\\.dismiss) private var dismiss` rồi gọi `dismiss()`.',
        ],
      },
    ],
    keyPoints: [
      'Luôn dùng NavigationStack (iOS 16+) thay cho NavigationView (đã deprecated).',
      'Ưu tiên NavigationLink(value:) kết hợp .navigationDestination(for:) thay vì khởi tạo đích đến trực tiếp trong danh sách (tránh tạo sẵn hàng trăm View đích tốn RAM).',
      'Dùng @State private var path = NavigationPath() (hoặc mảng enum Route) để điều khiển push, pop, popToRoot, và Deep Link bằng code (tương tự GoRouter).',
      'Dùng .sheet(item:) hoặc .fullScreenCover(item:) cho modal phụ thuộc model thay vì nhiều biến Bool rời rạc.',
    ],
    flutterBridge: {
      equivalent: 'GoRouter / Navigator 2.0 (Declarative Routing)',
      keyDifferences: [
        'NavigationView cũ giống Navigator 1.0 lồng ghép khó kiểm soát. NavigationStack + NavigationPath giống Navigator 2.0 / GoRouter: trạng thái stack là một mảng dữ liệu thuần túy!',
        'Muốn "Pop về trang chủ" (popUntil first): chỉ cần set path = NavigationPath() hoặc path.removeAll()!',
        'Đóng sheet hoặc pop màn hình hiện tại: gọi @Environment(\\.dismiss) private var dismiss rồi gọi dismiss().',
      ],
      gotchaFromFlutter:
        'Nếu dùng NavigationLink(destination: DetailView()) trong List dài, SwiftUI có thể khởi tạo trước struct DetailView của các dòng chưa bấm. Luôn dùng dạng value + .navigationDestination!',
    },
    examples: [
      {
        title: 'Data-driven NavigationStack & Deep Link / Pop-to-root',
        context: 'Quản lý luồng nhiều bước (Order -> Payment -> Success -> Về Home)',
        language: 'swift',
        badCode: `// NavigationView đã lỗi thời và lồng NavigationLink(destination:) rất khó Pop to Root
NavigationView {
    List(products) { product in
        NavigationLink(destination: ProductDetailView(product: product)) {
            Text(product.name)
        }
    }
}`,
        goodCode: `enum AppRoute: Hashable {
    case productDetail(id: String)
    case checkout
}

struct ShopHomeView: View {
    @State private var path: [AppRoute] = []
    let productIds = ["p1", "p2", "p3"]

    var body: some View {
        NavigationStack(path: $path) {
            List(productIds, id: \\.self) { id in
                NavigationLink("Sản phẩm \\(id)", value: AppRoute.productDetail(id: id))
            }
            .navigationTitle("Cửa hàng")
            .navigationDestination(for: AppRoute.self) { route in
                switch route {
                case .productDetail(let id):
                    VStack(spacing: 16) {
                        Text("Chi tiết \\(id)")
                        Button("Thanh toán") { path.append(.checkout) }
                    }
                case .checkout:
                    Button("Hoàn tất & Về trang chủ") {
                        path.removeAll() // Pop-to-root chỉ với 1 dòng!
                    }
                }
            }
        }
    }
}`,
        explanation: [
          'path là mảng [AppRoute] thuần túy: thêm phần tử để Push, removeLast() để Pop, removeAll() để Pop-to-root.',
          'Dễ dàng nhận Deep Link từ Push Notification và gán thẳng path = [.productDetail(id: "123")] để nhảy sâu vào đúng màn hình.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Đặt .navigationDestination bên trong LazyVStack hoặc List row',
        symptom: 'Bấm vào dòng trong List không chuyển trang hoặc Xcode in warning "A navigationDestination for X was placed inside a lazy container".',
        rootCause: 'navigationDestination bị gắn bên trong cell chưa render hoặc gắn lặp lại cho mỗi row.',
        solution: 'Luôn đặt .navigationDestination(for:) ở cấp bên ngoài List / ScrollView / LazyVStack.',
        discussionNote: 'Đây là lỗi rất phổ biến khi chuyển từ NavigationView cũ sang NavigationStack.',
      },
    ],
    bugHunt: {
      prompt: 'Đoạn code dưới đây dùng .sheet với 2 biến Bool riêng biệt rất dễ bị bug chỉ mở được 1 hoặc mất đồng bộ dữ liệu. Cách viết chuẩn SwiftUI hơn là gì?',
      buggyCode: `@State private var showDetail = false
@State private var selectedItem: Item?
// ...
.sheet(isPresented: $showDetail) {
    if let item = selectedItem { ItemDetailView(item: item) }
}`,
      options: [
        {
          id: 'a',
          label: 'Dùng .sheet(item: $selectedItem) { item in ItemDetailView(item: item) } và bỏ biến showDetail',
          isCorrect: true,
          explanation: 'Chính xác! Dùng .sheet(item:) giúp dữ liệu và trạng thái mở sheet làm một nguồn sự thật duy nhất (Single Source of Truth), không bao giờ bị sheet trắng.',
        },
        {
          id: 'b',
          label: 'Thêm DispatchQueue.main.asyncAfter 0.5s trước khi bật showDetail',
          isCorrect: false,
          explanation: 'Sai. Hack delay không giải quyết tận gốc vấn đề hai nguồn trạng thái tách rời.',
        },
        {
          id: 'c',
          label: 'Đổi sang fullScreenCover(isPresented:)',
          isCorrect: false,
          explanation: 'Sai. Vẫn gặp đúng vấn đề quản lý 2 biến tách rời.',
        },
      ],
    },
    xcodeLab: {
      title: 'Dựng luồng Onboarding / Checkout 3 bước với NavigationStack',
      goal: 'Làm chủ NavigationPath, pop-to-root và .sheet(item:).',
      steps: [
        'Định nghĩa enum Route: Hashable có ít nhất 2 màn hình con.',
        'Dựng NavigationStack(path: $path) hỗ trợ nút "Đi tới bước tiếp" và nút "Về trang chủ" gọi path.removeAll().',
        'Thêm một nút mở Modal dùng .sheet(item:) kèm nút Đóng gọi @Environment(\\.dismiss).',
      ],
      acceptanceCriteria: [
        'Không dùng NavigationView deprecated.',
        'Bấm "Về trang chủ" ở bước 3 quay thẳng về màn hình gốc mượt mà.',
      ],
      hint: 'Nếu dùng nhiều kiểu dữ liệu route khác nhau, dùng NavigationPath() thay cho [AppRoute].',
    },
    quiz: [
      {
        question: 'Để đóng màn hình hiện tại (cả Push lẫn Sheet) từ bên trong View con ở SwiftUI, bạn dùng gì?',
        options: [
          '@Environment(\\.dismiss) private var dismiss',
          'self.navigationController?.pop()',
          'UIApplication.shared.close()',
        ],
        correctIndex: 0,
        explanation: '@Environment(\\.dismiss) hoạt động thống nhất cho cả màn hình được push trong NavigationStack lẫn modal sheet.',
      },
      {
        question: 'Lợi thế lớn nhất của NavigationStack(path:) so với NavigationView cũ là gì?',
        options: [
          'Chỉ chạy được trên iPad',
          'Điều khiển Push/Pop/Pop-to-root/Deep link trực tiếp bằng dữ liệu (programmatic navigation)',
          'Không cần Hashable',
        ],
        correctIndex: 1,
        explanation: 'NavigationStack tách biệt trạng thái ngăn xếp điều hướng thành dữ liệu thuần túy, giải quyết triệt để bài toán deep link.',
      },
    ],
    sources: [
      {
        title: 'Migrating to new navigation types — Apple Developer',
        url: 'https://developer.apple.com/documentation/swiftui/migrating-to-new-navigation-types',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Hướng dẫn chính thức chuyển từ NavigationView sang NavigationStack.',
      },
      {
        title: 'SwiftUI NavigationStack Explained',
        url: 'https://www.hackingwithswift.com/articles/253/whats-new-in-swiftui-for-ios-16',
        provider: 'Hacking with Swift',
        kind: 'community',
        note: 'Ví dụ chi tiết về NavigationPath và lưu/khôi phục trạng thái điều hướng.',
      },
    ],
  },
  {
    id: 'animations-core-lottie',
    phaseId: 'interfaces-navigation',
    title: 'Animation trên iOS: Core Animation, SwiftUI & Lottie',
    englishTitle: 'Core Animation, SwiftUI Animations & Lottie',
    roadmapNodes: ['Core Animation', 'Basics / Creating Animations', 'Lottie'],
    track: 'swiftui',
    level: 'intermediate',
    estimatedMinutes: 25,
    summary:
      'iOS nổi tiếng với chuyển động mượt mà ở 60/120fps (ProMotion). Hiểu cách SwiftUI animation, UIKit Core Animation (CALayer) và Lottie hoạt động giúp tạo UX mượt mà mà không đốt pin/CPU.',
    keyPoints: [
      'Core Animation chạy trên Render Server riêng biệt ngoài ứng dụng nên đạt hiệu năng rất cao khi animate opacity, transform, position của CALayer.',
      'Trong SwiftUI, withAnimation(.spring(...)) tạo chuyển động vật lý tự nhiên; matchedGeometryEffect giúp tạo hiệu ứng chuyển cảnh Shared Element (Hero animation).',
      'Với UIKit, ưu tiên UIView.animate / UIViewPropertyAnimator thay vì tự cấu hình CABasicAnimation trừ khi animate các thuộc tính layer đặc biệt (như strokeEnd, shadowPath).',
      'Lottie (lottie-ios của Airbnb) dùng để phát các file JSON vector xuất từ After Effects (Onboarding, Loading, Empty state, Success checkmark).',
    ],
    flutterBridge: {
      equivalent: 'ImplicitlyAnimatedWidgets (AnimatedContainer), AnimationController, Hero & Lottie Flutter',
      keyDifferences: [
        'withAnimation { isExpanded.toggle() } trong SwiftUI gọn tương tự AnimatedContainer bên Flutter.',
        'Hero widget bên Flutter ↔ .matchedGeometryEffect(id:in:) bên SwiftUI.',
        'Rive / Lottie package bên Flutter ↔ airbnb/lottie-ios (cùng lõi file JSON Lottie).',
      ],
      gotchaFromFlutter:
        'Không cần tạo TickerProvider / AnimationController thủ công cho đa số animation trong SwiftUI — chỉ khi cần scrub theo cử chỉ kéo thả hoặc KeyframeAnimator phức tạp mới cần API chuyên sâu.',
    },
    examples: [
      {
        title: 'SwiftUI Spring Animation + Matched Geometry & Tối ưu hiệu năng',
        context: 'Chuyển trạng thái nút hoặc thẻ sản phẩm mượt 120fps',
        language: 'swift',
        badCode: `// Thay đổi width/height của View phức tạp liên tục khiến Auto Layout hoặc Text tính lại layout mỗi frame
Text("Nội dung dài...")
    .font(.system(size: isExpanded ? 32 : 16)) // Animate font size gây nhảy giật layout!`,
        goodCode: `struct PulseButton: View {
    @State private var isPressed = false

    var body: some View {
        Button {
            withAnimation(.spring(response: 0.35, dampingFraction: 0.65)) {
                isPressed.toggle()
            }
        } label: {
            Text("Đăng ký ngay")
                .font(.headline)
                .padding(.horizontal, 24)
                .padding(.vertical, 14)
                .background(.blue, in: Capsule())
                .foregroundStyle(.white)
                // Dùng scaleEffect (GPU transform) thay vì đổi fontSize -> Mượt 120fps!
                .scaleEffect(isPressed ? 0.94 : 1.0)
        }
        .buttonStyle(.plain)
    }
}`,
        explanation: [
          'scaleEffect và opacity tác động trực tiếp ở tầng GPU transform nên cực nhẹ và mượt.',
          'Animation kiểu .spring tự nhiên và phù hợp với ngôn ngữ vật lý của iOS hơn linear.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Implicit .animation(_:) cũ gây animate cả những thứ không mong muốn',
        symptom: 'Mở màn hình lên thấy toàn bộ chữ và ảnh bay từ góc trái vào giữa màn hình một cách kỳ lạ.',
        rootCause: 'Dùng .animation(.default) không truyền tham số value: nên mọi thay đổi layout ban đầu cũng bị animate.',
        solution: 'Luôn dùng .animation(.spring(), value: triggerState) hoặc bọc thay đổi trong withAnimation { ... }.',
        discussionNote: 'Apple đã chính thức deprecate .animation(_:) không có value: từ iOS 15 vì lỗi này xảy ra quá thường xuyên.',
      },
    ],
    bugHunt: {
      prompt: 'Màn hình đang dùng LottieAnimationView nhưng khi người dùng cuộn qua khỏi màn hình hoặc đóng tab, CPU vẫn chạy 25% do animation lặp vô tận. Cách xử lý đúng là gì?',
      buggyCode: `// Setup Lottie loop vô tận nhưng quên dừng khi View biến mất
animationView.loopMode = .loop
animationView.play()`,
      options: [
        {
          id: 'a',
          label: 'Dừng animation trong viewWillDisappear / .onDisappear (animationView.stop() hoặc pause()) và chỉ play() khi xuất hiện',
          isCorrect: true,
          explanation: 'Chính xác! Nhiều Lottie JSON phức tạp chứa mask/gradient ngốn CPU/GPU; dừng khi ẩn giúp tiết kiệm pin và tránh giật scroll.',
        },
        {
          id: 'b',
          label: 'Đổi loopMode sang .autoReverse',
          isCorrect: false,
          explanation: 'Sai. autoReverse vẫn chạy lặp vô tận và tốn tài nguyên.',
        },
        {
          id: 'c',
          label: 'Đặt animationView.isHidden = true mà vẫn để play()',
          isCorrect: false,
          explanation: 'Một số phiên bản vẫn tính toán frame nếu không stop/pause rõ ràng.',
        },
      ],
    },
    xcodeLab: {
      title: 'Tạo hiệu ứng thẻ mở rộng bằng matchedGeometryEffect trong SwiftUI',
      goal: 'Làm chủ Hero transition giữa 2 trạng thái View.',
      steps: [
        'Khai báo @Namespace private var cardNamespace.',
        'Tạo 2 trạng thái thẻ thu gọn (hình tròn/card nhỏ) và mở rộng (banner lớn) dùng chung .matchedGeometryEffect(id: "card", in: cardNamespace).',
        'Toggle trạng thái bên trong withAnimation(.spring(duration: 0.4)).',
      ],
      acceptanceCriteria: [
        'Thẻ phóng to/thu nhỏ mượt mà giữa 2 vị trí.',
        'Chỉ dùng .animation(..., value:) hoặc withAnimation, không dùng API deprecated.',
      ],
      hint: 'Đặt .matchedGeometryEffect trước .frame() và đảm bảo ở mỗi thời điểm chỉ có một View hiển thị với cùng id.',
    },
    quiz: [
      {
        question: 'Thuộc tính nào sau đây Core Animation / GPU xử lý mượt nhất mà không bắt layout engine tính lại toàn bộ subview?',
        options: ['opacity và transform (scaleEffect)', 'font size', 'Auto Layout height constraint với hàng chục subview bên trong'],
        correctIndex: 0,
        explanation: 'Opacity và Transform diễn ra trực tiếp trên GPU render server.',
      },
      {
        question: 'Thư viện phổ biến nhất để chạy animation vector JSON xuất từ After Effects trên iOS là gì?',
        options: ['Alamofire', 'lottie-ios (Airbnb)', 'SwiftLint'],
        correctIndex: 1,
        explanation: 'lottie-ios cho phép render trực tiếp file JSON vector sắc nét ở mọi độ phân giải.',
      },
    ],
    sources: [
      {
        title: 'Core Animation Programming Guide — Apple Developer',
        url: 'https://developer.apple.com/documentation/quartzcore',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Tìm hiểu CALayer, CABasicAnimation và cơ chế Render Server.',
      },
      {
        title: 'Lottie for iOS (Official GitHub Repository)',
        url: 'https://github.com/airbnb/lottie-ios',
        provider: 'Airbnb',
        kind: 'repo',
        note: 'Xem phần SwiftUI LottieView tích hợp sẵn từ bản 4.x và tối ưu RenderingEngine.',
      },
    ],
  },
];
