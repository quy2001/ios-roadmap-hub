import type { RoadmapTopic } from '../../types/roadmap';

export const PHASE_01_TOPICS: RoadmapTopic[] = [
  {
    id: 'swift-variables-types-control',
    phaseId: 'fundamentals',
    title: 'Swift 1: Biến (var/let), Kiểu dữ liệu, Collections & Control Flow',
    englishTitle: 'Swift Basics: Variables, Types, Collections & Control Flow',
    roadmapNodes: ['Swift (Recommended)', 'History and Why Swift?', 'Swift Basics'],
    track: 'core',
    level: 'beginner',
    estimatedMinutes: 35,
    summary:
      'Giải thích từng bước giống tài liệu gốc Swift.org: trong Swift có bao nhiêu cách khai báo biến và hằng số, các kiểu dữ liệu cơ bản, cách dùng Array/Dictionary/Set và điều khiển luồng if/switch/for-in.',
    concepts: [
      {
        heading: '1. Trong Swift có bao nhiêu cách khai báo giá trị? (Hằng số `let` và Biến `var`)',
        narrative: [
          'Để lưu trữ một giá trị có tên trong Swift (ví dụ: tên người dùng, số lần thử đăng nhập tối đa), bạn chỉ có đúng **2 hình thức khai báo**: dùng từ khóa `let` cho **hằng số (Constant)** và từ khóa `var` cho **biến (Variable)**.',
          '**Hằng số (`let`)** là giá trị một khi đã gán thì **không bao giờ thay đổi được nữa**. Ngược lại, **biến (`var`)** cho phép bạn gán lại sang giá trị mới bất cứ lúc nào sau đó.',
          'Hãy hình dung tính năng đăng nhập: giới hạn số lần nhập sai tối đa là `10` (không đổi -> dùng `let`), còn số lần người dùng đã nhập sai tính đến hiện tại bắt đầu từ `0` và tăng dần mỗi lần sai (thay đổi -> dùng `var`).',
        ],
        codeSnippet: `// 1. Khai báo kèm giá trị ban đầu (Swift tự đoán kiểu - Type Inference)
let maximumNumberOfLoginAttempts = 10   // Hằng số kiểu Int (không thể sửa)
var currentLoginAttempt = 0             // Biến kiểu Int (có thể đổi giá trị)

currentLoginAttempt = 1                 // Hợp lệ vì dùng var
// maximumNumberOfLoginAttempts = 12    // Lỗi biên dịch: Cannot assign to value: 'let' constant!

// 2. Khai báo nhiều biến/hằng cùng một dòng, cách nhau bởi dấu phẩy
var x = 0.0, y = 0.0, z = 0.0`,
        codeCaption: 'Hai cách khai báo cơ bản nhất: let và var',
        callout:
          'Quy tắc vàng của Apple: Nếu một giá trị trong code của bạn không cần thay đổi, hãy luôn khai báo bằng `let`. Chỉ dùng `var` khi giá trị thực sự cần cập nhật lại. Nếu bạn dùng `var` nhưng không bao giờ sửa lại biến đó, Xcode sẽ hiện cảnh báo màu vàng nhắc bạn đổi sang `let`.',
      },
      {
        heading: '2. Cách ghi rõ kiểu dữ liệu (Type Annotation) và khi nào cần dùng',
        narrative: [
          'Thông thường, khi bạn viết `let age = 25` hay `var name = "An"`, Swift tự động nhận ra `age` là `Int` và `name` là `String` (gọi là **Type Inference**). Bạn không cần viết rườm rà kiểu dữ liệu.',
          'Tuy nhiên, trong **2 trường hợp** sau bạn sẽ cần viết thêm **Type Annotation** (thêm dấu hai chấm `: TenKieu` ngay sau tên biến): (1) Khi bạn khai báo biến trước rồi mới gán giá trị ở các dòng sau; hoặc (2) Khi bạn muốn ép kiểu chính xác ngay từ đầu (ví dụ muốn lưu số `100` dưới dạng số thực `Double` thay vì `Int`).',
        ],
        codeSnippet: `// Trường hợp 1: Khai báo trước, gán giá trị sau
var welcomeMessage: String
welcomeMessage = "Chào mừng đến với iOS!"

// Khai báo nhiều biến cùng kiểu trên một dòng
var red, green, blue: Double

// Trường hợp 2: Muốn số 100 mang kiểu Double chứ không phải Int
let totalAmount: Double = 100`,
        codeCaption: 'Cú pháp Type Annotation với dấu hai chấm (:)',
      },
      {
        heading: '3. Các kiểu dữ liệu cơ bản trong Swift & Chuyển đổi kiểu tường minh',
        narrative: [
          'Swift cung cấp bộ kiểu dữ liệu an toàn kiểu tuyệt đối (**Type-Safe**). Bốn kiểu phổ biến nhất bạn dùng hàng ngày là: `Int` (số nguyên), `Double` (số thực 64-bit — luôn ưu tiên thay vì `Float`), `Bool` (`true` / `false`), và `String` (chuỗi ký tự). Ngoài ra Swift còn có `Tuple` cho phép gom nhanh nhiều giá trị khác kiểu lại với nhau (ví dụ `(404, "Not Found")`) mà chưa cần tạo `struct`.',
          'Một điểm cực kỳ quan trọng: Swift **không bao giờ tự động ép kiểu ngầm** giữa các kiểu số. Bạn không thể cộng trực tiếp một `Int` với một `Double`; bạn bắt buộc phải viết `Double(soNguyen)` để tạo ra một giá trị `Double` mới trước khi cộng.',
          'Để ghép biến vào chuỗi, Swift dùng **String Interpolation** với cú pháp `\\(biểu_thức)` đặt trong dấu ngoặc kép. Nếu chuỗi dài nhiều dòng, bọc bằng 3 dấu ngoặc kép `"""`.',
        ],
        codeSnippet: `let itemCount: Int = 3
let unitPrice: Double = 49.5
let isMember: Bool = true

// Phải chuyển itemCount sang Double trước khi nhân
let total = Double(itemCount) * unitPrice
let greeting = "Bạn mua \\(itemCount) món, tổng tiền: \\(total)k"

// Tuple: gom tạm mã lỗi và mô tả
let httpStatus = (code: 404, message: "Not Found")
print("Mã lỗi: \\(httpStatus.code) - \\(httpStatus.message)")`,
        codeCaption: 'Các kiểu cơ bản, ép kiểu tường minh, String Interpolation và Tuple',
      },
      {
        heading: '4. Ba kiểu Collection chuẩn: Array, Dictionary và Set',
        narrative: [
          'Để lưu tập hợp nhiều phần tử, Swift dùng 3 cấu trúc chính: `Array` (danh sách có thứ tự, cho phép trùng lặp), `Set` (tập hợp không thứ tự, không trùng lặp, tìm kiếm cực nhanh `O(1)`), và `Dictionary` (cặp khóa–giá trị `Key: Value`).',
          'Khi khai báo mảng rỗng hoặc dictionary rỗng, bạn có thể viết cú pháp ngắn gọn `[String]()` hoặc `[String: Int]()`. Lưu ý khi tra cứu một key trong `Dictionary` như `scores["An"]`, Swift luôn trả về một **Optional** (có thể có hoặc `nil` nếu key không tồn tại).',
        ],
        codeSnippet: `// Array: viết đầy đủ Array<String> hoặc viết tắt [String]
var skills: [String] = ["Swift", "SwiftUI"]
skills.append("Xcode")

// Dictionary: [Key: Value]
var scores: [String: Int] = ["An": 9, "Binh": 8]
let anScore = scores["An", default: 0] // Dùng default để tránh nil

// Set: tự loại bỏ phần tử trùng
var tags: Set<String> = ["ios", "swift", "ios"] // Chỉ còn 2 phần tử

// Các hàm xử lý mảng hay dùng hàng ngày:
let numbers = [1, 2, 3, 4, 5]
let doubledEven = numbers
    .filter { $0.isMultiple(of: 2) } // [2, 4]
    .map { $0 * 2 }                  // [4, 8]`,
        codeCaption: 'Khai báo và thao tác với Array, Dictionary, Set',
      },
      {
        heading: '5. Điều khiển luồng: `if`, `for-in`, `while` và `switch` cực mạnh',
        narrative: [
          'Cú pháp điều kiện và vòng lặp trong Swift rất sạch sẽ: bạn **không cần bọc điều kiện trong dấu ngoặc tròn `(...)`** và **không cần dấu chấm phẩy `;`** ở cuối dòng, nhưng cặp ngoặc nhọn `{ ... }` là bắt buộc.',
          'Với vòng lặp `for-in`, Swift dùng toán tử khoảng: `0..<5` (chạy từ 0 đến 4, không gồm 5) và `1...5` (chạy từ 1 đến 5).',
          'Đặc biệt, câu lệnh `switch` trong Swift an toàn và mạnh hơn hẳn C/Java: **không tự trôi xuống case dưới** (nên bạn không phải viết `break`), bắt buộc xử lý hết mọi khả năng (**exhaustive**), và có thể khớp theo khoảng số (`case 80...100:`), tuple, hoặc điều kiện `where`.',
        ],
        codeSnippet: `// Vòng lặp với Range
for index in 1...3 {
    print("Lần chạy thứ \\(index)")
}

// Switch theo khoảng giá trị (không cần break)
let score = 88
switch score {
case 90...100:
    print("Xuất sắc")
case 75..<90:
    print("Giỏi")
case 50..<75:
    print("Đạt")
default:
    print("Cần ôn thêm")
}`,
        codeCaption: 'Vòng lặp for-in với Range và Switch exhaustive',
      },
    ],
    keyPoints: [
      'Có 2 cách khai báo: `let` (hằng số — không đổi, ưu tiên dùng) và `var` (biến — có thể gán lại).',
      'Khai báo có thể để Swift tự đoán kiểu (`let age = 20`) hoặc ghi rõ Type Annotation (`var msg: String`).',
      'Swift là Type-Safe: không tự ép kiểu giữa `Int` và `Double`, luôn dùng `Double(x)` khi cần.',
      'Collections (`Array`, `Dictionary`, `Set`) đều là Value Type và hỗ trợ `.map`, `.filter`, `.compactMap`, `.reduce`.',
      '`switch` không cần `break`, bắt buộc đủ mọi case và khớp được khoảng giá trị (`75..<90`).',
    ],
    flutterBridge: {
      equivalent: 'Dart Basics (`var`/`final`/`const`, `List`, `Map`, `Set`, `if`/`switch`/`for`)',
      keyDifferences: [
        '`let` trong Swift ≈ `final` trong Dart (gán giá trị 1 lần tại runtime); `var` giống `var` có kiểu tĩnh cố định.',
        'Dart cho phép `int` tự nâng lên `double` ở một số ngữ cảnh; Swift KHÔNG bao giờ ép kiểu ngầm — cộng `Int + Double` phải viết `Double(a) + b`.',
        'Trong Dart, `List` là reference type (truyền vào hàm sửa là đổi luôn bên ngoài). Trong Swift, `Array` và `Dictionary` là Value Type (struct) — cực kỳ an toàn!',
        'String interpolation: Dart dùng `"$name"` hoặc `"${a + b}"`; Swift luôn dùng `"\\(expression)"`.',
      ],
      gotchaFromFlutter:
        'Trong Swift không cần dấu chấm phẩy `;` ở cuối dòng, và điều kiện trong `if` / `while` KHÔNG cần dấu ngoặc tròn `(...)` (viết `if score >= 50 { ... }`).',
    },
    examples: [
      {
        title: 'Biến, Collections & Switch Range trong Swift thực tế',
        context: 'Tính điểm, lọc danh sách sản phẩm và phân loại hạng thành viên',
        language: 'swift',
        badCode: `// Dùng var cho hằng số, ép kiểu sai, viết vòng lặp rườm rà
var taxRate = 0.1 // Compiler cảnh báo: chưa từng thay đổi -> nên dùng let!
var price: Int = 100
// let total = price * taxRate // LỖI BIÊN DỊCH: Cannot convert Int to Double!

var names = ["An", "Binh", "Chi"]
var upper: [String] = []
for i in 0..<names.count {
    upper.append(names[i].uppercased())
}`,
        goodCode: `// 1. Hằng số (let) & Biến (var)
let taxRate: Double = 0.1
var itemCount = 3 // Swift tự hiểu kiểu Int
let unitPrice = 100.0 // Swift tự hiểu kiểu Double
let total = Double(itemCount) * unitPrice * (1 + taxRate)
print("Tổng thanh toán (\\(itemCount) món): \\(total)")

// 2. Collections & Functional transformation
var cart: [String: Int] = ["iPhone": 1, "AirPods": 2]
cart["Case"] = 1
let availableItems = ["Swift", "SwiftUI", "Xcode", "UIKit"]
let uiTopics = availableItems.filter { $0.contains("UI") } // ["SwiftUI", "UIKit"]

// 3. Switch mạnh mẽ với khoảng giá trị (Range) — không cần break!
let score = 88
let rank: String
switch score {
case 90...100:
    rank = "Xuất sắc"
case 75..<90:
    rank = "Giỏi"
case 50..<75:
    rank = "Đạt"
default:
    rank = "Cần ôn thêm"
}`,
        explanation: [
          'Luôn mặc định dùng `let` cho tới khi bạn thực sự cần gán lại giá trị mới chuyển sang `var`.',
          '`Double(itemCount)` chuyển kiểu tường minh để tránh lỗi sai số ngầm.',
          '`0..<5` chạy từ 0 đến 4 (nửa mở); `0...5` chạy từ 0 đến 5 (đóng).',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Index out of range khi truy cập trực tiếp Array[index]',
        symptom: 'App crash ngay lập tức với `Fatal error: Index out of range` khi danh sách rỗng hoặc dữ liệu API ngắn hơn dự kiến.',
        rootCause: 'Cố tình truy cập `items[0]` hoặc `items[index]` mà không kiểm tra độ dài mảng.',
        solution: 'Dùng `.first`, `.last` (trả về Optional an toàn), hoặc kiểm tra `items.indices.contains(index)` trước khi lấy phần tử.',
        discussionNote: 'Rất nhiều team iOS thêm một `extension Collection { subscript(safe index: Index) -> Element? }` để đọc mảng an toàn không bao giờ crash.',
      },
      {
        title: 'Nhầm Dictionary subscript `dict["key"]` trả về giá trị thường thay vì Optional',
        symptom: 'Viết `let count: Int = scores["An"]` bị lỗi biên dịch `Value of optional type Int? must be unwrapped`.',
        rootCause: 'Vì key có thể không tồn tại trong Dictionary, Swift luôn trả về `Value?`.',
        solution: 'Dùng giá trị mặc định ngay trong subscript: `let count = scores["An", default: 0]`.',
        discussionNote: 'Cú pháp `scores[key, default: 0] += 1` là mẹo đếm tần suất cực gọn và chuẩn Swift.',
      },
    ],
    bugHunt: {
      prompt: 'Đoạn code dưới đây dùng để tính giá sau giảm giá và lấy tên sản phẩm đầu tiên, nhưng vừa không biên dịch được vừa có nguy cơ crash. Chọn cách sửa đúng:',
      buggyCode: `let price: Int = 250
let discount: Double = 0.2
let finalPrice = price * (1 - discount) // Lỗi 1: Không nhân Int với Double được
let products: [String] = []
let firstProduct = products[0] // Lỗi 2: Crash khi mảng rỗng!`,
      options: [
        {
          id: 'a',
          label: 'Dùng `Double(price) * (1 - discount)` và `let firstProduct = products.first ?? "Trống"`',
          isCorrect: true,
          explanation: 'Chính xác! Swift yêu cầu ép kiểu tường minh `Double(price)` và `.first` trả về Optional an toàn khi mảng rỗng.',
        },
        {
          id: 'b',
          label: 'Đổi `let price` thành `var price` để Swift tự ép kiểu',
          isCorrect: false,
          explanation: 'Sai. `var` hay `let` không thay đổi luật an toàn kiểu của Swift.',
        },
        {
          id: 'c',
          label: 'Dùng `products[0]!` để tránh lỗi',
          isCorrect: false,
          explanation: 'Sai. `products[0]` vẫn crash `Index out of range` khi mảng rỗng.',
        },
      ],
    },
    xcodeLab: {
      title: 'Viết chương trình quản lý giỏ hàng bằng Swift cơ bản',
      goal: 'Thành thạo var/let, Dictionary, Array filter/reduce và switch.',
      steps: [
        'Mở Xcode -> File -> New -> Playground (iOS Blank).',
        'Khai báo Dictionary `prices = ["Coffee": 45000.0, "Cake": 60000.0, "Tea": 35000.0]` và mảng `order = ["Coffee", "Tea", "Unknown"]`.',
        'Dùng `compactMap` kết hợp `prices[item]` để tính tổng tiền các món hợp lệ.',
        'Dùng `switch total` theo Range để phân loại mức giảm giá (0%, 10%, 20%) và in hóa đơn bằng String Interpolation.',
      ],
      acceptanceCriteria: [
        'Không dùng force unwrap `!` và không bị lỗi crash khi có món `"Unknown"` không nằm trong Dictionary.',
        'Mọi biến không thay đổi đều dùng `let`.',
      ],
      hint: '`let total = order.compactMap { prices[$0] }.reduce(0, +)` sẽ tự bỏ qua các món `nil` và cộng tổng cực gọn!',
    },
    quiz: [
      {
        question: 'Trong Swift, nên chọn `let` hay `var` khi khai báo một giá trị?',
        options: [
          'Luôn mặc định dùng `let`; chỉ dùng `var` khi thực sự cần gán lại giá trị',
          'Luôn dùng `var` cho mọi biến để linh hoạt',
          '`let` chỉ dùng được cho kiểu số',
        ],
        correctIndex: 0,
        explanation: 'Ưu tiên bất biến (`let`) giúp code rõ ý đồ, tránh bug sửa nhầm và giúp compiler tối ưu.',
      },
      {
        question: 'Điều gì xảy ra với `switch` trong Swift nếu bạn không viết `break` cuối mỗi `case`?',
        options: [
          'Tự động chạy tiếp xuống case bên dưới (fallthrough) như C/Java',
          'Không sao cả — Swift tự động thoát khỏi switch sau khi chạy xong 1 case khớp',
          'Compiler báo lỗi thiếu break',
        ],
        correctIndex: 1,
        explanation: 'Swift ngăn lỗi quên `break` kinh điển bằng cách không tự fallthrough.',
      },
    ],
    sources: [
      {
        title: 'The Basics & Collection Types — The Swift Programming Language',
        url: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/',
        provider: 'Swift.org',
        kind: 'official',
        note: 'Đọc lần lượt các chương: The Basics, Basic Operators, Collection Types, và Control Flow.',
      },
      {
        title: '100 Days of SwiftUI — Days 1–6 (Variables, Collections, Conditions, Loops)',
        url: 'https://www.hackingwithswift.com/100/swiftui',
        provider: 'Hacking with Swift',
        kind: 'community',
        note: 'Video ngắn gọn kèm bài tập Checkpoint 1–3 cho phần biến, mảng và vòng lặp.',
      },
    ],
  },
  {
    id: 'swift-functions-optionals-closures',
    phaseId: 'fundamentals',
    title: 'Swift 2: Functions, Optionals, Closures & Error Handling',
    englishTitle: 'Functions, Optionals, Closures & Error Handling',
    roadmapNodes: ['Functional Programming', 'Error Handling', 'Closures'],
    track: 'core',
    level: 'beginner',
    estimatedMinutes: 35,
    summary:
      'Giải thích mạch lạc 4 khái niệm tạo nên phong cách viết Swift hiện đại: cách thiết kế tham số Function, bản chất của Optional và 4 cách mở hộp an toàn, cú pháp Trailing Closure (dùng liên tục trong SwiftUI) và xử lý lỗi với throws.',
    concepts: [
      {
        heading: '1. Cách viết Function trong Swift: Argument Label và Parameter Name',
        narrative: [
          'Mỗi tham số của hàm trong Swift có thể có **2 tên**: một tên dùng khi **gọi hàm ở bên ngoài** (Argument Label) và một tên dùng **bên trong thân hàm** (Parameter Name). Cách thiết kế này giúp lời gọi hàm đọc lên giống một câu tiếng Anh tự nhiên.',
          'Bạn có **3 cách viết tham số** khi định nghĩa hàm: (1) Dùng chung 1 tên cho cả ngoài và trong (`func greet(person: String)`); (2) Đặt 2 tên khác nhau (`func move(from start: Int, to end: Int)`); hoặc (3) Dùng dấu gạch dưới `_` để ẩn luôn nhãn khi gọi (`func add(_ a: Int, _ b: Int)`).',
          'Ngoài ra bạn có thể gán **giá trị mặc định** cho tham số (`timeout: Int = 30`) và trả về nhiều giá trị cùng lúc thông qua **Tuple**.',
        ],
        codeSnippet: `// 1. Nhãn ngoài (from, to) khác tên trong (start, end)
func move(from start: Int, to end: Int, step: Int = 1) -> String {
    return "Đi từ \\(start) tới \\(end), mỗi bước \\(step)"
}
let log1 = move(from: 0, to: 10)          // step tự lấy mặc định 1
let log2 = move(from: 0, to: 10, step: 2)

// 2. Dùng dấu _ để không phải viết tên tham số khi gọi
func multiply(_ a: Int, by b: Int) -> Int {
    a * b // Hàm 1 dòng có thể bỏ qua từ khóa return!
}
let product = multiply(4, by: 5) // Đọc như tiếng Anh: "multiply 4 by 5"`,
        codeCaption: 'Ba cách viết tham số Function và Implicit Return trong Swift',
      },
      {
        heading: '2. Optional (`?`) là gì và có bao nhiêu cách mở hộp an toàn?',
        narrative: [
          'Trong nhiều ngôn ngữ khác, một biến có thể bất ngờ mang giá trị `null` và làm crash app lúc chạy. Swift giải quyết triệt để bằng kiểu **Optional (`T?`)**: bạn phải hiểu `String?` giống như một **chiếc hộp đóng kín**, bên trong có thể chứa một `String`, hoặc hoàn toàn trống rỗng (`nil`).',
          'Bạn không thể dùng trực tiếp `String?` như một `String` bình thường — bạn phải "mở hộp" (unwrap) nó. Swift cho bạn **4 cách mở hộp an toàn** (và 1 cách nguy hiểm nên tránh):',
          '**Cách 1 (`if let`)**: Dùng khi bạn muốn làm gì đó *nếu hộp có giá trị*, còn nếu `nil` thì đi nhánh `else`. **Cách 2 (`guard let ... else { return }`)**: Dùng ở đầu hàm để kiểm tra điều kiện tiên quyết — nếu `nil` thì thoát hàm ngay lập tức; nếu có giá trị thì biến đã mở hộp dùng được xuyên suốt phần code phía dưới. **Cách 3 (`??` - Nil-Coalescing)**: Nếu `nil` thì lấy ngay giá trị dự phòng. **Cách 4 (`?.` - Optional Chaining)**: Truy cập nối tiếp qua nhiều tầng có thể `nil` mà không bị crash.',
        ],
        codeSnippet: `let inputText: String? = "42"

// Cách 1: if let (chỉ dùng biến parsed bên trong khối if)
if let text = inputText {
    print("Có chữ: \\(text)")
}

// Cách 2: guard let (rút gọn từ Swift 5.7+, dùng biến text ở mọi dòng dưới!)
func printLength(_ input: String?) {
    guard let input else {
        print("Không có dữ liệu")
        return
    }
    print("Độ dài là \\(input.count)") // input lúc này là String thật, không còn dấu ?
}

// Cách 3: Giá trị mặc định với ??
let displayName = inputText ?? "Khách"

// Cách 4: Optional Chaining (?.)
let upperCount = inputText?.uppercased().count // Trả về Int? an toàn`,
        codeCaption: 'Bốn cách mở hộp Optional an toàn thay cho dấu chấm than (!)',
        callout:
          'Cách thứ 5 là **Force Unwrap (`inputText!`)** — ép mở hộp bất chấp hộp rỗng. Nếu hộp là `nil`, app sẽ **crash ngay lập tức**. Chỉ dùng `!` khi bạn chắc chắn 100% logic không thể `nil`.',
      },
      {
        heading: '3. Closures & Tại sao SwiftUI lại viết `VStack { ... }` được?',
        narrative: [
          '**Closure** thực chất là một khối hàm ẩn danh mà bạn có thể lưu vào biến hoặc truyền làm tham số cho hàm khác (ví dụ: đoạn code chạy khi người dùng bấm nút, hoặc khi API tải xong dữ liệu).',
          'Trong Swift, nếu tham số cuối cùng của hàm là một Closure, bạn được phép đưa khối `{ ... }` ra **bên ngoài dấu ngoặc tròn `)`** — gọi là **Trailing Closure Syntax**. Nếu hàm chỉ có đúng 1 tham số là Closure, bạn bỏ luôn cặp `()`!',
          'Đó chính là bí mật của SwiftUI: khi bạn viết `VStack { Text("Xin chào") }`, thực chất bạn đang gọi hàm khởi tạo `VStack(content: { Text("Xin chào") })` dưới dạng Trailing Closure!',
        ],
        codeSnippet: `let names = ["Chi", "An", "Binh"]

// Dạng đầy đủ của Closure
let sortedFull = names.sorted(by: { (a: String, b: String) -> Bool in
    return a < b
})

// Rút gọn từng bước nhờ Swift tự suy luận kiểu & Trailing Closure:
let sortedShort = names.sorted { $0 < $1 } // $0 là phần tử 1, $1 là phần tử 2

// Ví dụ hàm nhận Trailing Closure giống hệt cách Button của SwiftUI hoạt động:
func makeButton(title: String, onTap: () -> Void) {
    print("Hiển thị nút: \\(title)")
    onTap()
}

makeButton(title: "Đăng nhập") {
    print("Người dùng vừa bấm nút!")
}`,
        codeCaption: 'Từ Closure đầy đủ đến Trailing Closure dùng trong SwiftUI',
      },
      {
        heading: '4. Xử lý lỗi tường minh với `Error`, `throws` và `do / try / catch`',
        narrative: [
          'Khi một hàm có thể thất bại (ví dụ: hết tiền trong ví, sai mật khẩu, mất mạng), Swift không cho hàm đó âm thầm thất bại. Bạn định nghĩa các trường hợp lỗi bằng một `enum` tuân thủ protocol `Error`, và gắn từ khóa `throws` vào chữ ký hàm.',
          'Khi gọi một hàm có `throws`, bạn bắt buộc phải đặt từ khóa `try` phía trước nó và bọc bên trong khối `do { ... } catch { ... }` để xử lý từng trường hợp lỗi một cách rõ ràng.',
        ],
        codeSnippet: `enum LoginError: Error {
    case emptyUsername
    case wrongPassword
}

func login(user: String, pass: String) throws -> String {
    guard !user.isEmpty else { throw LoginError.emptyUsername }
    guard pass == "123456" else { throw LoginError.wrongPassword }
    return "Đăng nhập thành công!"
}

do {
    let message = try login(user: "quytd", pass: "000000")
    print(message)
} catch LoginError.emptyUsername {
    print("Vui lòng nhập tên tài khoản")
} catch {
    print("Lỗi khác: \\(error)")
}`,
        codeCaption: 'Khai báo và bắt lỗi với throws / do-try-catch',
      },
    ],
    keyPoints: [
      'Tham số hàm có Argument Label (bên ngoài), Parameter Name (bên trong) và `_` để ẩn label.',
      'Optional (`T?`) mở hộp an toàn bằng 4 cách: `if let`, `guard let`, `??`, và `?.`; tránh dùng `!`.',
      'Trailing Closure cho phép viết `{ ... }` ra ngoài ngoặc tròn `)` — nền tảng của toàn bộ cú pháp SwiftUI.',
      'Hàm có thể lỗi gắn `throws` và gọi bằng `do { try ... } catch { ... }`.',
    ],
    flutterBridge: {
      equivalent: 'Dart Functions, Null Safety (`?`, `??`, `?.`), Anonymous Functions & `try/catch`',
      keyDifferences: [
        'Dart dùng named parameters `{required String name}`; Swift tích hợp sẵn argument label vào chữ ký hàm như câu tiếng Anh: `move(from: 0, to: 10)`.',
        'Swift có `guard let value else { return }` giúp thoát sớm và biến `value` giữ kiểu non-optional suốt phần còn lại của hàm — gọn hơn `if (value == null) return;` đôi khi phải check lại trong Dart nếu là field.',
        'Trailing Closure của Swift (`Button("OK") { save() }`) chính là lý do code SwiftUI nhìn sạch như DSL chứ không nhiều ngoặc `Button(onPressed: () { ... })` như Flutter.',
      ],
      gotchaFromFlutter:
        'Khi mới nhìn code SwiftUI như `List(items) { item in Text(item.name) }`, đừng bối rối: `List` thực chất chỉ là một struct nhận tham số cuối là một Closure `(Item) -> Content` viết theo dạng Trailing Closure!',
    },
    examples: [
      {
        title: 'Function Labels, Guard Let, Trailing Closure & Throws chuẩn Swift',
        context: 'Xây dựng hàm tìm kiếm & thanh toán gọn, đọc tự nhiên như tiếng Anh',
        language: 'swift',
        badCode: `// Tham số khó đọc, lồng if nhiều tầng, ép kiểu bằng !
func process(u: String?, a: Double) {
    if u != nil {
        if a > 0 {
            print("Pay \\(a) for \\(u!)")
        }
    }
}`,
        goodCode: `enum PaymentError: Error {
    case missingUser
    case invalidAmount
}

func charge(_ amount: Double, for userId: String?, onSuccess: (String) -> Void) throws {
    guard let userId, !userId.isEmpty else {
        throw PaymentError.missingUser
    }
    guard amount > 0 else {
        throw PaymentError.invalidAmount
    }
    onSuccess("Đã thu \\(amount) cho user \\(userId)")
}

// Gọi hàm với Trailing Closure:
do {
    try charge(150_000, for: "u_01") { receipt in
        print(receipt)
    }
} catch {
    print("Lỗi thanh toán: \\(error)")
}`,
        explanation: [
          'Cú pháp `charge(_ amount: Double, for userId: String?)` đọc lên thành câu tự nhiên: "charge 150000 for u_01".',
          '`guard let userId` (cú pháp rút gọn từ Swift 5.7+) thay cho `guard let userId = userId`.',
          'Tham số cuối `onSuccess` được viết ra ngoài dấu ngoặc tròn `)` theo Trailing Closure Syntax.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Lạm dụng Force Unwrap (!) và `try!` khi gọi hàm có thể lỗi',
        symptom: 'App crash tức thì trên máy khách hàng vì chuỗi rỗng, sai format ngày, hoặc API trả nil.',
        rootCause: 'Dùng `!` hoặc `try!` để "cho qua lỗi biên dịch nhanh".',
        solution: 'Dùng `guard let`, `??`, hoặc `do { try ... } catch { ... }` để xử lý đường lỗi tử tế.',
        discussionNote: 'Gần như mọi bài phỏng vấn iOS Fresher/Junior đều hỏi cách thay thế `!` bằng `if let` / `guard let`.',
      },
    ],
    bugHunt: {
      prompt: 'Hàm dưới đây kiểm tra độ dài mật khẩu nhưng gặp lỗi biên dịch ở nhánh `guard`. Tìm cách sửa đúng:',
      buggyCode: `func validatePassword(_ password: String?) -> Bool {
    guard let password else {
        print("Mật khẩu trống")
        // Quên thoát khỏi scope trong else của guard!
    }
    return password.count >= 6
}`,
      options: [
        {
          id: 'a',
          label: 'Nhánh `else` của `guard` bắt buộc phải thoát scope hiện tại — thêm `return false` vào cuối khối `else`',
          isCorrect: true,
          explanation: 'Chính xác! Compiler yêu cầu thân `else` của `guard` phải chuyển điều khiển ra ngoài (`return`, `throw`, `break`, `continue`).',
        },
        {
          id: 'b',
          label: 'Đổi `guard let` thành `var let`',
          isCorrect: false,
          explanation: 'Sai cú pháp Swift.',
        },
        {
          id: 'c',
          label: 'Xóa khối `else` đi',
          isCorrect: false,
          explanation: 'Sai. `guard` luôn bắt buộc có khối `else`.',
        },
      ],
    },
    xcodeLab: {
      title: 'Viết hàm lọc & format dữ liệu dùng Trailing Closure và Error Handling',
      goal: 'Làm chủ Function signature, Optional chaining và `throws`.',
      steps: [
        'Tạo struct `User { let name: String; let email: String? }`.',
        'Viết hàm `formatUsers(_ users: [User], using formatter: (User) -> String) throws -> [String]` ném lỗi nếu mảng rỗng.',
        'Gọi hàm bằng Trailing Closure syntax và bắt lỗi bằng `do/catch`.',
      ],
      acceptanceCriteria: [
        'Sử dụng được trailing closure và optional coalescing `user.email ?? "Chưa cập nhật"`.',
      ],
      hint: 'Bạn có thể truyền `{ "\\($0.name) (\\($0.email ?? "N/A"))" }` làm trailing closure cực ngắn gọn.',
    },
    quiz: [
      {
        question: 'Trong Swift, dấu gạch dưới `_` trước tên tham số hàm (`func add(_ a: Int, to b: Int)`) có tác dụng gì?',
        options: [
          'Làm tham số thành private',
          'Cho phép người gọi bỏ qua argument label cho tham số đó (viết `add(5, to: 10)`)',
          'Báo hiệu tham số có thể nil',
        ],
        correctIndex: 1,
        explanation: '`_` ẩn external argument label khi gọi hàm.',
      },
      {
        question: 'Biểu thức `let city = user?.address?.city ?? "Unknown"` sử dụng 2 kỹ thuật nào của Swift?',
        options: [
          'Optional Chaining (`?.`) và Nil-Coalescing (`??`)',
          'Force Unwrapping và Type Casting',
          'Trailing Closure và Generics',
        ],
        correctIndex: 0,
        explanation: 'Optional chaining trả về nil êm đẹp nếu bất kỳ mắt xích nào nil, và `??` cung cấp giá trị mặc định.',
      },
    ],
    sources: [
      {
        title: 'Functions, Closures & Error Handling — Swift.org',
        url: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/functions/',
        provider: 'Swift.org',
        kind: 'official',
        note: 'Đọc chương Functions, Optional Chaining và Error Handling.',
      },
      {
        title: '100 Days of SwiftUI — Days 7–9 (Functions, Closures, Optionals)',
        url: 'https://www.hackingwithswift.com/100/swiftui',
        provider: 'Hacking with Swift',
        kind: 'community',
        note: 'Giải thích rất trực quan về Trailing Closures (nền tảng để hiểu cú pháp SwiftUI).',
      },
    ],
  },
  {
    id: 'swift-oop-protocols-generics',
    phaseId: 'fundamentals',
    title: 'Swift 3: Struct, Class, Enum, Protocols, Extensions & Generics',
    englishTitle: 'Struct vs Class, Enum, Protocols, Extensions & Generics',
    roadmapNodes: ['OOP', 'Swift Basics'],
    track: 'core',
    level: 'beginner',
    estimatedMinutes: 40,
    summary:
      'Phần kiến thức giúp bạn tự thiết kế mô hình dữ liệu và đọc hiểu 100% SwiftUI: khi nào dùng `struct` vs `class`, cách khai báo Properties, sức mạnh của `enum`, thiết kế bằng `protocol` + `extension` và `Generics`.',
    concepts: [
      {
        heading: '1. `struct` vs `class`: Điểm khác biệt cốt lõi nhất của Swift',
        narrative: [
          'Trong Swift có hai cách chính để tạo kiểu dữ liệu tùy chỉnh chứa thuộc tính và phương thức: `struct` và `class`. Khác biệt lớn nhất nằm ở cách truyền dữ liệu trong bộ nhớ:',
          '**`struct` là Value Type (kiểu giá trị):** Khi bạn gán `var b = a` hoặc truyền `a` vào hàm, Swift tạo ra một **bản sao độc lập**. Sửa `b` sẽ không làm ảnh hưởng đến `a`. `struct` còn tự động tạo sẵn hàm khởi tạo `init` cho tất cả các thuộc tính (gọi là Memberwise Initializer), và nếu một hàm bên trong `struct` muốn sửa thuộc tính của chính nó thì phải gắn từ khóa `mutating`.',
          '**`class` là Reference Type (kiểu tham chiếu):** Khi bạn gán `let b = a`, cả `a` và `b` cùng trỏ vào **một đối tượng duy nhất** trong bộ nhớ. Sửa `b.name` thì `a.name` cũng đổi theo! `class` hỗ trợ kế thừa (`class Dog: Animal`), có hàm hủy `deinit`, và được quản lý bằng bộ đếm tham chiếu ARC.',
        ],
        codeSnippet: `// STRUCT (Value Type - Ưu tiên cho Model & SwiftUI View)
struct Point {
    var x: Int
    var y: Int
    mutating func moveRight() { x += 1 } // Phải có mutating mới sửa được x
}
var p1 = Point(x: 0, y: 0) // Swift tự sinh init(x:y:)
var p2 = p1                // Tạo bản sao độc lập
p2.moveRight()             // p2.x = 1, còn p1.x vẫn = 0!

// CLASS (Reference Type - Dùng cho ViewModel, Controller, Service dùng chung)
class Account {
    var owner: String
    init(owner: String) { self.owner = owner } // Class bắt buộc tự viết init
}
let acc1 = Account(owner: "An")
let acc2 = acc1            // Cùng trỏ về 1 instance
acc2.owner = "Binh"        // acc1.owner cũng thành "Binh"!`,
        codeCaption: 'So sánh hành vi bộ nhớ của Struct (bản sao) và Class (dùng chung)',
        callout:
          'Hướng dẫn chọn của Apple: Mặc định hãy dùng `struct` cho dữ liệu (User, Product, State) và cho mọi màn hình SwiftUI (`struct ContentView: View`). Chỉ dùng `class` khi bạn thực sự cần chia sẻ một đối tượng duy nhất xuyên suốt nhiều nơi (như `@Observable ViewModel`), cần `deinit`, hoặc kế thừa `UIViewController` của UIKit.',
      },
      {
        heading: '2. Các loại Properties trong Swift: Stored, Computed và Property Observers',
        narrative: [
          'Ngoài thuộc tính lưu trữ giá trị bình thường (**Stored Property**: `var price: Double`), Swift còn có **Computed Property**: trông giống một biến nhưng thực chất chạy một đoạn tính toán mỗi lần bạn đọc vào nó (`get`) hoặc gán cho nó (`set`).',
          'Ngoài ra, **Property Observers (`willSet` và `didSet`)** cho phép bạn tự động chạy một đoạn code ngay trước hoặc ngay sau khi giá trị của một biến thay đổi (ví dụ: tự động lưu cài đặt hoặc cập nhật giao diện mỗi khi `score` thay đổi).',
        ],
        codeSnippet: `struct Rectangle {
    var width: Double
    var height: Double

    // Computed Property: tính tự động mỗi lần truy cập, không tốn chỗ lưu
    var area: Double {
        width * height
    }
}

struct StepTracker {
    var totalSteps: Int = 0 {
        willSet { print("Sắp đổi từ \\(totalSteps) thành \\(newValue)") }
        didSet  { print("Đã tăng thêm \\(totalSteps - oldValue) bước") }
    }
}`,
        codeCaption: 'Computed Property và Property Observers (willSet / didSet)',
      },
      {
        heading: '3. `enum` với Associated Values: Vũ khí bí mật cho State màn hình',
        narrative: [
          'Khác với `enum` chỉ mang số nguyên trong C/Java, `enum` trong Swift có thể gắn kèm dữ liệu riêng cho từng trường hợp (**Associated Values**).',
          'Nhờ đó, thay vì phải tạo 3 biến rời dễ mâu thuẫn (`isLoading`, `data`, `errorMessage`), bạn gói gọn toàn bộ trạng thái màn hình vào một `enum` duy nhất — trình biên dịch đảm bảo màn hình luôn chỉ nằm ở đúng một trạng thái hợp lệ.',
        ],
        codeSnippet: `enum LoadState<Content> {
    case idle
    case loading
    case loaded(Content)        // Kèm theo dữ liệu khi tải xong
    case failed(String)         // Kèm theo thông báo lỗi khi thất bại
}

let state: LoadState<[String]> = .loaded(["Swift", "SwiftUI"])
switch state {
case .idle: print("Chờ bấm tải")
case .loading: print("Đang tải...")
case .loaded(let items): print("Có \\(items.count) bài học")
case .failed(let reason): print("Lỗi: \\(reason)")
}`,
        codeCaption: 'Generic Enum với Associated Values biểu diễn trạng thái tải dữ liệu',
      },
      {
        heading: '4. `protocol`, `extension` và `Generics` (`<T>`)',
        narrative: [
          '**`protocol`** giống như một bản hợp đồng liệt kê các thuộc tính và hàm mà một `struct`, `class` hoặc `enum` phải có (tương tự Interface). Ví dụ trong SwiftUI, mọi màn hình đều viết `struct HomeView: View` — nghĩa là `HomeView` cam kết tuân thủ hợp đồng `View` (bắt buộc phải có `var body: some View`).',
          '**`extension`** cho phép bạn bổ sung thêm hàm mới vào bất kỳ kiểu dữ liệu nào có sẵn (kể cả `String`, `Int` của Apple, hoặc gắn code cài đặt mặc định vào một `protocol`) mà không cần sửa file gốc hay kế thừa.',
          '**`Generics` (`<T>`)** giúp bạn viết một hàm hoặc kiểu dữ liệu dùng chung cho nhiều kiểu khác nhau nhưng vẫn an toàn kiểu tĩnh tuyệt đối (như `Array<Element>` chứa được cả `Array<Int>` lẫn `Array<String>`).',
        ],
        codeSnippet: `// Protocol: định nghĩa yêu cầu
protocol PrintableItem {
    var title: String { get }
}

// Protocol Extension: viết sẵn logic dùng chung cho mọi kiểu tuân thủ PrintableItem
extension PrintableItem {
    func printBadge() {
        print("[\(title.uppercased())]")
    }
}

struct Course: PrintableItem {
    let title: String
}
Course(title: "iOS Swift").printBadge() // In ra: [IOS SWIFT]

// Generics: hàm hoán đổi dùng được cho mọi kiểu T
func makePair<A, B>(_ first: A, _ second: B) -> (A, B) {
    (first, second)
}`,
        codeCaption: 'Protocol, Protocol Extension và Generics trong Swift',
      },
    ],
    keyPoints: [
      '`struct` là Value Type (tạo bản sao, cần `mutating` khi hàm tự sửa thuộc tính); `class` là Reference Type (dùng chung tham chiếu, hỗ trợ kế thừa & ARC).',
      'Properties gồm Stored Property, Computed Property (`var area: Double { ... }`), và Observers (`willSet`/`didSet`).',
      '`enum` hỗ trợ Associated Values giúp mô hình hóa State/Result không bao giờ rơi vào trạng thái mâu thuẫn.',
      '`protocol` + `extension` là nền tảng Protocol-Oriented Programming; `Generics` giúp viết code tái sử dụng an toàn kiểu.',
    ],
    flutterBridge: {
      equivalent: 'Dart Classes, Abstract Classes / Mixins, Extension Methods, Sealed Classes & Generics',
      keyDifferences: [
        'Dart chỉ có `class` (reference type). Swift có `struct` là lựa chọn số 1 cho Model & SwiftUI View.',
        'SwiftUI viết `struct ContentView: View` — tức là ContentView LÀ MỘT STRUCT tuân thủ protocol `View`!',
        'Computed property `var isAdult: Bool { age >= 18 }` trong Swift tương đương `bool get isAdult => age >= 18;` trong Dart.',
        'Swift `extension String { ... }` tương đương `extension StringHelpers on String { ... }` trong Dart.',
      ],
      gotchaFromFlutter:
        'Trong Swift, một hàm bên trong `struct` mặc định KHÔNG ĐƯỢC phép sửa thuộc tính của chính `struct` đó trừ khi bạn ghi `mutating func ...` (trừ trong SwiftUI View, bạn sửa qua `@State` là một wrapper reference-backed nên không cần `mutating`).',
    },
    examples: [
      {
        title: 'Kết hợp Struct, Enum State, Protocol & Extension chuẩn Swift hiện đại',
        context: 'Mô hình hóa trạng thái tải dữ liệu và mở rộng kiểu dữ liệu sạch sẽ',
        language: 'swift',
        badCode: `// Dùng class cho mọi thứ + cờ Bool rời rạc dễ gây trạng thái mâu thuẫn!
class BadScreenState {
    var isLoading: Bool = false
    var data: [String]? = nil
    var error: String? = nil // Có thể vừa isLoading = true vừa có error != nil cùng lúc!
}`,
        goodCode: `// 1. Struct + Computed property + mutating
struct Counter {
    private(set) var value: Int = 0
    var isZero: Bool { value == 0 } // Computed property

    mutating func increment() {
        value += 1
    }
}

// 2. Enum với Associated Values loại bỏ hoàn toàn trạng thái mâu thuẫn
enum ScreenState<Content> {
    case idle
    case loading
    case loaded(Content)
    case failed(String)
}

// 3. Protocol + Extension (Protocol-Oriented Programming)
protocol IdentifiableItem {
    var id: String { get }
}

extension String {
    var trimmed: String {
        trimmingCharacters(in: .whitespacesAndNewlines)
    }
}`,
        explanation: [
          '`ScreenState<Content>` là Generic Enum: tại một thời điểm màn hình chỉ có thể ở ĐÚNG 1 trạng thái (`idle`, `loading`, `loaded`, hoặc `failed`).',
          '`extension String` giúp bất kỳ chuỗi nào cũng gọi được `.trimmed` gọn gàng.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Sửa thuộc tính của Struct sau khi gán sang biến khác và thắc mắc sao bản gốc không đổi',
        symptom: 'Truyền một `struct User` vào hàm hoặc gán `var copy = user`, sửa `copy.name = "B"`, nhưng `user.name` trên màn hình vẫn là `"A"`.',
        rootCause: 'Struct là Value Type — gán biến là tạo ra bản sao độc lập.',
        solution: 'Dùng giá trị trả về từ hàm, hoặc truyền `inout` nếu thực sự muốn sửa tại chỗ, hoặc dùng `class` (`@Observable`) khi muốn chia sẻ trạng thái tham chiếu dùng chung.',
        discussionNote: 'Hiểu ranh giới khi nào dùng `struct` (data/state) vs `class` (ViewModel/Controller/Shared Service) là câu hỏi phỏng vấn cốt lõi của Swift.',
      },
    ],
    bugHunt: {
      prompt: 'Đoạn code `struct Wallet` dưới đây báo lỗi biên dịch `Cannot assign to property: self is immutable`. Sửa như thế nào?',
      buggyCode: `struct Wallet {
    var balance: Double
    func deposit(_ amount: Double) {
        balance += amount
    }
}`,
      options: [
        {
          id: 'a',
          label: 'Thêm từ khóa `mutating` trước `func deposit`: `mutating func deposit(_ amount: Double)`',
          isCorrect: true,
          explanation: 'Chính xác! Vì struct là Value Type, mọi method thay đổi thuộc tính của chính nó phải khai báo `mutating`.',
        },
        {
          id: 'b',
          label: 'Đổi `var balance` thành `let balance`',
          isCorrect: false,
          explanation: 'Sai. `let` sẽ khóa luôn không cho sửa balance.',
        },
        {
          id: 'c',
          label: 'Thêm `static` trước `func deposit`',
          isCorrect: false,
          explanation: 'Sai. Hàm `static` thuộc về kiểu `Wallet` chứ không truy cập được instance property `balance`.',
        },
      ],
    },
    xcodeLab: {
      title: 'Xây dựng Generic `LoadState<T>` và `struct` + `protocol`',
      goal: 'Áp dụng thuần thục Struct, Enum Associated Value, Protocol và Extension.',
      steps: [
        'Định nghĩa `protocol Displayable { var title: String { get } }` kèm extension cung cấp hàm mặc định `func summary() -> String`.',
        'Tạo 2 `struct` (`Product` và `Course`) cùng conform `Displayable`.',
        'Tạo generic `enum ViewState<T>` với các case `.loading`, `.success(T)`, `.failure(String)` và viết `switch` để in kết quả.',
      ],
      acceptanceCriteria: [
        'Cả `Product` và `Course` gọi được `.summary()` từ protocol extension mà không cần viết lặp lại.',
      ],
      hint: 'Protocol Extension là tính năng cực mạnh giúp viết code dùng chung mà không cần kế thừa class.',
    },
    quiz: [
      {
        question: 'Trong Swift, `SwiftUI View` được khai báo bằng từ khóa nào và tuân thủ gì?',
        options: [
          '`class MyView: UIView`',
          '`struct MyView: View` (Struct tuân thủ protocol View)',
          '`enum MyView: Widget`',
        ],
        correctIndex: 1,
        explanation: 'Mọi màn hình và component trong SwiftUI đều là `struct` tuân thủ protocol `View`.',
      },
      {
        question: 'Vì sao nên dùng `enum LoadState` (`.loading`, `.loaded(items)`, `.error(msg)`) thay cho 3 biến rời (`isLoading`, `items`, `error`)?',
        options: [
          'Để loại bỏ các trạng thái bất hợp lệ (như vừa loading vừa báo lỗi) ở mức kiểu dữ liệu',
          'Vì SwiftUI không cho dùng Bool',
          'Để tăng dung lượng RAM',
        ],
        correctIndex: 0,
        explanation: 'Making invalid states unrepresentable là best practice quan trọng nhất trong Swift.',
      },
    ],
    sources: [
      {
        title: 'Structures and Classes & Protocols — Swift.org',
        url: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/classesandstructures/',
        provider: 'Swift.org',
        kind: 'official',
        note: 'Đọc lần lượt: Structures and Classes, Properties, Enumerations, Protocols, Extensions và Generics.',
      },
      {
        title: '100 Days of SwiftUI — Days 10–13 (Structs, Classes, Protocols, Extensions)',
        url: 'https://www.hackingwithswift.com/100/swiftui',
        provider: 'Hacking with Swift',
        kind: 'community',
        note: 'Giải thích rất dễ nhớ sự khác nhau giữa Struct và Class trong iOS thực tế.',
      },
    ],
  },
  {
    id: 'ios-architecture-layers',
    phaseId: 'fundamentals',
    title: 'Kiến trúc hệ điều hành iOS & Tầng Media',
    englishTitle: 'iOS Architecture (Core OS, Core Services, Cocoa Touch, Media)',
    roadmapNodes: [
      'iOS Architecture',
      'Core OS',
      'Core Services',
      'Cocoa Touch',
      'Media (Core Graphics, Core Animation, AVFoundation, Core Image, Core Audio, Metal)',
    ],
    track: 'core',
    level: 'beginner',
    estimatedMinutes: 20,
    summary:
      'Hiểu 4 tầng kiến trúc của iOS SDK theo cách tiếp cận từ dưới lên trên để biết mỗi framework nằm ở đâu và khi nào cần đụng tới API cấp thấp.',
    concepts: [
      {
        heading: 'Bức tranh 4 tầng của hệ điều hành iOS (từ phần cứng lên màn hình)',
        narrative: [
          'Khi bạn viết một ứng dụng iOS, bạn không phải giao tiếp trực tiếp với chip hay ổ cứng — Apple xếp các bộ công cụ (frameworks) thành **4 tầng từ thấp lên cao**.',
          '**1. Core OS (tầng đáy):** Gần phần cứng nhất, lo việc bảo mật (`Security`, `Keychain`), hệ thống tập tin, mạng mức thấp (`Network`). **2. Core Services:** Chứa `Foundation` (kiểu ngày tháng `Date`, `URLSession`, `FileManager`, `JSONDecoder`), `Core Data`, `Core Location` — toàn bộ logic chạy ngầm không dính giao diện.',
          '**3. Media:** Chuyên xử lý âm thanh, hình ảnh, đồ họa (`AVFoundation` cho camera/video, `Core Animation` dựng chuyển động, `Core Image` lọc ảnh, `Core Graphics` vẽ 2D, `Metal` lập trình GPU). **4. Cocoa Touch (tầng trên cùng):** Chứa `UIKit`, `SwiftUI`, `MapKit`, `UserNotifications` — nơi tạo ra màn hình và nhận cảm ứng chạm của người dùng.',
        ],
        codeSnippet: `import Foundation     // Tầng Core Services: xử lý dữ liệu, mạng, ngày tháng
import AVFoundation   // Tầng Media: phát video, thu âm, mở camera
import SwiftUI        // Tầng Cocoa Touch: hiển thị giao diện lên màn hình`,
        codeCaption: 'Mỗi câu lệnh import trong Swift tương ứng với một tầng trong iOS SDK',
      },
    ],
    keyPoints: [
      'Cocoa Touch (tầng trên cùng): `UIKit`, `SwiftUI`, `MapKit` — xử lý giao diện và cảm ứng.',
      'Media Layer: `Core Graphics`, `Core Animation`, `AVFoundation`, `Core Image`, `Core Audio`, `Metal`.',
      'Core Services: `Foundation` (`URLSession`, `FileManager`, `JSONDecoder`), `Core Data`, `Core Location`.',
      'Core OS (tầng đáy): Darwin kernel, `Security`/`Keychain`, `Network`, bảo mật sandbox.',
    ],
    flutterBridge: {
      equivalent: 'Flutter Embedder (iOS Runner) + Skia/Impeller + Platform Channels',
      keyDifferences: [
        'Flutter vẽ UI bằng engine riêng (Impeller trên Metal) thông qua một UIViewController duy nhất. App iOS native tương tác trực tiếp với tầng Cocoa Touch và Core Animation của hệ điều hành.',
        'Khi viết Plugin Flutter cho iOS (MethodChannel), code Swift bạn viết trong ios/Classes thực chất chính là gọi vào Core Services, Media (AVFoundation) hoặc Core OS (Keychain).',
      ],
      gotchaFromFlutter:
        'Nhiều dev Flutter nghĩ UIKit/SwiftUI phải tự vẽ từng pixel như Canvas. Thực tế Core Animation và UIKit/SwiftUI quản lý layer tree phần cứng rất tối ưu; chỉ đụng Core Graphics hoặc Metal khi cần custom đồ họa đặc biệt.',
    },
    examples: [
      {
        title: 'Phân tách import đúng tầng Framework trong file Swift',
        context: 'Tách biệt Business Logic (Foundation) khỏi UI (SwiftUI/UIKit) và Media (AVFoundation)',
        language: 'swift',
        badCode: `import UIKit // Nhập cả UIKit vào file thuần tính toán tiền tệ / networking
import AVFoundation

struct CurrencyFormatter {
    func format(_ value: Double) -> String {
        return "\\(value) VND"
    }
}`,
        goodCode: `import Foundation // Tầng Core Services — nhẹ, chạy được cả trên Linux/macOS/WatchOS

struct CurrencyFormatter: Sendable {
    func format(_ value: Double) -> String {
        value.formatted(.currency(code: "VND"))
    }
}`,
        explanation: [
          'File xử lý logic, model, networking chỉ nên import `Foundation` (tầng Core Services) để dễ tách thành Swift Package và chạy Unit Test cực nhanh.',
          'Chỉ import `UIKit`/`SwiftUI` ở tầng hiển thị, và `AVFoundation`/`CoreImage` ở tầng Media Service.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Import UIKit tràn lan vào tầng Domain/Data làm không tái sử dụng được code',
        symptom: 'Không thể tách module Networking hoặc Models sang Swift Package đa nền tảng (macOS/watchOS) hoặc Unit Test chạy chậm.',
        rootCause: 'Do thói quen tạo file mặc định trong Xcode trước đây hay để sẵn import UIKit.',
        solution: 'Áp dụng Clean Layering: Model & Service chỉ import Foundation; View/VC mới import SwiftUI hoặc UIKit.',
        discussionNote: 'Các team modularize app iOS bằng SPM đều bắt buộc tách Core/Domain package hoàn toàn không phụ thuộc UIKit.',
      },
    ],
    bugHunt: {
      prompt: 'Bạn cần viết một Service xử lý chụp ảnh/quay video và lưu file tạm. Nên chọn bộ framework nào tối ưu nhất?',
      buggyCode: `// Dev A định dùng Core Graphics + UIKit để quay video từ camera
// Dev B định dùng AVFoundation + Foundation (FileManager)
// Dev C định dùng Metal trực tiếp để gọi API mở camera`,
      options: [
        {
          id: 'a',
          label: 'Dev B: AVFoundation (tầng Media) + Foundation FileManager (tầng Core Services)',
          isCorrect: true,
          explanation: 'Chính xác! AVFoundation là framework chính thống để làm việc với camera/audio/video; Metal chỉ dùng render GPU, không có API mở phần cứng camera.',
        },
        {
          id: 'b',
          label: 'Dev A: Core Graphics xử lý được stream video từ camera',
          isCorrect: false,
          explanation: 'Sai. Core Graphics chỉ dùng để vẽ đồ họa 2D tĩnh/path/context.',
        },
        {
          id: 'c',
          label: 'Dev C: Metal là cách duy nhất mở được camera trên iPhone',
          isCorrect: false,
          explanation: 'Sai. Metal là GPU compute/graphics API; chụp camera phải qua AVFoundation (AVCaptureSession).',
        },
      ],
    },
    xcodeLab: {
      title: 'Khảo sát System Frameworks trên một project iOS thực tế',
      goal: 'Phân biệt Foundation, Core Animation và AVFoundation trong code.',
      steps: [
        'Tạo project iOS App mới (SwiftUI) trong Xcode.',
        'Tạo file DateFormatterService.swift chỉ import Foundation và dùng Date.FormatStyle.',
        'Tạo một View dùng Core Animation (hoặc SwiftUI animation) và kiểm tra phần Frameworks trong Project Navigator.',
      ],
      acceptanceCriteria: [
        'DateFormatterService biên dịch thành công mà không import UIKit hay SwiftUI.',
      ],
      hint: 'Chọn File -> New -> File -> Swift File (không chọn Cocoa Touch Class) để file sạch chỉ có import Foundation.',
    },
    quiz: [
      {
        question: 'URLSession, FileManager và JSONDecoder thuộc tầng kiến trúc nào của iOS?',
        options: ['Cocoa Touch', 'Media Layer', 'Core Services (Foundation)'],
        correctIndex: 2,
        explanation: 'Chúng nằm trong framework Foundation ở tầng Core Services.',
      },
      {
        question: 'Framework nào của Apple dùng để áp dụng bộ lọc màu (blur, sepia, chroma key) xử lý ảnh hiệu năng GPU?',
        options: ['Core Image', 'Core Audio', 'Cocoa Touch'],
        correctIndex: 0,
        explanation: 'Core Image chuyên xử lý ảnh/video bằng GPU qua các CIFilter.',
      },
    ],
    sources: [
      {
        title: 'Apple Developer Documentation — Technologies Overview',
        url: 'https://developer.apple.com/documentation/technologies',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Xem toàn cảnh phân nhóm App Frameworks, Graphics and Games, App Services và System.',
      },
      {
        title: 'AVFoundation Documentation',
        url: 'https://developer.apple.com/documentation/avfoundation',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Tài liệu gốc cho xử lý audio/video và camera trên iOS.',
      },
    ],
  },
  {
    id: 'memory-management-arc',
    phaseId: 'fundamentals',
    title: 'Quản lý bộ nhớ với ARC (strong, weak, unowned)',
    englishTitle: 'Memory Management & Automatic Reference Counting',
    roadmapNodes: ['Memory Management'],
    track: 'core',
    level: 'intermediate',
    estimatedMinutes: 30,
    summary:
      'Giải thích từng bước cơ chế ARC của Swift: cách máy đếm số người đang giữ một object trong RAM, vì sao xảy ra Memory Leak (Retain Cycle) và 2 từ khóa `weak` / `unowned` giải quyết vấn đề ra sao.',
    concepts: [
      {
        heading: '1. ARC hoạt động từng bước như thế nào?',
        narrative: [
          'Mỗi khi bạn tạo một instance của `class` (ví dụ `var person1 = Person(name: "An")`), Swift cấp phát vùng nhớ cho đối tượng đó trên Heap và gắn cho nó một **bộ đếm tham chiếu (Reference Count)** bằng `1`.',
          'Nếu bạn gán thêm `var person2 = person1`, giờ có 2 biến cùng giữ đối tượng này -> bộ đếm tăng lên `2`. Khi `person1 = nil`, bộ đếm giảm xuống `1` (đối tượng vẫn sống vì `person2` đang giữ). Chỉ khi `person2 = nil` và bộ đếm về `0`, ARC mới giải phóng ngay vùng nhớ và gọi hàm `deinit`.',
          'Lưu ý: ARC chỉ áp dụng cho `class` và `closure` (Reference Type); các kiểu `struct` và `enum` không cần đếm tham chiếu.',
        ],
        codeSnippet: `class Person {
    let name: String
    init(name: String) { self.name = name }
    deinit { print("\\(name) đã được giải phóng khỏi RAM!") }
}

var ref1: Person? = Person(name: "An") // Reference Count = 1
var ref2 = ref1                        // Reference Count = 2
ref1 = nil                             // Reference Count = 1 (chưa deinit)
ref2 = nil                             // Reference Count = 0 -> In ra: "An đã được giải phóng khỏi RAM!"`,
        codeCaption: 'Vòng đời tăng và giảm Reference Count của một class instance',
      },
      {
        heading: '2. Vòng tham chiếu mạnh (Retain Cycle) và cách phá bằng `weak` / `unowned`',
        narrative: [
          'Vấn đề xảy ra khi hai đối tượng giữ **tham chiếu mạnh (strong — mặc định)** tới nhau theo vòng tròn: A giữ B, và B cũng giữ ngược lại A. Dù bên ngoài bạn đã gán cả hai về `nil`, bộ đếm của A và B vẫn mãi mãi bằng `1` vì chúng đang tự giữ lấy nhau -> **Memory Leak (rò rỉ bộ nhớ)**!',
          'Để phá vòng tròn này, một trong hai phía phải chuyển sang giữ **tham chiếu yếu** (không làm tăng bộ đếm tham chiếu). Swift cho bạn **2 từ khóa**:',
          '- **`weak`:** Tham chiếu yếu luôn là kiểu **Optional (`?`)** và tự động biến thành `nil` khi đối tượng bị giải phóng. Đây là lựa chọn an toàn nhất và dùng trong 95% trường hợp (như `weak var delegate` hay `[weak self]` trong closure).',
          '- **`unowned`:** Tham chiếu không-tăng-đếm nhưng **không phải Optional**. Bạn chỉ được dùng `unowned` khi chắc chắn 100% đối tượng kia còn sống lâu hơn hoặc bằng đối tượng giữ nó — nếu truy cập sau khi nó đã chết, app sẽ crash ngay.',
        ],
        codeSnippet: `class Apartment {
    let unit: String
    weak var tenant: Person? // Dùng weak để không tăng Reference Count của Person!
    init(unit: String) { self.unit = unit }
}`,
        codeCaption: 'Dùng từ khóa weak để phá vòng tham chiếu 2 chiều',
      },
    ],
    keyPoints: [
      'ARC tự động đếm số tham chiếu mạnh tới từng `class` instance; khi bộ đếm về `0`, hàm `deinit` chạy và giải phóng RAM ngay lập tức.',
      'Retain Cycle xảy ra khi A giữ strong B và B giữ strong A (hoặc ViewController giữ Closure mà Closure lại giữ `self`).',
      'Dùng `weak` (tự về `nil` khi hủy, an toàn) hoặc `unowned` (không Optional, crash nếu truy cập sau khi hủy) để phá Retain Cycle.',
    ],
    flutterBridge: {
      equivalent: 'Dart Garbage Collector (Mark-and-Sweep GC)',
      keyDifferences: [
        'Trong Dart, nếu Object A trỏ vào B và B trỏ ngược vào A, Garbage Collector vẫn dọn được cả hai nếu không còn kết nối từ root.',
        'Trong Swift ARC, A <-> B trỏ strong lẫn nhau sẽ TỒN TẠI VĨNH VIỄN trong RAM đến khi app bị iOS kill (OOM crash)!',
        'Trong Swift, struct (như SwiftUI View) không dùng reference counting như class; ARC chủ yếu áp dụng cho class và closure.',
      ],
      gotchaFromFlutter:
        'Dev Flutter mới sang Swift rất hay quên `[weak self]` trong closure hoặc quên `weak var delegate`, dẫn đến ViewController đã pop khỏi màn hình nhưng `deinit()` không bao giờ chạy!',
    },
    diagramId: 'arc-retain-cycle',
    examples: [
      {
        title: 'Phá vỡ Retain Cycle trong Closure & Timer',
        context: 'ViewModel giữ Closure hoặc Network callback tham chiếu ngược lại self',
        language: 'swift',
        badCode: `final class ProfileViewModel {
    var onLoaded: (() -> Void)?
    var username = "Quy"

    func setup() {
        // self giữ onLoaded (strong), onLoaded lại capture self (strong) -> LEAK!
        onLoaded = {
            print("Loaded \\(self.username)")
        }
    }
    deinit { print("ProfileViewModel deinit") } // Không bao giờ được gọi!
}`,
        goodCode: `final class ProfileViewModel {
    var onLoaded: (() -> Void)?
    var username = "Quy"

    func setup() {
        onLoaded = { [weak self] in
            guard let self else { return }
            print("Loaded \\(self.username)")
        }
    }
    deinit { print("ProfileViewModel deinit") } // Được gọi chuẩn xác!
}`,
        explanation: [
          'Capture list `[weak self]` khiến closure chỉ giữ tham chiếu yếu tới `self`.',
          'Bên trong closure, dùng `guard let self else { return }` để giữ `self` tạm thời chỉ trong lúc thân closure đang chạy.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Dùng [unowned self] bừa bãi gây crash SIGABRT khi API trả về muộn',
        symptom: 'Người dùng bấm Back rời màn hình khi API đang chạy; 2 giây sau API trả về -> App crash ngay lập tức.',
        rootCause: 'unowned giả định đối tượng luôn còn sống; khi ViewController đã bị hủy mà closure vẫn chạy và chạm vào unowned self thì app crash.',
        solution: 'Ưu tiên [weak self] trong hầu hết mọi asynchronous closure (network, timer, notification). Chỉ dùng unowned khi chắc chắn 100% tuổi thọ closure ngắn hơn hoặc bằng đối tượng được capture.',
        discussionNote: 'Cộng đồng iOS thường có nguyên tắc: "When in doubt, always use [weak self]". Chi phí kiểm tra Optional cực nhỏ so với rủi ro crash production.',
      },
      {
        title: 'Nhầm lẫn giữa "Retain Cycle" và "Temporary Retain" trong DispatchQueue / URLSession',
        symptom: 'Lo lắng mọi closure đều phải viết [weak self], kể cả UIView.animate.',
        rootCause: 'UIView.animate hoặc URLSession.shared.dataTask không bị self giữ lâu dài; self không giữ animation block.',
        solution: 'Vẫn có thể dùng [weak self] cho nhất quán hoặc để tránh giữ màn hình nặng sống thêm vài giây chờ request kết thúc, nhưng hiểu rõ vòng tròn 2 chiều mới là Retain Cycle thực sự.',
        discussionNote: 'Bài phân tích kinh điển của Swift by Sundell và SwiftLee giải thích rất rõ sự khác biệt giữa "Memory Leak" và "Extending object lifetime".',
      },
    ],
    bugHunt: {
      prompt: 'Đoạn code dưới đây tạo ra Memory Leak khi đóng màn hình DetailViewController. Nguyên nhân và cách sửa là gì?',
      buggyCode: `protocol DetailDelegate: AnyObject {
    func didFinishEditing()
}

final class EditorService {
    var delegate: DetailDelegate?
}

final class DetailViewController: DetailDelegate {
    let service = EditorService()
    func bind() { service.delegate = self }
    func didFinishEditing() {}
    deinit { print("Released!") }
}`,
      options: [
        {
          id: 'a',
          label: 'Thêm từ khóa weak trước var delegate: weak var delegate: DetailDelegate?',
          isCorrect: true,
          explanation: 'Chính xác! DetailViewController giữ strong service, và service đang giữ strong delegate (chính là DetailViewController). Thêm weak var delegate sẽ phá vòng lặp này.',
        },
        {
          id: 'b',
          label: 'Xóa : AnyObject ở protocol DetailDelegate',
          isCorrect: false,
          explanation: 'Sai. Phải có AnyObject (class-bound protocol) thì mới khai báo weak var delegate được.',
        },
        {
          id: 'c',
          label: 'Chuyển DetailViewController thành struct',
          isCorrect: false,
          explanation: 'UIViewController bắt buộc là class kế thừa từ UIKit, không thể đổi thành struct.',
        },
      ],
    },
    xcodeLab: {
      title: 'Tự tạo và phát hiện Memory Leak bằng Xcode Debug Memory Graph',
      goal: 'Nhìn thấy tận mắt retain cycle và xác nhận deinit chạy khi sửa bằng weak.',
      steps: [
        'Tạo một app 2 màn hình (Home -> Push sang SecondViewController).',
        'Trong SecondViewController, tạo một closure property giữ strong self và thêm print("SecondVC deinit") trong deinit.',
        'Chạy app, vào SecondVC rồi bấm Back. Quan sát Console không in ra dòng deinit.',
        'Bấm nút "Debug Memory Graph" trên thanh debug dưới của Xcode để thấy SecondViewController vẫn còn nằm trong RAM.',
        'Thêm [weak self], chạy lại và xác nhận Console in ra "SecondVC deinit" ngay khi pop.',
      ],
      acceptanceCriteria: [
        'Console log xuất hiện dòng "SecondVC deinit" ngay sau khi pop khỏi Navigation Stack.',
        'Debug Memory Graph không còn giữ instance SecondViewController cũ.',
      ],
      hint: 'Trong Xcode, biểu tượng Debug Memory Graph nằm cạnh thanh chọn thiết bị dưới đáy màn hình (hình 3 vòng tròn nối nhau).',
    },
    quiz: [
      {
        question: 'Tại sao protocol dùng cho Delegate thường phải kế thừa : AnyObject?',
        options: [
          'Để tăng tốc độ biên dịch Swift',
          'Vì weak chỉ áp dụng được cho Reference Type (class), nên protocol phải giới hạn chỉ dành cho class',
          'Để tương thích với JSONEncoder',
        ],
        correctIndex: 1,
        explanation: 'struct và enum không có reference counting nên không thể gắn weak; : AnyObject ép chỉ class mới conform được.',
      },
      {
        question: 'Sự khác nhau giữa weak và unowned là gì?',
        options: [
          'weak là Optional và tự động chuyển thành nil khi object bị hủy; unowned là non-optional và gây crash nếu object đã bị hủy',
          'weak dùng cho struct, unowned dùng cho class',
          'unowned tự động ngăn object bị giải phóng',
        ],
        correctIndex: 0,
        explanation: 'weak an toàn hơn nhờ tự đặt về nil; unowned dùng khi chắc chắn đối tượng vẫn sống lâu hơn tham chiếu.',
      },
    ],
    sources: [
      {
        title: 'Automatic Reference Counting — The Swift Programming Language',
        url: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/automaticreferencecounting/',
        provider: 'Swift.org',
        kind: 'official',
        note: 'Đọc kỹ phần Strong Reference Cycles Between Class Instances và Resolving Strong Reference Cycles for Closures.',
      },
      {
        title: 'Weak self and unowned self explained in Swift',
        url: 'https://www.avanderlee.com/swift/weak-self/',
        provider: 'SwiftLee',
        kind: 'community',
        note: 'Ví dụ rất thực tế về khi nào cần [weak self] và khi nào không cần.',
      },
    ],
  },
  {
    id: 'version-control-ios',
    phaseId: 'fundamentals',
    title: 'Git & GitHub cho dự án iOS (Tránh xung đột Xcode)',
    englishTitle: 'Version Control (Git & GitHub for iOS)',
    roadmapNodes: ['Version Control', 'Git', 'GitHub'],
    track: 'core',
    level: 'beginner',
    estimatedMinutes: 15,
    summary:
      'Quản lý source code iOS bằng Git có những đặc thù riêng như file project.pbxproj, DerivedData, Pods, và khóa ký số (Certificates) không được phép đẩy lên repo công khai.',
    keyPoints: [
      'Luôn dùng `.gitignore` chuẩn Swift/Xcode để loại bỏ `DerivedData`, `xcuserdata`, `.DS_Store` và file bí mật (`.env`, `.p12`, `.mobileprovision`).',
      'File `.xcodeproj/project.pbxproj` rất dễ bị merge conflict khi 2 người cùng thêm file mới vào dự án.',
      'Giải pháp hiện đại trong team lớn: bật Xcode Synchronized Groups (Xcode 16+) hoặc tách code thành local Swift Packages / Tuist.',
      'Không bao giờ commit API Key, GoogleService-Info.plist chứa secret hoặc Signing Certificate lên GitHub.',
    ],
    flutterBridge: {
      equivalent: 'Git cho Flutter (pubspec.lock, .dart_tool, build/)',
      keyDifferences: [
        'Ở Flutter, bạn chủ yếu sửa file .dart trong lib/ nên ít khi bị conflict cấu trúc project. Ở Xcode, mỗi lần thêm file .swift mới đều ghi thêm UUID vào project.pbxproj.',
        'Thư mục DerivedData của Xcode tương đương với build/ + .dart_tool/ bên Flutter — tuyệt đối không commit.',
      ],
      gotchaFromFlutter:
        'Nhiều dev mới quên gitignore thư mục xcuserdata (chứa breakpoint và vị trí cửa sổ Xcode cá nhân), khiến mỗi lần mở Xcode là Git báo hàng chục file thay đổi.',
    },
    examples: [
      {
        title: 'File .gitignore tối thiểu chuẩn cho dự án iOS',
        context: 'Tránh rác repo và rò rỉ thông tin cá nhân/signing',
        language: 'bash',
        goodCode: `# Xcode user state & build artifacts
*.xcuserstate
xcuserdata/
DerivedData/
build/
*.ipa
*.dSYM.zip
*.dSYM

# Swift Package Manager & CocoaPods
.swiftpm/xcode/package.xcworkspace/xcuserdata/
# Tùy chọn team: bỏ qua Pods/ nếu dùng Podfile.lock
Pods/

# Secrets & Signing
*.p12
*.cer
*.mobileprovision
.DS_Store`,
        explanation: [
          'Bỏ qua `xcuserdata/` giúp team không bị xung đột trạng thái cửa sổ Xcode cá nhân.',
          'Không commit `*.p12`, `*.mobileprovision` trực tiếp vào repo code chính; dùng Fastlane Match trên repo riêng được mã hóa.',
        ],
      },
    ],
    pitfalls: [
      {
        title: 'Merge conflict làm hỏng file project.pbxproj khiến Xcode báo "cannot be parsed"',
        symptom: 'Sau khi merge branch của đồng đội, mở .xcodeproj lên Xcode báo lỗi không mở được project.',
        rootCause: 'Accept sai hoặc xóa nhầm dấu ngoặc nhọn/chấm phẩy trong khối PBXBuildFile / PBXGroup của project.pbxproj.',
        solution: 'Bật Xcode Synchronized Groups (từ Xcode 16+, đồng bộ theo thư mục thật trên đĩa thay vì liệt kê từng file trong pbxproj!) hoặc dùng Tuist/XcodeGen.',
        discussionNote: 'Xcode 16 giới thiệu Buildable Folders (Synchronized Groups) là bước tiến lớn được cộng đồng iOS hoan nghênh vì giảm triệt để conflict pbxproj.',
      },
    ],
    bugHunt: {
      prompt: 'Đồng đội của bạn push lên GitHub thư mục xcuserdata/ và file .p12 certificate phát hành app. Rủi ro lớn nhất là gì?',
      buggyCode: `git status:
  modified: MyApp.xcodeproj/project.xcworkspace/xcuserdata/devA.xcuserdatad/UserInterfaceState.xcuserstate
  new file: Certificates/distribution.p12`,
      options: [
        {
          id: 'a',
          label: 'Lộ chứng chỉ ký app (.p12) gây rủi ro bảo mật nghiêm trọng và liên tục gây conflict xcuserdata giữa các dev',
          isCorrect: true,
          explanation: 'Chính xác! File .p12 là private key ký app lên App Store — không được đẩy thô lên repo code; còn xcuserdata tạo rác commit liên tục.',
        },
        {
          id: 'b',
          label: 'Xcode sẽ từ chối chạy Simulator nếu có file .p12 trong thư mục',
          isCorrect: false,
          explanation: 'Sai. Simulator không bị ảnh hưởng bởi file .p12, vấn đề nằm ở bảo mật và nhiễu lịch sử Git.',
        },
        {
          id: 'c',
          label: 'Swift compiler sẽ biên dịch chậm gấp 10 lần',
          isCorrect: false,
          explanation: 'Sai. Compiler không đọc .p12 hay xcuserdata khi compile mã Swift.',
        },
      ],
    },
    xcodeLab: {
      title: 'Khởi tạo Repo iOS sạch với .gitignore & Xcode 16 Synchronized Folder',
      goal: 'Cấu hình Git chuẩn cho project iOS đầu tiên.',
      steps: [
        'Tạo repo trên GitHub hoặc chạy git init trong thư mục project iOS.',
        'Thêm file .gitignore theo mẫu GitHub Swift.gitignore.',
        'Thử tạo 1 file Swift mới, mở Xcode và kiểm tra git status để đảm bảo không có file xcuserdata bị tracked.',
      ],
      acceptanceCriteria: [
        'git status chỉ hiển thị file code .swift và cấu hình project cần thiết.',
      ],
      hint: 'Nếu lỡ commit xcuserdata trước đó, chạy git rm -r --cached *.xcuserdatad rồi commit lại.',
    },
    quiz: [
      {
        question: 'Tính năng nào từ Xcode 16 giúp giảm mạnh xung đột Git ở file project.pbxproj?',
        options: [
          'Buildable Folders (Synchronized Groups)',
          'Interface Builder Storyboard References',
          'Bitcode Compilation',
        ],
        correctIndex: 0,
        explanation: 'Synchronized Groups liên kết trực tiếp với thư mục trên ổ đĩa nên thêm/xóa file không sửa từng dòng trong pbxproj.',
      },
      {
        question: 'Thư mục nào chứa cache build tạm của Xcode và KHÔNG bao giờ nên commit lên Git?',
        options: ['Sources/', 'DerivedData/', 'Assets.xcassets/'],
        correctIndex: 1,
        explanation: 'DerivedData chứa dữ liệu build, index tạm, dung lượng rất lớn và tái tạo được hoàn toàn.',
      },
    ],
    sources: [
      {
        title: 'GitHub Official Swift .gitignore Template',
        url: 'https://github.com/github/gitignore/blob/main/Swift.gitignore',
        provider: 'GitHub',
        kind: 'repo',
        note: 'Mẫu .gitignore chính thức được cộng đồng Swift/iOS dùng làm chuẩn.',
      },
      {
        title: 'Xcode Documentation — Source Control Management',
        url: 'https://developer.apple.com/documentation/xcode',
        provider: 'Apple Developer',
        kind: 'official',
        note: 'Xem hướng dẫn tích hợp Git và quản lý project structure trong Xcode.',
      },
    ],
  },
];
