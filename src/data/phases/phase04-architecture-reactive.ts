import type { RoadmapTopic } from '../../types/roadmap';

export const PHASE_04_TOPICS: RoadmapTopic[] = [
  {
    id: 'architectural-patterns',
    phaseId: 'architecture-reactive',
    title: 'Kiến trúc ứng dụng iOS: MVC, MVP, MVVM, MVVM-C, TCA & VIPER',
    englishTitle: 'Architectural Patterns (MVC, MVP, MVVM, MVVM-C, TCA, VIPER)',
    roadmapNodes: [
      'Design Architecture',
      'Architectural Patterns',
      'MVC',
      'MVP',
      'MVVM',
      'MVVM-C',
      'TCA',
      'VIPER',
    ],
    track: 'architecture',
    level: 'intermediate',
    estimatedMinutes: 35,
    summary:
      'Giải thích từng bước vì sao không nên nhét hết code vào một file View/Controller, bản chất của MVC, MVP, MVVM, MVVM-C, TCA, VIPER và cách chọn kiến trúc đúng quy mô dự án.',
    concepts: [
      {
        heading: '1. Vấn đề gốc rễ: Tại sao không viết thẳng mọi thứ vào trong View?',
        narrative: [
          'Khi mới học, nhiều người viết thẳng lời gọi mạng `URLSession`, xử lý JSON, kiểm tra logic nghiệp vụ và cập nhật giao diện vào chung một `UIViewController` hoặc `SwiftUI View`. App 2–3 màn hình vẫn chạy được, nhưng khi phình lên 30 màn hình, file đó dài hàng nghìn dòng ("Massive View Controller") và **không thể viết Unit Test** vì dính chặt giao diện.',
          'Mọi mẫu kiến trúc (`MVC`, `MVP`, `MVVM`, `MVVM-C`, `TCA`, `VIPER`) thực chất chỉ nhằm trả lời 3 câu hỏi: **(1) Dữ liệu & Logic nghiệp vụ nằm ở đâu? (2) Giao diện nhận dữ liệu mới bằng cách nào? (3) Ai là người điều khiển chuyển giữa các màn hình?**',
        ],
      },
      {
        heading: '2. Lộ trình chọn kiến trúc thực tế cho từng giai đoạn',
        narrative: [
          '- **MVVM (Model - View - ViewModel):** Lựa chọn phổ biến nhất cho cả UIKit và SwiftUI. `View` chỉ lo hiển thị và báo sự kiện người dùng bấm nút; `ViewModel` (`@Observable class`) giữ trạng thái màn hình và gọi Service/API; `Model` là các `struct` dữ liệu thuần.',
          '- **MVVM-C (+ Coordinator):** Khi app có nhiều luồng điều hướng chằng chịt (Deep Link, Onboarding, Checkout), ta tách phần `push`/`present` ra khỏi View sang một lớp `Coordinator` riêng.',
          '- **TCA (The Composable Architecture):** Nếu bạn thích mô hình luồng dữ liệu một chiều (giống Flutter BLoC / Redux), TCA gom mọi thay đổi qua `State`, `Action`, `Reducer` và `Effect` — cực kỳ chuẩn mực cho app SwiftUI quy mô lớn.',
        ],
      },
    ],
    keyPoints: [
      'MVC (Apple MVC): UIViewController vừa làm Controller vừa dính chặt View -> dễ phình to thành "Massive View Controller" nếu nhét networking và business logic vào đó.',
      'MVP: Tách logic sang Presenter giao tiếp qua Protocol với ViewController — phổ biến ở app UIKit truyền thống, dễ test nhưng nhiều boilerplate.',
      'MVVM & MVVM-C: Chuẩn mực phổ biến nhất hiện nay. ViewModel giữ State & Logic không import UIKit; chữ "C" (Coordinator) tách riêng logic điều hướng khỏi View/VM.',
      'TCA (The Composable Architecture): Kiến trúc đơn hướng (Unidirectional Data Flow: State -> Action -> Reducer -> Effect) do Point-Free tạo ra — cực kỳ hợp với SwiftUI, test toàn diện từ state tới effect.',
      'VIPER: Chia nhỏ thành 5 thành phần (View, Interactor, Presenter, Entity, Router) cho team UIKit rất lớn, nhưng lượng code rườm rà (boilerplate) cực cao.',
    ],
    flutterBridge: {
      equivalent: 'Flutter BLoC / Cubit / Riverpod / Clean Architecture',
      keyDifferences: [
        'Flutter MVVM / Riverpod Notifier ↔ iOS MVVM (@Observable ViewModel).',
        'Flutter BLoC (Event -> Bloc -> State) ↔ TCA (Action -> Reducer -> State + Effect). Nếu bạn rành BLoC/Redux thì học TCA cực kỳ nhanh!',
        'GoRouter tách khỏi Widget ↔ Coordinator Pattern trong MVVM-C.',
      ],
      gotchaFromFlutter:
        'Ở SwiftUI, Apple cố tình thiết kế nhẹ nhàng (View + @Observable Model). Không nên bê nguyên VIPER cồng kềnh vào SwiftUI — chỉ nên dùng MVVM/MVVM-C hoặc TCA.',
    },
    diagramId: 'mvvm-tca-flow',
    tradeoffs: {
      caption: 'Bảng đánh đổi kiến trúc thực tế trong các công ty iOS',
      headers: ['Kiến trúc', 'Độ phức tạp', 'Khả năng Test', 'Phù hợp nhất cho'],
      rows: [
        ['MVC', 'Thấp', 'Thấp (dính VC)', 'Prototype nhanh, app cực nhỏ'],
        ['MVVM', 'Trung bình', 'Cao', 'App SwiftUI / UIKit quy mô vừa, team 2–8 dev'],
        ['MVVM-C', 'Trung-Cao', 'Rất cao', 'App UIKit/SwiftUI nhiều luồng điều hướng phức tạp'],
        ['TCA', 'Cao (cần học)', 'Xuất sắc (từng Effect)', 'App SwiftUI lớn cần kiểm soát state chặt chẽ'],
        ['VIPER', 'Rất cao', 'Cao', 'App UIKit enterprise cũ, tách nhiều squad độc lập'],
      ],
    },
    examples: [
      {
        title: 'Tách Massive View Controller sang MVVM + Protocol Dependency Injection',
        context: 'Màn hình tìm kiếm bài viết có thể viết Unit Test mà không cần UI',
        language: 'swift',
        badCode: `// Massive ViewController: tự gọi URLSession, parse JSON, cập nhật tableView trong 1 file
final class BadArticlesVC: UIViewController {
    func load() {
        URLSession.shared.dataTask(with: URL(string: "https://api.example.com/posts")!) { data, _, _ in
            // Parse & reload trực tiếp trong VC -> Không viết được Unit Test!
        }.resume()
    }
}`,
        goodCode: `protocol ArticleServiceProtocol: Sendable {
    func fetchArticles() async throws -> [String]
}

@MainActor
@Observable
final class ArticlesViewModel {
    private(set) var articles: [String] = []
    private(set) var errorMessage: String?
    private let service: ArticleServiceProtocol

    init(service: ArticleServiceProtocol) {
        self.service = service
    }

    func load() async {
        do {
            articles = try await service.fetchArticles()
            errorMessage = nil
        } catch {
            errorMessage = "Không tải được dữ liệu"
        }
    }
}`,
        explanation: [
          'ViewModel hoàn toàn không import UIKit hay SwiftUI — chỉ nhận ArticleServiceProtocol qua init.',
          'Khi test, chỉ cần truyền MockArticleService để kiểm tra cả trường hợp thành công lẫn lỗi mạng.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Over-engineering: Áp VIPER hoặc Clean Architecture 5 tầng cho app 5 màn hình',
        symptom: 'Mỗi màn hình đơn giản phải tạo 6–8 file, thêm một nút bấm mất nửa ngày nối protocol.',
        rootCause: 'Áp dụng máy móc kiến trúc enterprise mà không xét quy mô dự án.',
        solution: 'Bắt đầu với MVVM gọn nhẹ + Service Protocol; chỉ thêm Coordinator hoặc chuyển sang TCA/Modular khi độ phức tạp điều hướng và state thực sự tăng.',
        discussionNote: 'Đây là chủ đề tranh luận sôi nổi nhất trên r/iOSProgramming: "Don’t use VIPER in 2025/2026 unless maintaining legacy codebases; stick to MVVM or TCA".',
      },
    ],
    bugHunt: {
      prompt: 'Nhìn vào ViewModel dưới đây, điều gì khiến nó KHÔNG thể viết Unit Test độc lập khỏi mạng thật?',
      buggyCode: `final class LoginViewModel {
    func login(email: String) async throws -> Bool {
        // Gọi cứng singleton mạng thật bên trong hàm!
        return try await NetworkManager.shared.postLogin(email: email)
    }
}`,
      options: [
        {
          id: 'a',
          label: 'Phụ thuộc cứng vào NetworkManager.shared thay vì inject qua Protocol trong init',
          isCorrect: true,
          explanation: 'Chính xác! Dependency Injection qua Protocol cho phép truyền MockNetworkManager trong Unit Test.',
        },
        {
          id: 'b',
          label: 'Do dùng từ khóa async throws',
          isCorrect: false,
          explanation: 'Sai. XCTest và Swift Testing hỗ trợ test hàm async throws rất tốt.',
        },
        {
          id: 'c',
          label: 'Do thiếu từ khóa public',
          isCorrect: false,
          explanation: 'Sai. @testable import trong target Test truy cập được internal bình thường.',
        },
      ],
    },
    xcodeLab: {
      title: 'Refactor một màn hình từ MVC sang MVVM có thể Unit Test',
      goal: 'Tách toàn bộ logic nghiệp vụ và gọi service ra khỏi View.',
      steps: [
        'Tạo protocol WeatherServiceProtocol { func fetchTemp(city: String) async throws -> Int }.',
        'Tạo WeatherViewModel nhận WeatherServiceProtocol trong init.',
        'Viết SwiftUI View hoặc UIViewController chỉ hiển thị state từ ViewModel.',
        'Tạo MockWeatherService trả về giá trị giả để kiểm chứng luồng lỗi.',
      ],
      acceptanceCriteria: [
        'File ViewModel không có dòng import UIKit hoặc import SwiftUI (chỉ import Foundation/Observation).',
      ],
      hint: 'Đánh dấu ViewModel bằng @MainActor để mọi cập nhật state phục vụ UI luôn an toàn trên Main Thread.',
    },
    quiz: [
      {
        question: 'Chữ "C" trong kiến trúc MVVM-C đại diện cho thành phần nào?',
        options: ['Controller', 'Coordinator (chuyên điều hướng giữa các màn hình)', 'CoreData'],
        correctIndex: 1,
        explanation: 'Coordinator giúp ViewController/ViewModel không phải biết màn hình nào đứng trước hay sau mình.',
      },
      {
        question: 'Kiến trúc nào của Point-Free có luồng dữ liệu một chiều (State, Action, Reducer, Effect) rất giống Flutter BLoC/Redux?',
        options: ['MVC', 'TCA (The Composable Architecture)', 'MVP'],
        correctIndex: 1,
        explanation: 'TCA tổ chức mọi thay đổi qua Action và Reducer thuần túy.',
      },
    ],
    sources: [
      {
        title: 'The Composable Architecture (TCA) — Official Repository',
        url: 'https://github.com/pointfreeco/swift-composable-architecture',
        provider: 'Point-Free',
        kind: 'repo',
        note: 'Đọc phần README và Tutorials để hiểu tư duy State/Action/Reducer trong SwiftUI.',
      },
      {
        title: 'Coordinator Pattern in iOS — Hacking with Swift',
        url: 'https://www.hackingwithswift.com/articles/71/how-to-use-the-coordinator-pattern-in-ios-apps',
        provider: 'Hacking with Swift',
        kind: 'community',
        note: 'Hướng dẫn kinh điển tách logic navigation ra khỏi UIViewController.',
      },
    ],
  },
  {
    id: 'reactive-combine',
    phaseId: 'architecture-reactive',
    title: 'Reactive Programming với Combine',
    englishTitle: 'Combine (Publishers, Subscribers, Operators & MVVM)',
    roadmapNodes: [
      'Reactive Programming',
      'Combine',
      'Publishers / Subscribers',
      'Operators & Pipelines',
      'Combine and MVVM',
    ],
    track: 'architecture',
    level: 'intermediate',
    estimatedMinutes: 30,
    summary:
      'Combine là framework Reactive Programming chính chủ của Apple. Dù Swift Concurrency (async/await) đã thay thế phần lớn các tác vụ 1 lần, Combine vẫn cực mạnh cho bài toán luồng sự kiện liên tục (như debounce ô tìm kiếm, gộp nhiều luồng dữ liệu).',
    keyPoints: [
      'Publisher phát ra chuỗi giá trị theo thời gian (Output) và có thể kết thúc hoặc báo lỗi (Failure); Subscriber lắng nghe và tiêu thụ giá trị đó.',
      'Các Operator hay dùng nhất thực tế: debounce (chờ người dùng ngừng gõ), removeDuplicates, map, flatMap, combineLatest, switchToLatest.',
      'Mỗi subscription trả về một AnyCancellable; phải lưu nó vào Set<AnyCancellable> (tương tự DisposeBag), nếu không subscription sẽ bị hủy ngay lập tức!',
      'Luôn chuyển về .receive(on: DispatchQueue.main) trước khi gán giá trị cập nhật UI.',
    ],
    flutterBridge: {
      equivalent: 'Dart Stream / StreamController / RxDart',
      keyDifferences: [
        'Publisher<Output, Failure> ↔ Stream<T> (điểm khác: Combine bắt buộc định nghĩa kiểu lỗi Failure trong Generic, ví dụ Never nếu không lỗi).',
        'Set<AnyCancellable> ↔ List<StreamSubscription> / CompositeSubscription.',
        'CurrentValueSubject ↔ BehaviorSubject trong RxDart; PassthroughSubject ↔ PublishSubject.',
      ],
      gotchaFromFlutter:
        'Nếu gọi .sink { ... } mà không gọi .store(in: &cancellables), Combine hủy luồng NGAY TỨC THÌ khi kết thúc hàm — đây là lỗi người mới gặp nhiều nhất!',
    },
    examples: [
      {
        title: 'Debounce Search Input chuẩn thực tế bằng Combine',
        context: 'Gõ tìm kiếm sản phẩm: chờ ngừng gõ 400ms, bỏ trùng và gọi API',
        language: 'swift',
        badCode: `func setupSearch() {
    // Không lưu AnyCancellable -> Stream chết ngay sau khi setupSearch() chạy xong!
    $query.sink { text in
        print(text)
    }
}`,
        goodCode: `import Combine
import Foundation

final class SearchViewModel: ObservableObject {
    @Published var query = ""
    @Published private(set) var results: [String] = []
    private var cancellables = Set<AnyCancellable>()

    init() {
        $query
            .debounce(for: .milliseconds(400), scheduler: RunLoop.main)
            .removeDuplicates()
            .map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }
            .filter { !$0.isEmpty }
            .sink { [weak self] keyword in
                // Có thể gọi Task hoặc switchToLatest để fetch API
                self?.results = ["Kết quả cho: \\(keyword)"]
            }
            .store(in: &cancellables)
    }
}`,
        explanation: [
          'debounce + removeDuplicates giúp tránh spam API mỗi lần người dùng gõ một ký tự.',
          '.store(in: &cancellables) giữ sống subscription theo đúng vòng đời SearchViewModel.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Retain Cycle khi dùng assign(to:on: self)',
        symptom: 'Dùng .assign(to: \\.username, on: self) khiến ViewModel bị rò rỉ bộ nhớ mãi mãi.',
        rootCause: 'Hàm assign(to:on:) giữ STRONG reference tới đối tượng on: (tức self).',
        solution: 'Từ iOS 14+, dùng .assign(to: &$publishedProperty) (không gây retain cycle) hoặc dùng .sink { [weak self] val in self?.username = val }.',
        discussionNote: 'Rất nhiều dev iOS kỳ cựu vẫn dính bẫy assign(to:on: self) trong code Combine cũ trước khi Apple thêm assign(to: &$prop).',
      },
      {
        title: 'Khi nào chọn Combine vs Async/Await?',
        symptom: 'Phân vân không biết học dự án mới nên dùng Combine hay async/await.',
        rootCause: 'Cả hai đều xử lý bất đồng bộ.',
        solution: 'Dùng async/await (và AsyncSequence) cho các lời gọi API 1 lần và luồng đơn giản; giữ Combine cho các pipeline phức tạp như debounce, combineLatest nhiều ô input form.',
        discussionNote: 'Xu hướng 2024–2026: Combine không được Apple bổ sung tính năng lớn mới nữa, trọng tâm chuyển sang Swift Concurrency + Observation (@Observable).',
      },
    ],
    bugHunt: {
      prompt: 'Đoạn code Combine dưới đây gây Memory Leak vì ViewModel không bao giờ chạy deinit. Dòng nào là thủ phạm?',
      buggyCode: `final class UserVM: ObservableObject {
    @Published var name = ""
    private var cancellables = Set<AnyCancellable>()

    func bind(publisher: AnyPublisher<String, Never>) {
        publisher
            .receive(on: DispatchQueue.main)
            .assign(to: \\.name, on: self)
            .store(in: &cancellables)
    }
}`,
      options: [
        {
          id: 'a',
          label: 'Dòng .assign(to: \\.name, on: self) giữ strong self. Sửa thành .assign(to: &$name) hoặc .sink { [weak self] in self?.name = $0 }',
          isCorrect: true,
          explanation: 'Chuẩn xác! assign(to:on:) giữ tham chiếu mạnh vào self tạo thành vòng self -> cancellables -> subscription -> self.',
        },
        {
          id: 'b',
          label: 'Dòng .receive(on: DispatchQueue.main)',
          isCorrect: false,
          explanation: 'Sai. receive(on:) chỉ chuyển thread cho downstream, không tạo retain cycle.',
        },
        {
          id: 'c',
          label: 'Dòng private var cancellables = Set<AnyCancellable>()',
          isCorrect: false,
          explanation: 'Sai. Đây là cách lưu trữ chuẩn.',
        },
      ],
    },
    xcodeLab: {
      title: 'Validate Form Đăng ký theo thời gian thực với Combine',
      goal: 'Dùng combineLatest kết hợp nhiều trường input.',
      steps: [
        'Tạo ViewModel có @Published email = "", @Published password = "" và @Published isValid = false.',
        'Dùng Publishers.CombineLatest($email, $password) để kiểm tra email chứa "@" và password >= 6 ký tự.',
        'Gán kết quả vào &$isValid (tránh retain cycle) để bật/tắt nút Đăng ký.',
      ],
      acceptanceCriteria: [
        'Không có retain cycle (kiểm tra bằng deinit hoặc dùng assign(to: &$isValid)).',
        'Nút Đăng ký tự sáng khi cả 2 điều kiện thỏa mãn.',
      ],
      hint: 'Publishers.CombineLatest($email, $password).map { email, pass in ... }.assign(to: &$isValid).',
    },
    quiz: [
      {
        question: 'Điều gì xảy ra nếu bạn gọi publisher.sink { ... } mà KHÔNG gọi .store(in: &cancellables)?',
        options: [
          'Subscription chạy vĩnh viễn không thể hủy',
          'AnyCancellable bị giải phóng ngay cuối scope và hủy luôn subscription',
          'Xcode báo lỗi không biên dịch được',
        ],
        correctIndex: 1,
        explanation: 'AnyCancellable tự gọi cancel() trong deinit của chính nó ngay khi không có ai giữ tham chiếu.',
      },
      {
        question: 'Operator nào dùng để tránh gọi API liên tục khi người dùng đang gõ nhanh trên thanh tìm kiếm?',
        options: ['debounce', 'merge', 'zip'],
        correctIndex: 0,
        explanation: 'debounce chỉ phát ra giá trị cuối cùng sau một khoảng lặng nhất định.',
      },
    ],
    sources: [
      {
        title: 'Combine Framework — Apple Developer Documentation',
        url: 'https://developer.apple.com/documentation/combine',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Xem Publishers, Subscribers, AnyCancellable và các Operators.',
      },
      {
        title: 'Combine assign(to:) vs sink Memory Management',
        url: 'https://www.swiftbysundell.com/articles/combine-self-cancellable-memory-management/',
        provider: 'Swift by Sundell',
        kind: 'community',
        note: 'Phân tích rất rõ về quản lý bộ nhớ trong Combine.',
      },
    ],
  },
  {
    id: 'reactive-rxswift',
    phaseId: 'architecture-reactive',
    title: 'RxSwift trong các dự án iOS thực tế',
    englishTitle: 'RxSwift (Observables, Subjects, Operators, Schedulers, MVVM)',
    roadmapNodes: [
      'RxSwift',
      'Observables & observers',
      'Subjects',
      'Operators',
      'Schedulers',
      'RxSwift with MVVM',
    ],
    track: 'architecture',
    level: 'intermediate',
    estimatedMinutes: 25,
    summary:
      'RxSwift là chuẩn công nghiệp nhiều năm tại các công ty lớn (thương mại điện tử, ngân hàng) dùng UIKit hỗ trợ iOS cũ trước khi có Combine. Hiểu RxSwift giúp bạn tự tin đọc hiểu và bảo trì codebase UIKit thực tế.',
    keyPoints: [
      'Observable phát sự kiện .next(Element), .error(Error), hoặc .completed; Observer đăng ký nhận qua .subscribe().',
      'RxCocoa cung cấp Driver (đảm bảo chạy trên MainScheduler, không bao giờ phát lỗi, tự shareReplay) — sinh ra dành riêng để bind dữ liệu lên UILabel/UITableView.',
      'Subjects vừa là Observable vừa là Observer: PublishSubject (chỉ nhận sau khi subscribe) và BehaviorRelay (giữ giá trị gần nhất để đọc .value trực tiếp).',
      'Mọi Disposable phải được bỏ vào DisposeBag (.disposed(by: disposeBag)) gắn theo vòng đời VC/VM để tự động giải phóng bộ nhớ.',
    ],
    flutterBridge: {
      equivalent: 'RxDart (PublishSubject, BehaviorSubject, StreamBuilder)',
      keyDifferences: [
        'Khái niệm Observable, map, flatMapLatest, BehaviorSubject giống tới 90% RxDart vì cùng thuộc chuẩn ReactiveX.',
        'RxSwift có Driver (RxCocoa) cực tiện cho UIKit; bên Flutter bạn hay dùng StreamBuilder hoặc BLoC.',
      ],
      gotchaFromFlutter:
        'Chú ý flatMap vs flatMapLatest trong RxSwift: cho ô tìm kiếm hoặc nút bấm load lại dữ liệu, luôn dùng flatMapLatest (tương đương switchMap bên RxJS/RxDart) để hủy request API cũ nếu user gõ tiếp!',
    },
    examples: [
      {
        title: 'RxSwift + RxCocoa Driver cho màn hình UIKit MVVM',
        context: 'Bind từ UISearchBar tới API và hiển thị lên UITableView',
        language: 'swift',
        badCode: `// Lỗi hay gặp: dùng flatMap cho search -> API chậm trả về sau đè lên API mới!
searchBar.rx.text.orEmpty
    .flatMap { query in api.search(query) } // Race condition kết quả tìm kiếm!
    .subscribe(onNext: { items in
        // Cập nhật UI có thể sai Thread nếu API trả về ở background thread!
        self.items = items
        self.tableView.reloadData()
    })
    .disposed(by: disposeBag)`,
        goodCode: `import RxSwift
import RxCocoa

final class SearchVC: UIViewController {
    private let disposeBag = DisposeBag()
    // Giả sử đã có searchBar, tableView và apiService

    func bindSearch(queryInput: Observable<String>, api: @escaping (String) -> Observable<[String]>) {
        let results: Driver<[String]> = queryInput
            .debounce(.milliseconds(300), scheduler: MainScheduler.instance)
            .distinctUntilChanged()
            .flatMapLatest { query in
                api(query).catchAndReturn([]) // Không để lỗi làm chết chuỗi stream search!
            }
            .asDriver(onErrorJustReturn: [])

        results
            .drive(onNext: { items in
                print("Cập nhật UI an toàn trên Main Thread: \\(items.count) kết quả")
            })
            .disposed(by: disposeBag)
    }
}`,
        explanation: [
          'flatMapLatest tự hủy Observable cũ khi có từ khóa mới.',
          'catchAndReturn([]) bên trong flatMapLatest rất quan trọng: trong ReactiveX, một sự kiện .error sẽ kết thúc vĩnh viễn toàn bộ Observable search!',
          'Driver đảm bảo luôn chạy trên Main Thread và không phát error.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Stream bị "chết đứng" vĩnh viễn sau một lần lỗi mạng',
        symptom: 'Search lần đầu mất mạng báo lỗi; sau khi bật lại mạng gõ tìm kiếm tiếp thì không còn gọi API nữa.',
        rootCause: 'Theo hợp đồng ReactiveX, khi Observable gốc nhận sự kiện .error, nó tự terminate và không bao giờ phát .next nữa.',
        solution: 'Bọc lỗi ngay bên trong khối flatMapLatest bằng .catchAndReturn(...) hoặc dùng Driver/Signal.',
        discussionNote: 'Đây là bẫy kinh điển nhất của RxSwift/RxJava trong mọi dự án production.',
      },
    ],
    bugHunt: {
      prompt: 'Chức năng tìm kiếm bị lỗi: sau 1 lần rớt mạng, thanh tìm kiếm im lặng hoàn toàn dù đã có mạng lại. Lý do là gì?',
      buggyCode: `searchTextObservable
    .flatMapLatest { query in apiClient.search(query) }
    .subscribe(onNext: { show($0) }, onError: { showError($0) })
    .disposed(by: disposeBag)`,
      options: [
        {
          id: 'a',
          label: 'Sự kiện .error từ apiClient đã lan ra làm kết thúc (terminate) toàn bộ stream searchTextObservable. Cần xử lý lỗi bên trong flatMapLatest (vd: catchAndReturn / materialize)',
          isCorrect: true,
          explanation: 'Chính xác! Trong Rx, error là sự kiện kết thúc stream.',
        },
        {
          id: 'b',
          label: 'Do dùng flatMapLatest thay vì flatMap',
          isCorrect: false,
          explanation: 'Sai. Cả flatMap lẫn flatMapLatest đều truyền lỗi ra ngoài nếu không catch bên trong.',
        },
        {
          id: 'c',
          label: 'Do DisposeBag tự giải phóng khi mất mạng',
          isCorrect: false,
          explanation: 'Sai. DisposeBag chỉ hủy khi chủ sở hữu bị deinit.',
        },
      ],
    },
    xcodeLab: {
      title: 'Thực hành phân biệt BehaviorRelay vs PublishSubject',
      goal: 'Hiểu rõ hành vi replay của Subject và bind UI an toàn.',
      steps: [
        'Thêm package https://github.com/ReactiveX/RxSwift qua Swift Package Manager.',
        'Tạo 1 PublishSubject<String> và 1 BehaviorRelay<String>(value: "Initial").',
        'Thử emit giá trị trước khi subscribe và quan sát sự khác biệt giá trị nhận được.',
      ],
      acceptanceCriteria: [
        'Hiểu rõ BehaviorRelay luôn phát lại giá trị mới nhất cho subscriber đến sau, còn PublishSubject thì không.',
      ],
      hint: 'BehaviorRelay nằm trong module RxRelay (đi kèm repo RxSwift) và không bao giờ phát .error hay .completed.',
    },
    quiz: [
      {
        question: 'Trait nào của RxCocoa tự động đảm bảo chạy trên Main Thread, không phát lỗi và chia sẻ tài nguyên cho nhiều subscriber?',
        options: ['Single', 'Driver', 'Completable'],
        correctIndex: 1,
        explanation: 'Driver được thiết kế chuyên biệt cho UI binding trong RxSwift/RxCocoa.',
      },
      {
        question: 'Operator nào hủy request tìm kiếm trước đó khi người dùng vừa gõ thêm ký tự mới?',
        options: ['flatMapLatest', 'concatMap', 'zip'],
        correctIndex: 0,
        explanation: 'flatMapLatest chỉ giữ subscription mới nhất và dispose subscription cũ.',
      },
    ],
    sources: [
      {
        title: 'RxSwift Official GitHub Repository & Documentation',
        url: 'https://github.com/ReactiveX/RxSwift',
        provider: 'ReactiveX',
        kind: 'repo',
        note: 'Xem phần Getting Started, Traits (Single, Completable, Driver) và Schedulers.',
      },
      {
        title: 'ReactiveX Observable Contract & Operators',
        url: 'https://reactivex.io/documentation/operators.html',
        provider: 'ReactiveX',
        kind: 'official',
        note: 'Tra cứu biểu đồ marble diagram cho từng operator.',
      },
    ],
  },
];
