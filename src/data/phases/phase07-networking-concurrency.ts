import type { RoadmapTopic } from '../../types/roadmap';

export const PHASE_07_TOPICS: RoadmapTopic[] = [
  {
    id: 'ios-networking',
    phaseId: 'networking-concurrency',
    title: 'Networking trên iOS: URLSession, REST, GraphQL & Alamofire',
    englishTitle: 'Networking (HTTP/HTTPS, REST, GraphQL, URLSession, Alamofire)',
    roadmapNodes: ['Networking', 'HTTP / HTTPs', 'REST', 'GraphQL', 'URLSession', 'Alamofire'],
    track: 'core',
    level: 'intermediate',
    estimatedMinutes: 35,
    summary:
      'Giải thích từng bước cách gọi API chuẩn trên iOS với `URLSession` + `async/await` + `Codable`, tại sao phải tự kiểm tra `HTTPURLResponse.statusCode`, và khi nào dùng `Alamofire` hay `GraphQL`.',
    concepts: [
      {
        heading: 'Quy trình 4 bước của một lời gọi API chuẩn bằng `URLSession`',
        narrative: [
          'iOS tích hợp sẵn `URLSession` nên bạn không bắt buộc phải cài thêm thư viện ngoài cho hầu hết ứng dụng REST API. Một lời gọi API an toàn gồm 4 bước:',
          '**Bước 1:** Tạo `URL` và `URLRequest` (gắn HTTP method `GET`/`POST`, headers `Authorization: Bearer ...`, `Content-Type: application/json`). **Bước 2:** Gọi `let (data, response) = try await URLSession.shared.data(for: request)`.',
          '**Bước 3 (Rất hay quên!):** Ép kiểu `response as? HTTPURLResponse` và kiểm tra `statusCode` có nằm trong `200...299` không — vì `URLSession` không tự báo lỗi cho mã `401`, `404` hay `500`! **Bước 4:** Dùng `JSONDecoder().decode(MyModel.self, from: data)` để biến JSON thành `struct` Swift.',
        ],
      },
    ],
    keyPoints: [
      'URLSession hỗ trợ sẵn HTTP/2, HTTP/3, async/await (`data(for:)`), cache HTTP, upload/download nền (`background` session).',
      'Cẩn thận: `URLSession.data(for:)` KHÔNG tự ném lỗi khi server trả HTTP 401/404/500! Bạn phải tự ép kiểu `response as? HTTPURLResponse` để kiểm tra `200...299`.',
      'Alamofire: Rất hữu ích khi cần RequestInterceptor (tự động gắn Token & Retry khi gặp 401), Upload Multipart phức tạp, hoặc SSL Pinning có sẵn.',
      'GraphQL trên iOS thường dùng Apollo iOS (sinh kiểu Swift an toàn từ file `.graphql`) hoặc gửi POST query thuần qua URLSession.',
      'Bảo mật: App Transport Security (ATS) mặc định chặn HTTP thường — luôn dùng HTTPS trong production.',
    ],
    flutterBridge: {
      equivalent: 'Dio (Interceptors) / http package / graphql_flutter',
      keyDifferences: [
        'Trong Dio, HTTP 4xx/5xx tự ném `DioException`. Trong `URLSession`, 404 hay 500 vẫn trả về `(data, response)` bình thường — nếu không kiểm tra `statusCode`, code sẽ chạy tiếp vào `JSONDecoder` và báo sai loại lỗi!',
        'Dio Interceptor ↔ Alamofire `RequestInterceptor` (hoặc tự viết tầng `APIClient` bằng Swift `actor` với URLSession).',
      ],
      gotchaFromFlutter:
        'Rất nhiều người từ Flutter (Dio) sang dùng `URLSession` bị bất ngờ khi server trả 500 Internal Server Error mà khối `catch` không bắt được vì quên check `httpResponse.statusCode`!',
    },
    diagramId: 'networking-cache-flow',
    examples: [
      {
        title: 'APIClient chuẩn với URLSession + async/await + Kiểm tra HTTP Status',
        context: 'Gọi REST API an toàn, có kiểm tra status code và timeout rõ ràng',
        language: 'swift',
        badCode: `// LỖI: Không kiểm tra HTTP statusCode (401/500 vẫn đi decode User!)
func fetchUser(url: URL) async throws -> User {
    let (data, _) = try await URLSession.shared.data(from: url)
    return try JSONDecoder().decode(User.self, from: data)
}`,
        goodCode: `enum NetworkError: Error {
    case invalidResponse
    case unauthorized
    case serverError(statusCode: Int, data: Data)
}

struct APIClient: Sendable {
    private let session: URLSession = .shared
    private let decoder: JSONDecoder = {
        let d = JSONDecoder()
        d.keyDecodingStrategy = .convertFromSnakeCase
        return d
    }()

    func request<T: Decodable>(_ urlRequest: URLRequest) async throws -> T {
        let (data, response) = try await session.data(for: urlRequest)
        guard let http = response as? HTTPURLResponse else {
            throw NetworkError.invalidResponse
        }
        switch http.statusCode {
        case 200...299:
            return try decoder.decode(T.self, from: data)
        case 401:
            throw NetworkError.unauthorized
        default:
            throw NetworkError.serverError(statusCode: http.statusCode, data: data)
        }
    }
}`,
        explanation: [
          'Luôn kiểm tra HTTPURLResponse.statusCode trước khi decode JSON.',
          'Phân tách lỗi 401 để tầng Auth biết kích hoạt Refresh Token, còn các lỗi khác giữ lại statusCode + data để parse thông báo lỗi từ backend.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Bão Refresh Token khi 5 API cùng lúc nhận mã 401',
        symptom: 'Màn hình Home gọi 5 API song song lúc token hết hạn -> cả 5 cùng gọi `/refresh-token` -> token bị vô hiệu hóa ở server -> user bị đá văng ra màn hình Login.',
        rootCause: 'Không đồng bộ hóa (synchronize) quá trình refresh token.',
        solution: 'Dùng một Swift `actor AuthCoordinator` giữ một `refreshTask` duy nhất (single-flight), hoặc dùng `RequestInterceptor` của Alamofire với lock/queue hàng đợi retry.',
        discussionNote: 'Đây là bài toán kinh điển phân biệt app prototype với app production.',
      },
    ],
    bugHunt: {
      prompt: 'API trả về HTTP 500 với JSON `{"message": "Database down"}`. Tại sao hàm dưới đây lại báo lỗi `DecodingError.keyNotFound` thay vì lỗi Server 500?',
      buggyCode: `func loadProfile(request: URLRequest) async throws -> Profile {
    let (data, _) = try await URLSession.shared.data(for: request)
    return try JSONDecoder().decode(Profile.self, from: data)
}`,
      options: [
        {
          id: 'a',
          label: 'Vì URLSession không tự ném lỗi cho HTTP 4xx/5xx; cần kiểm tra `(response as? HTTPURLResponse)?.statusCode` trước khi decode',
          isCorrect: true,
          explanation: 'Chính xác! URLSession chỉ ném Error cho lỗi kết nối tầng mạng (mất mạng, timeout, DNS), không ném lỗi cho HTTP status 4xx/5xx.',
        },
        {
          id: 'b',
          label: 'Vì JSONDecoder không hỗ trợ async/await',
          isCorrect: false,
          explanation: 'Sai. JSONDecoder hoạt động bình thường với dữ liệu trả về từ await.',
        },
        {
          id: 'c',
          label: 'Vì dùng URLSession.shared thay vì tạo URLSession mới',
          isCorrect: false,
          explanation: 'Sai. URLSessionConfiguration không tự biến 500 thành Error.',
        },
      ],
    },
    xcodeLab: {
      title: 'Viết Generic Network Layer nhỏ gọn dùng URLSession & Unit Test với URLProtocol',
      goal: 'Tự xây tầng Networking không cần thư viện ngoài và mock được HTTP response.',
      steps: [
        'Viết `APIClient` generic `request<T: Decodable>(_ endpoint:) async throws -> T` có kiểm tra status code 200..299.',
        'Viết một `MockURLProtocol: URLProtocol` để giả lập response 200 và 401 ngay trong test mà không cần mạng thật.',
        'Kiểm chứng 401 trả về đúng `NetworkError.unauthorized`.',
      ],
      acceptanceCriteria: [
        'Tầng Networking tách biệt khỏi ViewModel và test được offline bằng URLProtocol.',
      ],
      hint: 'Tạo `let config = URLSessionConfiguration.ephemeral; config.protocolClasses = [MockURLProtocol.self]` để test URLSession cực sạch.',
    },
    quiz: [
      {
        question: 'Khi server trả về HTTP 404 Not Found, lệnh `try await URLSession.shared.data(from: url)` làm gì?',
        options: [
          'Tự động ném URLError(.fileDoesNotExist)',
          'Trả về `(data, response)` bình thường với statusCode = 404 nên dev phải tự kiểm tra',
          'Tự động thử lại 3 lần',
        ],
        correctIndex: 1,
        explanation: 'HTTP 404 là một phản hồi HTTP hợp lệ ở tầng truyền tải; dev bắt buộc tự kiểm tra HTTPURLResponse.statusCode.',
      },
      {
        question: 'Khi nào nên cân nhắc dùng Alamofire thay vì URLSession thuần?',
        options: [
          'Khi cần RequestInterceptor retry/auth phức tạp, multipart upload có sẵn hoặc SSL pinning nhanh gọn',
          'Vì URLSession không hỗ trợ HTTPS',
          'Vì URLSession không dùng được với Codable',
        ],
        correctIndex: 0,
        explanation: 'URLSession thuần đủ cho 80% dự án; Alamofire giúp tiết kiệm công viết Interceptor, Multipart và Reachability/TrustEvaluator.',
      },
    ],
    sources: [
      {
        title: 'URLSession — Apple Developer Documentation',
        url: 'https://developer.apple.com/documentation/foundation/urlsession',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Xem phần Fetching Website Data into Memory và URLSessionConfiguration.',
      },
      {
        title: 'Alamofire Official GitHub Repository',
        url: 'https://github.com/Alamofire/Alamofire',
        provider: 'Alamofire',
        kind: 'repo',
        note: 'Tham khảo phần RequestInterceptor (Adapter & Retrier) và ServerTrustManager.',
      },
    ],
  },
  {
    id: 'concurrency-gcd-operations',
    phaseId: 'networking-concurrency',
    title: 'Đa luồng nền tảng: GCD & Operation Queues',
    englishTitle: 'Concurrency & Multithreading (GCD, Operation Queues)',
    roadmapNodes: ['Concurrency and Multithreading', 'Asynchronism', 'GCD', 'Operation Queues'],
    track: 'core',
    level: 'intermediate',
    estimatedMinutes: 25,
    summary:
      'Trước khi có Swift Concurrency (async/await), toàn bộ hệ sinh thái iOS chạy trên Grand Central Dispatch (GCD) và OperationQueue. Bạn vẫn cần nắm vững để bảo trì code cũ, tránh Deadlock và hiểu cách iOS quản lý thread.',
    keyPoints: [
      'Main Queue (`DispatchQueue.main`) là serial queue chạy trên Main Thread — MỌI cập nhật UIKit phải thực hiện tại đây.',
      'Global Concurrent Queues (`DispatchQueue.global(qos: .userInitiated)`): xử lý tác vụ nặng (nén ảnh, parse file) ở nền theo độ ưu tiên QoS.',
      'Serial Queue vs Concurrent Queue, và Sync vs Async: Gọi `DispatchQueue.main.sync` từ chính Main Thread sẽ gây DEADLOCK (treo cứng app ngay lập tức!).',
      '`OperationQueue` xây dựng trên GCD nhưng hỗ trợ đặt phụ thuộc giữa các tác vụ (`opB.addDependency(opA)`), giới hạn `maxConcurrentOperationCount` và hủy tác vụ.',
    ],
    flutterBridge: {
      equivalent: 'Dart Event Loop + compute() / Isolate.run()',
      keyDifferences: [
        'Ở Flutter, `compute()` đẩy tác vụ nặng sang Isolate khác không chung bộ nhớ. Ở iOS GCD, các queue CHUNG BỘ NHỚ nên rất nhanh nhưng dễ dính Data Race nếu không dùng serial queue / barrier / actor.',
        'Cảnh báo Main Thread Checker trong Xcode sẽ báo tím ngay nếu bạn sửa UILabel từ background queue.',
      ],
      gotchaFromFlutter:
        'Không bao giờ dùng `DispatchQueue.main.sync` khi bạn không chắc 100% mình đang ở background thread — dùng `DispatchQueue.main.async` hoặc `@MainActor`!',
    },
    examples: [
      {
        title: 'Xử lý ảnh nặng ở Background Queue & Cập nhật UI an toàn trên Main Queue',
        context: 'Tránh giật khung hình (frame drop) khi resize ảnh hoặc đọc file lớn',
        language: 'swift',
        badCode: `// DEADLOCK nếu đang đứng trên Main Thread!
DispatchQueue.main.sync {
    self.statusLabel.text = "Done"
}`,
        goodCode: `func processImageInBackground(_ imageData: Data, completion: @escaping (Int) -> Void) {
    DispatchQueue.global(qos: .userInitiated).async {
        // Giả lập xử lý nặng ngoài Main Thread
        let byteCount = imageData.count
        DispatchQueue.main.async {
            // Quay lại Main Thread để cập nhật UI an toàn
            completion(byteCount)
        }
    }
}`,
        explanation: [
          'QoS `.userInitiated` báo cho hệ điều hành ưu tiên CPU cho tác vụ người dùng đang chờ.',
          'Luôn quay về `DispatchQueue.main.async` khi cập nhật UI.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Thread Explosion (Bùng nổ Thread) khi tạo quá nhiều Global Queue hoặc DispatchQueue riêng',
        symptom: 'App chậm dần, tốn RAM bất thường rồi crash khi xử lý hàng trăm ảnh cùng lúc.',
        rootCause: 'Mỗi lần block trên GCD queue, libdispatch có thể spawn thêm thread mới (vượt ngưỡng ~64 thread giới hạn).',
        solution: 'Giới hạn độ đồng thời bằng `OperationQueue.maxConcurrentOperationCount`, `DispatchSemaphore` hoặc chuyển sang Swift Concurrency (`TaskGroup` giới hạn pool theo số nhân CPU).',
        discussionNote: 'Apple dành riêng buổi WWDC21 "Swift concurrency: Behind the scenes" giải thích lỗi Thread Explosion của GCD và lý do Swift Concurrency sinh ra để thay thế.',
      },
    ],
    bugHunt: {
      prompt: 'Đoạn code dưới đây thỉnh thoảng treo cứng app hoàn toàn (Deadlock) không báo crash log. Vì sao?',
      buggyCode: `func updateHeader() {
    DispatchQueue.main.sync {
        titleLabel.text = "Đã cập nhật"
    }
}`,
      options: [
        {
          id: 'a',
          label: 'Nếu updateHeader() được gọi từ chính Main Thread, DispatchQueue.main.sync sẽ chờ Main Thread rảnh mới chạy -> tự khóa chết lẫn nhau (Deadlock)!',
          isCorrect: true,
          explanation: 'Chính xác! Serial queue không bao giờ được gọi sync vào chính nó từ bên trong nó.',
        },
        {
          id: 'b',
          label: 'Do UILabel không cho phép gán chữ bằng sync',
          isCorrect: false,
          explanation: 'Sai. Vấn đề là cơ chế hàng đợi tuần tự của Main Queue.',
        },
        {
          id: 'c',
          label: 'Do thiếu weak self',
          isCorrect: false,
          explanation: 'Sai. Đây là deadlock luồng thực thi, không phải memory leak.',
        },
      ],
    },
    xcodeLab: {
      title: 'Xây dựng hàng đợi tải tuần tự phụ thuộc nhau với OperationQueue',
      goal: 'Thực hành `addDependency` và `maxConcurrentOperationCount`.',
      steps: [
        'Tạo một `OperationQueue` với `maxConcurrentOperationCount = 2`.',
        'Tạo `BlockOperation` A (tải dữ liệu) và `BlockOperation` B (xử lý dữ liệu).',
        'Thiết lập `opB.addDependency(opA)` và đưa cả hai vào queue để quan sát thứ tự chạy.',
      ],
      acceptanceCriteria: [
        'opB luôn chỉ bắt đầu sau khi opA kết thúc.',
      ],
      hint: 'Dùng `OperationQueue.main.addOperation { ... }` để nhảy về UI thread sau khi opB xong.',
    },
    quiz: [
      {
        question: 'Tính năng nào của OperationQueue mà GCD thuần không có sẵn trực tiếp?',
        options: [
          'Chạy code bất đồng bộ',
          'Đặt phụ thuộc giữa các tác vụ (dependencies) và giới hạn maxConcurrentOperationCount dễ dàng',
          'Truy cập được vào Main Thread',
        ],
        correctIndex: 1,
        explanation: 'OperationQueue bọc trên GCD để cung cấp state (ready/executing/finished), cancel và dependency graph.',
      },
      {
        question: 'Lớp Quality of Service (QoS) nào phù hợp nhất cho tác vụ đồng bộ dữ liệu âm thầm dưới nền mà người dùng không nhìn thấy ngay?',
        options: ['.userInteractive', '.background', '.userInitiated'],
        correctIndex: 1,
        explanation: '.background tối ưu tiết kiệm pin và chỉ chạy khi CPU/disk rảnh.',
      },
    ],
    sources: [
      {
        title: 'Dispatch (GCD) — Apple Developer Documentation',
        url: 'https://developer.apple.com/documentation/dispatch',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Tham khảo DispatchQueue, DispatchGroup và DispatchWorkItem.',
      },
      {
        title: 'OperationQueue — Apple Developer Documentation',
        url: 'https://developer.apple.com/documentation/foundation/operationqueue',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Xem cách thiết lập dependency và giới hạn luồng đồng thời.',
      },
    ],
  },
];
