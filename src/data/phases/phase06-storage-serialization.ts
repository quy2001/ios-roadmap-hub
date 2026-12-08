import type { RoadmapTopic } from '../../types/roadmap';

export const PHASE_06_TOPICS: RoadmapTopic[] = [
  {
    id: 'data-persistence-local',
    phaseId: 'storage-serialization',
    title: 'Lưu trữ cục bộ: UserDefaults, Keychain, File System, Core Data & SQLite',
    englishTitle: 'Data Persistence (Core Data, UserDefaults, Keychain, File System, SQLite)',
    roadmapNodes: [
      'Storage',
      'Data Persistence',
      'Core Data',
      'User Defaults',
      'Keychain',
      'File System',
      'SQLite',
    ],
    track: 'core',
    level: 'intermediate',
    estimatedMinutes: 35,
    summary:
      'Giải thích rõ ràng 5 công cụ lưu trữ dữ liệu trên iOS: loại dữ liệu nào thì lưu vào `UserDefaults`, `Keychain`, `FileManager`, `Core Data`/`SwiftData` hay `SQLite` để vừa nhanh vừa an toàn bảo mật.',
    concepts: [
      {
        heading: 'Chọn đúng nơi cất dữ liệu theo từng bài toán thực tế',
        narrative: [
          'Trên iOS, không có một chỗ duy nhất để lưu mọi thứ — bạn chọn công cụ dựa trên **độ nhạy cảm** và **độ lớn/phức tạp** của dữ liệu:',
          '1. **`UserDefaults` (hoặc `@AppStorage` trong SwiftUI):** Lưu cài đặt nhẹ dạng key-value (Dark Mode, ngôn ngữ, đã xem Onboarding chưa). Đọc ghi cực nhanh nhưng **không mã hóa**, không lưu token hay mảng lớn.',
          '2. **`Keychain Services`:** Két sắt mã hóa phần cứng của iOS. Bắt buộc dùng cho Access Token, Refresh Token, mật khẩu, PIN.',
          '3. **`FileManager`:** Lưu tệp tin thô (ảnh tải về, PDF, file ghi âm) vào thư mục `Documents` (dữ liệu người dùng tạo, được iCloud backup) hoặc `Caches` (dữ liệu tạm có thể tải lại).',
          '4. **`Core Data` / `SwiftData` / `SQLite`:** Khi app cần lưu hàng nghìn bản ghi có quan hệ phức tạp, tìm kiếm, sắp xếp offline (app ghi chú, chat, sổ chi tiêu).',
        ],
      },
    ],
    keyPoints: [
      'UserDefaults: Chỉ lưu flag, settings nhỏ (theme, ngôn ngữ). Đọc từ file plist nạp vào RAM — tuyệt đối KHÔNG lưu token bảo mật hoặc danh sách lớn.',
      'Keychain Services: Kho lưu trữ mã hóa phần cứng (Secure Enclave). Bắt buộc dùng cho Access Token, Refresh Token, PIN, API Secret.',
      'File System (FileManager): Lưu ảnh, PDF, cache video vào thư mục Documents (được iCloud backup) hoặc Caches (hệ điều hành có thể dọn khi thiếu dung lượng).',
      'Core Data (và thế hệ mới SwiftData từ iOS 17): Object-graph & persistence engine của Apple. Phải tuân thủ nghiêm ngặt quy tắc thread confinement (`context.perform`).',
      'SQLite (thường qua GRDB.swift): Lựa chọn cực mạnh khi team cần SQL thuần, FTS5 full-text search và kiểm soát migration chi tiết.',
    ],
    flutterBridge: {
      equivalent: 'shared_preferences, flutter_secure_storage, path_provider, sqflite / Drift / Isar',
      keyDifferences: [
        'shared_preferences ↔ UserDefaults (thực tế plugin Flutter trên iOS gọi thẳng NSUserDefaults).',
        'flutter_secure_storage ↔ Keychain Services (SecItemAdd / SecItemCopyMatching). Lưu ý: dữ liệu Keychain trên iOS vẫn TỒN TẠI ngay cả khi người dùng xóa app cài lại!',
        'sqflite / Drift ↔ SQLite (GRDB) hoặc Core Data / SwiftData.',
      ],
      gotchaFromFlutter:
        'Rất nhiều dev bất ngờ khi xóa app trên iPhone rồi cài lại mà user vẫn tự động đăng nhập lại: vì Keychain KHÔNG tự xóa theo app! Cần kiểm tra cờ UserDefaults "hasRunBefore" để dọn Keychain ở lần mở đầu tiên sau khi cài mới.',
    },
    tradeoffs: {
      caption: 'Chọn đúng công nghệ lưu trữ theo loại dữ liệu',
      headers: ['Công cụ', 'Mã hóa sẵn', 'Dùng cho dữ liệu nào', 'Không nên dùng cho'],
      rows: [
        ['UserDefaults', 'Không (plist)', 'Cài đặt nhỏ, cờ onboarding', 'Token, mật khẩu, mảng JSON lớn'],
        ['Keychain', 'Có (Phần cứng)', 'JWT Token, Password, Key bí mật', 'Dữ liệu lớn (> vài KB), ảnh'],
        ['FileManager', 'Tùy FileProtection', 'Ảnh, PDF, Audio, Cache tải về', 'Truy vấn tìm kiếm phức tạp'],
        ['Core Data / SwiftData', 'Tùy cấu hình', 'Object graph, Offline-first app', 'Dữ liệu cực nhẹ chỉ 2–3 biến'],
        ['SQLite / GRDB', 'Hoặc SQLCipher', 'Truy vấn SQL phức tạp, FTS search', 'Chỉ lưu vài cấu hình đơn giản'],
      ],
    },
    examples: [
      {
        title: 'Lưu Access Token an toàn bằng Keychain Services (không dùng UserDefaults)',
        context: 'Lưu và đọc JWT Token chuẩn bảo mật iOS',
        language: 'swift',
        badCode: `// RỦI RO BẢO MẬT: UserDefaults lưu dạng file .plist thô, dễ bị trích xuất từ backup!
UserDefaults.standard.set(accessToken, forKey: "auth_token")`,
        goodCode: `import Foundation
import Security

enum KeychainStore {
    static func save(token: String, account: String) throws {
        let data = Data(token.utf8)
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrAccount as String: account,
            kSecValueData as String: data,
            kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
        ]
        SecItemDelete(query as CFDictionary)
        let status = SecItemAdd(query as CFDictionary, nil)
        guard status == errSecSuccess else {
            throw NSError(domain: NSOSStatusErrorDomain, code: Int(status))
        }
    }
}`,
        explanation: [
          'SecItemDelete trước khi SecItemAdd giúp tránh lỗi errSecDuplicateItem khi ghi đè token mới.',
          'kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly vừa bảo mật không đồng bộ lên iCloud Keychain bừa bãi, vừa cho phép background refresh đọc được token sau khi mở máy lần đầu.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Crash Core Data vì truyền NSManagedObject sang Thread khác',
        symptom: 'App crash ngẫu nhiên với lỗi EXC_BAD_ACCESS hoặc CoreData multithreading assertions khi load dữ liệu nền.',
        rootCause: 'Tạo hoặc sửa NSManagedObject ở background context rồi truy cập thẳng object đó trên Main Thread.',
        solution: 'Mọi thao tác trên context phải bọc trong `await context.perform { ... }`; chỉ truyền `NSManagedObjectID` hoặc map sang `struct` (DTO) Sendable trước khi đưa lên UI.',
        discussionNote: 'Bật launch argument `-com.apple.CoreData.ConcurrencyDebug 1` trong Xcode Scheme là bí kíp bắt mọi lỗi sai thread Core Data ngay lúc dev.',
      },
      {
        title: 'Lưu cả MB ảnh hoặc file vào thư mục Documents làm iCloud Backup phình to',
        symptom: 'App bị Apple Review từ chối vi phạm mục iOS Data Storage Guidelines.',
        rootCause: 'Đổ toàn bộ ảnh cache tải từ mạng vào Documents thay vì Caches hoặc không gắn cờ `isExcludedFromBackup`.',
        solution: 'Dữ liệu có thể tải lại từ server phải lưu vào `.cachesDirectory` hoặc gắn `resourceValues.isExcludedFromBackup = true`.',
        discussionNote: 'Đây là lý do từ chối review khá phổ biến cho các app tin tức, thương mại điện tử.',
      },
    ],
    bugHunt: {
      prompt: 'Reviewer kiểm tra bảo mật báo lỗi ứng dụng lưu Refresh Token không an toàn. Đoạn code nào sau đây mắc lỗi đó?',
      buggyCode: `final class AuthStorage {
    func saveTokens(access: String, refresh: String) {
        UserDefaults.standard.set(access, forKey: "access")
        UserDefaults.standard.set(refresh, forKey: "refresh")
    }
}`,
      options: [
        {
          id: 'a',
          label: 'UserDefaults không mã hóa; cần chuyển cả access và refresh token sang Keychain Services',
          isCorrect: true,
          explanation: 'Chính xác! UserDefaults chỉ là file plist không mã hóa, mọi thông tin xác thực nhạy cảm phải lưu trong Keychain.',
        },
        {
          id: 'b',
          label: 'Chỉ cần đổi tên key thành chữ in hoa là an toàn',
          isCorrect: false,
          explanation: 'Sai. Tên key không thay đổi cơ chế lưu trữ của UserDefaults.',
        },
        {
          id: 'c',
          label: 'Phải lưu token vào Info.plist',
          isCorrect: false,
          explanation: 'Sai hoàn toàn. Info.plist là file cấu hình read-only đóng gói trong app bundle.',
        },
      ],
    },
    xcodeLab: {
      title: 'Xây dựng Keychain Wrapper & Xử lý xóa token khi cài lại app',
      goal: 'Thực hành Keychain Services API và giải quyết hành vi tồn dư Keychain của iOS.',
      steps: [
        'Tạo KeychainHelper với 3 hàm: save(_:forKey:), read(forKey:) -> String?, delete(forKey:).',
        'Trong App startup, kiểm tra `UserDefaults.standard.bool(forKey: "hasLaunchedBefore")`. Nếu false -> xóa token cũ trong Keychain rồi set cờ thành true.',
        'Thử lưu token, xóa app khỏi Simulator, cài lại và xác nhận token cũ đã được dọn sạch.',
      ],
      acceptanceCriteria: [
        'Đọc/ghi/xóa Keychain hoạt động chính xác không trả về errSecDuplicateItem.',
        'Xóa app cài lại không bị dính phiên đăng nhập cũ.',
      ],
      hint: 'Trong thực tế các dự án cũng hay dùng wrapper gọn nhẹ như KeychainAccess hoặc tự viết ~60 dòng Swift chuẩn Security framework.',
    },
    quiz: [
      {
        question: 'Dữ liệu nhạy cảm như Access Token, Refresh Token, PIN nên lưu ở đâu trên iOS?',
        options: ['UserDefaults', 'Keychain Services', 'Thư mục Caches'],
        correctIndex: 1,
        explanation: 'Keychain được mã hóa bằng phần cứng thiết bị (Secure Enclave).',
      },
      {
        question: 'Launch argument nào trong Xcode giúp phát hiện ngay lập tức lỗi truy cập sai thread trong Core Data?',
        options: [
          '-com.apple.CoreData.ConcurrencyDebug 1',
          '-NSZombieEnabled YES',
          '-UIViewShowAlignmentRects',
        ],
        correctIndex: 0,
        explanation: 'ConcurrencyDebug 1 sẽ làm app crash ngay tại chỗ khi bạn chạm vào NSManagedObject từ sai queue.',
      },
    ],
    sources: [
      {
        title: 'Keychain Services — Apple Developer Documentation',
        url: 'https://developer.apple.com/documentation/security/keychain_services',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Tài liệu gốc về SecItemAdd, SecItemCopyMatching, kSecAttrAccessible.',
      },
      {
        title: 'Core Data Documentation — Apple Developer',
        url: 'https://developer.apple.com/documentation/coredata',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Xem phần Using Core Data in the Background và NSPersistentContainer.',
      },
    ],
  },
  {
    id: 'json-xml-codable',
    phaseId: 'storage-serialization',
    title: 'Parsing & Serializing JSON / XML với Codable',
    englishTitle: 'JSON / XML Parsing & Serializing (Codable, JSONDecoder)',
    roadmapNodes: ['JSON / XML', 'Parsing', 'Serializing'],
    track: 'core',
    level: 'beginner',
    estimatedMinutes: 25,
    summary:
      'Swift tích hợp sẵn protocol Codable (Encodable + Decodable) cực mạnh ở mức compiler, giúp ánh xạ JSON sang Struct/Enum chỉ trong vài dòng mà không cần code gen phức tạp như Dart.',
    keyPoints: [
      'Codable tự sinh code encode/decode tại compile-time cho Struct/Enum khi các thuộc tính bên trong đều là Codable.',
      'Dùng `JSONDecoder` với `keyDecodingStrategy = .convertFromSnakeCase` để tự chuyển `user_name` (API) sang `userName` (Swift), hoặc định nghĩa `enum CodingKeys` để map tên tùy biến.',
      'Với ngày tháng (`Date`), cấu hình `dateDecodingStrategy` (`.iso8601` hoặc custom `DateFormatter`).',
      'Với XML (vd: RSS feed, SOAP API cũ), iOS cung cấp sẵn `XMLParser` (event-driven SAX parser qua `XMLParserDelegate`).',
    ],
    flutterBridge: {
      equivalent: 'json_serializable / freezed (`fromJson` / `toJson`) & xml package',
      keyDifferences: [
        'Ở Flutter bạn phải chạy `dart run build_runner build` để sinh file `.g.dart`. Ở Swift, chỉ cần ghi `: Codable` là compiler tự lo!',
        'Nếu JSON thực tế trả về sai kiểu (vd: backend lúc trả `Int`, lúc trả `String` hoặc thiếu field), `JSONDecoder` mặc định sẽ ném lỗi toàn bộ object nếu bạn không đặt Optional hoặc custom `init(from: Decoder)`.',
      ],
      gotchaFromFlutter:
        'Đừng để chỉ vì 1 item lỗi format trong mảng 50 sản phẩm mà cả màn hình báo lỗi! Khi cần an toàn cao, hãy viết wrapper `LossyCodableArray` hoặc custom `init(from:)` có giá trị mặc định.',
    },
    examples: [
      {
        title: 'Custom Codable an toàn khi Backend trả JSON thiếu trường hoặc snake_case',
        context: 'Decode danh sách bài viết có ngày ISO8601 và giá trị mặc định khi thiếu field',
        language: 'swift',
        badCode: `struct Article: Codable {
    let id: Int
    let createdAt: Date // Nếu backend trả "created_at" mà quên strategy -> Lỗi keyNotFound!
    let tags: [String]  // Nếu backend thỉnh thoảng trả null hoặc thiếu key "tags" -> Crash decode cả mảng!
}`,
        goodCode: `struct Article: Codable, Identifiable {
    let id: Int
    let title: String
    let createdAt: Date
    let tags: [String]

    enum CodingKeys: String, CodingKey {
        case id, title, createdAt, tags
    }

    init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        id = try container.decode(Int.self, forKey: .id)
        title = try container.decodeIfPresent(String.self, forKey: .title) ?? "Không tiêu đề"
        createdAt = try container.decode(Date.self, forKey: .createdAt)
        tags = try container.decodeIfPresent([String].self, forKey: .tags) ?? []
    }
}

let decoder = JSONDecoder()
decoder.keyDecodingStrategy = .convertFromSnakeCase
decoder.dateDecodingStrategy = .iso8601`,
        explanation: [
          'decodeIfPresent + ?? [] giúp app không bị crash decode khi backend trả thiếu trường hoặc trả null.',
          'Kết hợp CodingKeys + keyDecodingStrategy = .convertFromSnakeCase gọn gàng cho mọi API REST.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'JSONDecoder.dateDecodingStrategy = .iso8601 fail khi chuỗi có mili-giây (.SSS)',
        symptom: 'API trả về `"2026-12-02T10:20:30.123Z"` và `JSONDecoder` báo lỗi `dataCorrupted: Expected date string to be ISO8601-formatted`.',
        rootCause: 'Strategy `.iso8601` mặc định của Foundation không hỗ trợ fractional seconds (`.123`).',
        solution: 'Dùng `.custom` với `ISO8601DateFormatter` có `formatOptions = [.withInternetDateTime, .withFractionalSeconds]`.',
        discussionNote: 'Một trong những vấn đề phổ biến nhất trên Stack Overflow khi kết nối Swift với backend Node.js/Go/Java.',
      },
    ],
    bugHunt: {
      prompt: 'Backend trả JSON `{"user_id": 10, "full_name": "An"}`. Khi decode struct bên dưới, `JSONDecoder` báo lỗi `keyNotFound("userId")`. Nguyên nhân là gì?',
      buggyCode: `struct Profile: Decodable {
    let userId: Int
    let fullName: String
}
let profile = try JSONDecoder().decode(Profile.self, from: jsonData)`,
      options: [
        {
          id: 'a',
          label: 'Chưa cấu hình `decoder.keyDecodingStrategy = .convertFromSnakeCase` (hoặc chưa khai báo enum CodingKeys)',
          isCorrect: true,
          explanation: 'Chính xác! Mặc định JSONDecoder khớp chính xác từng ký tự giữa tên thuộc tính Swift và key JSON.',
        },
        {
          id: 'b',
          label: 'Do Profile conform Decodable thay vì Codable',
          isCorrect: false,
          explanation: 'Sai. Decodable đủ để decode JSON.',
        },
        {
          id: 'c',
          label: 'Do userId là kiểu Int thay vì String',
          isCorrect: false,
          explanation: 'Sai. JSON trả về số 10 khớp hoàn toàn với Int.',
        },
      ],
    },
    xcodeLab: {
      title: 'Xây dựng bộ Parse JSON chịu lỗi (Resilient Codable) + Unit Test',
      goal: 'Viết model decode được cả JSON chuẩn lẫn JSON thiếu field/mili-giây.',
      steps: [
        'Tạo 2 chuỗi JSON mẫu: 1 chuỗi chuẩn snake_case có `.123Z`, 1 chuỗi thiếu field optional.',
        'Cấu hình `JSONDecoder` với `.convertFromSnakeCase` và custom ISO8601 fractional seconds.',
        'Viết `init(from:)` dùng `decodeIfPresent` cho các trường không bắt buộc.',
      ],
      acceptanceCriteria: [
        'Decode thành công cả 2 JSON mẫu mà không ném lỗi.',
      ],
      hint: 'Trong `ISO8601DateFormatter`, nhớ xử lý cả trường hợp chuỗi có hoặc không có fractionalSeconds bằng cách fallback.',
    },
    quiz: [
      {
        question: 'Hàm nào trên KeyedDecodingContainer giúp đọc một key có thể bị thiếu hoặc null trong JSON rồi gán giá trị mặc định?',
        options: ['decode(_:forKey:)', 'decodeIfPresent(_:forKey:)', 'nestedContainer(keyedBy:forKey:)'],
        correctIndex: 1,
        explanation: 'decodeIfPresent trả về Optional nil nếu key vắng mặt hoặc giá trị là null, không ném lỗi keyNotFound.',
      },
      {
        question: 'Lớp nào có sẵn trong Foundation để parse dữ liệu XML theo luồng sự kiện?',
        options: ['XMLParser', 'JSONSerialization', 'PropertyListDecoder'],
        correctIndex: 0,
        explanation: 'XMLParser là SAX parser chuẩn có sẵn của Foundation.',
      },
    ],
    sources: [
      {
        title: 'Encoding and Decoding Custom Types — Apple Developer',
        url: 'https://developer.apple.com/documentation/foundation/archives_and_serialization/encoding_and_decoding_custom_types',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Tài liệu gốc về Codable, CodingKeys và custom init(from:).',
      },
      {
        title: 'Ultimate Guide to JSON Parsing with Codable in Swift',
        url: 'https://www.hackingwithswift.com/articles/119/codable-cheat-sheet',
        provider: 'Hacking with Swift',
        kind: 'community',
        note: 'Cheat sheet các tình huống JSON thực tế (nested, polymorphic, snake_case).',
      },
    ],
  },
];
