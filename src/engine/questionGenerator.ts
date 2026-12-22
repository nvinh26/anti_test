import type { CountingIcon, GradeLevel, Question } from '../types/math';
import {
  formatVNNumber,
  fracToken,
  lcm,
  makeDecimalOptions,
  makeFractionOptions,
  makeNumericOptions,
  pick,
  randInt,
  shuffle,
  simplifyFraction,
} from './mathUtils';

const NAMES = ['Minh', 'Lan', 'Mai', 'Nam', 'Bảo', 'Hà', 'Khánh', 'An'] as const;
const ICON_POOL: { icon: CountingIcon; label: string; color: string }[] = [
  { icon: 'apple', label: 'quả táo', color: '#E05A47' },
  { icon: 'star', label: 'ngôi sao', color: '#F5A623' },
  { icon: 'flower', label: 'bông hoa', color: '#E8739B' },
  { icon: 'duck', label: 'chú vịt', color: '#E9B93B' },
];

let seq = 0;
function uid(prefix: string): string {
  seq += 1;
  return `${prefix}-${Date.now().toString(36)}-${seq}`;
}

// ==================== LỚP 1 ====================
function genG1Counting(): Question {
  const variant = randInt(0, 2);
  if (variant === 0) {
    const item = pick(ICON_POOL);
    const count = randInt(2, 16);
    const correct = String(count);
    return {
      id: uid('g1c'),
      topicId: 'g1-counting',
      grade: 1,
      mode: 'choice',
      prompt: `Có tất cả bao nhiêu ${item.label}?`,
      visual: {
        kind: 'counting',
        groups: [{ icon: item.icon, count, color: item.color, label: item.label }],
      },
      options: makeNumericOptions(count, 1, 20),
      correctAnswer: correct,
      hint: 'Bé đếm từng hàng từ trái sang phải, mỗi hàng tối đa 5 đồ vật nhé.',
      explanation: `Đếm lần lượt từ trái sang phải ta được tất cả ${count} ${item.label}.`,
    };
  }
  if (variant === 1) {
    const a = randInt(1, 10);
    const b = randInt(1, 10);
    const sign = a < b ? '<' : a > b ? '>' : '=';
    const itemA = ICON_POOL[0];
    const itemB = ICON_POOL[1];
    return {
      id: uid('g1cmp'),
      topicId: 'g1-counting',
      grade: 1,
      mode: 'compare',
      prompt: `Chọn dấu thích hợp để so sánh: ${a}  ?  ${b}`,
      subPrompt: `Bên trái có ${a} ${itemA.label}, bên phải có ${b} ${itemB.label}`,
      visual: {
        kind: 'counting',
        groups: [
          { icon: itemA.icon, count: a, color: itemA.color, label: `${a}` },
          { icon: itemB.icon, count: b, color: itemB.color, label: `${b}` },
        ],
        showComparison: true,
      },
      options: ['<', '=', '>'],
      correctAnswer: sign,
      hint: 'Miệng cá sấu (< hoặc >) luôn mở về phía nhóm nhiều hơn.',
      explanation:
        sign === '='
          ? `Cả hai bên đều có ${a} đồ vật nên điền dấu =.`
          : `Vì ${Math.max(a, b)} lớn hơn ${Math.min(a, b)} nên ta điền ${a} ${sign} ${b}.`,
    };
  }
  const n = randInt(1, 19);
  const askNext = randInt(0, 1) === 0;
  const correct = askNext ? n + 1 : n - 1;
  return {
    id: uid('g1ord'),
    topicId: 'g1-counting',
    grade: 1,
    mode: 'input',
    prompt: askNext
      ? `Số liền sau của ${n} là số nào?`
      : `Số liền trước của ${n} là số nào?`,
    visual: { kind: 'none' },
    correctAnswer: String(correct),
    hint: askNext ? 'Số liền sau thì cộng thêm 1.' : 'Số liền trước thì bớt đi 1.',
    explanation: askNext
      ? `Số liền sau của ${n} là ${n} + 1 = ${correct}.`
      : `Số liền trước của ${n} là ${n} − 1 = ${correct}.`,
  };
}

function genG1AddSub10(): Question {
  const isAdd = randInt(0, 1) === 0;
  const useInput = randInt(0, 2) === 0;
  if (isAdd) {
    const a = randInt(1, 9);
    const b = randInt(1, 10 - a);
    const ans = a + b;
    return {
      id: uid('g1a10'),
      topicId: 'g1-add-sub-10',
      grade: 1,
      mode: useInput ? 'input' : 'choice',
      prompt: `${a} + ${b} = ?`,
      visual: { kind: 'ten-frame', total: 10, firstCount: a, operation: 'add', secondCount: b },
      options: useInput ? undefined : makeNumericOptions(ans, 0, 10),
      correctAnswer: String(ans),
      hint: `Có ${a} chấm xanh, bé đếm thêm ${b} chấm vàng trên khung 10 ô.`,
      explanation: `Gộp ${a} và ${b} ta được ${ans} (${a} + ${b} = ${ans}).`,
    };
  }
  const total = randInt(3, 10);
  const sub = randInt(1, total - 1);
  const ans = total - sub;
  return {
    id: uid('g1s10'),
    topicId: 'g1-add-sub-10',
    grade: 1,
    mode: useInput ? 'input' : 'choice',
    prompt: `${total} − ${sub} = ?`,
    visual: { kind: 'ten-frame', total: 10, firstCount: total, operation: 'sub', secondCount: sub },
    options: useInput ? undefined : makeNumericOptions(ans, 0, 10),
    correctAnswer: String(ans),
    hint: `Đếm số chấm xanh chưa bị gạch bớt trong khung 10 ô nhé.`,
    explanation: `Có ${total} chấm, bớt đi ${sub} chấm thì còn lại ${ans} chấm.`,
  };
}

function genG1AddSub20(): Question {
  const isAdd = randInt(0, 1) === 0;
  if (isAdd) {
    const a1 = randInt(1, 7);
    const a0 = randInt(1, 7);
    const b1 = randInt(1, 9 - a1);
    const b0 = randInt(1, 9 - a0);
    const a = a1 * 10 + a0;
    const b = b1 * 10 + b0;
    const ans = a + b;
    const useInput = randInt(0, 2) === 0;
    return {
      id: uid('g1a99'),
      topicId: 'g1-add-sub-20',
      grade: 1,
      mode: useInput ? 'input' : 'choice',
      prompt: `${a} + ${b} = ?`,
      visual: { kind: 'place-value', a, b, operator: '+' },
      options: useInput ? undefined : makeNumericOptions(ans, 10, 99, [1, -1, 10, -10, 2, -2]),
      correctAnswer: String(ans),
      hint: `Cộng đơn vị trước (${a0} + ${b0}), rồi cộng hàng chục (${a1} + ${b1}).`,
      explanation: `Đơn vị: ${a0} + ${b0} = ${a0 + b0}. Chục: ${a1} + ${b1} = ${a1 + b1}. Kết quả là ${ans}.`,
    };
  }
  const b1 = randInt(1, 5);
  const b0 = randInt(1, 5);
  const a1 = randInt(b1 + 1, 9);
  const a0 = randInt(b0, 9);
  const a = a1 * 10 + a0;
  const b = b1 * 10 + b0;
  const ans = a - b;
  return {
    id: uid('g1s99'),
    topicId: 'g1-add-sub-20',
    grade: 1,
    mode: 'choice',
    prompt: `${a} − ${b} = ?`,
    visual: { kind: 'place-value', a, b, operator: '-' },
    options: makeNumericOptions(ans, 1, 99, [1, -1, 10, -10, 2, -2]),
    correctAnswer: String(ans),
    hint: `Trừ hàng đơn vị trước (${a0} − ${b0}), sau đó trừ hàng chục (${a1} − ${b1}).`,
    explanation: `Đơn vị: ${a0} − ${b0} = ${a0 - b0}. Chục: ${a1} − ${b1} = ${a1 - b1}. Kết quả là ${ans}.`,
  };
}

function genG1ShapesClock(): Question {
  const isClock = randInt(0, 1) === 0;
  if (isClock) {
    const hour = randInt(1, 12);
    const options = makeNumericOptions(hour, 1, 12, [1, -1, 2, -2, 3, -3]).map((h) => `${h} giờ`);
    return {
      id: uid('g1clk'),
      topicId: 'g1-shapes-clock',
      grade: 1,
      mode: 'choice',
      prompt: 'Đồng hồ đang chỉ mấy giờ đúng?',
      visual: { kind: 'clock', hours: hour, minutes: 0 },
      options,
      correctAnswer: `${hour} giờ`,
      hint: 'Kim dài chỉ số 12 là giờ đúng. Hãy nhìn kim ngắn đang chỉ số nào nhé!',
      explanation: `Kim dài chỉ số 12, kim ngắn chỉ số ${hour} nên đồng hồ chỉ ${hour} giờ.`,
    };
  }
  const shapes: { key: 'square' | 'rectangle' | 'triangle' | 'circle'; label: string; desc: string }[] = [
    { key: 'square', label: 'Hình vuông', desc: 'có 4 cạnh bằng nhau' },
    { key: 'rectangle', label: 'Hình chữ nhật', desc: 'có 2 cạnh dài và 2 cạnh ngắn bằng nhau' },
    { key: 'triangle', label: 'Hình tam giác', desc: 'có 3 cạnh và 3 góc' },
    { key: 'circle', label: 'Hình tròn', desc: 'tròn đều, không có cạnh hay góc nào' },
  ];
  const chosen = pick(shapes);
  return {
    id: uid('g1shp'),
    topicId: 'g1-shapes-clock',
    grade: 1,
    mode: 'choice',
    prompt: 'Đây là hình gì?',
    visual: { kind: 'shape-id', shape: chosen.key },
    options: shuffle(shapes.map((s) => s.label)),
    correctAnswer: chosen.label,
    hint: `Quan sát kỹ số cạnh và góc của hình: ${chosen.desc}.`,
    explanation: `Hình này ${chosen.desc} nên gọi là ${chosen.label}.`,
  };
}

// ==================== LỚP 2 ====================
function genG2AddSub100(): Question {
  const isAdd = randInt(0, 1) === 0;
  const useInput = randInt(0, 2) === 0;
  if (isAdd) {
    const a0 = randInt(4, 9);
    const b0 = randInt(10 - a0, 9);
    const a1 = randInt(1, 6);
    const b1 = randInt(1, 8 - a1);
    const a = a1 * 10 + a0;
    const b = b1 * 10 + b0;
    const ans = a + b;
    return {
      id: uid('g2a100'),
      topicId: 'g2-add-sub-100',
      grade: 2,
      mode: useInput ? 'input' : 'choice',
      prompt: `Tính: ${a} + ${b}`,
      visual: { kind: 'column-math', a, b, operator: '+' },
      options: useInput ? undefined : makeNumericOptions(ans, 10, 100, [10, -10, 1, -1, 9, -9]),
      correctAnswer: String(ans),
      hint: `${a0} + ${b0} = ${a0 + b0}, viết ${a0 + b0 - 10} và đừng quên nhớ 1 sang hàng chục!`,
      explanation: `Đơn vị: ${a0} + ${b0} = ${a0 + b0} (viết ${a0 + b0 - 10} nhớ 1). Chục: ${a1} + ${b1} + 1 = ${a1 + b1 + 1}. Kết quả: ${ans}.`,
    };
  }
  const a0 = randInt(0, 6);
  const b0 = randInt(a0 + 1, 9);
  const b1 = randInt(1, 5);
  const a1 = randInt(b1 + 2, 9);
  const a = a1 * 10 + a0;
  const b = b1 * 10 + b0;
  const ans = a - b;
  return {
    id: uid('g2s100'),
    topicId: 'g2-add-sub-100',
    grade: 2,
    mode: useInput ? 'input' : 'choice',
    prompt: `Tính: ${a} − ${b}`,
    visual: { kind: 'column-math', a, b, operator: '-' },
    options: useInput ? undefined : makeNumericOptions(ans, 1, 99, [10, -10, 1, -1, 2, -2]),
    correctAnswer: String(ans),
    hint: `Vì ${a0} < ${b0}, mượn 1 chục thành ${a0 + 10} rồi trừ ${b0}. Nhớ trả 1 vào hàng chục!`,
    explanation: `Đơn vị: ${a0 + 10} − ${b0} = ${a0 + 10 - b0} (nhớ 1). Chục: ${a1} − ${b1} − 1 = ${a1 - b1 - 1}. Kết quả: ${ans}.`,
  };
}

function genG2Mul25(): Question {
  const groups = randInt(2, 5);
  const perGroup = randInt(2, 9);
  const ans = groups * perGroup;
  const icon = pick<CountingIcon>(['star', 'apple', 'candy']);
  const useInput = randInt(0, 2) === 0;
  return {
    id: uid('g2mul'),
    topicId: 'g2-mul-2-5',
    grade: 2,
    mode: useInput ? 'input' : 'choice',
    prompt: `${groups} × ${perGroup} = ?`,
    subPrompt: `Có ${groups} nhóm, mỗi nhóm có ${perGroup} đồ vật`,
    visual: { kind: 'equal-groups', groups, perGroup, mode: 'mul', icon },
    options: useInput ? undefined : makeNumericOptions(ans, 2, 50, [groups, -groups, perGroup, -perGroup, 1, -1]),
    correctAnswer: String(ans),
    hint: `Cộng ${groups} lần số ${perGroup}: ${Array(groups).fill(perGroup).join(' + ')}.`,
    explanation: `${Array(groups).fill(perGroup).join(' + ')} = ${ans}, vậy ${groups} × ${perGroup} = ${ans}.`,
  };
}

function genG2Div25(): Question {
  const divisor = randInt(2, 5);
  const quotient = randInt(2, 9);
  const dividend = divisor * quotient;
  const useInput = randInt(0, 2) === 0;
  return {
    id: uid('g2div'),
    topicId: 'g2-div-2-5',
    grade: 2,
    mode: useInput ? 'input' : 'choice',
    prompt: `${dividend} ÷ ${divisor} = ?`,
    subPrompt: `Chia đều ${dividend} đồ vật thành ${divisor} nhóm bằng nhau`,
    visual: { kind: 'equal-groups', groups: divisor, perGroup: quotient, mode: 'div', icon: pick(['apple', 'star', 'candy']) },
    options: useInput ? undefined : makeNumericOptions(quotient, 1, 10, [1, -1, 2, -2, 3]),
    correctAnswer: String(quotient),
    hint: `Nhẩm bảng nhân ${divisor}: ${divisor} nhân với mấy thì bằng ${dividend}?`,
    explanation: `Vì ${divisor} × ${quotient} = ${dividend} nên ${dividend} ÷ ${divisor} = ${quotient}.`,
  };
}

function genG2ClockMeasure(): Question {
  const kind = randInt(0, 2);
  if (kind === 0) {
    const hour = randInt(1, 12);
    const minute = pick([15, 30, 0]);
    const correct = minute === 0 ? `${hour} giờ` : `${hour} giờ ${minute} phút`;
    const distractorSet = new Set<string>([correct]);
    const candidates = [
      `${hour} giờ ${minute === 30 ? '15 phút' : '30 phút'}`,
      `${hour === 12 ? 1 : hour + 1} giờ ${minute === 0 ? '' : `${minute} phút`}`.trim(),
      `${hour === 1 ? 12 : hour - 1} giờ ${minute === 0 ? '' : `${minute} phút`}`.trim(),
      `${hour} giờ 45 phút`,
    ];
    for (const c of candidates) {
      if (distractorSet.size < 4) distractorSet.add(c);
    }
    return {
      id: uid('g2clk'),
      topicId: 'g2-clock-measure',
      grade: 2,
      mode: 'choice',
      prompt: 'Đồng hồ đang chỉ mấy giờ?',
      visual: { kind: 'clock', hours: hour, minutes: minute },
      options: shuffle(Array.from(distractorSet)),
      correctAnswer: correct,
      hint: 'Kim dài chỉ số 3 là 15 phút, số 6 là 30 phút, số 12 là giờ đúng.',
      explanation: `Kim ngắn qua số ${hour}, kim dài chỉ ${minute === 0 ? 'số 12' : minute === 15 ? 'số 3 (15 phút)' : 'số 6 (30 phút)'} → ${correct}.`,
    };
  }
  if (kind === 1) {
    const len = randInt(3, 11);
    return {
      id: uid('g2rul'),
      topicId: 'g2-clock-measure',
      grade: 2,
      mode: 'input',
      prompt: 'Chiếc bút chì dài bao nhiêu cm?',
      visual: { kind: 'ruler', lengthCm: len, label: 'Bút chì' },
      correctAnswer: String(len),
      unitLabel: 'cm',
      hint: 'Đầu bên trái bút chì đặt đúng vạch 0. Nhìn đầu bên phải chỉ vào vạch số mấy nhé.',
      explanation: `Đầu bút chì chạm đúng vạch số ${len} trên thước cm nên bút chì dài ${len} cm.`,
    };
  }
  const dm = randInt(1, 6);
  const cm = randInt(1, 9);
  const total = dm * 10 + cm;
  return {
    id: uid('g2len'),
    topicId: 'g2-clock-measure',
    grade: 2,
    mode: 'choice',
    prompt: `${dm} dm ${cm} cm = ? cm`,
    visual: { kind: 'none' },
    options: makeNumericOptions(total, 10, 99, [10, -10, 1, -1, 5, -5]),
    correctAnswer: String(total),
    unitLabel: 'cm',
    hint: 'Nhớ rằng 1 dm = 10 cm.',
    explanation: `Đổi ${dm} dm = ${dm * 10} cm. Cộng thêm ${cm} cm được ${total} cm.`,
  };
}

// ==================== LỚP 3 ====================
function genG3MulDivTable(): Question {
  const isMul = randInt(0, 1) === 0;
  const a = randInt(6, 9);
  const b = randInt(2, 9);
  const prod = a * b;
  const useInput = randInt(0, 2) === 0;
  if (isMul) {
    return {
      id: uid('g3mul'),
      topicId: 'g3-mul-div-table',
      grade: 3,
      mode: useInput ? 'input' : 'choice',
      prompt: `${a} × ${b} = ?`,
      visual: { kind: 'none' },
      options: useInput ? undefined : makeNumericOptions(prod, 10, 90, [a, -a, b, -b, 1, -1]),
      correctAnswer: String(prod),
      hint: `Nếu khó nhớ, tách ${b} = 5 + (${b - 5}) hoặc đổi chỗ thành ${b} × ${a}.`,
      explanation: `Theo bảng nhân ${a}: ${a} × ${b} = ${prod}.`,
    };
  }
  return {
    id: uid('g3div'),
    topicId: 'g3-mul-div-table',
    grade: 3,
    mode: useInput ? 'input' : 'choice',
    prompt: `${prod} ÷ ${a} = ?`,
    visual: { kind: 'none' },
    options: useInput ? undefined : makeNumericOptions(b, 1, 10, [1, -1, 2, -2, 3]),
    correctAnswer: String(b),
    hint: `Hỏi ngược lại: ${a} nhân với mấy thì bằng ${prod}?`,
    explanation: `Vì ${a} × ${b} = ${prod} nên ${prod} ÷ ${a} = ${b}.`,
  };
}

function genG3Mental1000(): Question {
  const kind = randInt(0, 2);
  if (kind === 0) {
    const a = randInt(12, 49);
    const b = randInt(2, 6);
    const ans = a * b;
    return {
      id: uid('g3m2'),
      topicId: 'g3-mental-1000',
      grade: 3,
      mode: 'choice',
      prompt: `Tính: ${a} × ${b}`,
      visual: { kind: 'column-math', a, b, operator: '×' },
      options: makeNumericOptions(ans, 20, 400, [10, -10, b, -b, a, -a]),
      correctAnswer: String(ans),
      hint: `Tách ${a} = ${Math.floor(a / 10) * 10} + ${a % 10}, rồi nhân từng phần với ${b}.`,
      explanation: `${Math.floor(a / 10) * 10} × ${b} = ${Math.floor(a / 10) * 10 * b}; ${a % 10} × ${b} = ${(a % 10) * b}. Cộng lại được ${ans}.`,
    };
  }
  if (kind === 1) {
    const a = randInt(120, 580);
    const b = randInt(110, 999 - a);
    const ans = a + b;
    return {
      id: uid('g3a1k'),
      topicId: 'g3-mental-1000',
      grade: 3,
      mode: 'input',
      prompt: `Tính: ${a} + ${b}`,
      visual: { kind: 'column-math', a, b, operator: '+' },
      correctAnswer: String(ans),
      hint: 'Cộng lần lượt hàng đơn vị → hàng chục → hàng trăm.',
      explanation: `Đặt tính thẳng cột: ${a} + ${b} = ${ans}.`,
    };
  }
  const b = randInt(120, 390);
  const a = randInt(b + 105, 960);
  const ans = a - b;
  return {
    id: uid('g3s1k'),
    topicId: 'g3-mental-1000',
    grade: 3,
    mode: 'choice',
    prompt: `Tính: ${a} − ${b}`,
    visual: { kind: 'column-math', a, b, operator: '-' },
    options: makeNumericOptions(ans, 10, 900, [10, -10, 100, -100, 1, -1]),
    correctAnswer: String(ans),
    hint: 'Trừ lần lượt từ phải sang trái: đơn vị, chục, trăm.',
    explanation: `Thực hiện phép trừ thẳng cột: ${a} − ${b} = ${ans}.`,
  };
}

function genG3PerimeterArea(): Question {
  const isSquare = randInt(0, 1) === 0;
  const isArea = randInt(0, 1) === 0;
  if (isSquare) {
    const side = randInt(3, 10);
    const ans = isArea ? side * side : side * 4;
    return {
      id: uid('g3sq'),
      topicId: 'g3-perimeter-area',
      grade: 3,
      mode: 'input',
      prompt: isArea
        ? `Tính diện tích hình vuông có cạnh ${side} cm.`
        : `Tính chu vi hình vuông có cạnh ${side} cm.`,
      visual: {
        kind: 'geometry',
        shape: 'square',
        dims: { side: `${side} cm` },
        showGrid: isArea && side <= 7 ? { cols: side, rows: side } : undefined,
      },
      correctAnswer: String(ans),
      unitLabel: isArea ? 'cm²' : 'cm',
      hint: isArea ? 'Diện tích hình vuông = cạnh × cạnh.' : 'Chu vi hình vuông = cạnh × 4.',
      explanation: isArea
        ? `Diện tích = ${side} × ${side} = ${ans} cm².`
        : `Chu vi = ${side} × 4 = ${ans} cm.`,
    };
  }
  const w = randInt(3, 7);
  const l = randInt(w + 1, 12);
  const ans = isArea ? l * w : (l + w) * 2;
  return {
    id: uid('g3rc'),
    topicId: 'g3-perimeter-area',
    grade: 3,
    mode: 'choice',
    prompt: isArea
      ? `Hình chữ nhật dài ${l} cm, rộng ${w} cm có diện tích bằng bao nhiêu?`
      : `Hình chữ nhật dài ${l} cm, rộng ${w} cm có chu vi bằng bao nhiêu?`,
    visual: {
      kind: 'geometry',
      shape: 'rectangle',
      dims: { width: `${l} cm`, height: `${w} cm` },
      showGrid: isArea && l <= 8 && w <= 6 ? { cols: l, rows: w } : undefined,
    },
    options: makeNumericOptions(ans, 6, 120, [2, -2, 4, -4, l, w]),
    correctAnswer: String(ans),
    unitLabel: isArea ? 'cm²' : 'cm',
    hint: isArea
      ? 'Diện tích = chiều dài × chiều rộng.'
      : 'Chu vi = (chiều dài + chiều rộng) × 2.',
    explanation: isArea
      ? `Diện tích = ${l} × ${w} = ${ans} cm².`
      : `Chu vi = (${l} + ${w}) × 2 = ${l + w} × 2 = ${ans} cm.`,
  };
}

function genG3WordProblems(): Question {
  const n1 = pick(NAMES);
  let n2 = pick(NAMES);
  while (n2 === n1) n2 = pick(NAMES);

  const kind = randInt(0, 1);
  if (kind === 0) {
    const a = randInt(8, 22);
    const diff = randInt(3, 9);
    const b = a + diff;
    const total = a + b;
    return {
      id: uid('g3wp1'),
      topicId: 'g3-word-problems',
      grade: 3,
      mode: 'choice',
      prompt: `${n1} có ${a} viên bi. ${n2} có nhiều hơn ${n1} là ${diff} viên bi. Hỏi cả hai bạn có tất cả bao nhiêu viên bi?`,
      visual: {
        kind: 'bar-model',
        bars: [
          { label: n1, segments: 2, valueLabel: `${a} bi`, color: '#3988C9' },
          { label: n2, segments: 3, valueLabel: `hơn ${diff} bi`, color: '#E8A123' },
        ],
      },
      options: makeNumericOptions(total, 15, 100, [diff, -diff, a, 2, -2]),
      correctAnswer: String(total),
      unitLabel: 'viên bi',
      hint: `Bước 1 tìm số bi của ${n2} (${a} + ${diff}), rồi bước 2 cộng với số bi của ${n1}.`,
      explanation: `Số bi của ${n2}: ${a} + ${diff} = ${b} (viên). Cả hai bạn có: ${a} + ${b} = ${total} (viên bi).`,
    };
  }
  const a = randInt(5, 12);
  const mult = randInt(2, 4);
  const b = a * mult;
  const total = a + b;
  return {
    id: uid('g3wp2'),
    topicId: 'g3-word-problems',
    grade: 3,
    mode: 'input',
    prompt: `${n1} gấp được ${a} ngôi sao giấy. ${n2} gấp được gấp ${mult} lần số sao của ${n1}. Hỏi cả hai bạn gấp được bao nhiêu ngôi sao?`,
    visual: {
      kind: 'bar-model',
      bars: [
        { label: n1, segments: 1, valueLabel: `${a} sao`, color: '#2D965B' },
        { label: n2, segments: mult, valueLabel: `gấp ${mult} lần`, color: '#E05A47' },
      ],
    },
    correctAnswer: String(total),
    unitLabel: 'ngôi sao',
    hint: `Bước 1 tìm số sao của ${n2} (${a} × ${mult}), bước 2 cộng với ${a}.`,
    explanation: `Số sao của ${n2}: ${a} × ${mult} = ${b}. Cả hai bạn: ${a} + ${b} = ${total} ngôi sao.`,
  };
}

// ==================== LỚP 4 ====================
function genG4BigOps(): Question {
  const kind = randInt(0, 2);
  if (kind === 0) {
    const a = randInt(12, 40) * 10;
    const b = randInt(15, 45);
    const c = randInt(5, b - 4);
    const m = randInt(2, 5);
    const ans = a + (b - c) * m;
    return {
      id: uid('g4exp'),
      topicId: 'g4-big-ops',
      grade: 4,
      mode: 'choice',
      prompt: `Tính giá trị biểu thức: ${a} + (${b} − ${c}) × ${m}`,
      visual: { kind: 'none' },
      options: makeNumericOptions(ans, 50, 900, [10, -10, m, -m, b - c]),
      correctAnswer: String(ans),
      hint: 'Tính trong ngoặc trước, nhân tiếp theo, cuối cùng mới cộng.',
      explanation: `${b} − ${c} = ${b - c} → ${b - c} × ${m} = ${(b - c) * m} → ${a} + ${(b - c) * m} = ${ans}.`,
    };
  }
  if (kind === 1) {
    const x = randInt(12, 45);
    const k = randInt(3, 8);
    const prod = x * k;
    return {
      id: uid('g4x'),
      topicId: 'g4-big-ops',
      grade: 4,
      mode: 'input',
      prompt: `Tìm x, biết: x × ${k} = ${prod}`,
      visual: { kind: 'none' },
      correctAnswer: String(x),
      hint: `Muốn tìm thừa số chưa biết, lấy tích (${prod}) chia cho thừa số đã biết (${k}).`,
      explanation: `x = ${prod} ÷ ${k} = ${x}.`,
    };
  }
  const a = randInt(120, 480) * 10;
  const b = randInt(100, 350) * 10;
  const ans = a + b;
  return {
    id: uid('g4big'),
    topicId: 'g4-big-ops',
    grade: 4,
    mode: 'choice',
    prompt: `Tính nhẩm: ${formatVNNumber(a, 0)} + ${formatVNNumber(b, 0)}`,
    visual: { kind: 'none' },
    options: makeNumericOptions(ans, 1000, 20000, [100, -100, 1000, -1000, 10, -10]),
    correctAnswer: formatVNNumber(ans, 0),
    hint: 'Cộng phần trăm và phần nghìn trước, giữ nguyên chữ số 0 ở tận cùng.',
    explanation: `${formatVNNumber(a, 0)} + ${formatVNNumber(b, 0)} = ${formatVNNumber(ans, 0)}.`,
  };
}

function genG4FractionsIntro(): Question {
  const kind = randInt(0, 2);
  if (kind === 0) {
    const den = pick([3, 4, 5, 6, 8]);
    const num = randInt(1, den - 1);
    const tok = fracToken(num, den);
    return {
      id: uid('g4fi'),
      topicId: 'g4-fractions-intro',
      grade: 4,
      mode: 'choice',
      prompt: 'Phần tô màu biểu thị phân số nào?',
      visual: {
        kind: 'fraction',
        items: [{ numerator: num, denominator: den, style: randInt(0, 1) === 0 ? 'pie' : 'bar' }],
      },
      options: makeFractionOptions(num, den),
      correctAnswer: tok,
      hint: 'Đếm số phần tô màu (tử số) chia cho tổng số phần bằng nhau (mẫu số).',
      explanation: `Hình chia làm ${den} phần bằng nhau và tô màu ${num} phần → ${tok}.`,
    };
  }
  if (kind === 1) {
    const den = pick([4, 5, 6, 8]);
    const a = randInt(1, den - 1);
    const b = randInt(1, den - 1);
    const sign = a < b ? '<' : a > b ? '>' : '=';
    return {
      id: uid('g4fcmp'),
      topicId: 'g4-fractions-intro',
      grade: 4,
      mode: 'compare',
      prompt: `So sánh hai phân số: ${fracToken(a, den)}  ?  ${fracToken(b, den)}`,
      visual: {
        kind: 'fraction',
        items: [
          { numerator: a, denominator: den, label: `${a}/${den}`, style: 'bar' },
          { numerator: b, denominator: den, label: `${b}/${den}`, style: 'bar' },
        ],
      },
      options: ['<', '=', '>'],
      correctAnswer: sign,
      hint: 'Hai phân số có cùng mẫu số: phân số nào có tử số lớn hơn thì lớn hơn.',
      explanation: `Cùng mẫu số ${den}, so sánh tử số ${a} và ${b} nên điền dấu ${sign}.`,
    };
  }
  const basePairs: [number, number][] = [
    [1, 2],
    [1, 3],
    [2, 3],
    [1, 4],
    [3, 4],
    [2, 5],
    [3, 5],
  ];
  const [sn, sd] = pick(basePairs);
  const mult = randInt(2, 4);
  const rawN = sn * mult;
  const rawD = sd * mult;
  const tok = fracToken(sn, sd);
  return {
    id: uid('g4fsim'),
    topicId: 'g4-fractions-intro',
    grade: 4,
    mode: 'choice',
    prompt: `Rút gọn phân số ${fracToken(rawN, rawD)} về tối giản:`,
    visual: { kind: 'fraction', items: [{ numerator: rawN, denominator: rawD, style: 'bar' }] },
    options: makeFractionOptions(sn, sd),
    correctAnswer: tok,
    hint: `Cả tử số (${rawN}) và mẫu số (${rawD}) đều chia hết cho ${mult}.`,
    explanation: `Chia cả tử và mẫu cho ${mult}: ${rawN} ÷ ${mult} = ${sn}, ${rawD} ÷ ${mult} = ${sd} → ${tok}.`,
  };
}

function genG4FractionsOps(): Question {
  const sameDen = randInt(0, 1) === 0;
  if (sameDen) {
    const den = pick([4, 5, 6, 7, 8, 9]);
    const isAdd = randInt(0, 1) === 0;
    if (isAdd) {
      const a = randInt(1, den - 2);
      const b = randInt(1, den - a);
      const [sn, sd] = simplifyFraction(a + b, den);
      const ans = fracToken(sn, sd);
      return {
        id: uid('g4fa'),
        topicId: 'g4-fractions-ops',
        grade: 4,
        mode: 'choice',
        prompt: `Tính (rút gọn nếu được): ${fracToken(a, den)} + ${fracToken(b, den)} = ?`,
        visual: {
          kind: 'fraction',
          items: [
            { numerator: a, denominator: den, label: `${a}/${den}`, style: 'bar' },
            { numerator: b, denominator: den, label: `${b}/${den}`, style: 'bar' },
          ],
        },
        options: makeFractionOptions(sn, sd),
        correctAnswer: ans,
        hint: 'Cùng mẫu số: cộng hai tử số và giữ nguyên mẫu số.',
        explanation: `${a} + ${b} = ${a + b}, giữ mẫu ${den} được ${fracToken(a + b, den)}${sd !== den ? ` = ${ans}` : ''}.`,
      };
    }
    const b = randInt(1, den - 2);
    const a = randInt(b + 1, den);
    const [sn, sd] = simplifyFraction(a - b, den);
    const ans = fracToken(sn, sd);
    return {
      id: uid('g4fs'),
      topicId: 'g4-fractions-ops',
      grade: 4,
      mode: 'choice',
      prompt: `Tính (rút gọn nếu được): ${fracToken(a, den)} − ${fracToken(b, den)} = ?`,
      visual: { kind: 'fraction', items: [{ numerator: a, denominator: den, label: `${a}/${den}`, style: 'bar' }] },
      options: makeFractionOptions(sn, sd),
      correctAnswer: ans,
      hint: 'Cùng mẫu số: trừ hai tử số và giữ nguyên mẫu số.',
      explanation: `${a} − ${b} = ${a - b}, giữ mẫu ${den} được ${fracToken(a - b, den)}${sd !== den ? ` = ${ans}` : ''}.`,
    };
  }
  const pairs: [number, number][] = [
    [2, 4],
    [2, 6],
    [3, 6],
    [2, 8],
    [4, 8],
    [5, 10],
  ];
  const [d1, d2] = pick(pairs);
  const common = lcm(d1, d2);
  const n1 = randInt(1, d1 - 1);
  const n2 = 1;
  const sumN = n1 * (common / d1) + n2 * (common / d2);
  const [sn, sd] = simplifyFraction(sumN, common);
  const ans = fracToken(sn, sd);
  return {
    id: uid('g4fd'),
    topicId: 'g4-fractions-ops',
    grade: 4,
    mode: 'choice',
    prompt: `Quy đồng rồi tính: ${fracToken(n1, d1)} + ${fracToken(n2, d2)} = ?`,
    visual: { kind: 'none' },
    options: makeFractionOptions(sn, sd),
    correctAnswer: ans,
    hint: `Quy đồng về mẫu số chung là ${common}.`,
    explanation: `${fracToken(n1, d1)} = ${fracToken(n1 * (common / d1), common)}. Cộng với ${fracToken(n2, d2)} được ${fracToken(sumN, common)}${sd !== common ? ` = ${ans}` : ''}.`,
  };
}

function genG4AverageUnits(): Question {
  const isAvg = randInt(0, 1) === 0;
  if (isAvg) {
    const count = pick([3, 4]);
    const avg = randInt(10, 28);
    const nums: number[] = [];
    let running = 0;
    for (let i = 0; i < count - 1; i += 1) {
      const val = avg + randInt(-6, 6);
      nums.push(val);
      running += val;
    }
    const last = avg * count - running;
    if (last <= 0) return genG4AverageUnits();
    nums.push(last);
    const sum = nums.reduce((acc, v) => acc + v, 0);
    return {
      id: uid('g4avg'),
      topicId: 'g4-average-units',
      grade: 4,
      mode: 'input',
      prompt: `Tìm số trung bình cộng của các số: ${nums.join(', ')}`,
      visual: { kind: 'none' },
      correctAnswer: String(avg),
      hint: `Cộng cả ${count} số lại rồi chia cho ${count}.`,
      explanation: `Tổng = ${nums.join(' + ')} = ${sum}. Trung bình cộng = ${sum} ÷ ${count} = ${avg}.`,
    };
  }
  const convs = [
    () => {
      const v = randInt(2, 9);
      return { p: `${v} tấn = ? kg`, a: v * 1000, u: 'kg', h: '1 tấn = 1 000 kg.', e: `${v} × 1 000 = ${formatVNNumber(v * 1000, 0)} kg.` };
    },
    () => {
      const v = randInt(2, 12);
      return { p: `${v} tạ = ? kg`, a: v * 100, u: 'kg', h: '1 tạ = 100 kg.', e: `${v} × 100 = ${formatVNNumber(v * 100, 0)} kg.` };
    },
    () => {
      const v = randInt(2, 8);
      return { p: `${v} yến = ? kg`, a: v * 10, u: 'kg', h: '1 yến = 10 kg.', e: `${v} × 10 = ${v * 10} kg.` };
    },
    () => {
      const v = randInt(2, 5);
      return { p: `${v} giờ = ? phút`, a: v * 60, u: 'phút', h: '1 giờ = 60 phút.', e: `${v} × 60 = ${v * 60} phút.` };
    },
  ];
  const c = pick(convs)();
  return {
    id: uid('g4unit'),
    topicId: 'g4-average-units',
    grade: 4,
    mode: 'choice',
    prompt: c.p,
    visual: { kind: 'none' },
    options: makeNumericOptions(c.a, 10, 20000, [10, -10, 100, -100, 60, 1000]),
    correctAnswer: formatVNNumber(c.a, 0),
    unitLabel: c.u,
    hint: c.h,
    explanation: c.e,
  };
}

// ==================== LỚP 5 ====================
function genG5Decimals(): Question {
  const kind = randInt(0, 2);
  if (kind === 0) {
    const a = randInt(12, 85) / 10;
    const b = randInt(11, 49) / 10;
    const sum = Math.round((a + b) * 10) / 10;
    return {
      id: uid('g5da'),
      topicId: 'g5-decimals',
      grade: 5,
      mode: 'input',
      prompt: `Tính: ${formatVNNumber(a, 1)} + ${formatVNNumber(b, 1)}`,
      visual: { kind: 'none' },
      correctAnswer: formatVNNumber(sum, 1),
      hint: 'Đặt dấu phẩy thẳng cột rồi cộng giống số tự nhiên. Bạn có thể gõ dấu phẩy (,) hoặc dấu chấm (.).',
      explanation: `${formatVNNumber(a, 1)} + ${formatVNNumber(b, 1)} = ${formatVNNumber(sum, 1)}.`,
    };
  }
  if (kind === 1) {
    const a = randInt(45, 98) / 10;
    const b = randInt(12, Math.floor(a * 10) - 5) / 10;
    const diff = Math.round((a - b) * 10) / 10;
    return {
      id: uid('g5ds'),
      topicId: 'g5-decimals',
      grade: 5,
      mode: 'choice',
      prompt: `Tính: ${formatVNNumber(a, 1)} − ${formatVNNumber(b, 1)}`,
      visual: { kind: 'none' },
      options: makeDecimalOptions(diff, 1),
      correctAnswer: formatVNNumber(diff, 1),
      hint: 'Giữ dấu phẩy thẳng hàng giữa số bị trừ, số trừ và hiệu.',
      explanation: `${formatVNNumber(a, 1)} − ${formatVNNumber(b, 1)} = ${formatVNNumber(diff, 1)}.`,
    };
  }
  const base = randInt(12, 95) / 100;
  const factor = pick([10, 100]);
  const ans = Math.round(base * factor * 100) / 100;
  return {
    id: uid('g5dm'),
    topicId: 'g5-decimals',
    grade: 5,
    mode: 'choice',
    prompt: `Tính nhẩm: ${formatVNNumber(base, 2)} × ${factor}`,
    visual: { kind: 'none' },
    options: makeDecimalOptions(ans, factor === 10 ? 1 : 0),
    correctAnswer: formatVNNumber(ans, 2),
    hint: `Nhân với ${factor} thì dịch dấu phẩy sang phải ${factor === 10 ? 1 : 2} chữ số.`,
    explanation: `Dịch dấu phẩy của ${formatVNNumber(base, 2)} sang phải ${factor === 10 ? 1 : 2} hàng được ${formatVNNumber(ans, 2)}.`,
  };
}

function genG5Percent(): Question {
  const kind = randInt(0, 1);
  if (kind === 0) {
    const p = pick([10, 20, 25, 30, 40, 50, 60, 75, 80]);
    const base = pick([40, 60, 80, 100, 120, 200]);
    const ans = (base * p) / 100;
    return {
      id: uid('g5pc'),
      topicId: 'g5-percent',
      grade: 5,
      mode: 'choice',
      prompt: `Tìm ${p}% của ${base}:`,
      visual: { kind: 'percent-grid', percent: p },
      options: makeNumericOptions(ans, 1, base, [5, -5, 10, -10, 2, -2]),
      correctAnswer: formatVNNumber(ans, 0),
      hint: `Lấy ${base} × ${p} rồi chia cho 100.`,
      explanation: `${base} × ${p} ÷ 100 = ${ans}.`,
    };
  }
  const p = pick([15, 25, 35, 45, 50, 65, 75]);
  return {
    id: uid('g5pg'),
    topicId: 'g5-percent',
    grade: 5,
    mode: 'input',
    prompt: 'Lưới 100 ô bên trên đã tô màu bao nhiêu phần trăm (%)?',
    visual: { kind: 'percent-grid', percent: p },
    correctAnswer: String(p),
    unitLabel: '%',
    hint: 'Mỗi cột dọc đầy gồm 10 ô (= 10%). Đếm số cột đầy và các ô lẻ.',
    explanation: `Có ${p} ô được tô màu trong tổng số 100 ô nên tỉ số là ${p}%.`,
  };
}

function genG5Geometry5(): Question {
  const kind = randInt(0, 2);
  if (kind === 0) {
    const base = pick([6, 8, 10, 12, 14]);
    const height = randInt(4, 9);
    const ans = (base * height) / 2;
    return {
      id: uid('g5tri'),
      topicId: 'g5-geometry-5',
      grade: 5,
      mode: 'choice',
      prompt: `Tính diện tích hình tam giác có đáy ${base} cm và chiều cao ${height} cm.`,
      visual: {
        kind: 'geometry',
        shape: 'triangle',
        dims: { base: `${base} cm`, height: `${height} cm` },
      },
      options: makeNumericOptions(ans, 5, 120, [base, -base, 4, -4, base * height - ans]),
      correctAnswer: String(ans),
      unitLabel: 'cm²',
      hint: 'Diện tích tam giác = (đáy × chiều cao) ÷ 2.',
      explanation: `S = (${base} × ${height}) ÷ 2 = ${base * height} ÷ 2 = ${ans} cm².`,
    };
  }
  if (kind === 1) {
    const b1 = pick([6, 8, 10, 12]);
    const b2 = pick([4, 6]).valueOf();
    const big = Math.max(b1, b2 + 2);
    const small = Math.min(b1, b2);
    const h = pick([4, 6, 8]);
    const ans = ((big + small) * h) / 2;
    return {
      id: uid('g5trap'),
      topicId: 'g5-geometry-5',
      grade: 5,
      mode: 'input',
      prompt: `Tính diện tích hình thang có đáy lớn ${big} cm, đáy bé ${small} cm, chiều cao ${h} cm.`,
      visual: {
        kind: 'geometry',
        shape: 'trapezoid',
        dims: { top: `${small} cm`, bottom: `${big} cm`, height: `${h} cm` },
      },
      correctAnswer: String(ans),
      unitLabel: 'cm²',
      hint: 'S = (đáy lớn + đáy bé) × chiều cao ÷ 2.',
      explanation: `S = (${big} + ${small}) × ${h} ÷ 2 = ${(big + small) * h} ÷ 2 = ${ans} cm².`,
    };
  }
  const r = pick([2, 3, 4, 5, 10]);
  const c = Math.round(2 * r * 3.14 * 100) / 100;
  return {
    id: uid('g5cir'),
    topicId: 'g5-geometry-5',
    grade: 5,
    mode: 'choice',
    prompt: `Tính chu vi hình tròn có bán kính r = ${r} cm (lấy π = 3,14).`,
    visual: {
      kind: 'geometry',
      shape: 'circle',
      dims: { r: `${r} cm` },
    },
    options: makeDecimalOptions(c, 2),
    correctAnswer: formatVNNumber(c, 2),
    unitLabel: 'cm',
    hint: 'Chu vi hình tròn C = 2 × r × 3,14.',
    explanation: `C = 2 × ${r} × 3,14 = ${formatVNNumber(c, 2)} cm.`,
  };
}

function genG5Motion(): Question {
  const scenarios = [
    { name: 'xe đạp', vehicle: 'bike' as const, v: pick([10, 12, 15, 16]), t: pick([2, 3, 4]) },
    { name: 'ô tô', vehicle: 'car' as const, v: pick([40, 45, 50, 60]), t: pick([2, 3, 4]) },
    { name: 'tàu hỏa', vehicle: 'train' as const, v: pick([50, 60, 70, 80]), t: pick([2, 3, 4]) },
  ];
  const sc = pick(scenarios);
  const s = sc.v * sc.t;
  const ask = randInt(0, 2);

  if (ask === 0) {
    return {
      id: uid('g5ms'),
      topicId: 'g5-motion',
      grade: 5,
      mode: 'input',
      prompt: `Một ${sc.name} đi với vận tốc ${sc.v} km/giờ trong ${sc.t} giờ. Quãng đường đi được là bao nhiêu km?`,
      visual: { kind: 'motion', speed: `${sc.v} km/giờ`, time: `${sc.t} giờ`, vehicle: sc.vehicle },
      correctAnswer: String(s),
      unitLabel: 'km',
      hint: 'Quãng đường s = vận tốc (v) × thời gian (t).',
      explanation: `s = v × t = ${sc.v} × ${sc.t} = ${s} km.`,
    };
  }
  if (ask === 1) {
    return {
      id: uid('g5mv'),
      topicId: 'g5-motion',
      grade: 5,
      mode: 'choice',
      prompt: `Một ${sc.name} đi được quãng đường ${s} km trong ${sc.t} giờ. Tính vận tốc của ${sc.name}.`,
      visual: { kind: 'motion', distance: `${s} km`, time: `${sc.t} giờ`, vehicle: sc.vehicle },
      options: makeNumericOptions(sc.v, 5, 120, [5, -5, 10, -10, 2, -2]),
      correctAnswer: String(sc.v),
      unitLabel: 'km/giờ',
      hint: 'Vận tốc v = quãng đường (s) ÷ thời gian (t).',
      explanation: `v = s ÷ t = ${s} ÷ ${sc.t} = ${sc.v} km/giờ.`,
    };
  }
  return {
    id: uid('g5mt'),
    topicId: 'g5-motion',
    grade: 5,
    mode: 'choice',
    prompt: `Một ${sc.name} đi quãng đường ${s} km với vận tốc ${sc.v} km/giờ. Thời gian đi là bao lâu?`,
    visual: { kind: 'motion', distance: `${s} km`, speed: `${sc.v} km/giờ`, vehicle: sc.vehicle },
    options: makeNumericOptions(sc.t, 1, 10, [1, -1, 2, 3]),
    correctAnswer: String(sc.t),
    unitLabel: 'giờ',
    hint: 'Thời gian t = quãng đường (s) ÷ vận tốc (v).',
    explanation: `t = s ÷ v = ${s} ÷ ${sc.v} = ${sc.t} giờ.`,
  };
}

const GENERATORS: Record<string, () => Question> = {
  'g1-counting': genG1Counting,
  'g1-add-sub-10': genG1AddSub10,
  'g1-add-sub-20': genG1AddSub20,
  'g1-shapes-clock': genG1ShapesClock,
  'g2-add-sub-100': genG2AddSub100,
  'g2-mul-2-5': genG2Mul25,
  'g2-div-2-5': genG2Div25,
  'g2-clock-measure': genG2ClockMeasure,
  'g3-mul-div-table': genG3MulDivTable,
  'g3-mental-1000': genG3Mental1000,
  'g3-perimeter-area': genG3PerimeterArea,
  'g3-word-problems': genG3WordProblems,
  'g4-big-ops': genG4BigOps,
  'g4-fractions-intro': genG4FractionsIntro,
  'g4-fractions-ops': genG4FractionsOps,
  'g4-average-units': genG4AverageUnits,
  'g5-decimals': genG5Decimals,
  'g5-percent': genG5Percent,
  'g5-geometry-5': genG5Geometry5,
  'g5-motion': genG5Motion,
};

export const ALL_TOPIC_IDS = Object.keys(GENERATORS);

export function generateQuestion(topicId: string): Question {
  const gen = GENERATORS[topicId] ?? genG1AddSub10;
  return gen();
}

export function generateLesson(topicId: string, count = 8): Question[] {
  const out: Question[] = [];
  const seenPrompts = new Set<string>();
  let guard = 0;

  while (out.length < count && guard < count * 8) {
    guard += 1;
    const q = generateQuestion(topicId);
    const sig = `${q.prompt}|${q.correctAnswer}|${JSON.stringify(q.visual)}`;
    if (!seenPrompts.has(sig) || guard > count * 4) {
      seenPrompts.add(sig);
      out.push(q);
    }
  }
  return out;
}

export function generateTableQuiz(tableNum: number, count = 8): Question[] {
  const factors = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, count);
  return factors.map((f, idx) => {
    const isDiv = idx % 3 === 2;
    const prod = tableNum * f;
    if (isDiv) {
      return {
        id: uid(`tbl-${tableNum}-d`),
        topicId: `table-${tableNum}`,
        grade: tableNum <= 5 ? 2 : 3,
        mode: 'choice',
        prompt: `${prod} ÷ ${tableNum} = ?`,
        visual:
          tableNum <= 5
            ? {
                kind: 'equal-groups',
                groups: tableNum,
                perGroup: f,
                mode: 'div',
                icon: 'star',
              }
            : { kind: 'none' },
        options: makeNumericOptions(f, 1, 10, [1, -1, 2, -2, 3]),
        correctAnswer: String(f),
        hint: `Nhớ lại bảng nhân ${tableNum}: ${tableNum} × ? = ${prod}.`,
        explanation: `Vì ${tableNum} × ${f} = ${prod} nên ${prod} ÷ ${tableNum} = ${f}.`,
      };
    }
    return {
      id: uid(`tbl-${tableNum}-m`),
      topicId: `table-${tableNum}`,
      grade: tableNum <= 5 ? 2 : 3,
      mode: 'choice',
      prompt: `${tableNum} × ${f} = ?`,
      visual: { kind: 'none' },
      options: makeNumericOptions(prod, tableNum, 90, [tableNum, -tableNum, f, -f, 1, -1]),
      correctAnswer: String(prod),
      hint: `Cộng ${f} lần số ${tableNum} hoặc tra lại cột số ${tableNum}.`,
      explanation: `Theo bảng nhân ${tableNum}: ${tableNum} × ${f} = ${prod}.`,
    };
  });
}

export function generateSpeedQuestion(grade: GradeLevel): Question {
  const pools: Record<GradeLevel, string[]> = {
    1: ['g1-add-sub-10', 'g1-add-sub-20'],
    2: ['g2-add-sub-100', 'g2-mul-2-5', 'g2-div-2-5'],
    3: ['g3-mul-div-table', 'g3-mental-1000'],
    4: ['g4-big-ops', 'g4-fractions-ops', 'g4-average-units'],
    5: ['g5-decimals', 'g5-percent', 'g5-motion'],
  };
  const chosenTopic = pick(pools[grade]);
  // Always return a rapid multiple-choice question for speed mode
  for (let i = 0; i < 6; i += 1) {
    const q = generateQuestion(chosenTopic);
    if (q.mode === 'choice' && q.options && q.options.length === 4) {
      return q;
    }
  }
  // Clean arithmetic fallback guaranteed to be 4-choice
  const a = randInt(2, grade * 5 + 5);
  const b = randInt(2, grade * 4 + 4);
  const isMul = grade >= 3 && randInt(0, 1) === 0;
  const ans = isMul ? a * b : a + b;
  return {
    id: uid('spd'),
    topicId: `speed-${grade}`,
    grade,
    mode: 'choice',
    prompt: `${a} ${isMul ? '×' : '+'} ${b} = ?`,
    visual: { kind: 'none' },
    options: makeNumericOptions(ans, 1, 500),
    correctAnswer: formatVNNumber(ans, 0),
    hint: 'Tính nhẩm nhanh!',
    explanation: `${a} ${isMul ? '×' : '+'} ${b} = ${formatVNNumber(ans, 0)}.`,
  };
}

/**
 * Generates a crisp visual 4-choice interactive puzzle tailored to the selected grade
 * for the live homepage HeroDemoCard.
 */
export function generatePreviewQuestion(grade: GradeLevel): Question {
  const topicByGrade: Record<GradeLevel, string> = {
    1: 'g1-add-sub-10',
    2: 'g2-mul-2-5',
    3: 'g3-perimeter-area',
    4: 'g4-fractions-intro',
    5: 'g5-percent',
  };
  const targetTopic = topicByGrade[grade];
  for (let i = 0; i < 30; i += 1) {
    const q = generateQuestion(targetTopic);
    if (
      q.mode === 'choice' &&
      q.visual.kind !== 'none' &&
      q.options &&
      q.options.length === 4 &&
      new Set(q.options).size === 4
    ) {
      return q;
    }
  }
  // Deterministic fallback guaranteed to be visual + 4-choice
  if (grade === 1) {
    return {
      id: uid('prev1'),
      topicId: 'g1-add-sub-10',
      grade: 1,
      mode: 'choice',
      prompt: '4 + 3 = ?',
      visual: { kind: 'ten-frame', total: 10, firstCount: 4, operation: 'add', secondCount: 3 },
      options: ['6', '7', '8', '9'],
      correctAnswer: '7',
      hint: 'Đếm 4 chấm xanh và 3 chấm vàng.',
      explanation: '4 + 3 = 7 chấm tròn.',
    };
  }
  if (grade === 2) {
    return {
      id: uid('prev2'),
      topicId: 'g2-mul-2-5',
      grade: 2,
      mode: 'choice',
      prompt: '3 × 4 = ?',
      visual: { kind: 'equal-groups', groups: 3, perGroup: 4, mode: 'mul', icon: 'star' },
      options: ['10', '12', '14', '16'],
      correctAnswer: '12',
      hint: '3 nhóm, mỗi nhóm 4 ngôi sao.',
      explanation: '4 + 4 + 4 = 12.',
    };
  }
  if (grade === 3) {
    return {
      id: uid('prev3'),
      topicId: 'g3-perimeter-area',
      grade: 3,
      mode: 'choice',
      prompt: 'Diện tích hình chữ nhật 6 cm × 4 cm là?',
      visual: {
        kind: 'geometry',
        shape: 'rectangle',
        dims: { width: '6 cm', height: '4 cm' },
        showGrid: { cols: 6, rows: 4 },
      },
      options: ['20', '24', '26', '28'],
      correctAnswer: '24',
      unitLabel: 'cm²',
      hint: 'Lấy chiều dài nhân chiều rộng.',
      explanation: '6 × 4 = 24 cm².',
    };
  }
  if (grade === 4) {
    return {
      id: uid('prev4'),
      topicId: 'g4-fractions-intro',
      grade: 4,
      mode: 'choice',
      prompt: 'Phần tô màu biểu thị phân số nào?',
      visual: { kind: 'fraction', items: [{ numerator: 3, denominator: 4, style: 'pie' }] },
      options: [fracToken(1, 4), fracToken(2, 4), fracToken(3, 4), fracToken(3, 5)],
      correctAnswer: fracToken(3, 4),
      hint: '3 phần tô màu trên tổng 4 phần.',
      explanation: `Hình chia 4 phần bằng nhau, tô màu 3 phần → ${fracToken(3, 4)}.`,
    };
  }
  return {
    id: uid('prev5'),
    topicId: 'g5-percent',
    grade: 5,
    mode: 'choice',
    prompt: 'Tìm 25% của 80:',
    visual: { kind: 'percent-grid', percent: 25 },
    options: ['15', '20', '25', '30'],
    correctAnswer: '20',
    hint: '25% tương ứng với chia cho 4.',
    explanation: '80 × 25 ÷ 100 = 20.',
  };
}

const TOPICS_BY_GRADE: Record<GradeLevel, string[]> = {
  1: ['g1-counting', 'g1-add-sub-10', 'g1-add-sub-20', 'g1-shapes-clock'],
  2: ['g2-add-sub-100', 'g2-mul-2-5', 'g2-div-2-5', 'g2-clock-measure'],
  3: ['g3-mul-div-table', 'g3-mental-1000', 'g3-perimeter-area', 'g3-word-problems'],
  4: ['g4-big-ops', 'g4-fractions-intro', 'g4-fractions-ops', 'g4-average-units'],
  5: ['g5-decimals', 'g5-percent', 'g5-geometry-5', 'g5-motion'],
};

/**
 * Generates a balanced mixed exam across all 4 curriculum topics for a given grade.
 */
export function generateGradeExam(grade: GradeLevel, count = 10): Question[] {
  const topicIds = shuffle(TOPICS_BY_GRADE[grade]);
  const out: Question[] = [];
  const seen = new Set<string>();
  let cursor = 0;
  let guard = 0;

  while (out.length < count && guard < count * 10) {
    guard += 1;
    const topicId = topicIds[cursor % topicIds.length];
    cursor += 1;
    const q = generateQuestion(topicId);
    const sig = `${q.topicId}|${q.prompt}|${q.correctAnswer}`;
    if (!seen.has(sig) || guard > count * 6) {
      seen.add(sig);
      out.push(q);
    }
  }
  return shuffle(out);
}

/**
 * Generates printable worksheet questions for either a single topic or a whole grade.
 */
export function generateWorksheetQuestions(
  grade: GradeLevel,
  topicId: string | 'all',
  count = 10,
): Question[] {
  if (topicId === 'all') {
    return generateGradeExam(grade, count);
  }
  return generateLesson(topicId, count);
}
