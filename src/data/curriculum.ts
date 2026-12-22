import type { GradeLevel, GradeMeta, TopicMeta } from '../types/math';

export const GRADES: GradeMeta[] = [
  {
    grade: 1,
    label: 'Lớp 1',
    age: '6 tuổi',
    worldName: 'Thảo Nguyên',
    tagline: 'Làm quen con số, cộng trừ nhẹ nhàng và nhận biết hình, giờ đúng',
    accentColor: 'var(--grade-1)',
    darkColor: 'var(--grade-1-dark)',
    softColor: 'var(--grade-1-soft)',
    inkColor: 'var(--grade-1-ink)',
  },
  {
    grade: 2,
    label: 'Lớp 2',
    age: '7 tuổi',
    worldName: 'Rừng Nắng',
    tagline: 'Thành thạo cộng trừ có nhớ đến 100, bảng nhân chia 2–5 và đo độ dài',
    accentColor: 'var(--grade-2)',
    darkColor: 'var(--grade-2-dark)',
    softColor: 'var(--grade-2-soft)',
    inkColor: 'var(--grade-2-ink)',
  },
  {
    grade: 3,
    label: 'Lớp 3',
    age: '8 tuổi',
    worldName: 'Đảo Biển',
    tagline: 'Chinh phục bảng nhân chia 6–9, chu vi diện tích và toán lời văn 2 bước',
    accentColor: 'var(--grade-3)',
    darkColor: 'var(--grade-3-dark)',
    softColor: 'var(--grade-3-soft)',
    inkColor: 'var(--grade-3-ink)',
  },
  {
    grade: 4,
    label: 'Lớp 4',
    age: '9 tuổi',
    worldName: 'Thung Lũng',
    tagline: 'Khám phá phân số, phép tính số lớn, trung bình cộng và đổi đơn vị',
    accentColor: 'var(--grade-4)',
    darkColor: 'var(--grade-4-dark)',
    softColor: 'var(--grade-4-soft)',
    inkColor: 'var(--grade-4-ink)',
  },
  {
    grade: 5,
    label: 'Lớp 5',
    age: '10 tuổi',
    worldName: 'Đỉnh Cao',
    tagline: 'Làm chủ số thập phân, tỉ số phần trăm, hình học và toán chuyển động đều',
    accentColor: 'var(--grade-5)',
    darkColor: 'var(--grade-5-dark)',
    softColor: 'var(--grade-5-soft)',
    inkColor: 'var(--grade-5-ink)',
  },
];

export const TOPICS: TopicMeta[] = [
  // ===== LỚP 1 =====
  {
    id: 'g1-counting',
    grade: 1,
    title: 'Đếm số & So sánh 0–20',
    shortDesc: 'Đếm đồ vật sinh động và chọn dấu <, =, > chính xác.',
    icon: 'count',
    difficultyLabel: 'Cơ bản',
    theoryTitle: 'Mẹo đếm nhanh và so sánh số',
    theoryPoints: [
      'Khi đếm đồ vật, bé đếm lần lượt theo từng hàng từ trái sang phải để không bỏ sót.',
      'Mỗi nhóm 5 hoặc 10 vật giúp bé nhận ra số lượng thật nhanh mà không cần đếm lại từng cái.',
      'Dấu miệng cá sấu (>, <) luôn há về phía số lớn hơn. Hai số giống hệt nhau dùng dấu =.',
    ],
    theoryExample: {
      problem: 'So sánh 7 và 5',
      steps: [
        'Trên dãy số 0, 1, 2, 3, 4, 5, 6, 7… số 7 đứng sau số 5 nên 7 lớn hơn 5.',
        'Miệng cá sấu há về phía số 7 → 7 > 5.',
      ],
    },
  },
  {
    id: 'g1-add-sub-10',
    grade: 1,
    title: 'Cộng trừ phạm vi 10',
    shortDesc: 'Tính nhẩm nhanh qua khung 10 ô trực quan.',
    icon: 'plus-minus',
    difficultyLabel: 'Cơ bản',
    theoryTitle: 'Gộp thêm và bớt đi trong phạm vi 10',
    theoryPoints: [
      'Phép cộng (+) là gộp thêm đồ vật vào. Bé đếm tiếp từ số lớn hơn.',
      'Phép trừ (-) là lấy bớt đi. Bé có thể gạch bớt ô trên khung 10 rồi đếm số ô còn lại.',
      'Hãy nhớ các cặp số cộng lại bằng 10: 1+9, 2+8, 3+7, 4+6, 5+5.',
    ],
    theoryExample: {
      problem: '6 + 3 = ?',
      steps: [
        'Bắt đầu từ số 6, đếm thêm 3 bước: 7, 8, 9.',
        'Vậy 6 + 3 = 9.',
      ],
    },
  },
  {
    id: 'g1-add-sub-20',
    grade: 1,
    title: 'Cộng trừ không nhớ đến 100',
    shortDesc: 'Tách chục và đơn vị để cộng trừ số có hai chữ số.',
    icon: 'blocks',
    difficultyLabel: 'Khám phá',
    theoryTitle: 'Cộng trừ hàng đơn vị trước, hàng chục sau',
    theoryPoints: [
      'Số có hai chữ số gồm thanh chục (10 đơn vị) và các ô đơn vị lẻ.',
      'Đặt tính thẳng cột: đơn vị thẳng đơn vị, chục thẳng chục.',
      'Thực hiện cộng hoặc trừ từ phải sang trái: đơn vị trước, chục sau.',
    ],
    theoryExample: {
      problem: '23 + 14 = ?',
      steps: [
        'Hàng đơn vị: 3 + 4 = 7.',
        'Hàng chục: 2 + 1 = 3.',
        'Ghép lại được 37.',
      ],
    },
  },
  {
    id: 'g1-shapes-clock',
    grade: 1,
    title: 'Hình học & Xem giờ đúng',
    shortDesc: 'Nhận biết hình vuông, tròn, tam giác và đọc đồng hồ.',
    icon: 'clock',
    difficultyLabel: 'Trực quan',
    theoryTitle: 'Bí quyết xem giờ đúng và nhận dạng hình',
    theoryPoints: [
      'Đồng hồ kim ngắn là kim giờ, kim dài là kim phút.',
      'Khi kim dài chỉ đúng số 12, kim ngắn chỉ số nào thì đó là bấy nhiêu giờ đúng.',
      'Tam giác có 3 cạnh; hình vuông có 4 cạnh bằng nhau; hình tròn không có góc nào.',
    ],
    theoryExample: {
      problem: 'Kim ngắn chỉ số 8, kim dài chỉ số 12',
      steps: [
        'Kim dài ở số 12 báo hiệu giờ đúng.',
        'Kim ngắn chỉ số 8 nên đồng hồ đang chỉ 8 giờ.',
      ],
    },
  },

  // ===== LỚP 2 =====
  {
    id: 'g2-add-sub-100',
    grade: 2,
    title: 'Cộng trừ có nhớ đến 100',
    shortDesc: 'Luyện đặt tính cộng có nhớ và trừ có mượn chuẩn xác.',
    icon: 'carry',
    difficultyLabel: 'Trọng tâm',
    theoryTitle: 'Quy tắc nhớ 1 và mượn 1',
    theoryPoints: [
      'Khi cộng hàng đơn vị từ 10 trở lên: viết chữ số đơn vị, nhớ 1 sang hàng chục.',
      'Khi trừ hàng đơn vị không đủ: mượn 1 chục (thêm 10 đơn vị) để trừ, rồi trừ trả 1 vào hàng chục.',
      'Sau khi tính xong, có thể thử lại bằng phép tính ngược để chắc chắn đúng!',
    ],
    theoryExample: {
      problem: '47 + 28 = ?',
      steps: [
        'Đơn vị: 7 + 8 = 15, viết 5 nhớ 1.',
        'Chục: 4 + 2 = 6, thêm 1 nhớ được 7.',
        'Kết quả là 75.',
      ],
    },
  },
  {
    id: 'g2-mul-2-5',
    grade: 2,
    title: 'Bảng nhân 2–5',
    shortDesc: 'Hiểu bản chất phép nhân qua các nhóm đồ vật đều nhau.',
    icon: 'multiply',
    difficultyLabel: 'Trọng tâm',
    theoryTitle: 'Phép nhân là phép cộng các số giống nhau',
    theoryPoints: [
      '3 × 4 nghĩa là lấy 3 nhóm, mỗi nhóm có 4 đồ vật: 4 + 4 + 4 = 12.',
      'Mỗi bước trong bảng nhân 2 tăng thêm 2; bảng nhân 5 luôn tận cùng là 0 hoặc 5.',
      'Đổi chỗ hai thừa số thì tích không đổi: 2 × 5 = 5 × 2 = 10.',
    ],
    theoryExample: {
      problem: '4 × 5 = ?',
      steps: [
        'Cộng 4 số 5 liên tiếp: 5 + 5 + 5 + 5 = 20.',
        'Vậy 4 × 5 = 20.',
      ],
    },
  },
  {
    id: 'g2-div-2-5',
    grade: 2,
    title: 'Bảng chia 2–5',
    shortDesc: 'Chia đều đồ vật thành các phần bằng nhau thật dễ hiểu.',
    icon: 'divide',
    difficultyLabel: 'Khám phá',
    theoryTitle: 'Liên hệ phép chia với bảng nhân',
    theoryPoints: [
      'Phép chia giúp tìm số vật trong mỗi nhóm khi chia đều.',
      'Để tính 20 ÷ 4, hãy tự hỏi: "4 nhân mấy thì bằng 20?"',
      'Vì 4 × 5 = 20 nên 20 ÷ 4 = 5.',
    ],
    theoryExample: {
      problem: '15 ÷ 3 = ?',
      steps: [
        'Nhẩm bảng nhân 3: 3 × 5 = 15.',
        'Vậy 15 ÷ 3 = 5.',
      ],
    },
  },
  {
    id: 'g2-clock-measure',
    grade: 2,
    title: 'Đồng hồ & Đo độ dài',
    shortDesc: 'Đọc giờ rưỡi, giờ 15 phút và đổi đơn vị cm, dm, m.',
    icon: 'ruler',
    difficultyLabel: 'Thực tế',
    theoryTitle: 'Đổi đơn vị độ dài và xem phút',
    theoryPoints: [
      '1 m = 10 dm = 100 cm và 1 dm = 10 cm.',
      'Kim dài chỉ số 3 là 15 phút; chỉ số 6 là 30 phút (giờ rưỡi).',
      'Khi đo bằng thước, đặt một đầu đồ vật đúng vạch số 0.',
    ],
    theoryExample: {
      problem: '2 dm 5 cm = ? cm',
      steps: [
        'Đổi 2 dm = 20 cm.',
        'Cộng thêm 5 cm: 20 + 5 = 25 cm.',
      ],
    },
  },

  // ===== LỚP 3 =====
  {
    id: 'g3-mul-div-table',
    grade: 3,
    title: 'Bảng nhân chia 6–9',
    shortDesc: 'Bứt tốc với bảng cửu chương khó nhất bằng mẹo nhớ nhanh.',
    icon: 'grid',
    difficultyLabel: 'Nền tảng',
    theoryTitle: 'Mẹo chinh phục bảng nhân 6, 7, 8, 9',
    theoryPoints: [
      'Nhớ ngược lại từ bảng nhỏ hơn: 7 × 4 = 4 × 7 = 28.',
      'Mẹo bảng nhân 9: tổng hai chữ số của kết quả luôn bằng 9 (9 × 4 = 36, 3 + 6 = 9).',
      'Tách số nếu quên: 8 × 7 = 8 × 5 + 8 × 2 = 40 + 16 = 56.',
    ],
    theoryExample: {
      problem: '63 ÷ 7 = ?',
      steps: [
        'Nhẩm bảng nhân 7: 7 × 9 = 63.',
        'Vậy 63 ÷ 7 = 9.',
      ],
    },
  },
  {
    id: 'g3-mental-1000',
    grade: 3,
    title: 'Tính đến 1 000 & Nhân 2 chữ số',
    shortDesc: 'Cộng trừ số có 3 chữ số và nhân số có 2 chữ số với số 1 chữ số.',
    icon: 'abacus',
    difficultyLabel: 'Trọng tâm',
    theoryTitle: 'Tách chục để nhân nhẩm nhanh',
    theoryPoints: [
      'Khi nhân số có 2 chữ số với 1 chữ số, nhân hàng đơn vị trước rồi nhân hàng chục.',
      'Ví dụ 24 × 3 = (20 × 3) + (4 × 3) = 60 + 12 = 72.',
      'Với phép cộng trừ đến 1 000, luôn tính thẳng hàng đơn vị → chục → trăm.',
    ],
    theoryExample: {
      problem: '34 × 2 = ?',
      steps: [
        'Nhân hàng đơn vị: 4 × 2 = 8.',
        'Nhân hàng chục: 30 × 2 = 60.',
        'Cộng lại: 60 + 8 = 68.',
      ],
    },
  },
  {
    id: 'g3-perimeter-area',
    grade: 3,
    title: 'Chu vi & Diện tích',
    shortDesc: 'Phân biệt rõ độ dài viền (chu vi) và phần mặt trong (diện tích).',
    icon: 'shapes',
    difficultyLabel: 'Trọng tâm',
    theoryTitle: 'Công thức hình chữ nhật & hình vuông',
    theoryPoints: [
      'Hình vuông cạnh a: Chu vi = a × 4; Diện tích = a × a.',
      'Hình chữ nhật dài a, rộng b: Chu vi = (a + b) × 2; Diện tích = a × b.',
      'Nhớ ghi đúng đơn vị: chu vi là cm/m, diện tích là cm²/m².',
    ],
    theoryExample: {
      problem: 'Hình chữ nhật dài 8 cm, rộng 5 cm. Tính diện tích.',
      steps: [
        'Áp dụng công thức diện tích = dài × rộng.',
        '8 × 5 = 40 cm².',
      ],
    },
  },
  {
    id: 'g3-word-problems',
    grade: 3,
    title: 'Toán lời văn 2 bước',
    shortDesc: 'Phân tích sơ đồ đoạn thẳng để giải bài toán nhiều hơn, gấp lên.',
    icon: 'book',
    difficultyLabel: 'Tư duy',
    theoryTitle: 'Quy trình 3 bước giải toán lời văn',
    theoryPoints: [
      'Bước 1: Đọc kỹ đề xem đã biết gì và cần tìm gì.',
      'Bước 2: Tìm đại lượng trung gian (bước tính thứ nhất) dựa trên sơ đồ đoạn thẳng.',
      'Bước 3: Thực hiện bước tính thứ hai để trả lời câu hỏi của bài toán.',
    ],
    theoryExample: {
      problem: 'Lan có 12 viên bi, Minh có nhiều hơn Lan 5 viên. Hỏi cả hai có bao nhiêu viên?',
      steps: [
        'Số bi của Minh: 12 + 5 = 17 (viên).',
        'Tổng số bi cả hai bạn: 12 + 17 = 29 (viên).',
      ],
    },
  },

  // ===== LỚP 4 =====
  {
    id: 'g4-big-ops',
    grade: 4,
    title: 'Số lớn & Biểu thức có ngoặc',
    shortDesc: 'Áp dụng đúng thứ tự thực hiện phép tính và tìm x.',
    icon: 'calc',
    difficultyLabel: 'Trọng tâm',
    theoryTitle: 'Thứ tự ưu tiên khi tính biểu thức',
    theoryPoints: [
      'Tính biểu thức trong dấu ngoặc ( ) trước tiên.',
      'Tiếp theo là phép nhân, chia (×, ÷) từ trái sang phải.',
      'Cuối cùng mới thực hiện phép cộng, trừ (+, -) từ trái sang phải.',
    ],
    theoryExample: {
      problem: '120 + (45 − 15) × 2 = ?',
      steps: [
        'Trong ngoặc trước: 45 − 15 = 30.',
        'Nhân trước cộng sau: 30 × 2 = 60.',
        'Cộng lại: 120 + 60 = 180.',
      ],
    },
  },
  {
    id: 'g4-fractions-intro',
    grade: 4,
    title: 'Phân số & So sánh',
    shortDesc: 'Nhận diện phân số bằng hình bánh, rút gọn và so sánh hai phân số.',
    icon: 'pie',
    difficultyLabel: 'Khám phá',
    theoryTitle: 'Hiểu đúng tử số và mẫu số',
    theoryPoints: [
      'Mẫu số (dưới) cho biết chia thành mấy phần bằng nhau; tử số (trên) là số phần đã tô màu.',
      'Cùng mẫu số: phân số nào có tử số lớn hơn thì lớn hơn.',
      'Rút gọn phân số bằng cách chia cả tử và mẫu cho cùng một số tự nhiên lớn hơn 1.',
    ],
    theoryExample: {
      problem: 'Rút gọn [[frac:6/8]]',
      steps: [
        'Cả 6 và 8 đều chia hết cho 2.',
        '6 ÷ 2 = 3 và 8 ÷ 2 = 4 → được [[frac:3/4]].',
      ],
    },
  },
  {
    id: 'g4-fractions-ops',
    grade: 4,
    title: 'Cộng, trừ phân số',
    shortDesc: 'Thực hiện phép cộng trừ phân số cùng mẫu và khác mẫu số.',
    icon: 'fraction-ops',
    difficultyLabel: 'Trọng tâm',
    theoryTitle: 'Quy tắc cộng trừ phân số',
    theoryPoints: [
      'Cùng mẫu số: cộng (hoặc trừ) hai tử số, giữ nguyên mẫu số.',
      'Khác mẫu số: quy đồng cho hai phân số có cùng mẫu số trước, rồi cộng (trừ) tử số.',
      'Nhớ rút gọn kết quả về phân số tối giản.',
    ],
    theoryExample: {
      problem: '[[frac:1/4]] + [[frac:1/2]] = ?',
      steps: [
        'Quy đồng: [[frac:1/2]] = [[frac:2/4]].',
        'Cộng tử số: [[frac:1/4]] + [[frac:2/4]] = [[frac:3/4]].',
      ],
    },
  },
  {
    id: 'g4-average-units',
    grade: 4,
    title: 'Trung bình cộng & Đổi đơn vị',
    shortDesc: 'Tính số trung bình cộng và đổi yến, tạ, tấn, phút, giây.',
    icon: 'balance',
    difficultyLabel: 'Ứng dụng',
    theoryTitle: 'Công thức trung bình cộng & đơn vị đo',
    theoryPoints: [
      'Trung bình cộng = Tổng các số ÷ Số các số hạng.',
      'Khối lượng: 1 yến = 10 kg; 1 tạ = 100 kg; 1 tấn = 1 000 kg.',
      'Thời gian: 1 giờ = 60 phút; 1 phút = 60 giây; 1 thế kỉ = 100 năm.',
    ],
    theoryExample: {
      problem: 'Tìm trung bình cộng của 10, 14 và 18',
      steps: [
        'Tổng 3 số: 10 + 14 + 18 = 42.',
        'Chia cho 3: 42 ÷ 3 = 14.',
      ],
    },
  },

  // ===== LỚP 5 =====
  {
    id: 'g5-decimals',
    grade: 5,
    title: 'Số thập phân',
    shortDesc: 'Cộng, trừ, nhân số thập phân và so sánh nhanh theo từng hàng.',
    icon: 'decimal',
    difficultyLabel: 'Trọng tâm',
    theoryTitle: 'Cẩn thận với dấu phẩy thập phân!',
    theoryPoints: [
      'Khi cộng hoặc trừ số thập phân, luôn đặt dấu phẩy thẳng cột với nhau.',
      'Khi nhân với 10, 100, 1 000: dịch dấu phẩy sang phải 1, 2, 3 chữ số.',
      'Thêm chữ số 0 vào tận cùng bên phải phần thập phân thì giá trị số không đổi (2,5 = 2,50).',
    ],
    theoryExample: {
      problem: '2,4 + 1,85 = ?',
      steps: [
        'Viết 2,4 thành 2,40 cho thẳng hàng.',
        'Cộng từng cột: 2,40 + 1,85 = 4,25.',
      ],
    },
  },
  {
    id: 'g5-percent',
    grade: 5,
    title: 'Tỉ số phần trăm',
    shortDesc: 'Nhìn lưới 100 ô để hiểu %, tính phần trăm của một số và giảm giá.',
    icon: 'percent',
    difficultyLabel: 'Thực tế',
    theoryTitle: 'Bí quyết tính tỉ số phần trăm cực dễ',
    theoryPoints: [
      '1% nghĩa là 1 phần trong 100 phần bằng nhau ([[frac:1/100]]).',
      'Tìm p% của số A: lấy A × p ÷ 100 (hoặc A ÷ 100 × p).',
      'Mẹo nhẩm: 50% là chia 2; 25% là chia 4; 10% là chia 10.',
    ],
    theoryExample: {
      problem: 'Tìm 25% của 80',
      steps: [
        '25% tương ứng với [[frac:1/4]].',
        '80 ÷ 4 = 20.',
      ],
    },
  },
  {
    id: 'g5-geometry-5',
    grade: 5,
    title: 'Tam giác, Hình thang, Hình tròn',
    shortDesc: 'Áp dụng công thức diện tích và chu vi các hình học lớp 5.',
    icon: 'compass',
    difficultyLabel: 'Nâng cao',
    theoryTitle: 'Bộ công thức hình học lớp 5 cần nhớ',
    theoryPoints: [
      'Tam giác: S = (đáy × chiều cao) ÷ 2.',
      'Hình thang: S = (đáy lớn + đáy bé) × chiều cao ÷ 2.',
      'Hình tròn bán kính r (lấy π = 3,14): Chu vi C = 2 × r × 3,14; Diện tích S = r × r × 3,14.',
    ],
    theoryExample: {
      problem: 'Tam giác đáy 10 cm, cao 6 cm. Tính diện tích.',
      steps: [
        'S = (10 × 6) ÷ 2 = 60 ÷ 2 = 30 cm².',
      ],
    },
  },
  {
    id: 'g5-motion',
    grade: 5,
    title: 'Toán chuyển động đều',
    shortDesc: 'Vận dụng tam giác công thức quãng đường – vận tốc – thời gian.',
    icon: 'speed',
    difficultyLabel: 'Thử thách',
    theoryTitle: 'Tam giác vàng s – v – t',
    theoryPoints: [
      'Quãng đường: s = v × t (ví dụ: km).',
      'Vận tốc: v = s ÷ t (ví dụ: km/giờ).',
      'Thời gian: t = s ÷ v (ví dụ: giờ).',
    ],
    theoryExample: {
      problem: 'Xe đạp đi vận tốc 12 km/giờ trong 2 giờ. Quãng đường là?',
      steps: [
        's = v × t = 12 × 2 = 24 km.',
      ],
    },
  },
];

export function getTopicsByGrade(grade: GradeLevel): TopicMeta[] {
  return TOPICS.filter((t) => t.grade === grade);
}

export function getTopicById(id: string): TopicMeta | undefined {
  return TOPICS.find((t) => t.id === id);
}

export function getGradeMeta(grade: GradeLevel): GradeMeta {
  return GRADES.find((g) => g.grade === grade) ?? GRADES[0];
}
