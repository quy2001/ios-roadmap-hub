import type { RoadmapTopic } from '../../types/roadmap';

export const PHASE_02_TOPICS: RoadmapTopic[] = [
  {
    id: 'xcode-ide-debugger',
    phaseId: 'xcode-components',
    title: 'Làm chủ Xcode IDE & LLDB Debugger',
    englishTitle: 'Xcode Setup, Navigation, Debugger & Interface Builder',
    roadmapNodes: [
      'Xcode',
      'Setting Up (Installing, Preferences, New Project)',
      'Navigating (Interface overview, Toolbar, Navigators, Editors, Project Files, Groups)',
      'Debugger (Breakpoints, Debug Navigator, Stepping)',
      'Interface Builder (IBOutlets, IBActions, Auto layout)',
    ],
    track: 'core',
    level: 'beginner',
    estimatedMinutes: 30,
    summary:
      'Xcode là công cụ trung tâm để build, debug, profile và phát hành app iOS. Biết dùng LLDB, View Hierarchy Debugger và phím tắt Xcode giúp tăng tốc độ sửa lỗi gấp nhiều lần.',
    keyPoints: [
      'Navigator (bên trái, Cmd+1..9): Quản lý file (Cmd+1), tìm toàn project (Cmd+3), kiểm tra lỗi build (Cmd+5), và Debug Navigator (Cmd+7).',
      'Phím tắt sống còn: Cmd+Shift+O (Open Quickly — mở nhanh bất kỳ file/symbol nào), Cmd+B (Build), Cmd+R (Run), Cmd+U (Run Tests).',
      'Debugger: Ngoài Breakpoint thường, hãy dùng Exception Breakpoint (tự dừng đúng dòng gây crash), Symbolic Breakpoint, và View Hierarchy Debugger để soi các view bị ẩn hoặc sai constraint.',
      'Trong LLDB console: dùng po (print object), p (expression print), hoặc v (frame variable — nhanh hơn po vì không biên dịch expression).',
      'Interface Builder (Storyboard/XIB): kết nối UI với code qua @IBOutlet (tham chiếu view) và @IBAction (sự kiện chạm), căn chỉnh giao diện đa màn hình bằng Auto Layout constraints.',
    ],
    flutterBridge: {
      equivalent: 'VS Code / Android Studio + Flutter DevTools (Widget Inspector)',
      keyDifferences: [
        'Cmd+Shift+O trong Xcode tương đương Cmd+P trong VS Code.',
        'View Hierarchy Debugger của Xcode (nút 2 hình chữ nhật xếp chồng khi pause) chính là bản 3D của Flutter Widget Inspector!',
        'Flutter có Hot Reload gần như tức thì. Xcode có SwiftUI Previews (Canvas) để xem thay đổi UI nhanh, nhưng với UIKit hoặc sửa logic lớn vẫn cần build lại.',
      ],
      gotchaFromFlutter:
        'Nếu xóa một @IBOutlet trong file Swift nhưng quên ngắt kết nối trên Storyboard/XIB, app sẽ crash ngay lúc mở màn hình đó với lỗi "this class is not key value coding-compliant"!',
    },
    examples: [
      {
        title: 'Kết nối UIKit an toàn & Khắc phục lỗi mất kết nối IBOutlet',
        context: 'Hiểu mối liên kết giữa Storyboard/XIB và UIViewController',
        language: 'swift',
        badCode: `final class LoginViewController: UIViewController {
    // Nếu bạn đổi tên biến này trên code thành emailField
    // mà quên xóa link cũ "emailTextField" trong Storyboard -> CRASH lúc runtime!
    @IBOutlet weak var emailTextField: UITextField!
}`,
        goodCode: `final class LoginViewController: UIViewController {
    // Tip: Luôn dùng Xcode Refactor -> Rename (Cmd+Click -> Rename)
    // để Xcode tự động cập nhật tên trong cả Storyboard/XIB!
    @IBOutlet private weak var emailTextField: UITextField!

    @IBAction private func didTapLogin(_ sender: UIButton) {
        let email = emailTextField.text ?? ""
        print("Đăng nhập với: \\(email)")
    }
}`,
        explanation: [
          '@IBOutlet mặc định nên để weak vì View cha (self.view) đã giữ strong tới subview.',
          'Dùng Xcode Refactor -> Rename thay vì sửa tay tên @IBOutlet để tránh crash KVC lúc runtime.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Crash không rõ dòng lỗi khi để Breakpoint mặc định',
        symptom: 'App crash và dừng ở hàm main / AppDelegate thay vì đúng dòng code gây lỗi (vd: index out of range hoặc Storyboard KVC error).',
        rootCause: 'Chưa bật Swift Error / Objective-C All Exceptions Breakpoint.',
        solution: 'Vào Debug Navigator (Cmd+8) -> bấm nút "+" góc dưới trái -> chọn "Exception Breakpoint" (chọn Objective-C Exceptions) và bật sẵn cho mọi project.',
        discussionNote: 'Đây là mẹo #1 mọi senior iOS dev cài đặt đầu tiên khi mở một project mới.',
      },
      {
        title: 'Xcode Previews chậm hoặc bị lỗi "Failed to build"',
        symptom: 'Canvas SwiftUI Preview báo lỗi dù Cmd+B vẫn build chạy Simulator bình thường.',
        rootCause: 'Preview khởi tạo toàn bộ AppDelegate hoặc phụ thuộc network/database thật trong init của View.',
        solution: 'Inject mock data nhẹ vào #Preview { ... }, tách Service ra khỏi View và kiểm tra tab Diagnostics trong Preview.',
        discussionNote: 'Trên Reddit r/iOSProgramming, nhiều dev chia sẻ kinh nghiệm tách UI thành các View nhỏ (dumb views) không dính dependency nặng giúp SwiftUI Preview chạy mượt.',
      },
    ],
    bugHunt: {
      prompt: 'App crash ngay khi push vào SettingsViewController với log: "[<SettingsViewController> setValue:forUndefinedKey:]: this class is not key value coding-compliant for the key titleLabel." Nguyên nhân là gì?',
      buggyCode: `final class SettingsViewController: UIViewController {
    @IBOutlet weak var headerLabel: UILabel!
    // Trước đây biến này tên là titleLabel, dev đã sửa tay thành headerLabel
}`,
      options: [
        {
          id: 'a',
          label: 'Trong file Storyboard/XIB vẫn còn lưu kết nối Outlet cũ tên là titleLabel chưa bị xóa',
          isCorrect: true,
          explanation: 'Chính xác! Mở Connections Inspector (biểu tượng mũi tên trong Xcode) trên ViewController trong Storyboard và bấm dấu X xóa outlet "titleLabel" bị chấm than vàng.',
        },
        {
          id: 'b',
          label: 'Do headerLabel đang để từ khóa weak',
          isCorrect: false,
          explanation: 'Sai. IBOutlet nên để weak và không gây lỗi UndefinedKey.',
        },
        {
          id: 'c',
          label: 'Do UILabel không dùng được với Auto Layout',
          isCorrect: false,
          explanation: 'Sai. UILabel hoàn toàn hỗ trợ Auto Layout.',
        },
      ],
    },
    xcodeLab: {
      title: 'Thực hành LLDB & View Hierarchy Debugger trong Xcode',
      goal: 'Thành thạo soi lỗi UI và biến runtime không cần print().',
      steps: [
        'Đặt 1 Breakpoint ở một hàm xử lý nút bấm trong project.',
        'Chạy app (Cmd+R), bấm nút để Xcode dừng ở breakpoint.',
        'Trong cửa sổ LLDB bên dưới, gõ lệnh `v self` và `po ...` để kiểm tra giá trị biến.',
        'Bấm nút "Debug View Hierarchy" trên thanh công cụ debug để xoay 3D cây giao diện.',
      ],
      acceptanceCriteria: [
        'In được giá trị biến trong LLDB bằng lệnh v / po.',
        'Mở được chế độ 3D View Hierarchy và chọn được 1 UIView/SwiftUI layer.',
      ],
      hint: 'Bạn có thể tạo Exception Breakpoint ở Breakpoint Navigator (Cmd+8) -> dấu + góc dưới trái.',
    },
    quiz: [
      {
        question: 'Phím tắt nào trong Xcode giúp mở nhanh bất kỳ file, class hoặc hàm nào trong project?',
        options: ['Cmd + Shift + O', 'Cmd + K', 'Cmd + Option + P'],
        correctIndex: 0,
        explanation: 'Cmd + Shift + O là Open Quickly; Cmd + Option + P dùng để resume SwiftUI Preview.',
      },
      {
        question: 'Trong LLDB console, lệnh nào nhanh hơn và ít gặp lỗi biên dịch biểu thức hơn khi kiểm tra biến cục bộ?',
        options: ['v (frame variable)', 'po', 'rebuild'],
        correctIndex: 0,
        explanation: 'v đọc trực tiếp memory layout mà không cần compile Swift expression như po.',
      },
    ],
    sources: [
      {
        title: 'Xcode Documentation — Apple Developer',
        url: 'https://developer.apple.com/documentation/xcode',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Xem mục Debugging, Previews, và Interface Builder.',
      },
      {
        title: 'Debugging in Xcode — Breakpoints & LLDB Tips',
        url: 'https://www.avanderlee.com/debugging/breakpoints-xcode/',
        provider: 'SwiftLee',
        kind: 'community',
        note: 'Hướng dẫn dùng Symbolic Breakpoints, Conditional Breakpoints và LLDB hiệu quả.',
      },
    ],
  },
  {
    id: 'uikit-basics-lifecycle',
    phaseId: 'xcode-components',
    title: 'UIKit Cơ bản, Auto Layout & Vòng đời ViewController',
    englishTitle: 'UIKit Basics, Components & ViewController Lifecycle',
    roadmapNodes: [
      'UIKit',
      'Components',
      'Views',
      'View Controllers',
      'User Interactions',
      'Basic Interfaces',
      'Storyboards',
      'Xibs',
      'ViewController Lifecycle',
    ],
    track: 'uikit',
    level: 'beginner',
    estimatedMinutes: 35,
    summary:
      'Dù SwiftUI đang lên ngôi, hầu hết app iOS production lâu năm và SDK vẫn dùng UIKit. Nắm chắc UIViewController lifecycle, programmatic Auto Layout và UITableView/UICollectionView là bắt buộc để đi làm.',
    keyPoints: [
      'UIViewController là bộ não điều phối một màn hình; UIView chịu trách nhiệm hiển thị và nhận touch events.',
      'Vòng đời VC: viewDidLoad (chạy 1 lần, setup UI & gọi data ban đầu) -> viewWillAppear (mỗi lần sắp hiện) -> viewIsAppearing (iOS 13+, đã có kích thước view chính xác) -> viewDidAppear -> viewWillDisappear -> deinit.',
      'Auto Layout định vị giao diện bằng hệ phương trình ràng buộc (NSLayoutConstraint). Khi viết bằng code, luôn nhớ set translatesAutoresizingMaskIntoConstraints = false.',
      'Storyboard tiện cho luồng nhỏ nhưng rất khó merge Git và chậm ở app lớn; các team thực chiến thường viết UIKit bằng code (Programmatic UI + SnapKit hoặc NSLayoutConstraint) hoặc dùng XIB cho cell lẻ.',
    ],
    flutterBridge: {
      equivalent: 'StatefulWidget / State lifecycle (initState, build, dispose) & Flex/Stack Layout',
      keyDifferences: [
        'initState() ↔ viewDidLoad(); dispose() ↔ deinit. Tuy nhiên UIKit tách riêng viewWillAppear/viewDidAppear mỗi khi user quay lại từ màn hình khác — thứ Flutter phải dùng RouteAware mới có.',
        'Trong Flutter bạn khai báo Row/Column/Expanded; trong UIKit bạn dùng UIStackView hoặc ghim NSLayoutConstraint (topAnchor, leadingAnchor, widthAnchor...).',
        'ListView.builder trong Flutter ↔ UITableView / UICollectionView với cơ chế Cell Reuse (dequeueReusableCell) để cuộn mượt hàng nghìn dòng.',
      ],
      gotchaFromFlutter:
        'Trong UIKit, view thay đổi trạng thái không tự "rebuild" toàn bộ như Flutter build()! Bạn phải tự cập nhật thuộc tính label.text = ... hoặc gọi reloadData() trên Main Thread.',
    },
    diagramId: 'vc-lifecycle',
    examples: [
      {
        title: 'Programmatic UIKit với Auto Layout & Safe Area chuẩn',
        context: 'Dựng card profile bằng code thuần UIKit không cần Storyboard',
        language: 'swift',
        badCode: `final class BadProfileViewController: UIViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        let label = UILabel()
        label.text = "Hello"
        view.addSubview(label)
        // Quên translatesAutoresizingMaskIntoConstraints = false -> Constraint xung đột & vỡ layout!
        NSLayoutConstraint.activate([
            label.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            label.topAnchor.constraint(equalTo: view.topAnchor, constant: 20) // Đè lên Dynamic Island / Tai thỏ!
        ])
    }
}`,
        goodCode: `final class ProfileViewController: UIViewController {
    private let titleLabel: UILabel = {
        let label = UILabel()
        label.text = "iOS Engineer"
        label.font = .preferredFont(forTextStyle: .headline)
        label.translatesAutoresizingMaskIntoConstraints = false
        return label
    }()

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .systemBackground
        setupLayout()
    }

    private func setupLayout() {
        view.addSubview(titleLabel)
        NSLayoutConstraint.activate([
            titleLabel.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            titleLabel.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor, constant: 24)
        ])
    }
}`,
        explanation: [
          'translatesAutoresizingMaskIntoConstraints = false bắt buộc đặt cho mọi view tạo bằng code trước khi kích hoạt Auto Layout.',
          'Luôn neo theo view.safeAreaLayoutGuide thay vì view.topAnchor để tránh đè lên tai thỏ / Dynamic Island.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Lấy sai kích thước frame của View bên trong viewDidLoad()',
        symptom: 'Gọi view.bounds.width hoặc bo góc theo frame trong viewDidLoad() ra kết quả sai (mặc định của file XIB hoặc 0) trên iPhone kích thước khác.',
        rootCause: 'Tại thời điểm viewDidLoad(), Auto Layout chưa tính xong kích thước thực tế cho màn hình thiết bị.',
        solution: 'Đọc kích thước hoặc cập nhật layer frame trong viewIsAppearing(_:) (iOS 13+) hoặc viewDidLayoutSubviews().',
        discussionNote: 'WWDC23 giới thiệu chính thức viewIsAppearing(_:) là điểm lý tưởng nhất để đo geometry trước khi màn hình hiện lên.',
      },
      {
        title: 'Hiển thị dữ liệu cũ/nhấp nháy khi cuộn nhanh UITableView / UICollectionView',
        symptom: 'Ảnh hoặc tick chọn của dòng 1 bất ngờ xuất hiện ở dòng 15 khi cuộn.',
        rootCause: 'Cell được tái sử dụng (dequeueReusableCell) nhưng không reset trạng thái cũ trong prepareForReuse().',
        solution: 'Luôn override prepareForReuse() trong custom cell để reset text, ảnh, và hủy tác vụ tải ảnh bất đồng bộ cũ.',
        discussionNote: 'Đây là câu hỏi phỏng vấn kinh điển nhất của mọi vị trí iOS UIKit.',
      },
    ],
    bugHunt: {
      prompt: 'Cell trong UITableView bị dính hình ảnh cũ của cell trước đó khi người dùng cuộn nhanh. Cách xử lý đúng là gì?',
      buggyCode: `final class ProductCell: UITableViewCell {
    let iconView = UIImageView()
    func configure(url: URL) {
        ImageLoader.load(url) { [weak self] image in
            self?.iconView.image = image
        }
    }
}`,
      options: [
        {
          id: 'a',
          label: 'Override prepareForReuse() để đặt iconView.image = nil và hủy task load ảnh cũ (hoặc kiểm tra lại URL khớp trước khi gán)',
          isCorrect: true,
          explanation: 'Chính xác! Tái sử dụng cell đòi hỏi reset UI và hủy request cũ để tránh race condition hiển thị sai ảnh.',
        },
        {
          id: 'b',
          label: 'Không dùng dequeueReusableCell, tạo mới UITableViewCell() mỗi lần hiển thị',
          isCorrect: false,
          explanation: 'Sai. Làm vậy sẽ giật lag và tràn RAM khi danh sách có vài trăm phần tử.',
        },
        {
          id: 'c',
          label: 'Gọi tableView.reloadData() liên tục trong scrollViewDidScroll',
          isCorrect: false,
          explanation: 'Sai hoàn toàn, sẽ làm đơ Main Thread.',
        },
      ],
    },
    xcodeLab: {
      title: 'Dựng màn hình danh sách bằng Programmatic UIKit (UITableView + Cell Reuse)',
      goal: 'Không dùng Storyboard, tự cấu hình SceneDelegate/UINavigationController và UITableView.',
      steps: [
        'Tạo 1 UIViewController bằng code với UITableView ghim Auto Layout tràn Safe Area.',
        'Đăng ký custom UITableViewCell có UIStackView gồm tiêu đề và badge trạng thái.',
        'Override prepareForReuse() để reset trạng thái cell.',
        'Thử cuộn danh sách 100 phần tử và bấm vào 1 dòng để hiện UIAlertController.',
      ],
      acceptanceCriteria: [
        'Không có cảnh báo Auto Layout Ambiguous / Unable to simultaneously satisfy constraints trong Xcode Console.',
        'Cell hiển thị đúng khi cuộn nhanh lên xuống.',
      ],
      hint: 'Dùng tableView.register(MyCell.self, forCellReuseIdentifier: "MyCell") trong viewDidLoad().',
    },
    quiz: [
      {
        question: 'Hàm nào chỉ chạy MỘT lần duy nhất trong suốt vòng đời của một UIViewController instance?',
        options: ['viewWillAppear(_:)', 'viewDidLoad()', 'viewDidLayoutSubviews()'],
        correctIndex: 1,
        explanation: 'viewDidLoad() chỉ chạy một lần khi view được nạp vào bộ nhớ; các hàm kia có thể chạy nhiều lần.',
      },
      {
        question: 'Thuộc tính nào bắt buộc phải đặt bằng false khi viết NSLayoutConstraint bằng code?',
        options: [
          'clipsToBounds',
          'translatesAutoresizingMaskIntoConstraints',
          'isUserInteractionEnabled',
        ],
        correctIndex: 1,
        explanation: 'Nếu để true (mặc định với view tạo bằng code), hệ thống tự sinh constraint autoresizing gây xung đột với constraint bạn viết.',
      },
    ],
    sources: [
      {
        title: 'UIKit Documentation — Apple Developer',
        url: 'https://developer.apple.com/documentation/uikit',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Tham khảo UIViewController, Auto Layout Guide, và UITableViewDiffableDataSource.',
      },
      {
        title: 'View Controller Lifecycle Explained',
        url: 'https://www.hackingwithswift.com/example-code/uikit/what-is-the-view-controller-lifecycle',
        provider: 'Hacking with Swift',
        kind: 'community',
        note: 'Tóm tắt thứ tự các hàm lifecycle và công dụng từng bước.',
      },
    ],
  },
  {
    id: 'swiftui-components-layout',
    phaseId: 'xcode-components',
    title: 'SwiftUI 1: Cấu trúc App, Thành phần UI & Hệ thống Layout',
    englishTitle: 'SwiftUI App Structure, Components, Modifiers & Layout System',
    roadmapNodes: [
      'SwiftUI',
      'Basics',
      'Declarative Syntax',
      'Components',
      'Simple UI Building',
      'Building Interfaces',
      'Views and Modifiers',
    ],
    track: 'swiftui',
    level: 'beginner',
    estimatedMinutes: 35,
    summary:
      'Giải thích chi tiết cách SwiftUI dựng màn hình: từ cấu trúc `@main App`, `WindowGroup`, `some View`, `@ViewBuilder` đến các thành phần UI phổ biến nhất (`VStack`, `HStack`, `ZStack`, `Spacer`, `List`, `Form`, `Button`, `TextField`, SF Symbols) và cơ chế Layout 3 bước.',
    concepts: [
      {
        heading: '1. Giải phẫu 1 ứng dụng SwiftUI: `App`, `Scene`, `View` và `some View`',
        narrative: [
          'Một app SwiftUI hoàn chỉnh bắt đầu từ một `struct` gắn `@main` và tuân thủ protocol `App`. Bên trong nó chứa `WindowGroup` (đại diện cho cửa sổ hiển thị ứng dụng) và gọi ra màn hình gốc đầu tiên (thường là `ContentView()`).',
          'Mỗi màn hình hoặc component UI trong SwiftUI là một `struct` tuân thủ protocol `View`. Protocol này chỉ yêu cầu duy nhất một thuộc tính tính toán: `var body: some View`.',
          'Từ khóa **`some View`** (Opaque Return Type) nói với trình biên dịch: "Thân `body` này sẽ trả về **một kiểu View cụ thể**, nhưng người gọi bên ngoài không cần biết chi tiết kiểu lồng ghép phức tạp bên trong là `VStack<TupleView<(Text, Button<Text>)>>`". Còn **`@ViewBuilder`** là cơ chế đứng sau `body` và `VStack { ... }`, cho phép bạn liệt kê nhiều View con nối tiếp từng dòng mà không cần dấu phẩy hay mảng.',
        ],
        codeSnippet: `import SwiftUI

@main
struct MyFirstApp: App {
    var body: some Scene {
        WindowGroup {
            GreetingView() // Màn hình khởi chạy đầu tiên
        }
    }
}

struct GreetingView: View {
    var body: some View {
        VStack(spacing: 12) {
            Image(systemName: "swift") // Icon từ thư viện SF Symbols có sẵn
                .font(.largeTitle)
                .foregroundStyle(.orange)
            Text("Xin chào SwiftUI!")
                .font(.title2.bold())
        }
    }
}`,
        codeCaption: 'Cấu trúc tối giản của một ứng dụng SwiftUI hoàn chỉnh',
      },
      {
        heading: '2. Cơ chế Layout 3 bước của SwiftUI & Bộ 3 Container (`VStack`, `HStack`, `ZStack`)',
        narrative: [
          'Để bố trí giao diện mà không cần tính tọa độ thủ công, SwiftUI chia 3 nhóm Container cốt lõi: **`VStack`** (xếp dọc từ trên xuống), **`HStack`** (xếp ngang từ trái sang phải), và **`ZStack`** (xếp chồng lớp lên nhau theo trục sâu Z). Bạn dùng thêm **`Spacer()`** để đẩy các phần tử ra xa nhau bằng cách chiếm hết khoảng trống dư.',
          'Khác với Auto Layout của UIKit hay CSS, SwiftUI tính kích thước theo đúng **3 bước**: (1) View cha đề xuất một vùng kích thước cho View con -> (2) View con **tự quyết định** kích thước của chính nó (ví dụ `Text` chỉ lấy đúng kích thước chữ, còn `Color.blue` hay `Spacer()` lại giãn hết vùng được đề xuất) -> (3) View cha đặt View con vào đúng vị trí (mặc định căn giữa).',
          'Khi hiển thị danh sách dài có thể cuộn: dùng **`List`** (tạo sẵn dòng phân cách, vuốt xóa chuẩn iOS), **`Form`** (chia nhóm đẹp cho màn hình cài đặt/nhập liệu), hoặc **`ScrollView { LazyVStack { ... } }`** (tự thiết kế tự do nhưng chỉ render item đang nhìn thấy).',
        ],
        codeSnippet: `VStack(alignment: .leading, spacing: 12) {
    HStack {
        Text("Khóa học SwiftUI")
            .font(.headline)
        Spacer() // Đẩy chữ "Mới" sát sang mép phải!
        Text("Mới")
            .font(.caption)
            .padding(.horizontal, 8)
            .padding(.vertical, 4)
            .background(.blue.opacity(0.15), in: Capsule())
    }
    Divider()
    Text("Học từng bước từ cơ bản đến thực chiến.")
        .foregroundStyle(.secondary)
}
.padding()`,
        codeCaption: 'Kết hợp VStack, HStack, Spacer và Divider',
      },
      {
        heading: '3. Các thành phần điều khiển (Controls) và quy tắc Thứ tự Modifier',
        narrative: [
          'Để nhận tương tác từ người dùng, SwiftUI có bộ Controls dựng sẵn: **`Button`** (nút bấm), **`TextField`** & **`SecureField`** (ô nhập văn bản / mật khẩu), **`Toggle`** (công tắc bật/tắt), **`Picker`** (chọn giá trị), **`Slider`**, **`DatePicker`** và **`AsyncImage`** (tải ảnh từ URL).',
          'Khi trang trí một View, bạn nối tiếp các hàm gọi là **View Modifiers** (`.padding()`, `.background()`, `.cornerRadius()`...). Hãy luôn nhớ: **mỗi Modifier tạo ra một lớp View mới bọc bên ngoài View trước đó**, nên thứ tự gọi trên-xuống quyết định hoàn toàn hình dáng hiển thị.',
        ],
        codeSnippet: `// Đặt .padding() TRƯỚC .background() -> Nền xanh rộng bao quanh cả phần đệm!
Text("Bắt đầu học")
    .foregroundStyle(.white)
    .padding(.horizontal, 20)
    .padding(.vertical, 10)
    .background(.blue, in: Capsule())`,
        codeCaption: 'Thứ tự Modifier: padding trước -> background sau',
        callout:
          'Mẹo kiểm chứng nhanh: Nếu bạn đảo `.background(.blue)` lên trước `.padding()`, nền xanh chỉ bám sát đúng viền chữ còn khoảng trống padding bên ngoài lại trong suốt!',
      },
    ],
    keyPoints: [
      'Cấu trúc tối giản của app SwiftUI: `@main struct MyApp: App { var body: some Scene { WindowGroup { ContentView() } } }`. Mỗi màn hình là một `struct` tuân thủ protocol `View` với `var body: some View`.',
      'Opaque Return Type (`some View`) & `@ViewBuilder`: `body` chỉ trả về 1 kiểu View thống nhất ẩn bên dưới (`some View`). Nhờ attribute `@ViewBuilder`, bạn viết được nhiều View nối tiếp trong `VStack { Text("A"); Button("B") {} }` mà không cần dấu phẩy hay `return`.',
      'Quy tắc Layout 3 bước của SwiftUI: (1) View cha đề xuất kích thước cho con -> (2) View con TỰ CHỌN kích thước nó muốn (cha không ép được con!) -> (3) View cha đặt con vào vị trí.',
      'Nhóm Layout Containers: `VStack` (dọc), `HStack` (ngang), `ZStack` (xếp chồng), `Spacer()` (đẩy chiếm hết khoảng trống còn lại), `ScrollView` + `LazyVStack` (cuộn dài tối ưu RAM), `List` & `Form` (danh sách và màn hình Settings chuẩn iOS), `Grid`.',
      'Nhóm Display & Controls: `Text`, `Image(systemName:)` (hơn 6.000 icon SF Symbols có sẵn!), `AsyncImage`, `Label`, `Button`, `TextField`, `SecureField`, `Toggle`, `Picker`, `Slider`, `DatePicker`.',
    ],
    flutterBridge: {
      equivalent: 'Flutter `runApp(MaterialApp(...))`, `Column`, `Row`, `Stack`, `Expanded`, `ListView.builder`',
      keyDifferences: [
        '`Column` ↔ `VStack`; `Row` ↔ `HStack`; `Stack` ↔ `ZStack`; `Expanded(child: SizedBox())` ↔ `Spacer()`.',
        'Trong Flutter: "Constraints go down, sizes go up" (Cha truyền BoxConstraints có thể ép kích thước con như `SizedBox.expand`). Trong SwiftUI: View con tự quyết định kích thước của chính nó (`Text` ôm vừa chữ, `Color.red` chiếm toàn bộ vùng đề xuất); `.frame(width: 100)` chỉ là một View wrapper đề xuất 100 lên con bên trong!',
        'Flutter dùng mảng `children: [Widget1(), Widget2()]` có dấu phẩy. SwiftUI dùng `@ViewBuilder` closure viết thẳng từng dòng không dấu phẩy (giới hạn lịch sử 10 view con trực tiếp đã được nới lỏng từ Swift 5.9 parameter packs).',
      ],
      gotchaFromFlutter:
        'Trong Flutter bạn viết `Container(width: double.infinity)` để nút rộng hết màn hình. Trong SwiftUI, gắn `.frame(maxWidth: .infinity)` lên `Text` BÊN TRONG `Button` (chứ không phải bên ngoài `Button`) mới làm cả vùng nền nút bấm rộng ra full chiều ngang!',
    },
    examples: [
      {
        title: 'Giải phẫu màn hình Profile hoàn chỉnh bằng các thành phần SwiftUI chuẩn',
        context: 'Kết hợp App, VStack, HStack, Spacer, SF Symbols, Form/List và thứ tự Modifier',
        language: 'swift',
        badCode: `// Sai 2 lỗi phổ biến:
// 1. Đặt frame(maxWidth: .infinity) sai vị trí khiến nút không giãn nền
// 2. Đặt .background trước .padding nên chữ bị sát mép nền
Button("Lưu thay đổi") {
    save()
}
.background(.blue)
.padding()
.frame(maxWidth: .infinity)`,
        goodCode: `import SwiftUI

@main
struct DemoApp: App {
    var body: some Scene {
        WindowGroup {
            ProfileEditorView()
        }
    }
}

struct ProfileEditorView: View {
    @State private var fullName = "Nguyễn Văn A"
    @State private var receiveAlerts = true
    @State private var role = "iOS Dev"
    let roles = ["Flutter Dev", "iOS Dev", "Fullstack"]

    var body: some View {
        NavigationStack {
            Form {
                Section("Thông tin cá nhân") {
                    HStack(spacing: 12) {
                        Image(systemName: "person.crop.circle.fill")
                            .font(.largeTitle)
                            .foregroundStyle(.blue)
                        TextField("Họ và tên", text: $fullName)
                    }
                    Picker("Vai trò", selection: $role) {
                        ForEach(roles, id: \\.self) { Text($0) }
                    }
                }

                Section("Cài đặt") {
                    Toggle("Nhận thông báo lộ trình", isOn: $receiveAlerts)
                }

                Section {
                    Button {
                        print("Đã lưu: \\(fullName) - \\(role)")
                    } label: {
                        Text("Lưu thay đổi")
                            .font(.headline)
                            .frame(maxWidth: .infinity) // Giãn label full chiều ngang
                            .padding(.vertical, 12)
                            .background(.blue, in: RoundedRectangle(cornerRadius: 12))
                            .foregroundStyle(.white)
                    }
                    .buttonStyle(.plain)
                }
            }
            .navigationTitle("Hồ sơ học tập")
        }
    }
}`,
        explanation: [
          '`Form` + `Section` tự động tạo giao diện cài đặt chuẩn iOS (bo góc nhóm, phân cách, hỗ trợ bàn phím).',
          'Trong `Button`, đặt `.frame(maxWidth: .infinity)` và `.padding()` lên `label:` TRƯỚC `.background(...)` để toàn bộ nút có nền xanh rộng đẹp.',
          '`Image(systemName:)` tận dụng kho icon SF Symbols sắc nét tự động đổi độ đậm theo font.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Vùng bấm Button bị thu nhỏ chỉ còn bằng chữ dù nền màu rộng hết màn hình',
        symptom: 'Bấm vào phần nền trống hai bên chữ trên nút màu xanh không ăn sự kiện click.',
        rootCause: 'Đặt `.frame(maxWidth: .infinity)` bên ngoài `Button`, hoặc dùng custom View làm label mà thiếu `.contentShape(Rectangle())`.',
        solution: 'Đặt `.frame(maxWidth: .infinity)` bên trong `label:` của Button và thêm `.contentShape(Rectangle())` nếu dùng `onTapGesture` trên khoảng trống/Spacer.',
        discussionNote: 'Rất nhiều dev chuyển từ Flutter `GestureDetector` sang SwiftUI `onTapGesture` gặp lỗi bấm vào `HStack` có `Spacer()` ở giữa không ăn -> chỉ cần thêm `.contentShape(Rectangle())` lên `HStack`!',
      },
      {
        title: 'Tránh dùng `AnyView` để bọc các View khác nhau trong `body`',
        symptom: 'Gặp lỗi biên dịch `"Function declares an opaque return type some View, but the return statements in its body do not have matching underlying types"` nên bọc đại bằng `AnyView(...)`.',
        rootCause: 'SwiftUI dựa vào kiểu tĩnh (static type tree) để diff giao diện cực nhanh; `AnyView` xóa mất thông tin kiểu, làm SwiftUI mất khả năng tái sử dụng state và làm giật animation.',
        solution: 'Dùng `@ViewBuilder` hoặc bọc trong `Group { if ... { A() } else { B() } }` để compiler tự tổng hợp thành `_ConditionalContent`.',
        discussionNote: 'Tại WWDC "Demystify SwiftUI", Apple khuyên rõ: tránh `AnyView` trong `body`, luôn ưu tiên `@ViewBuilder` hoặc `Group`.',
      },
    ],
    bugHunt: {
      prompt: 'Người dùng phàn nàn: bấm vào khoảng trống giữa chữ "Thông báo" và mũi tên `>` ở dòng cài đặt dưới đây không chuyển màn hình, phải bấm trúng đúng chữ mới được. Thiếu modifier nào?',
      buggyCode: `HStack {
    Text("Thông báo")
    Spacer()
    Image(systemName: "chevron.right")
}
.onTapGesture {
    openNotifications()
}`,
      options: [
        {
          id: 'a',
          label: 'Thêm `.contentShape(Rectangle())` trước `.onTapGesture` để vùng `Spacer()` trong suốt cũng nhận cảm ứng',
          isCorrect: true,
          explanation: 'Chính xác! Mặc định SwiftUI chỉ bắt touch trên các phần tử có pixel hiển thị; `.contentShape(Rectangle())` biến toàn bộ khung hình chữ nhật của HStack (kể cả Spacer) thành vùng nhận chạm (hoặc dùng `Button` chuẩn).',
        },
        {
          id: 'b',
          label: 'Đổi `HStack` thành `VStack`',
          isCorrect: false,
          explanation: 'Sai. Không giải quyết được hit testing trên khoảng trống Spacer.',
        },
        {
          id: 'c',
          label: 'Thêm `.clipped()`',
          isCorrect: false,
          explanation: 'Sai. `.clipped()` chỉ cắt phần vẽ tràn khung, không mở rộng hit-test.',
        },
      ],
    },
    xcodeLab: {
      title: 'Tự tay dựng màn hình Settings / Profile bằng các thành phần SwiftUI chuẩn',
      goal: 'Sử dụng thành thạo `VStack`, `HStack`, `ZStack`, `Spacer`, `Form`, `TextField`, `Toggle`, `Picker`, SF Symbols và thứ tự Modifier.',
      steps: [
        'Tạo project iOS App mới (Interface: SwiftUI, Language: Swift) trong Xcode.',
        'Dựng phần Header bằng `HStack` gồm Avatar (`ZStack` lồng icon + badge tròn nhỏ ở góc) và Tên + Email (`VStack(alignment: .leading)`).',
        'Dựng phần thân bằng `Form` hoặc `ScrollView` có `TextField`, `Picker`, `Toggle` và 1 `Button` giãn full chiều ngang.',
        'Thử đảo thứ tự `.padding()` và `.background()` trên Button trong Canvas Preview để quan sát trực tiếp sự thay đổi.',
      ],
      acceptanceCriteria: [
        'Bấm vào bất kỳ vị trí nào trên Button (kể cả vùng đệm hai bên chữ) đều kích hoạt được action.',
        'Preview hiển thị gọn gàng không tràn màn hình.',
      ],
      hint: 'Để gắn badge nhỏ ở góc phải dưới Avatar, dùng `.overlay(alignment: .bottomTrailing) { ... }` trên `Image`.',
    },
    quiz: [
      {
        question: 'Trong SwiftUI, tại sao bạn có thể viết nhiều View con liên tiếp bên trong `VStack { Text("A"); Text("B") }` mà không cần `return` hay dấu phẩy?',
        options: [
          'Vì `VStack` nhận một closure được gắn attribute `@ViewBuilder` (Result Builder của Swift)',
          'Vì Swift tự động biến mọi dấu xuống dòng thành phần tử mảng',
          'Vì `VStack` là class kế thừa từ NSArray',
        ],
        correctIndex: 0,
        explanation: '@ViewBuilder là tính năng Result Builder của Swift cho phép viết cú pháp khai báo DSL tự nhiên.',
      },
      {
        question: 'Nguyên tắc Layout của SwiftUI hoạt động theo thứ tự nào?',
        options: [
          'View cha ép buộc kích thước -> View con phải tuân theo',
          'View cha đề xuất kích thước -> View con tự chọn kích thước -> View cha đặt vị trí con',
          'View con quyết định kích thước màn hình iPhone',
        ],
        correctIndex: 1,
        explanation: 'Parent proposes size -> Child chooses its own size -> Parent places child.',
      },
    ],
    sources: [
      {
        title: 'SwiftUI Views and Controls — Apple Developer Documentation',
        url: 'https://developer.apple.com/documentation/swiftui/views-and-controls',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Danh sách đầy đủ tất cả component UI chuẩn của SwiftUI (Text, Button, List, Form, Picker...).',
      },
      {
        title: 'SwiftUI Layout Fundamentals — Apple Developer',
        url: 'https://developer.apple.com/documentation/swiftui/layout-fundamentals',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Hiểu sâu cách Stacks, Spacer, frame và alignment hoạt động.',
      },
    ],
  },
  {
    id: 'swiftui-basics-state',
    phaseId: 'xcode-components',
    title: 'SwiftUI 2: Quản lý State, Data Flow & Vòng đời View',
    englishTitle: 'SwiftUI State Management, Data Binding & View Lifecycle',
    roadmapNodes: ['State Management', 'Data binding', 'View Transitions'],
    track: 'swiftui',
    level: 'beginner',
    estimatedMinutes: 35,
    summary:
      'Giải thích mạch lạc cách dữ liệu làm giao diện tự cập nhật trong SwiftUI: khi nào dùng `@State`, `@Binding`, `@Observable`, `@Environment`, `@AppStorage` và vòng đời `.onAppear` / `.onChange` / `.task`.',
    concepts: [
      {
        heading: '1. Tại sao SwiftUI cần `@State` và `@Binding`?',
        narrative: [
          'Mọi màn hình SwiftUI đều là `struct` (Value Type) nên mặc định các thuộc tính bên trong nó **không thể tự sửa đổi** sau khi khởi tạo. Để lưu một trạng thái thay đổi được của riêng màn hình đó (như bộ đếm, chữ đang gõ, trạng thái mở/đóng hộp thoại), bạn gắn **`@State private var`** trước biến.',
          'Khi biến `@State` thay đổi, SwiftUI tự động đánh dấu View cần vẽ lại và tính toán lại `body` cực nhanh. Nếu muốn **View con** đọc và sửa được chính biến `@State` nằm ở View cha, bạn truyền xuống dưới dạng **`@Binding`** kèm dấu `$` (ví dụ `$isOn`). Dấu `$` tạo ra một "đường dây 2 chiều" nối thẳng về nguồn dữ liệu gốc ở View cha.',
        ],
        codeSnippet: `struct ParentCounterView: View {
    @State private var count = 0 // Nguồn dữ liệu gốc thuộc về Parent

    var body: some View {
        VStack(spacing: 12) {
            Text("Số lần bấm: \\(count)")
            ResetButton(count: $count) // Truyền Binding 2 chiều bằng dấu $
        }
    }
}

struct ResetButton: View {
    @Binding var count: Int // Nhận quyền đọc/ghi từ cha, KHÔNG tự sở hữu dữ liệu!

    var body: some View {
        Button("Đặt lại về 0") { count = 0 }
    }
}`,
        codeCaption: 'Phân biệt @State (sở hữu dữ liệu) và @Binding (mượn quyền sửa 2 chiều)',
      },
      {
        heading: '2. Chia sẻ State phức tạp & toàn cục: `@Observable`, `@Environment` và `@AppStorage`',
        narrative: [
          'Khi màn hình có nhiều logic nghiệp vụ (gọi API, lọc danh sách, validation), bạn tách ra một `class ViewModel` gắn macro **`@Observable`** (từ iOS 17+). View giữ ViewModel đó bằng `@State private var viewModel = MyViewModel()`. Điểm hay của `@Observable` là SwiftUI tự theo dõi View nào đọc đúng property nào thì mới render lại View đó.',
          'Nếu cần chia sẻ dữ liệu xuyên suốt nhiều tầng View sâu (như thông tin User đang đăng nhập, Theme) mà không muốn truyền tham số qua từng tầng màn hình, bạn đưa nó vào **`.environment(...)`** ở gốc và đọc lại bằng **`@Environment`**. Còn với cài đặt nhẹ cần lưu bền vững sau khi tắt app (như `isDarkMode`), dùng **`@AppStorage("key")`**, nó tự kết nối thẳng với `UserDefaults`!',
        ],
        codeSnippet: `@AppStorage("isDarkMode") private var isDarkMode = false

// Đọc giá trị môi trường có sẵn của hệ thống (ví dụ đóng màn hình hiện tại)
@Environment(\\.dismiss) private var dismiss`,
        codeCaption: 'Dùng @AppStorage lưu cài đặt và @Environment đọc dịch vụ hệ thống',
      },
      {
        heading: '3. Vòng đời của SwiftUI View: `.onAppear`, `.onChange` và `.task`',
        narrative: [
          'Khác với UIKit có `viewDidLoad`/`viewWillAppear`, SwiftUI gắn hành động vòng đời trực tiếp bằng modifier lên View:',
          '- **`.onAppear { ... }`:** Chạy khi View xuất hiện trên màn hình. **`.onDisappear { ... }`** chạy khi View rời màn hình.',
          '- **`.onChange(of: value) { oldValue, newValue in ... }`:** Chạy mỗi khi một giá trị State cụ thể thay đổi (ví dụ: khi user đổi tab lọc).',
          '- **`.task { await loadData() }`:** Cách chuẩn nhất để gọi hàm `async` khi View xuất hiện — SwiftUI **tự động hủy (cancel)** tác vụ mạng này nếu người dùng đóng màn hình trước khi API trả về!',
        ],
        codeSnippet: `struct UserProfileView: View {
    let userId: String
    @State private var name = "Đang tải..."

    var body: some View {
        Text(name)
            .task(id: userId) { // Tự chạy lại nếu userId đổi, và tự hủy nếu thoát màn hình!
                name = await fetchUserName(id: userId)
            }
    }
}`,
        codeCaption: 'Modifier .task vừa chạy async/await vừa tự hủy an toàn theo vòng đời View',
      },
    ],
    keyPoints: [
      'SwiftUI View là struct nhẹ, bất biến (value type) đóng vai trò "bản mô tả UI", không phải đối tượng UIView thật trên màn hình.',
      'Thứ tự View Modifiers rất quan trọng: .padding().background(.blue) tạo nền xanh bọc cả padding, khác hoàn toàn .background(.blue).padding().',
      'State nội bộ dùng @State (kết hợp private); truyền quyền chỉnh sửa xuống view con dùng @Binding ($myState).',
      'Từ iOS 17+, Apple giới thiệu macro @Observable (Observation framework) thay thế cặp ObservableObject + @Published/@StateObject cũ, giúp SwiftUI chỉ re-render đúng view nào đọc property thay đổi.',
      'Với app cần hỗ trợ iOS 15–16, vẫn phải hiểu @StateObject (View tạo & sở hữu VM) vs @ObservedObject (View chỉ nhận từ ngoài vào).',
    ],
    flutterBridge: {
      equivalent: 'Flutter Widget Tree (StatelessWidget, StatefulWidget, Provider/Riverpod)',
      keyDifferences: [
        'Flutter: Widget là class nhẹ + bọc Widget con (Padding(child: Container(...))). SwiftUI: View là struct + chuỗi Modifiers (.padding().background(...)).',
        'setState() trong Flutter ↔ gán trực tiếp biến @State trong SwiftUI (tự động trigger re-compute body).',
        'InheritedWidget / Provider.of(context) ↔ @Environment(\\.self) hoặc @Environment(AuthStore.self).',
        'ListView.builder ↔ List / LazyVStack (chỉ render item nằm trong viewport). VStack thường sẽ render toàn bộ ngay lập tức!',
      ],
      gotchaFromFlutter:
        'Trong Flutter, bạn thường đặt controller hoặc state trong State<T> gắn với Element. Trong SwiftUI, struct View bị khởi tạo lại liên tục — nếu dùng @ObservedObject để tạo VM bên trong body/init, VM sẽ bị reset mất sạch dữ liệu mỗi lần parent re-render!',
    },
    diagramId: 'swiftui-data-flow',
    examples: [
      {
        title: 'Quản lý State & ViewModel hiện đại bằng @Observable (iOS 17+)',
        context: 'Tạo màn hình đếm và lọc danh sách không bị re-render thừa',
        language: 'swift',
        badCode: `// Lỗi kinh điển (iOS 15/16): Khởi tạo ObservableObject bằng @ObservedObject!
struct BadTaskListView: View {
    // Mỗi lần parent view render lại, TaskViewModel bị khởi tạo mới hoàn toàn -> Mất state!
    @ObservedObject var viewModel = TaskViewModel()

    var body: some View {
        List(viewModel.tasks) { task in Text(task.title) }
    }
}`,
        goodCode: `import Observation
import SwiftUI

@Observable
final class TaskViewModel {
    var searchText = ""
    var tasks: [String] = ["Học Swift", "Dựng SwiftUI", "Test Instruments"]

    var filteredTasks: [String] {
        searchText.isEmpty
            ? tasks
            : tasks.filter { $0.localizedCaseInsensitiveContains(searchText) }
    }
}

struct TaskListView: View {
    @State private var viewModel = TaskViewModel()

    var body: some View {
        List(viewModel.filteredTasks, id: \\.self) { task in
            Text(task)
        }
        .searchable(text: $viewModel.searchText)
    }
}`,
        explanation: [
          'Với @Observable (iOS 17+), chỉ cần giữ ViewModel bằng @State private var viewModel = ... là SwiftUI tự đảm bảo giữ sống đúng vòng đời View.',
          'Dùng $viewModel.searchText (hoặc @Bindable trong View con) để tạo Binding 2 chiều cực gọn.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Nhầm lẫn @StateObject vs @ObservedObject khi hỗ trợ iOS < 17',
        symptom: 'Màn hình đang cuộn hoặc nhập liệu bị reset trắng trơn mỗi khi một trạng thái ở View cha thay đổi.',
        rootCause: 'Dùng @ObservedObject var vm = MyViewModel() thay vì @StateObject.',
        solution: 'Nguyên tắc vàng: View nào TẠO ra ViewModel thì dùng @StateObject (hoặc @State với @Observable iOS 17+). View nào NHẬN từ bên ngoài truyền vào thì dùng @ObservedObject (hoặc biến thường / @Bindable).',
        discussionNote: 'Đây là lỗi top 1 được thảo luận nhiều nhất trên Stack Overflow & Hacking with Swift kể từ khi SwiftUI ra đời.',
      },
      {
        title: 'Dùng VStack bên trong ScrollView cho danh sách 1.000 phần tử',
        symptom: 'App lag nặng hoặc treo vài giây khi mở màn hình danh sách.',
        rootCause: 'VStack render đồng thời toàn bộ 1.000 view con ngay lúc đầu, không lazy như List hoặc LazyVStack.',
        solution: 'Dùng List hoặc ScrollView { LazyVStack { ForEach(...) } } và đảm bảo id của mỗi phần tử duy nhất, ổn định (không dùng UUID() sinh ngẫu nhiên trong body).',
        discussionNote: 'Việc dùng id: \\.self với mảng trùng giá trị hoặc UUID() mới mỗi lần render khiến SwiftUI mất identity và animation bị giật.',
      },
    ],
    bugHunt: {
      prompt: 'View con dưới đây cần vừa đọc vừa sửa biến `isOn` được truyền từ View cha. Cách khai báo đúng nhất là gì?',
      buggyCode: `struct ToggleRow: View {
    @State var isOn: Bool // LỖI: tạo bản sao riêng, không cập nhật ngược lại cha!

    var body: some View {
        Toggle("Nhận thông báo", isOn: $isOn)
    }
}`,
      options: [
        {
          id: 'a',
          label: 'Đổi @State var isOn: Bool thành @Binding var isOn: Bool',
          isCorrect: true,
          explanation: 'Chính xác! @Binding tạo tham chiếu đọc-ghi 2 chiều tới nguồn state của View cha.',
        },
        {
          id: 'b',
          label: 'Đổi thành let isOn: Bool',
          isCorrect: false,
          explanation: 'Sai. let chỉ đọc được, Toggle cần truyền Binding<Bool> ($isOn) để ghi lại thay đổi.',
        },
        {
          id: 'c',
          label: 'Đổi thành @EnvironmentObject var isOn: Bool',
          isCorrect: false,
          explanation: 'Sai. @EnvironmentObject chỉ dùng cho class tuân thủ ObservableObject, không dùng cho kiểu Bool.',
        },
      ],
    },
    xcodeLab: {
      title: 'Xây dựng màn hình Todo + Filter bằng SwiftUI',
      goal: 'Thực hành @State, @Binding, @Observable, LazyVStack/List và thứ tự Modifier.',
      steps: [
        'Tạo TodoItem (struct Identifiable gồm id: UUID, title: String, isDone: Bool).',
        'Tạo ViewModel dùng @Observable (hoặc ObservableObject) chứa mảng items và filter.',
        'Tách 1 View con TodoRowView nhận @Binding var item: TodoItem để toggle isDone.',
        'Kiểm tra lại thứ tự .padding() và .background() trên các nút bấm.',
      ],
      acceptanceCriteria: [
        'Tick vào item ở View con cập nhật ngay bộ đếm số việc đã xong ở View cha.',
        'Danh sách mượt mà khi thêm 50+ items.',
      ],
      hint: 'Trong List($viewModel.items) { $item in TodoRowView(item: $item) } bạn có thể truyền thẳng Binding từng phần tử từ iOS 15+!',
    },
    quiz: [
      {
        question: 'Trong SwiftUI, sự khác nhau giữa Text("Hi").padding().background(.red) và Text("Hi").background(.red).padding() là gì?',
        options: [
          'Giống hệt nhau',
          'Cách 1 có nền đỏ bao quanh cả vùng padding; Cách 2 chỉ có nền đỏ sát chữ rồi mới thêm khoảng trắng bên ngoài',
          'Cách 2 không biên dịch được',
        ],
        correctIndex: 1,
        explanation: 'Mỗi modifier bọc View trước đó tạo thành một lớp view mới, nên thứ tự modifier quyết định hình dáng cuối cùng.',
      },
      {
        question: 'Khi hỗ trợ iOS 16, Property Wrapper nào dùng để View TỰ KHỞI TẠO và giữ sống một ObservableObject ViewModel qua các lần re-render?',
        options: ['@ObservedObject', '@StateObject', '@Environment'],
        correctIndex: 1,
        explanation: '@StateObject đảm bảo ViewModel chỉ được khởi tạo 1 lần gắn với vòng đời của View đó.',
      },
    ],
    sources: [
      {
        title: 'SwiftUI Documentation — State and Data Flow',
        url: 'https://developer.apple.com/documentation/swiftui/state-and-data-flow',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Tài liệu gốc về @State, @Binding, @Observable và @Environment.',
      },
      {
        title: '100 Days of SwiftUI — Paul Hudson',
        url: 'https://www.hackingwithswift.com/100/swiftui',
        provider: 'Hacking with Swift',
        kind: 'community',
        note: 'Các dự án thực hành SwiftUI từ Day 16 trở đi cực kỳ dễ theo dõi.',
      },
    ],
  },
];
