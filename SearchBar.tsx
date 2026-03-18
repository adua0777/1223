export interface KnowledgeItem {
  id: string;
  title: string;
  category: 'Cơ học' | 'Hóa lý' | 'Sinh học' | 'Quy trình';
  description: string;
  content: string;
  image: string;
}

export const knowledgeData: KnowledgeItem[] = [
  {
    id: '1',
    title: 'Xử lý cơ học (Bậc 1)',
    category: 'Cơ học',
    description: 'Loại bỏ các tạp chất không hòa tan có kích thước lớn.',
    content: 'Xử lý cơ học là giai đoạn đầu tiên trong quy trình xử lý nước thải. Nó bao gồm các công trình như song chắn rác, bể lắng cát, bể tách dầu mỡ và bể lắng đợt 1. Mục tiêu là loại bỏ khoảng 60% chất lơ lửng và 20% BOD5.',
    image: 'https://picsum.photos/seed/mechanical/800/600'
  },
  {
    id: '2',
    title: 'Xử lý sinh học (Bậc 2)',
    category: 'Sinh học',
    description: 'Sử dụng vi sinh vật để phân hủy các chất hữu cơ hòa tan.',
    content: 'Xử lý sinh học dựa trên hoạt động của vi sinh vật (hiếu khí hoặc kỵ khí) để chuyển hóa các chất hữu cơ hòa tan thành các chất vô cơ đơn giản hoặc sinh khối. Các công nghệ phổ biến bao gồm Aerotank, SBR, MBBR, và UASB.',
    image: 'https://picsum.photos/seed/biological/800/600'
  },
  {
    id: '3',
    title: 'Xử lý hóa lý',
    category: 'Hóa lý',
    description: 'Sử dụng các phản ứng hóa học và quá trình vật lý để loại bỏ tạp chất.',
    content: 'Xử lý hóa lý thường áp dụng cho nước thải công nghiệp chứa kim loại nặng, chất màu hoặc các chất khó phân hủy sinh học. Các quá trình bao gồm keo tụ - tạo bông, tuyển nổi, hấp phụ bằng than hoạt tính và trao đổi ion.',
    image: 'https://picsum.photos/seed/physicochemical/800/600'
  },
  {
    id: '4',
    title: 'Quy trình xử lý nước thải đô thị',
    category: 'Quy trình',
    description: 'Sơ đồ tổng quát quy trình xử lý nước thải sinh hoạt.',
    content: 'Nước thải -> Song chắn rác -> Bể lắng cát -> Bể lắng 1 -> Bể Aerotank -> Bể lắng 2 -> Khử trùng -> Nguồn tiếp nhận. Bùn từ các bể lắng được đưa đi xử lý riêng.',
    image: 'https://picsum.photos/seed/process/800/600'
  }
];

export interface ChartData {
  month: string;
  bod: number;
  cod: number;
  tss: number;
  ph: number;
  efficiency: number;
}

export const chartData: ChartData[] = [
  { month: 'T1', bod: 250, cod: 450, tss: 200, ph: 7.2, efficiency: 85 },
  { month: 'T2', bod: 230, cod: 420, tss: 180, ph: 7.1, efficiency: 87 },
  { month: 'T3', bod: 280, cod: 500, tss: 220, ph: 7.4, efficiency: 82 },
  { month: 'T4', bod: 210, cod: 380, tss: 160, ph: 7.0, efficiency: 90 },
  { month: 'T5', bod: 190, cod: 350, tss: 150, ph: 6.9, efficiency: 92 },
  { month: 'T6', bod: 240, cod: 430, tss: 190, ph: 7.3, efficiency: 86 },
];

export interface QuizQuestion {
  id: number;
  question: string;
  options?: string[];
  answer: string;
  type: 'multiple' | 'short';
}

export const quizData: QuizQuestion[] = [
  {
    id: 1,
    question: 'BOD là viết tắt của cụm từ nào?',
    options: ['Biological Oxygen Demand', 'Basic Oxygen Demand', 'Bio-Organic Deposit', 'Biological Ozone Demand'],
    answer: 'Biological Oxygen Demand',
    type: 'multiple'
  },
  {
    id: 2,
    question: 'COD dùng để đo lượng chất gì trong nước thải?',
    options: ['Chất hữu cơ dễ phân hủy', 'Tổng lượng chất hữu cơ và vô cơ có thể oxy hóa hóa học', 'Lượng oxy hòa tan', 'Chất rắn lơ lửng'],
    answer: 'Tổng lượng chất hữu cơ và vô cơ có thể oxy hóa hóa học',
    type: 'multiple'
  },
  {
    id: 3,
    question: 'Xử lý sinh học hiếu khí cần cung cấp yếu tố nào sau đây?',
    options: ['Nito', 'Oxy', 'Cacbon dioxide', 'Metan'],
    answer: 'Oxy',
    type: 'multiple'
  },
  {
    id: 4,
    question: 'Bể lắng cát thuộc bậc xử lý nào?',
    options: ['Xử lý bậc 1', 'Xử lý bậc 2', 'Xử lý bậc 3', 'Xử lý bùn'],
    answer: 'Xử lý bậc 1',
    type: 'multiple'
  },
  {
    id: 5,
    question: 'Độ pH tối ưu cho vi sinh vật hiếu khí hoạt động thường nằm trong khoảng nào?',
    options: ['4.5 - 5.5', '6.5 - 8.5', '9.0 - 10.5', '2.0 - 4.0'],
    answer: '6.5 - 8.5',
    type: 'multiple'
  },
  {
    id: 6,
    question: 'Công nghệ SBR là viết tắt của?',
    options: ['Sequencing Batch Reactor', 'Simple Biological Reactor', 'Sludge Batch Recovery', 'System Biological Reaction'],
    answer: 'Sequencing Batch Reactor',
    type: 'multiple'
  },
  {
    id: 7,
    question: 'Bùn hoạt tính là gì?',
    options: ['Cát lắng ở đáy bể', 'Quần thể vi sinh vật lơ lửng trong nước thải', 'Hóa chất keo tụ', 'Rác thải thô'],
    answer: 'Quần thể vi sinh vật lơ lửng trong nước thải',
    type: 'multiple'
  },
  {
    id: 8,
    question: 'Mục đích của quá trình khử trùng nước thải là gì?',
    options: ['Loại bỏ BOD', 'Tiêu diệt vi khuẩn gây bệnh', 'Giảm độ pH', 'Tăng lượng oxy hòa tan'],
    answer: 'Tiêu diệt vi khuẩn gây bệnh',
    type: 'multiple'
  },
  {
    id: 9,
    question: 'Chất keo tụ phổ biến nhất là?',
    options: ['Phèn nhôm', 'Muối ăn', 'Đường', 'Cồn'],
    answer: 'Phèn nhôm',
    type: 'multiple'
  },
  {
    id: 10,
    question: 'TSS là chỉ số đo lường cái gì?',
    options: ['Tổng chất rắn hòa tan', 'Tổng chất rắn lơ lửng', 'Tổng lượng vi khuẩn', 'Tổng lượng kim loại'],
    answer: 'Tổng chất rắn lơ lửng',
    type: 'multiple'
  },
  {
    id: 11,
    question: 'Trình bày ngắn gọn quy trình xử lý nước thải đô thị điển hình.',
    answer: 'Quy trình điển hình: Song chắn rác -> Bể lắng cát -> Bể lắng 1 -> Bể sinh học (Aerotank) -> Bể lắng 2 -> Khử trùng.',
    type: 'short'
  },
  {
    id: 12,
    question: 'So sánh sự khác biệt cơ bản giữa BOD và COD.',
    answer: 'BOD đo lượng oxy vi sinh vật cần để phân hủy chất hữu cơ dễ phân hủy sinh học. COD đo lượng oxy cần để oxy hóa hóa học tất cả các chất có thể oxy hóa (bao gồm cả chất khó phân hủy sinh học). Thường COD > BOD.',
    type: 'short'
  },
  {
    id: 13,
    question: 'Tại sao cần phải xử lý bùn thải?',
    answer: 'Bùn thải chứa nhiều mầm bệnh, chất hữu cơ dễ thối rữa và kim loại nặng. Xử lý bùn giúp giảm thể tích, ổn định chất hữu cơ và tiêu diệt mầm bệnh trước khi thải bỏ hoặc tái sử dụng.',
    type: 'short'
  },
  {
    id: 14,
    question: 'Nêu vai trò của bể lắng trong hệ thống xử lý nước thải.',
    answer: 'Bể lắng có vai trò tách các hạt rắn lơ lửng (cặn) ra khỏi nước thải dựa trên trọng lực, làm trong nước.',
    type: 'short'
  },
  {
    id: 15,
    question: 'Thế nào là quá trình Nitrat hóa?',
    answer: 'Nitrat hóa là quá trình oxy hóa sinh học Amoni (NH4+) thành Nitrit (NO2-) và sau đó thành Nitrat (NO3-) bởi các vi khuẩn tự dưỡng hiếu khí.',
    type: 'short'
  }
];
