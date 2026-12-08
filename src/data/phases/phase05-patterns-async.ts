import type { RoadmapTopic } from '../../types/roadmap';

export const PHASE_05_TOPICS: RoadmapTopic[] = [
  {
    id: 'delegate-closures-callbacks',
    phaseId: 'patterns-async',
    title: 'Delegate Pattern, Closures & Tránh Callback Hell',
    englishTitle: 'Delegate Pattern, Callbacks & Closures',
    roadmapNodes: [
      'Patterns and Techniques',
      'Delegate Pattern',
      'Implementing Delegates',
      'Callbacks',
      'Closures',
      'Understanding and using Closures',
      'Capturing Values & Memory Mgmt.',
      'Callback Hell',
    ],
    track: 'core',
    level: 'beginner',
    estimatedMinutes: 30,
    summary:
      'Delegate và Closure là hai cơ chế giao tiếp nền tảng xuyên suốt toàn bộ iOS SDK (UITableViewDelegate, URLSession, SwiftUI Actions). Nắm vững giúp bạn xử lý truyền dữ liệu ngược và tránh Retain Cycle.',
    keyPoints: [
      'Delegate Pattern: Giao tiếp 1-1 qua Protocol (: AnyObject). Bên giữ delegate LUÔN khai báo `weak var delegate` để không tạo Retain Cycle.',
      'Closures trong Swift là first-class functions có khả năng "bắt giữ" (capture) biến từ môi trường ngoài.',
      'Non-escaping closure (mặc định trong tham số hàm) chạy xong trước khi hàm return — không cần lo retain cycle. @escaping closure có thể lưu lại chạy sau (như network callback) -> luôn chú ý [weak self].',
      'Callback Hell: Lồng nhiều completion handler lồng nhau gây code chữ V khó đọc và dễ quên gọi completion ở nhánh lỗi -> Giải pháp hiện đại là bọc lại bằng `async/await` (withCheckedThrowingContinuation).',
    ],
    flutterBridge: {
      equivalent: 'VoidCallback / Function(T) & Callback hell vs async/await',
      keyDifferences: [
        'Flutter thường truyền thẳng hàm callback `onChanged: (val) { ... }` qua constructor của Widget. Trong UIKit truyền thống, Apple chuộng Delegate Protocol khi có nhiều sự kiện liên quan nhau (như UITableViewDelegate).',
        'Trong Dart không cần phân biệt @escaping vs non-escaping hay [weak self] vì Dart dùng Garbage Collector; trong Swift @escaping closure bắt buộc phải nghĩ tới vòng đời self.',
      ],
      gotchaFromFlutter:
        'Rất nhiều dev mới quên gọi completion() trong một nhánh guard let ... else { return } của callback cũ, khiến luồng chờ treo vĩnh viễn!',
    },
    examples: [
      {
        title: 'Chuyển Callback Hell lồng nhau sang Async/Await gọn sạch',
        context: 'Lấy Token -> Lấy Profile -> Lấy Lịch sử đơn hàng',
        language: 'swift',
        badCode: `// Callback Hell: Khó đọc, dễ quên gọi completion hoặc sót [weak self]
func loadCheckoutHistory(completion: @escaping (Result<[String], Error>) -> Void) {
    fetchToken { result in
        switch result {
        case .success(let token):
            self.fetchProfile(token: token) { profileResult in
                switch profileResult {
                case .success(let profile):
                    self.fetchOrders(userId: profile.id) { ordersResult in
                        completion(ordersResult)
                    }
                case .failure(let err): completion(.failure(err))
                }
            }
        case .failure(let err): completion(.failure(err))
        }
    }
}`,
        goodCode: `// Phẳng, an toàn lỗi tự động và không có Retain Cycle lồng nhau
func loadCheckoutHistory() async throws -> [String] {
    let token = try await fetchToken()
    let profile = try await fetchProfile(token: token)
    return try await fetchOrders(userId: profile.id)
}`,
        explanation: [
          'async/await biến 3 tầng closure lồng nhau thành 3 dòng đọc từ trên xuống.',
          'Nếu bất kỳ bước nào ném lỗi, Swift tự động thoát hàm và truyền Error ra ngoài, không thể quên gọi callback.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Quên weak ở delegate hoặc truyền closure quên [weak self]',
        symptom: 'Màn hình con hoặc Service đã đóng nhưng không chạy deinit().',
        rootCause: 'Delegate mặc định không có weak sẽ là strong reference 2 chiều.',
        solution: 'Mọi delegate protocol dành cho class phải kế thừa AnyObject và thuộc tính delegate luôn khai báo weak var.',
        discussionNote: 'Một trong những câu hỏi code review phổ biến nhất khi review PR của người mới.',
      },
    ],
    bugHunt: {
      prompt: 'Hàm wrapper dưới đây chuyển callback cũ sang async/await bằng CheckedContinuation nhưng thỉnh thoảng gây CRASH app. Tại sao?',
      buggyCode: `func fetchConfig() async throws -> String {
    try await withCheckedThrowingContinuation { continuation in
        legacyFetch { value, error in
            if let value { continuation.resume(returning: value) }
            if let error { continuation.resume(throwing: error) }
        }
    }
}`,
      options: [
        {
          id: 'a',
          label: 'CheckedContinuation BẮT BUỘC được gọi resume ĐÚNG 1 LẦN. Nếu legacyFetch trả về cả value lẫn error (hoặc cả hai đều nil), app sẽ crash hoặc treo vĩnh viễn!',
          isCorrect: true,
          explanation: 'Chính xác! Phải dùng if/else if/else để đảm bảo mọi nhánh chỉ gọi resume đúng 1 lần duy nhất.',
        },
        {
          id: 'b',
          label: 'Do thiếu [weak self] trong continuation',
          isCorrect: false,
          explanation: 'Sai. Đây là lỗi contract của CheckedContinuation, không phải retain cycle.',
        },
        {
          id: 'c',
          label: 'Do withCheckedThrowingContinuation chỉ dùng được trên MainActor',
          isCorrect: false,
          explanation: 'Sai. Nó chạy được trên mọi context.',
        },
      ],
    },
    xcodeLab: {
      title: 'Triển khai Delegate Pattern chuẩn & Continuation Bridge',
      goal: 'Thành thạo cả 2 kỹ thuật: weak delegate và wrap legacy callback sang async.',
      steps: [
        'Tạo protocol FilterSheetDelegate: AnyObject { func didApplyFilter(_ tags: [String]) }.',
        'Trong FilterSheetVC khai báo weak var delegate: FilterSheetDelegate?.',
        'Viết một hàm legacyFetch(completion:) và bọc nó bằng withCheckedThrowingContinuation đảm bảo đúng 1 lần resume.',
      ],
      acceptanceCriteria: [
        'Delegate dùng weak var và protocol kế thừa AnyObject.',
        'Continuation có đầy đủ nhánh if / else if / else.',
      ],
      hint: 'Nếu cả value và error đều nil, hãy resume(throwing: URLError(.badServerResponse)).',
    },
    quiz: [
      {
        question: 'Sự khác biệt mặc định của closure truyền vào tham số hàm Swift so với @escaping là gì?',
        options: [
          'Mặc định là non-escaping (chạy xong trước khi hàm kết thúc), @escaping cho phép lưu lại chạy sau',
          'Mặc định luôn là @escaping',
          'Non-escaping không được truy cập biến ngoài',
        ],
        correctIndex: 0,
        explanation: 'Từ Swift 3, closure mặc định là non-escaping để compiler tối ưu và tránh retain cycle không cần thiết.',
      },
      {
        question: 'Nếu một CheckedContinuation bị gọi resume() hai lần, điều gì xảy ra?',
        options: [
          'Lần thứ 2 bị bỏ qua êm đẹp',
          'App CRASH ngay lập tức (Swift runtime trap)',
          'Hàm tự chạy lại từ đầu',
        ],
        correctIndex: 1,
        explanation: 'CheckedContinuation kiểm tra nghiêm ngặt và trap ngay để giúp dev phát hiện bug logic sớm.',
      },
    ],
    sources: [
      {
        title: 'Closures — The Swift Programming Language',
        url: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/closures/',
        provider: 'Swift.org',
        kind: 'official',
        note: 'Đọc phần Capturing Values và Escaping Closures.',
      },
      {
        title: 'Delegation in Swift — Hacking with Swift',
        url: 'https://www.hackingwithswift.com/example-code/language/how-to-implement-the-delegate-pattern',
        provider: 'Hacking with Swift',
        kind: 'community',
        note: 'Ví dụ chuẩn gọn về cách viết Delegate với weak var.',
      },
    ],
  },
  {
    id: 'swift-async-await',
    phaseId: 'patterns-async',
    title: 'Swift Concurrency: async/await, Task, TaskGroup & Actor',
    englishTitle: 'Swift Concurrency (Async / Await, Actors, Sendable)',
    roadmapNodes: ['Async / Await', 'Concurrency', 'Concurrency (GCD, async/await)'],
    track: 'core',
    level: 'intermediate',
    estimatedMinutes: 35,
    summary:
      'Giải thích dễ hiểu cách viết code bất đồng bộ hiện đại trong Swift: vì sao `async`/`await` không làm đơ giao diện, cách chạy nhiều tác vụ song song bằng `async let` / `TaskGroup` và cách dùng `actor` ngăn lỗi đụng độ dữ liệu đa luồng.',
    concepts: [
      {
        heading: '1. `async` và `await` hoạt động ra sao?',
        narrative: [
          'Khi ứng dụng gọi API mạng hoặc đọc file lớn, tác vụ đó mất vài trăm mili-giây tới vài giây. Nếu chạy đồng bộ trên luồng chính (Main Thread), màn hình iPhone sẽ đứng đơ cứng không cuộn được.',
          'Gắn từ khóa **`async`** vào khai báo hàm nghĩa là: *"Hàm này có thể tạm dừng giữa chừng để chờ kết quả mà không chặn luồng hiện tại"*. Khi gọi hàm đó, bạn đặt từ khóa **`await`** phía trước. Trong lúc chờ ở `await`, iOS tự do dùng luồng đó để vẽ animation 120fps cho người dùng; ngay khi mạng trả dữ liệu về, hàm chạy tiếp ở dòng ngay dưới.',
        ],
        codeSnippet: `func fetchUserProfile() async throws -> String {
    // Tạm nhường luồng tại await, KHÔNG làm đơ giao diện
    let (data, _) = try await URLSession.shared.data(from: URL(string: "https://api.example.com/me")!)
    return String(decoding: data, as: UTF8.self)
}`,
        codeCaption: 'Cú pháp khai báo hàm async throws và gọi với try await',
      },
      {
        heading: '2. `Task`, `async let`, `@MainActor` và `actor`',
        narrative: [
          '- **`Task { ... }`:** Tạo một cầu nối để gọi hàm `async` từ một nơi đồng bộ (ví dụ bên trong action của `Button`). Trong SwiftUI, ưu tiên modifier `.task { ... }` vì nó tự hủy khi màn hình đóng.',
          '- **`async let`:** Nếu bạn viết 2 dòng `await` nối tiếp nhau, dòng 2 phải chờ dòng 1 xong mới chạy. Dùng `async let a = fetchA(); async let b = fetchB()` rồi `await (a, b)` để chạy **song song thực sự**, giảm một nửa thời gian chờ.',
          '- **`@MainActor` & `actor`:** Mọi cập nhật giao diện phải chạy trên Main Thread -> gắn `@MainActor` lên ViewModel. Ngược lại, với dữ liệu dùng chung giữa nhiều luồng (như bộ nhớ Cache), bọc bằng **`actor`** để Swift tự xếp hàng truy cập từng cái một, loại bỏ hoàn toàn Data Race.',
        ],
      },
    ],
    keyPoints: [
      'async/await không chặn thread (non-blocking suspension): khi gặp await, thread hiện tại (nhất là Main Thread) được giải phóng để vẽ UI mượt mà.',
      'Structured Concurrency: async let và withTaskGroup chạy nhiều tác vụ song song và tự động hủy các task con nếu task cha bị hủy.',
      'actor bảo vệ dữ liệu mutable khỏi Data Race khi nhiều luồng truy cập đồng thời (mỗi thời điểm chỉ 1 tác vụ chạy bên trong actor).',
      '@MainActor đảm bảo class/hàm cập nhật UI luôn thực thi trên Main Thread.',
      'Trong SwiftUI, dùng modifier `.task { ... }` thay cho `.onAppear { Task { ... } }` vì `.task` tự động cancel khi View biến mất khỏi màn hình!',
    ],
    flutterBridge: {
      equivalent: 'Dart async/await, Future.wait, và Isolates',
      keyDifferences: [
        'Dart chạy trên Event Loop đơn luồng nên 2 Future không chạy song song trên 2 nhân CPU (trừ khi mở Isolate riêng). Swift Concurrency chạy ĐA LUỒNG THẬT trên các nhân CPU thông qua Cooperative Thread Pool.',
        'Vì Swift chạy đa luồng thật, 2 task có thể ghi cùng 1 biến gây Data Race -> Swift dùng `actor` và `Sendable` để giải quyết vấn đề này.',
        'async let (a, b) trong Swift tương đương `Future.wait([fetchA(), fetchB()])` trong Dart!',
      ],
      gotchaFromFlutter:
        'Cẩn thận "Actor Reentrancy": bên trong actor, mỗi khi bạn gặp từ khóa `await`, actor tạm nhường khóa cho người khác vào chạy! Vì vậy không được giả định trạng thái trước và sau `await` trong actor vẫn giống nhau.',
    },
    diagramId: 'async-concurrency-model',
    examples: [
      {
        title: 'Chạy API song song với async let & Bảo vệ Cache bằng Actor',
        context: 'Tải User + Notifications cùng lúc và cache an toàn đa luồng',
        language: 'swift',
        badCode: `// Chạy tuần tự mất 2x thời gian + Dictionary không thread-safe -> Crash EXC_BAD_ACCESS!
class UnsafeCache {
    var storage: [String: Data] = [:] // Nhiều background thread cùng đọc/ghi sẽ crash!
}

func loadScreen() async throws -> (String, [String]) {
    let user = try await fetchUser() // Chờ xong mới chạy dòng dưới!
    let notes = try await fetchNotifications()
    return (user, notes)
}`,
        goodCode: `actor MemoryCache {
    private var storage: [String: Data] = [:]

    func data(for key: String) -> Data? { storage[key] }
    func set(_ data: Data, for key: String) { storage[key] = data }
}

func loadScreen() async throws -> (String, [String]) {
    // async let chạy song song thực sự cả 2 request cùng lúc!
    async let user = fetchUser()
    async let notes = fetchNotifications()
    return try await (user, notes)
}`,
        explanation: [
          'actor MemoryCache đảm bảo mọi truy cập tới storage đều tuần tự an toàn, loại bỏ Data Race.',
          'async let khởi chạy 2 tác vụ đồng thời và chỉ tổng thời gian bằng request chậm hơn.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Actor Reentrancy: Gọi trùng request Refresh Token hoặc Tải ảnh',
        symptom: 'Viết hàm trong actor kiểm tra `if inProgressTasks[id] == nil`, sau đó `await fetch()`, nhưng 2 caller vẫn gọi API 2 lần.',
        rootCause: 'Khi gặp `await`, actor tạm giải phóng để caller thứ 2 chen vào kiểm tra lúc `inProgressTasks[id]` chưa được lưu.',
        solution: 'Tạo và lưu `Task` vào Dictionary TRƯỚC khi `await` giá trị của Task đó!',
        discussionNote: 'Đây là case kinh điển được Apple nhắc riêng trong WWDC "Protect mutable state with Swift actors" và trên SwiftLee.',
      },
      {
        title: 'Tác vụ .task không tự dừng nếu không kiểm tra Cancellation trong vòng lặp nặng',
        symptom: 'Đã đóng màn hình nhưng vòng lặp tính toán bên trong Task vẫn chạy ngốn CPU.',
        rootCause: 'Swift Task cancellation mang tính hợp tác (cooperative): hệ thống chỉ gắn cờ isCancelled, code bên trong cần kiểm tra.',
        solution: 'Dùng `try Task.checkCancellation()` hoặc kiểm tra `Task.isCancelled` trong các vòng lặp dài; `URLSession.data(from:)` tự hỗ trợ hủy sẵn.',
        discussionNote: 'Rất quan trọng khi xử lý file lớn, giải mã ảnh hoặc phân trang liên tục.',
      },
    ],
    bugHunt: {
      prompt: 'Đoạn code dưới đây dùng trong SwiftUI View để tải dữ liệu khi mở màn hình, nhưng bị lỗi nếu user đóng màn hình giữa chừng thì Task vẫn không tự hủy. Nên sửa thế nào?',
      buggyCode: `struct FeedView: View {
    @State var items: [String] = []
    var body: some View {
        List(items, id: \\.self) { Text($0) }
            .onAppear {
                Task {
                    items = await fetchFeed()
                }
            }
    }
}`,
      options: [
        {
          id: 'a',
          label: 'Thay .onAppear { Task { ... } } bằng modifier .task { items = await fetchFeed() }',
          isCorrect: true,
          explanation: 'Chính xác! Modifier .task gắn vòng đời Task trực tiếp vào View và tự động cancel Task ngay khi View biến mất.',
        },
        {
          id: 'b',
          label: 'Đổi Task thành Task.detached',
          isCorrect: false,
          explanation: 'Sai. Task.detached còn tách rời hẳn khỏi MainActor và cấu trúc cha.',
        },
        {
          id: 'c',
          label: 'Gọi sleep(1) trước khi tải',
          isCorrect: false,
          explanation: 'Sai hoàn toàn.',
        },
      ],
    },
    xcodeLab: {
      title: 'Viết Image/Token Actor Cache chống gọi trùng request',
      goal: 'Giải quyết bài toán Actor Reentrancy trong thực tế.',
      steps: [
        'Tạo `actor TokenManager` có biến `private var refreshTask: Task<String, Error>?`.',
        'Viết hàm `func validToken() async throws -> String`: nếu đang có `refreshTask` thì `return try await existingTask.value`.',
        'Nếu chưa có, tạo `let task = Task { ... }`, gán `self.refreshTask = task` TRƯỚC khi `await task.value`, và đặt `defer { refreshTask = nil }`.',
        'Thử gọi `validToken()` đồng thời 5 lần bằng `withTaskGroup` và kiểm tra log chỉ refresh đúng 1 lần!',
      ],
      acceptanceCriteria: [
        '5 lời gọi song song chỉ kích hoạt đúng 1 lần chạy tác vụ tạo token.',
        'Biên dịch sạch với Strict Concurrency Checking (Swift 6 mode).',
      ],
      hint: 'Đặt `defer { self.refreshTask = nil }` ngay sau khi khởi tạo task hoặc trước khi await.',
    },
    quiz: [
      {
        question: 'Trong SwiftUI, tại sao nên dùng `.task { ... }` thay cho `.onAppear { Task { ... } }`?',
        options: [
          '.task tự động hủy (cancel) Task khi View rời khỏi màn hình',
          '.onAppear không chạy được code async',
          '.task chạy trên background thread nên không cần @MainActor',
        ],
        correctIndex: 0,
        explanation: '.task quản lý vòng đời Task tự động theo View và hỗ trợ thêm tham số .task(id:) để tự chạy lại khi id đổi.',
      },
      {
        question: 'Actor trong Swift giải quyết trực tiếp vấn đề gì?',
        options: [
          'Tăng tốc độ vẽ giao diện 3D',
          'Ngăn chặn Data Race khi nhiều luồng truy cập đồng thời vào trạng thái thay đổi được (mutable state)',
          'Thay thế hoàn toàn Struct',
        ],
        correctIndex: 1,
        explanation: 'Actor cô lập dữ liệu (data isolation) để tại một thời điểm chỉ có một task được sửa dữ liệu bên trong.',
      },
    ],
    sources: [
      {
        title: 'Concurrency — The Swift Programming Language',
        url: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/',
        provider: 'Swift.org',
        kind: 'official',
        note: 'Đọc toàn bộ chương này: Tasks, Task Groups, Actors và Sendable.',
      },
      {
        title: 'Async/await in Swift explained with code examples',
        url: 'https://www.avanderlee.com/swift/async-await/',
        provider: 'SwiftLee',
        kind: 'community',
        note: 'Kèm giải thích rất dễ hiểu về Actors, MainActor và Structured Concurrency.',
      },
    ],
  },
];
