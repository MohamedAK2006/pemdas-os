export interface TeamMember {
  id: string;
  index: string;
  name: string;
  roleTitle: string;
  domainLabel: string;
  isLead?: boolean;
  summary: string;
  responsibilities: string[];
  stackKeywords: string[];
  avatar?: string;
}

export interface PemdasTier {
  symbol: string;
  latinName: string;
  arabicName: string;
  priorityRank: string;
  osMappingTitle: string;
  osMappingDescription: string;
  cpuWeight: string;
  examples: string[];
}

export interface SimulatedProcess {
  id: string;
  name: string;
  tier: 'parentheses' | 'exponents' | 'background';
  cpuShare: number;
  memoryMb: number;
  description: string;
}

export interface VideoChapter {
  id: string;
  label: string;
  timestamp: number;
  formattedTime: string;
}

export type ScreenshotCategory = 'all' | 'interface' | 'system' | 'apps';

export interface SystemScreenshot {
  id: string;
  title: string;
  category: Exclude<ScreenshotCategory, 'all'>;
  categoryLabel: string;
  imagePath: string;
  timestamp: number;
  formattedTime: string;
  summary: string;
  highlights: string[];
}

export interface OsTreeNode {
  id: string;
  name: string;
  arabicName: string;
  year: string;
  parent: string | null;
  branch: 'unix' | 'linux' | 'pemdas' | 'windows';
  role: string;
  explanation: string;
  connectionToPemdas: string;
}

export interface LinuxConcept {
  index: string;
  title: string;
  subtitle: string;
  analogy: string;
  details: string;
}

export const VIDEO_SRC = '/assets/aistudio/PEMDAS_OS_Showcase_91f15d7d.mp4';

export const VIDEO_CHAPTERS: VideoChapter[] = [
  { id: 'intro', label: 'المقدمة', timestamp: 0, formattedTime: '00:00' },
  { id: 'desktop', label: 'سطح المكتب', timestamp: 4.5, formattedTime: '00:04' },
  { id: 'quick', label: 'الإعدادات السريعة', timestamp: 9.5, formattedTime: '00:09' },
  { id: 'task', label: 'مدير المهام', timestamp: 19.5, formattedTime: '00:19' },
  { id: 'terminal', label: 'الطرفية', timestamp: 33, formattedTime: '00:33' },
  { id: 'about', label: 'عن النظام', timestamp: 55.5, formattedTime: '00:55' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'khaled',
    index: '01',
    name: 'محمد علاء خلف',
    roleTitle: 'قائد الفريق ومهندس النواة والطرفية وبناء النظام',
    domainLabel: 'القيادة التقنية · الطرفية · بناء الـ ISO · الإعدادات والتنفيذ',
    isLead: true,
    summary:
      'قاد رؤية المشروع الهندسية وتولى تطوير طرفية النظام (PEMDAS Terminal)، وإعداد ملفات التكوين والتشغيل (Configurations & Implementations)، وتجميع وبناء صورة النظام القابلة للإقلاع (ISO) فوق قاعدة Ubuntu ونواة Linux.',
    responsibilities: [
      'إدارة الفريق وتوزيع المهام الهندسية وربط طبقات النظام معاً',
      'تطوير الطرفية المدمجة ومفسر الأوامر العربي التفاعلي',
      'بناء حزمة الإقلاع (ISO) وضبط ملفات التكوين (pemdas.sys) والاعتماديات',
    ],
    stackKeywords: ['Linux Kernel', 'Ubuntu Base', 'ISO Build', 'Terminal Shell'],
    avatar: '/assets/aistudio/image_b9ea1a5b.png',
  },
  {
    id: 'ahmed',
    index: '02',
    name: 'محمد علاء أحمد',
    roleTitle: 'مهندس التعريفات والجسر البرمجي للعتاد',
    domainLabel: 'تعريفات النظام · الجسر بين الواجهة والنواة والهاردوير',
    summary:
      'صمّم طبقة التعريفات (Drivers) والجسر البرمجي الذي ينقل الأوامر من الواجهة الأمامية إلى نواة Linux والعتاد الصلب بسلاسة واستجابة لحظية دون اختناقات.',
    responsibilities: [
      'تطوير وتكييف تعريفات الأجهزة (الشبكة، الصوت، العرض، البطارية)',
      'بناء الجسر البرمجي (IPC Bridge) بين الواجهة والنواة والعتاد',
      'ضمان قراءة موارد المعالج والذاكرة والأقراص بدقة في مدير المهام',
    ],
    stackKeywords: ['System Drivers', 'Hardware Bridge', 'Kernel IPC', 'Device I/O'],
    avatar: '/assets/aistudio/image_408816c6.png',
  },
  {
    id: 'salah',
    index: '03',
    name: 'محمد صلاح محمد',
    roleTitle: 'مهندس الواجهة الأمامية وتجربة المستخدم',
    domainLabel: 'الواجهة الأمامية · النوافذ والتطبيقات العربية',
    summary:
      'أبدع تصميم وبناء الواجهة الرسومية الكاملة لسطح المكتب العربي من اليمين لليسار (RTL)، شاملة مدير النوافذ، شريط المهام، الوضع الداكن، وتطبيقات النظام اليومية.',
    responsibilities: [
      'بناء بيئة سطح المكتب العربية وقائمة التطبيقات وشريط الأدوات السفلي',
      'تصميم وتطوير الإعدادات السريعة والوضع الداكن وتخصيص الخلفيات',
      'برمجة واجهات المتصفح ومدير الملفات والساعة وتطبيق الرسم',
    ],
    stackKeywords: ['Frontend UI', 'RTL Layout', 'Window Manager', 'Design System'],
    avatar: '/assets/aistudio/image_70d3bc41.png',
  },
];

export const PEMDAS_TIERS: PemdasTier[] = [
  {
    symbol: 'P',
    latinName: 'Parentheses',
    arabicName: 'الأقواس',
    priorityRank: 'الأولوية الأولى — تنفيذ فوري',
    osMappingTitle: 'العمليات التفاعلية النشطة للمستخدم',
    osMappingDescription:
      'في الرياضيات نبدأ دائماً بحل ما بداخل الأقواس قبل أي عملية أخرى. وبالمثل، يمنح PEMDAS OS أعلى أولوية في المعالج للعملية المفتوحة داخل نافذة التركيز الحالية التي يتفاعل معها المستخدم الآن.',
    cpuWeight: '60% من زمن المعالج',
    examples: ['النافذة النشطة حالياً', 'أوامر الطرفية الفورية', 'تتبع مؤشر الفأرة ولوحة المفاتيح'],
  },
  {
    symbol: 'E',
    latinName: 'Exponents',
    arabicName: 'الأسس',
    priorityRank: 'الأولوية الثانية — تنفيذ مرتبط',
    osMappingTitle: 'العمليات الفرعية والمرتبطة بالتطبيق النشط',
    osMappingDescription:
      'بعد الأقواس تأتي الأسس لأنها ترفع قيمة ما حولها. في نظامنا تمثل هذه الطبقة العمليات الفرعية والخيوط المساندة (Sub-processes) المرتبطة مباشرة بتشغيل عملية المستخدم النشطة وتعريفاتها.',
    cpuWeight: '28% من زمن المعالج',
    examples: ['خيوط عرض المتصفح الفرعية', 'جسر تعريفات الصوت والشبكة للتطبيق', 'تحميل الملفات المرتبطة بالجلسة'],
  },
  {
    symbol: 'M·D·A·S',
    latinName: 'Multiply · Divide · Add · Subtract',
    arabicName: 'العمليات المتبقية',
    priorityRank: 'الأولوية الثالثة — تنفيذ متوازن في الخلفية',
    osMappingTitle: 'عمليات النظام الأساسية وخدمات الخلفية',
    osMappingDescription:
      'تماماً كما تُنفذ بقية العمليات الحسابية بعد حسم الأقواس والأسس، تعمل خدمات نواة النظام وفهرسة الملفات والمراقبة الدورية في الخلفية بنعومة دون أن تسرق سلاسة الواجهة من المستخدم.',
    cpuWeight: '12% من زمن المعالج',
    examples: ['فهرسة الملفات والمستندات', 'مراقبة حالة البطارية والشبكة', 'مزامنة الساعة وسجلات النظام'],
  },
];

export const INITIAL_PROCESSES: SimulatedProcess[] = [
  {
    id: 'terminal',
    name: 'الطرفية (PEMDAS Terminal)',
    tier: 'parentheses',
    cpuShare: 42,
    memoryMb: 128,
    description: 'النافذة النشطة التي يكتب فيها المستخدم الأوامر حالياً',
  },
  {
    id: 'browser',
    name: 'متصفح PEMDAS',
    tier: 'parentheses',
    cpuShare: 34,
    memoryMb: 420,
    description: 'جلسة تصفح مفتوحة في الواجهة الأمامية',
  },
  {
    id: 'hw-bridge',
    name: 'جسر التعريفات والواجهة (UI-Kernel Bridge)',
    tier: 'exponents',
    cpuShare: 18,
    memoryMb: 96,
    description: 'عملية فرعية مرتبطة بنقل أوامر المستخدم للعتاد',
  },
  {
    id: 'window-mgr',
    name: 'مدير النوافذ (Window Compositor)',
    tier: 'exponents',
    cpuShare: 14,
    memoryMb: 160,
    description: 'معالجة رسوميات النوافذ المفتوحة وتأثيرات الانتقال',
  },
  {
    id: 'net-daemon',
    name: 'خدمة الشبكة في الخلفية',
    tier: 'background',
    cpuShare: 4,
    memoryMb: 64,
    description: 'مراقبة اتصال Wi-Fi وتحديث الحالة الدورية',
  },
  {
    id: 'indexer',
    name: 'فهرسة ملفات النظام (pemdas.sys)',
    tier: 'background',
    cpuShare: 3,
    memoryMb: 48,
    description: 'عملية نظام خلفية منخفضة الأولوية',
  },
];

export const SYSTEM_SCREENSHOTS: SystemScreenshot[] = [
  {
    id: 'desktop',
    title: 'سطح المكتب العربي الأصيل',
    category: 'interface',
    categoryLabel: 'الواجهة والتخصيص',
    imagePath: '/assets/screenshots/desktop.jpg',
    timestamp: 4.5,
    formattedTime: '00:04',
    summary:
      'واجهة رئيسية صُممت من الصفر لدعم اللغة العربية من اليمين إلى اليسار، مع شريط علوي يعرض الساعة والتاريخ والبطارية، وشريط سفلي سريع يعرض استهلاك المعالج والذاكرة.',
    highlights: [
      'تخطيط RTL متكامل في الأيقونات والقوائم',
      'مؤشر مباشر لنسبة CPU و RAM في الشريط السفلي',
      'هوية بصرية خضراء هادئة ومريحة للعين',
    ],
  },
  {
    id: 'quick-settings',
    title: 'الإعدادات السريعة والوضع الداكن',
    category: 'interface',
    categoryLabel: 'الواجهة والتخصيص',
    imagePath: '/assets/screenshots/quick_settings.jpg',
    timestamp: 9.5,
    formattedTime: '00:09',
    summary:
      'لوحة تحكم عائمة تمنحك وصولاً فورياً للواي فاي، البلوتوث، وضع عدم الإزعاج، ومستوى السطوع والصوت، مع إمكانية التبديل للوضع الداكن بضغطة واحدة.',
    highlights: [
      'التبديل الفوري بين المظهر الفاتح والداكن',
      'منزلقات دقيقة للصوت والسطوع',
      'عرض حالة البطارية والشبكة في لمحة',
    ],
  },
  {
    id: 'app-launcher',
    title: 'قائمة التطبيقات والبحث السريع',
    category: 'interface',
    categoryLabel: 'الواجهة والتخصيص',
    imagePath: '/assets/screenshots/app_launcher.jpg',
    timestamp: 16,
    formattedTime: '00:16',
    summary:
      'مركز موحد يجمع جميع تطبيقات PEMDAS OS الأساسية مع شريط بحث فوري للوصول إلى الملفات أو الآلة الحاسبة أو الطرفية دون مغادرة سطح المكتب.',
    highlights: [
      'أيقونات واضحة مصممة بهوية النظام الخضراء',
      'حقل بحث عربي سريع في أعلى القائمة',
      'أزرار إدارة الجلسة وإغلاق النظام أسفل القائمة',
    ],
  },
  {
    id: 'task-manager',
    title: 'مدير المهام ومراقب جدولة العمليات',
    category: 'system',
    categoryLabel: 'إدارة النظام والطرفية',
    imagePath: '/assets/screenshots/task_manager.jpg',
    timestamp: 19.5,
    formattedTime: '00:19',
    summary:
      'نافذة مراقبة دقيقة تعرض استهلاك المعالج (4 أنوية) والذاكرة العشوائية، وتُظهر العمليات النشطة مثل PEMDAS Core ومدير النوافذ وخدمة الشبكة مع إمكانية إنهاء أي عملية فوراً.',
    highlights: [
      'رسم بياني لحظي لأداء المعالج والذاكرة',
      'تفصيل استهلاك كل عملية بالـ MB والنسبة المئوية',
      'تحكم مباشر في إنهاء العمليات المعلقة',
    ],
  },
  {
    id: 'terminal',
    title: 'طرفية النظام (PEMDAS Terminal)',
    category: 'system',
    categoryLabel: 'إدارة النظام والطرفية',
    imagePath: '/assets/screenshots/terminal.jpg',
    timestamp: 33,
    formattedTime: '00:33',
    summary:
      'سطر أوامر مخصص يجمع بين قوة أوامر Linux والدعم العربي الكامل في الإدخال والرسائل، مما يتيح للمستخدم تنفيذ الأوامر الإدارية والبرمجية مباشرة.',
    highlights: [
      'دعم رسائل النظام والأخطاء باللغة العربية',
      'استجابة فورية بأعلى أولوية حسب قاعدة PEMDAS',
      'أمر help مدمج لاستعراض أوامر النظام بسرعة',
    ],
  },
  {
    id: 'file-manager',
    title: 'مدير الملفات وتنظيم المجلدات',
    category: 'apps',
    categoryLabel: 'التطبيقات المدمجة',
    imagePath: '/assets/screenshots/file_manager.jpg',
    timestamp: 23,
    formattedTime: '00:23',
    summary:
      'متصفح ملفات نظيف ومرتب يقسم المساحة إلى الرئيسية، المستندات، الصور، التنزيلات، سطح المكتب، ومجلد النظام، مع إمكانية إنشاء مجلدات وملفات نصية بضغطة واحدة.',
    highlights: [
      'شريط جانبي واضح لأقسام التخزين الأساسية',
      'إنشاء مجلد أو ملف نصي مباشرة من الشريط العلوي',
      'وصول مباشر إلى ملفات النظام الأساسية',
    ],
  },
  {
    id: 'browser',
    title: 'متصفح PEMDAS المدمج',
    category: 'apps',
    categoryLabel: 'التطبيقات المدمجة',
    imagePath: '/assets/screenshots/browser.jpg',
    timestamp: 27,
    formattedTime: '00:27',
    summary:
      'متصفح ويب مدمج بهوية النظام يضم روابط وصول سريعة لأهم المنصات التعليمية والبرمجية مثل ويكيبيديا وجيت هاب وجوجل، إضافة إلى صفحات حالة النظام.',
    highlights: [
      'واجهة بحث نظيفة وخالية من التشتيت',
      'اختصارات جاهزة للمنصات البرمجية والمعرفية',
      'تكامل مباشر مع صفحات معلومات وحالة النظام',
    ],
  },
  {
    id: 'paint',
    title: 'تطبيق الرسم الإبداعي',
    category: 'apps',
    categoryLabel: 'التطبيقات المدمجة',
    imagePath: '/assets/screenshots/paint.jpg',
    timestamp: 42,
    formattedTime: '00:42',
    summary:
      'أداة رسم خفيفة وسريعة الاستجابة تضم لوحة ألوان متعددة، شريط تحكم في سُمك الفرشاة، ممحاة، وخيار مسح اللوحة بالكامل لتجربة تفاعلية سلسة.',
    highlights: [
      'لوحة ألوان متنوعة مع معاينة حية للرسم',
      'التحكم في حجم الفرشاة والممحاة الفورية',
      'استجابة ناعمة لحركة المؤشر بفضل أولوية الأقواس',
    ],
  },
  {
    id: 'settings',
    title: 'الإعدادات ومعلومات العتاد',
    category: 'system',
    categoryLabel: 'إدارة النظام والطرفية',
    imagePath: '/assets/screenshots/settings.jpg',
    timestamp: 50.5,
    formattedTime: '00:50',
    summary:
      'لوحة إعدادات متكاملة لتخصيص المظهر والخلفيات والاتصالات، واستعراض مواصفات الجهاز الفعلية مثل عدد الأنوية، دقة الشاشة، وإصدار النظام مع خيار إعادة ضبط المصنع.',
    highlights: [
      'تخصيص الخلفية بين درجات الأخضر والأبيض',
      'قراءة مباشرة لعدد الأنوية ودقة الشاشة من الجسر البرمجي',
      'إدارة شبكات الواي فاي والبلوتوث بمرونة',
    ],
  },
  {
    id: 'about',
    title: 'نافذة عن النظام وملف التكوين',
    category: 'system',
    categoryLabel: 'إدارة النظام والطرفية',
    imagePath: '/assets/screenshots/about.jpg',
    timestamp: 55.5,
    formattedTime: '00:55',
    summary:
      'تعرض هوية الإصدار PEMDAS OS 1.0 وبيانات المشروع الأكاديمي بجامعة أسيوط الأهلية، مع زر مباشر لفتح ملف النظام النصي المسطح (pemdas.sys) ومجلد النظام.',
    highlights: [
      'وصول شفاف لملف النظام الأساسي pemdas.sys',
      'توثيق كامل للإصدار 1.0 وهيكلية البناء',
      'تكامل مباشر مع مدير الملفات لاستعراض مجلد النظام',
    ],
  },
];

export const OS_TREE_NODES: OsTreeNode[] = [
  {
    id: 'unix',
    name: 'UNIX',
    arabicName: 'جذر أنظمة يونكس التاريخي',
    year: '1969',
    parent: null,
    branch: 'unix',
    role: 'الأصل التاريخي ومصدر الفلسفة المعمارية',
    explanation:
      'تأسس في مختبرات بيل، ووضع القواعد الذهبية لأنظمة التشغيل الحديثة: تعدد المهام، إدارة الصلاحيات، وفلسفة "كل شيء في النظام يُعامل كملف".',
    connectionToPemdas:
      'يرث PEMDAS OS عبر لينكس بنية الصلاحيات والملفات المسطحة مثل pemdas.sys المستلهمة من فلسفة يونكس.',
  },
  {
    id: 'windows',
    name: 'Windows NT',
    arabicName: 'عائلة ويندوز (مسار مستقل)',
    year: '1993',
    parent: null,
    branch: 'windows',
    role: 'مسار تجاري مغلق المصدر موازٍ',
    explanation:
      'نظام تشغيل تجاري مغلق المصدر يعتمد على نواة هجينة خاصة بشركة مايكروسوفت، ومصمم بعيداً عن معمارية يونكس ولينكس.',
    connectionToPemdas:
      'على عكس ويندوز المغلق، اختار PEMDAS OS المسار الحر مفتوح المصدر ليكون قابلاً للتخصيص الكامل في النواة والجدولة.',
  },
  {
    id: 'bsd',
    name: 'BSD / macOS',
    arabicName: 'فرع BSD وماك أو إس',
    year: '1977 / 2001',
    parent: 'unix',
    branch: 'unix',
    role: 'فرع يونكس المستخدم في أنظمة أبل والخوادم',
    explanation:
      'تفرع مباشرة من كود يونكس الأصلي، وتعتمد عليه أنظمة FreeBSD و OpenBSD وكذلك نواة Darwin التي يقوم عليها macOS.',
    connectionToPemdas:
      'يشترك مع PEMDAS في النسب التاريخي ليونكس، لكن PEMDAS يتجه إلى نواة Linux المفتوحة الأكثر انتشاراً ودعماً للعتاد.',
  },
  {
    id: 'linux',
    name: 'Linux Kernel',
    arabicName: 'نواة لينكس الحرة',
    year: '1991',
    parent: 'unix',
    branch: 'linux',
    role: 'النواة الأساسية التي تحكم العتاد والذاكرة',
    explanation:
      'ابتكرها لينوس تورفالدس كبديل حر ومفتوح المصدر متوافق مع معايير يونكس. اليوم تشغّل النواة أغلب خوادم الإنترنت والهواتف والحواسيب الخارقة.',
    connectionToPemdas:
      'هي القلب الفعلي لنظام PEMDAS OS؛ حيث يتصل جسر التعريفات الخاص بنا بها لإدارة المعالج والذاكرة والأجهزة.',
  },
  {
    id: 'redhat',
    name: 'Red Hat / Fedora',
    arabicName: 'عائلة ريد هات وفيدورا',
    year: '1994',
    parent: 'linux',
    branch: 'linux',
    role: 'فرع مؤسسي يعتمد حزم RPM',
    explanation:
      'توزيعات لينكس موجهة غالباً للشركات والخوادم الكبرى وتستخدم نظام إدارة الحزم RPM.',
    connectionToPemdas:
      'تُظهر تنوع شجرة لينكس، بينما فضلنا عائلة Debian/Ubuntu لمرونتها وسهولة بناء بيئة سطح المكتب عليها.',
  },
  {
    id: 'arch',
    name: 'Arch Linux',
    arabicName: 'أرتش لينكس',
    year: '2002',
    parent: 'linux',
    branch: 'linux',
    role: 'توزيعة ذات تحديث مستمر للمتقدمين',
    explanation:
      'توزيعة خفيفة تُبنى من الصفر حسب رغبة المستخدم بنظام تحديث متدحرج (Rolling Release).',
    connectionToPemdas:
      'ممتازة للتجارب المتقدمة، لكن PEMDAS OS يحتاج قاعدة مستقرة وموثوقة في التوزيعات التعليمية واليومية.',
  },
  {
    id: 'debian',
    name: 'Debian',
    arabicName: 'توزيعة ديبيان الأم',
    year: '1993',
    parent: 'linux',
    branch: 'linux',
    role: 'الأم الكبرى لأكثر التوزيعات استقراراً',
    explanation:
      'إحدى أقدم وأرسخ توزيعات لينكس، تشتهر بثباتها العالي ونظام الحزم DEB الذي تعتمد عليه مئات الأنظمة.',
    connectionToPemdas:
      'من جذور Debian نستمد استقرار الحزم وسهولة الصيانة وبناء ملف الأيزو.',
  },
  {
    id: 'ubuntu',
    name: 'Ubuntu',
    arabicName: 'توزيعة أوبنتو (القاعدة المباشرة)',
    year: '2004',
    parent: 'debian',
    branch: 'linux',
    role: 'القاعدة المباشرة التي بُني عليها PEMDAS OS',
    explanation:
      'توزيعة مشتقة من Debian قدمت سهولة الاستخدام، دعم التعريفات الواسع، ومستودعات البرمجيات الضخمة لملايين المستخدمين.',
    connectionToPemdas:
      'اختارها قائد الفريق محمد علاء خلف لتكون الأرضية الصلبة لنظام PEMDAS OS، مما وفر بيئة موثوقة لنبني فوقها واجهتنا وجدولتنا.',
  },
  {
    id: 'pemdas',
    name: 'PEMDAS OS 1.0',
    arabicName: 'نظام PEMDAS OS (نظامنا)',
    year: '2026',
    parent: 'ubuntu',
    branch: 'pemdas',
    role: 'قمة الشجرة: تجربة عربية + جدولة رياضية',
    explanation:
      'نظام تشغيل عربي متكامل مبني فوق Ubuntu ونواة Linux، يجمع بين واجهة عربية أنيقة بروح خضراء، جسر تعريفات مخصص، وفلسفة PEMDAS في ترتيب أولويات التنفيذ.',
    connectionToPemdas:
      'هنا يتجسد ابتكار الفريق: أخذنا قوة Linux واستقرار Ubuntu وأضفنا عليهما تجربة عربية حقيقية ومنطق جدولة مستوحى من الرياضيات.',
  },
];

export const LINUX_CONCEPTS: LinuxConcept[] = [
  {
    index: '01',
    title: 'ما هي نواة Linux ببساطة؟',
    subtitle: 'المايسترو الصامت بين الهاردوير والبرامج',
    analogy: 'تخيل مطعماً مزدحماً: التطبيقات هي الزبائن، والهاردوير هو المطبخ، والنواة هي مدير الصالة الذكي.',
    details:
      'نواة لينكس ليست نظاماً كاملاً بحد ذاتها، بل هي الطبقة البرمجية الأعمق التي تخاطب المعالج والرام وكرت الشاشة والقرص الصلب مباشرة، وتوزع الموارد بأمان بين البرامج دون أن يتعارض برنامج مع آخر.',
  },
  {
    index: '02',
    title: 'ما الفرق بين النواة والتوزيعة (Ubuntu)؟',
    subtitle: 'لماذا لا نستخدم النواة وحدها؟',
    analogy: 'النواة هي محرك السيارة القوي، والتوزيعة مثل Ubuntu هي الهيكل والمقود ومقعد السائق.',
    details:
      'أوبنتو (Ubuntu) تأخذ نواة لينكس وتضيف إليها أدوات إدارة الحزم، مكتبات التشغيل، ودعماً واسعاً لتعريفات الأجهزة. وبناء نظامنا فوق أوبنتو يعني أننا ورثنا استقراراً عالمياً ومستودعاً ضخماً جاهزاً للتطوير.',
  },
  {
    index: '03',
    title: 'كيف أضفنا بصمة PEMDAS OS؟',
    subtitle: 'الهوية العربية والجدولة الذكية',
    analogy: 'أعدنا هندسة لوحة القيادة بالكامل لتتحدث العربية، مع ناقل حركة يرتب الأولويات بقاعدة PEMDAS.',
    details:
      'لم نكتفِ بتغيير الألوان؛ بل بنينا واجهة عربية من الصفر (RTL)، وجسر تعريفات يربط الواجهة بالنواة والعتاد، وطرفية عربية، ونظام أولويات يعطي ما بداخل "الأقواس" — أي ما تفعله أنت الآن — الصدارة المطلقة.',
  },
];
