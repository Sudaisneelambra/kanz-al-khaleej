// Extracted PDF assets organized by category
import knEmblemImg from '../assets/pdf-extract/logo/page01-kn-emblem.png';
import coverHeroImg from '../assets/pdf-extract/hero/page01-cover-hero.jpg';
import aboutTeamImg from '../assets/pdf-extract/hero/page02-about-team.jpg';
import tailoringBackcoverImg from '../assets/pdf-extract/hero/page20-tailoring-backcover.jpg';

// Corporate (Pages 5 & 6)
import coatSuitImg from '../assets/pdf-extract/corporate/page05-coat-suit.jpg';
import corporateLineupImg from '../assets/pdf-extract/corporate/page05-corporate-lineup.jpg';
import companyBannerImg from '../assets/pdf-extract/corporate/page06-company-banner.jpg';
import dressShirtsImg from '../assets/pdf-extract/corporate/page06-dress-shirts.jpg';

// Industrial (Pages 7, 16, 18)
import workwearSuitsImg from '../assets/pdf-extract/industrial/page07-workwear-suits.jpg';
import workshopTeamImg from '../assets/pdf-extract/industrial/page07-workshop-team.jpg';
import industrialHiVisCoverallsImg from '../assets/pdf-extract/industrial/page16-hi-vis-coveralls.jpg';
import hoodiesEyewearImg from '../assets/pdf-extract/industrial/page18-hoodies-eyewear.jpg';
import safetyGlovesImg from '../assets/pdf-extract/industrial/page18-safety-gloves.jpg';

// Healthcare (Pages 8, 9, 10)
import hospitalBannerImg from '../assets/pdf-extract/healthcare/page08-hospital-banner.jpg';
import labCoatsImg from '../assets/pdf-extract/healthcare/page08-lab-coats.jpg';
import scrubsCapsImg from '../assets/pdf-extract/healthcare/page09-scrubs-caps.jpg';
import medicalScrubsImg from '../assets/pdf-extract/healthcare/page10-medical-scrubs.jpg';

// Hospitality & Restaurant (Pages 11, 12, 13)
import restaurantBannerImg from '../assets/pdf-extract/hospitality/page11-restaurant-banner.jpg';
import chefCoatsImg from '../assets/pdf-extract/hospitality/page11-chef-coats.jpg';
import apronsChefImg from '../assets/pdf-extract/hospitality/page11-aprons-chef.jpg';
import chefAccessoriesImg from '../assets/pdf-extract/hospitality/page12-chef-accessories.jpg';
import waiterServiceImg from '../assets/pdf-extract/hospitality/page13-waiter-service.jpg';

// Security (Page 14)
import securityBannerImg from '../assets/pdf-extract/security/page14-security-banner.jpg';
import securityGearImg from '../assets/pdf-extract/security/page14-security-gear.jpg';

// Safety (Page 15)
import hiVisVestsImg from '../assets/pdf-extract/safety/page15-hi-vis-vests.jpg';
import safetyCoverallsImg from '../assets/pdf-extract/safety/page15-safety-coveralls.jpg';

// Firefighter (Page 17)
import firefighterBannerImg from '../assets/pdf-extract/firefighter/page17-firefighter-banner.jpg';
import turnoutGearImg from '../assets/pdf-extract/firefighter/page17-turnout-gear.jpg';
import fireSuitsImg from '../assets/pdf-extract/firefighter/page17-fire-suits.jpg';

// Polo T-Shirts (Pages 19, 20)
import poloBannerImg from '../assets/pdf-extract/polo/page19-polo-banner.jpg';
import poloShirtsImg from '../assets/pdf-extract/polo/page19-polo-shirts.jpg';
import poloCustomImg from '../assets/pdf-extract/polo/page20-polo-custom.jpg';

export type Language = 'en' | 'ar';

export interface BilingualText {
  en: string;
  ar: string;
}

export const BRAND_ASSETS = {
  knEmblemImg,
  coverHeroImg,
  aboutTeamImg,
  tailoringBackcoverImg,
};

export const BRAND_INFO = {
  name: {
    en: 'Kanz Al Khaleej Uniforms Est.',
    ar: 'مؤسسة كنز الخليج للزي الموحد',
  },
  shortName: {
    en: 'KANZ AL KHALEEJ',
    ar: 'كنز الخليج',
  },
  tagline: {
    en: 'Leading Uniform Solutions in Saudi Arabia',
    ar: 'الحلول الرائدة للزي الموحد في المملكة العربية السعودية',
  },
  contact: {
    tel: '0135034400',
    mob: '0530747038',
    email: 'sales.kenzauniforms@gmail.com',
    web: 'www.kenzauniforms.com',
    address: {
      en: 'Building No. 2548, Al Mustashfa Street, Al Qazaz Dist., Postal Code 32244, Dammam, Kingdom of Saudi Arabia',
      ar: 'رقم المبنى: ٢٥٤٨، الشارع: المستشفى، الحي: حي القزاز، الرمز البريدي: ٣٢٢٤٤، المدينة: الدمام، المملكة العربية السعودية',
    },
    city: {
      en: 'Dammam, Kingdom of Saudi Arabia',
      ar: 'الدمام، المملكة العربية السعودية',
    },
  },
};

export const ABOUT_CONTENT = {
  heading: {
    en: 'About Kanz Al Khaleej Uniforms Est.',
    ar: 'عن مؤسسة كنز الخليج للزي الموحد',
  },
  paragraphs: [
    {
      en: 'KANZ AL KHALEEJ UNIFORMS EST. is one of the leading uniform manufacturers and suppliers in Saudi Arabia, specializing in designing and producing high-quality, durable, and stylish uniforms for various industries. With a commitment to excellence, innovation, and customer satisfaction, we cater to the needs of sectors such as corporate, healthcare, hospitality, education, and industrial.',
      ar: 'كنز الخليج للزي الموحد هي واحدة من الشركات الرائدة في المملكة العربية السعودية في مجال تصنيع وتوريد الزي الموحد، حيث نتخصص في تصميم وإنتاج أزياء موحدة عالية الجودة، متينة وأنيقة لمختلف القطاعات. ومن خلال التزامنا بالتميز والابتكار ورضا العملاء، نخدم احتياجات قطاعات مثل الشركات، والرعاية الصحية، والضيافة، والتعليم، والصناعات.',
    },
    {
      en: 'Our mission is to provide customized uniform solutions that reflect the professionalism and brand identity of our clients. Using premium materials and advanced production techniques, we ensure that every product meets the highest standards of quality and comfort.',
      ar: 'تتمثل رسالتنا في توفير حلول زي موحد مخصصة تعكس الاحترافية وهوية العلامة التجارية لعملائنا. باستخدام مواد عالية الجودة وتقنيات إنتاج متقدمة، نضمن أن كل منتج يلبي أعلى معايير الجودة والراحة.',
    },
    {
      en: 'At KANZ AL KHALEEJ, we are dedicated to sustainable practices, timely delivery, and exceptional service, making us the preferred choice for businesses across Saudi Arabia.',
      ar: 'في كنز الخليج، نحن ملتزمون بالممارسات المستدامة والتسليم في الوقت المحدد وخدمة استثنائية، مما يجعلنا الخيار المفضل للشركات في جميع أنحاء المملكة العربية السعودية.',
    },
  ],
  highlights: [
    { en: 'Premium Fabrics & Tailoring', ar: 'أقمشة فاخرة وخياطة متقنة' },
    { en: 'Custom Logo Embroidery', ar: 'تطريز مخصص للشعارات' },
    { en: 'Timely Kingdom-Wide Delivery', ar: 'تسليم في الوقت المحدد لجميع مناطق المملكة' },
    { en: 'Sustainable Production', ar: 'ممارسات إنتاج مستدامة' },
  ],
};

export const VISION_MISSION = {
  vision: {
    title: { en: 'Our Vision', ar: 'الرؤية' },
    text: {
      en: 'To be the premier uniform solutions provider in Saudi Arabia, recognized for delivering innovative, high-quality, and sustainable uniform products that meet the needs of diverse industries, while contributing to the growth and success of our clients and partners.',
      ar: 'أن نكون المزود الرائد للزي الموحد في المملكة العربية السعودية، معترفاً بنا لتقديم منتجات مبتكرة عالية الجودة ومستدامة تلبي احتياجات مختلف القطاعات، مع المساهمة في نمو ونجاح عملائنا وشركائنا.',
    },
  },
  missionTitle: { en: 'Mission & Core Pillars', ar: 'الرسالة والركائز الأساسية' },
  pillars: [
    {
      id: 'customer',
      title: { en: 'Customer-Centric Approach', ar: 'نهج يركز على العميل' },
      description: {
        en: "Deliver customized, durable, and high-quality uniforms tailored to our clients' unique needs, ensuring exceptional satisfaction.",
        ar: 'تقديم أزياء موحدة مخصصة ومتينة وعالية الجودة تلبي الاحتياجات الفريدة لعملائنا، مع ضمان رضا استثنائي.',
      },
    },
    {
      id: 'quality',
      title: { en: 'Quality and Reliability', ar: 'الجودة والموثوقية' },
      description: {
        en: 'Uphold the highest standards of craftsmanship, using premium materials to produce uniforms that are both functional and stylish.',
        ar: 'الالتزام بأعلى معايير الحرفية، واستخدام مواد عالية الجودة لإنتاج أزياء موحدة تجمع بين الوظائف والأناقة.',
      },
    },
    {
      id: 'sustainability',
      title: { en: 'Sustainability', ar: 'الاستدامة' },
      description: {
        en: 'Integrate environmentally friendly practices into our production processes, contributing to a greener future.',
        ar: 'دمج الممارسات الصديقة للبيئة في عمليات الإنتاج لدينا، والمساهمة في مستقبل أكثر خضرة.',
      },
    },
    {
      id: 'innovation',
      title: { en: 'Innovation and Growth', ar: 'الابتكار والنمو' },
      description: {
        en: "Continuously innovate to stay ahead of industry trends, providing cutting-edge uniform solutions that enhance our clients' brand image.",
        ar: 'الابتكار المستمر لمواكبة اتجاهات الصناعة، وتوفير حلول زي موحد متقدمة تعزز صورة العلامة التجارية لعملائنا.',
      },
    },
    {
      id: 'service',
      title: { en: 'Excellence in Service', ar: 'التميز في الخدمة' },
      description: {
        en: 'Build long-term relationships with clients by offering reliable delivery, competitive pricing, and exceptional customer service.',
        ar: 'بناء علاقات طويلة الأمد مع العملاء من خلال تقديم خدمات موثوقة، وأسعار تنافسية، وخدمة عملاء مميزة.',
      },
    },
  ],
};

export interface ServiceGroup {
  id: string;
  title: BilingualText;
  items: BilingualText[];
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'corporate',
    title: { en: 'Corporate', ar: 'الأزياء المؤسسية والشركات' },
    items: [
      { en: 'Suits', ar: 'البدل الرسمية' },
      { en: 'Jackets', ar: 'السترات والجاكيتات' },
      { en: 'Aviation', ar: 'أزياء الطيران' },
      { en: 'Shirts & Blouse', ar: 'القمصان والبلوزات' },
      { en: 'Trousers', ar: 'البناطيل الرسمية' },
      { en: 'Skirts', ar: 'التنانير الرسمية' },
    ],
  },
  {
    id: 'health-spa',
    title: { en: 'Health & Spa', ar: 'الصحة والسبا' },
    items: [
      { en: 'Health Care', ar: 'الرعاية الصحية' },
      { en: 'Trousers & Shorts', ar: 'البناطيل والشورتات الطبية' },
      { en: 'Scrubs', ar: 'السكراب الطبي' },
      { en: 'Tunics', ar: 'التونيك الطبي والسبا' },
    ],
  },
  {
    id: 'trade',
    title: { en: 'Trade & Sectors', ar: 'القطاعات التجارية والمهنية' },
    items: [
      { en: 'Educational', ar: 'الزي المدرسي والتعليمي' },
      { en: 'Industrial', ar: 'الأزياء الصناعية' },
      { en: 'Sports', ar: 'الأزياء الرياضية' },
      { en: 'Promotional', ar: 'الملابس الترويجية' },
      { en: 'Military', ar: 'الأزياء العسكرية' },
      { en: 'Restaurant', ar: 'أزياء المطاعم والطهاة' },
      { en: 'Hotel & Resorts', ar: 'الفنادق والمنتجعات' },
      { en: 'Cleaning', ar: 'طاقم النظافة' },
      { en: 'Housekeeping', ar: 'التدبير الفندقي' },
      { en: 'Security', ar: 'الأمن والحراسات' },
    ],
  },
  {
    id: 'custom',
    title: { en: 'Custom & Tailoring', ar: 'التفصيل والتخصيص' },
    items: [
      { en: 'Embroidery', ar: 'التطريز المخصص' },
      { en: 'Fabric & Textiles', ar: 'الأقمشة والمنسوجات' },
      { en: 'Resizing & Alteration', ar: 'تعديل المقاسات والخياطة' },
      { en: 'Custom Wear', ar: 'أزياء مصممة حسب الطلب' },
      { en: 'Caps & Belts', ar: 'القبعات والأحزمة' },
      { en: 'Flags & National Day Wear', ar: 'الأعلام وأزياء اليوم الوطني' },
      { en: 'Winter Jackets', ar: 'الجاكيتات الشتوية' },
      { en: 'T-Shirts & Polo Shirts', ar: 'التيشيرتات والبولو شيرت' },
    ],
  },
];

export type SectorFilterId =
  | 'all'
  | 'corporate'
  | 'hospital'
  | 'restaurant'
  | 'industrial'
  | 'safety'
  | 'firefighter'
  | 'security'
  | 'polo';

export interface CatalogItem {
  id: string;
  sector: Exclude<SectorFilterId, 'all'>;
  title: BilingualText;
  subtitle: BilingualText;
  image: string;
  isDarkPhoto?: boolean;
  tags: BilingualText[];
}

export const SECTOR_FILTERS: { id: SectorFilterId; label: BilingualText }[] = [
  { id: 'all', label: { en: 'All Catalog', ar: 'جميع الفئات' } },
  { id: 'corporate', label: { en: 'Company & Coat Suit', ar: 'الشركات والبدل' } },
  { id: 'hospital', label: { en: 'Hospital Uniforms', ar: 'المستشفيات والطب' } },
  { id: 'restaurant', label: { en: 'Restaurant & Hospitality', ar: 'المطاعم والضيافة' } },
  { id: 'industrial', label: { en: 'Industrial Workwear', ar: 'العمل الصناعي' } },
  { id: 'safety', label: { en: 'Safety Uniforms', ar: 'السلامة المهنية' } },
  { id: 'firefighter', label: { en: 'Fire Fighter', ar: 'الإطفاء والحماية' } },
  { id: 'security', label: { en: 'Security Guard', ar: 'الأمن والحراسة' } },
  { id: 'polo', label: { en: 'Polo T-Shirts', ar: 'بولو وتيشيرتات' } },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'coat-suit',
    sector: 'corporate',
    title: { en: 'Executive Coat Suits', ar: 'البدل الرسمية التنفيذية' },
    subtitle: {
      en: 'Tailored two-piece business suits crafted for executive offices, aviation, and reception teams.',
      ar: 'بدل عمل رسمية مفصلة بعناية للمكاتب التنفيذية وقطاع الطيران وفرق الاستقبال.',
    },
    image: coatSuitImg,
    tags: [
      { en: 'Suits', ar: 'بدل' },
      { en: 'Executive', ar: 'تنفيذي' },
    ],
  },
  {
    id: 'corporate-lineup',
    sector: 'corporate',
    title: { en: 'Aviation, Trousers & Skirts', ar: 'أزياء الطيران والبناطيل والتنانير' },
    subtitle: {
      en: 'Coordinated corporate trousers, tailored skirts, crimson aviation blazers, and formal blouses.',
      ar: 'بناطيل رسمية وتنانير مفصلة وسترات طيران وبلوزات رسمية متناسقة.',
    },
    image: corporateLineupImg,
    tags: [
      { en: 'Aviation', ar: 'طيران' },
      { en: 'Trousers & Skirts', ar: 'بناطيل وتنانير' },
    ],
  },
  {
    id: 'company-banner',
    sector: 'corporate',
    title: { en: 'Company Uniform Programs', ar: 'برامج الزي الموحد للشركات' },
    subtitle: {
      en: 'Unified corporate identity across departments with consistent fabric grades and branding.',
      ar: 'هوية مؤسسية موحدة لجميع الأقسام مع توحيد خامات الأقمشة والشعارات.',
    },
    image: companyBannerImg,
    isDarkPhoto: true,
    tags: [
      { en: 'Company Uniforms', ar: 'زي الشركات' },
      { en: 'B2B Supply', ar: 'توريد شركات' },
    ],
  },
  {
    id: 'dress-shirts',
    sector: 'corporate',
    title: { en: 'Corporate Shirts & Blouses', ar: 'القمصان والبلوزات الرسمية' },
    subtitle: {
      en: 'Breathable cotton-blend formal dress shirts for men and women in crisp white, sky blue, and navy.',
      ar: 'قمصان رسمية من القطن المريح للرجال والنساء بألوان الأبيض والأزرق السماوي والكحلي.',
    },
    image: dressShirtsImg,
    tags: [
      { en: 'Shirts', ar: 'قمصان' },
      { en: 'Blouses', ar: 'بلوزات' },
    ],
  },
  {
    id: 'workwear-suits',
    sector: 'industrial',
    title: { en: 'Industrial Workwear Sets', ar: 'بدل العمل الصناعي' },
    subtitle: {
      en: 'Heavy-duty short and long-sleeve technician sets with utility pockets and reflective striping.',
      ar: 'أطقم فنيين متينة بأكمام قصيرة وطويلة مع جيوب متعددة وأشرطة عاكسة.',
    },
    image: workwearSuitsImg,
    tags: [
      { en: 'Industrial', ar: 'صناعي' },
      { en: 'Technicians', ar: 'فنيون' },
    ],
  },
  {
    id: 'workshop-team',
    sector: 'industrial',
    title: { en: 'Factory & Workshop Uniforms', ar: 'أزياء المصانع والورش' },
    subtitle: {
      en: 'Multi-tone color-coded engineering and maintenance uniforms for factories and logistics hubs.',
      ar: 'أزياء هندسية وصيانة متعددة الألوان للمصانع والمستودعات والمشاريع.',
    },
    image: workshopTeamImg,
    tags: [
      { en: 'Engineering', ar: 'هندسة' },
      { en: 'Maintenance', ar: 'صيانة' },
    ],
  },
  {
    id: 'hospital-banner',
    sector: 'hospital',
    title: { en: 'Hospital & Clinical Teams', ar: 'أزياء المستشفيات والفرق الطبية' },
    subtitle: {
      en: 'Complete medical apparel programs for physicians, nurses, lab technicians, and hospital staff.',
      ar: 'برامج ملابس طبية متكاملة للأطباء والممرضين وفنيي المختبرات وطاقم المستشفى.',
    },
    image: hospitalBannerImg,
    isDarkPhoto: true,
    tags: [
      { en: 'Healthcare', ar: 'رعاية صحية' },
      { en: 'Hospitals', ar: 'مستشفيات' },
    ],
  },
  {
    id: 'lab-coats',
    sector: 'hospital',
    title: { en: 'Doctor Lab Coats & Nurse Coats', ar: 'معاطف الأطباء والمختبرات' },
    subtitle: {
      en: 'Stain-resistant clinical white coats and belted nursing jackets with reinforced pockets.',
      ar: 'معاطف طبية بيضاء مقاومة للبقع وسترات تمريض بجيوب مقواة.',
    },
    image: labCoatsImg,
    tags: [
      { en: 'Lab Coats', ar: 'بالطو طبي' },
      { en: 'Nursing', ar: 'تمريض' },
    ],
  },
  {
    id: 'scrubs-caps',
    sector: 'hospital',
    title: { en: 'Surgical Caps, Scrubs & Gowns', ar: 'أطقم السكراب وأغطية الرأس الجراحية' },
    subtitle: {
      en: 'Antimicrobial surgical caps, V-neck hospital scrubs, nurse tunics, and full isolation gowns.',
      ar: 'قبعات جراحية وأطقم سكراب طبية وتونيك تمريض وأرواب عزل طبية.',
    },
    image: scrubsCapsImg,
    tags: [
      { en: 'Scrubs', ar: 'سكراب' },
      { en: 'Surgical Caps', ar: 'قبعات جراحية' },
    ],
  },
  {
    id: 'medical-scrubs',
    sector: 'hospital',
    title: { en: 'Multi-Color Medical Scrubs', ar: 'أطقم سكراب طبية متعددة الألوان' },
    subtitle: {
      en: 'Department-coded medical scrubs in maroon, navy, teal, and sky blue for clinics and spas.',
      ar: 'أطقم سكراب طبية بألوان العنابي والكحلي والتركواز لتمييز الأقسام الطبية والسبا.',
    },
    image: medicalScrubsImg,
    tags: [
      { en: 'Health & Spa', ar: 'صحة وسبا' },
      { en: 'Tunics', ar: 'تونيك' },
    ],
  },
  {
    id: 'restaurant-banner',
    sector: 'restaurant',
    title: { en: 'Restaurant & Culinary Teams', ar: 'أزياء المطاعم والطهاة' },
    subtitle: {
      en: 'Professional kitchen and front-of-house apparel built for heat, hygiene, and brand flair.',
      ar: 'ملابس مطابخ وضيافة احترافية مصممة لتحمل الحرارة والحفاظ على الأناقة والنظافة.',
    },
    image: restaurantBannerImg,
    isDarkPhoto: true,
    tags: [
      { en: 'Restaurant', ar: 'مطاعم' },
      { en: 'Hospitality', ar: 'ضيافة' },
    ],
  },
  {
    id: 'chef-coats',
    sector: 'restaurant',
    title: { en: 'Signature Chef Jackets', ar: 'جاكيتات الشيف الاحترافية' },
    subtitle: {
      en: 'Double-breasted white, crimson-trimmed, and black culinary jackets with breathable panels.',
      ar: 'جاكيتات طهاة مزدوجة الصدر باللون الأبيض والأسود والمطعم بالأحمر.',
    },
    image: chefCoatsImg,
    tags: [
      { en: 'Chef Coats', ar: 'جاكيت شيف' },
      { en: 'Culinary', ar: 'مطابخ' },
    ],
  },
  {
    id: 'aprons-chef',
    sector: 'restaurant',
    title: { en: 'Bistro Aprons & Crimson Chef Wear', ar: 'مرايل الضيافة وجاكيتات الشيف الحمراء' },
    subtitle: {
      en: 'Full-length bib aprons, waist server aprons, and branded red culinary coats.',
      ar: 'مرايل كاملة ومرايل خصر للخدمة مع جاكيتات طهاة حمراء مطرزة.',
    },
    image: apronsChefImg,
    tags: [
      { en: 'Aprons', ar: 'مرايل' },
      { en: 'Cafe & Bistro', ar: 'كافيهات' },
    ],
  },
  {
    id: 'chef-accessories',
    sector: 'restaurant',
    title: { en: 'Chef Hats, Ties & Server Vests', ar: 'قبعات الطهاة وصديريات الضيافة' },
    subtitle: {
      en: 'Pleated chef toques, neckerchief scarves, tailored waiter vests, and banquet uniforms.',
      ar: 'قبعات طهاة وأوشحة عنق وصديريات نادل وأزياء قاعات الضيافة.',
    },
    image: chefAccessoriesImg,
    tags: [
      { en: 'Hotel & Resorts', ar: 'فنادق ومنتجعات' },
      { en: 'Accessories', ar: 'إكسسوارات' },
    ],
  },
  {
    id: 'waiter-service',
    sector: 'restaurant',
    title: { en: 'Hospitality Service & Chef Trousers', ar: 'أزياء طاقم الخدمة وبناطيل الطهاة' },
    subtitle: {
      en: 'Formal waiter vests, Mandarin-collar service tunics, and striped/black kitchen trousers.',
      ar: 'أزياء خدمة المطاعم والسترات الرسمية وبناطيل المطبخ المخططة والسوداء.',
    },
    image: waiterServiceImg,
    tags: [
      { en: 'Waiter Uniforms', ar: 'طاقم الخدمة' },
      { en: 'Chef Pants', ar: 'بناطيل مطبخ' },
    ],
  },
  {
    id: 'security-banner',
    sector: 'security',
    title: { en: 'Security Guard Divisions', ar: 'أزياء الأمن والحراسات' },
    subtitle: {
      en: 'Commanding security uniforms engineered for visibility, discipline, and daily comfort.',
      ar: 'أزياء أمنية رسمية مصممة للانضباط والمظهر المهيب والراحة طوال ساعات العمل.',
    },
    image: securityBannerImg,
    isDarkPhoto: true,
    tags: [
      { en: 'Security', ar: 'أمن' },
      { en: 'Facility Guard', ar: 'حراسة منشآت' },
    ],
  },
  {
    id: 'security-gear',
    sector: 'security',
    title: { en: 'Security Shirts, Caps & Epaulets', ar: 'قمصان الأمن والقبعات والرتب' },
    subtitle: {
      en: 'Complete tactical security shirts, berets, peaked officer caps, neckties, and rank shoulder boards.',
      ar: 'قمصان أمنية وقبعات عسكرية وربطات عنق وكتافيات رتب وشارات أمنية.',
    },
    image: securityGearImg,
    tags: [
      { en: 'Caps & Belts', ar: 'قبعات وأحزمة' },
      { en: 'Epaulets', ar: 'كتافيات' },
    ],
  },
  {
    id: 'hi-vis-vests',
    sector: 'safety',
    title: { en: 'Hi-Vis Safety Vests & Reflective Shirts', ar: 'سترات السلامة العاكسة والقمصان الوقائية' },
    subtitle: {
      en: 'ANSI-grade orange and neon lime reflective vests, X-back harnesses, and navy safety shirts.',
      ar: 'سترات سلامة عالية الوضوح بأشرطة عاكسة وأحزمة وقمصان عمل عاكسة.',
    },
    image: hiVisVestsImg,
    tags: [
      { en: 'Hi-Vis Vests', ar: 'سترات عاكسة' },
      { en: 'Site Safety', ar: 'سلامة المواقع' },
    ],
  },
  {
    id: 'safety-coveralls',
    sector: 'safety',
    title: { en: 'Reflective Safety Coveralls', ar: 'أفرولات السلامة العاكسة' },
    subtitle: {
      en: 'Full-body flame-retardant and high-visibility coveralls in orange, royal blue, and red.',
      ar: 'أفرولات عمل كاملة عالية الوضوح ومقاومة للظروف الصناعية الصعبة.',
    },
    image: safetyCoverallsImg,
    tags: [
      { en: 'Coveralls', ar: 'أفرولات' },
      { en: 'Oil & Gas', ar: 'نفط وغاز' },
    ],
  },
  {
    id: 'industrial-hi-vis',
    sector: 'industrial',
    title: { en: 'Industrial PPE & Reflective Suits', ar: 'معدات الحماية والبدل العاكسة' },
    subtitle: {
      en: 'Two-piece reflective overalls, hard hats, chemical protection suits, and multi-pocket vests.',
      ar: 'أفرولات عاكسة وخوذات سلامة وبدل حماية ومعدات وقاية متكاملة.',
    },
    image: industrialHiVisCoverallsImg,
    tags: [
      { en: 'PPE Supply', ar: 'معدات وقاية' },
      { en: 'Construction', ar: 'إنشاءات' },
    ],
  },
  {
    id: 'firefighter-banner',
    sector: 'firefighter',
    title: { en: 'Fire Fighter & Emergency Response', ar: 'أزياء الإطفاء والاستجابة للطوارئ' },
    subtitle: {
      en: 'Thermal-protective firefighter turnout ensembles designed for extreme heat and rescue operations.',
      ar: 'بدل إطفاء مقاومة للحرارة العالية ومصممة لعمليات الإنقاذ والطوارئ.',
    },
    image: firefighterBannerImg,
    isDarkPhoto: true,
    tags: [
      { en: 'Fire Fighter', ar: 'إطفاء' },
      { en: 'Thermal Protection', ar: 'حماية حرارية' },
    ],
  },
  {
    id: 'turnout-gear',
    sector: 'firefighter',
    title: { en: 'Turnout Gear, Helmets & Boots', ar: 'تجهيزات الإطفاء والخوذات والأحذية' },
    subtitle: {
      en: 'Complete firefighter gear including protective hoods, reflective jackets, helmets, gloves, and boots.',
      ar: 'معدات إطفاء متكاملة تشمل أغطية الرأس والسترات والخوذات والقفازات والأحذية.',
    },
    image: turnoutGearImg,
    tags: [
      { en: 'Turnout Gear', ar: 'بدل إطفاء' },
      { en: 'Safety Boots', ar: 'أحذية سلامة' },
    ],
  },
  {
    id: 'fire-suits',
    sector: 'firefighter',
    title: { en: 'FR Suits & Arc-Rated Workwear', ar: 'بدل مقاومة للحريق وملابس العمل' },
    subtitle: {
      en: 'Multi-layer orange, tan, and black fire suits alongside navy FR coveralls and utility shirts.',
      ar: 'بدل إطفاء متعددة الطبقات مع أفرولات وقمصان مقاومة للاشتعال.',
    },
    image: fireSuitsImg,
    tags: [
      { en: 'FR Certified', ar: 'مقاوم للحريق' },
      { en: 'Industrial FR', ar: 'سلامة صناعية' },
    ],
  },
  {
    id: 'hoodies-eyewear',
    sector: 'industrial',
    title: { en: 'Winter Jackets, Hoodies & Eyewear', ar: 'الجاكيتات الشتوية ونظارات السلامة' },
    subtitle: {
      en: 'Heavyweight zip work hoodies, cold-weather site jackets, and impact-rated safety goggles.',
      ar: 'جاكيتات وهوديز شتوية للعمل الميداني مع نظارات حماية وسلامة مهنية.',
    },
    image: hoodiesEyewearImg,
    tags: [
      { en: 'Winter Jackets', ar: 'جاكيتات شتوية' },
      { en: 'Safety Goggles', ar: 'نظارات سلامة' },
    ],
  },
  {
    id: 'safety-gloves',
    sector: 'industrial',
    title: { en: 'Industrial Safety Gloves', ar: 'قفازات السلامة الصناعية' },
    subtitle: {
      en: 'Grip-coated, cut-resistant, and heavy cotton work gloves for warehouses and plant operations.',
      ar: 'قفازات عمل مقاومة للقطع ومبطنة لمناولة المواد وعمليات المصانع.',
    },
    image: safetyGlovesImg,
    tags: [
      { en: 'Work Gloves', ar: 'قفازات عمل' },
      { en: 'Warehouse', ar: 'مستودعات' },
    ],
  },
  {
    id: 'polo-shirts',
    sector: 'polo',
    title: { en: 'Solid & Zip-Collar Polo Shirts', ar: 'قمصان بولو سادة وبسحاب' },
    subtitle: {
      en: 'Breathable pique cotton polos available in vibrant corporate colors with custom chest branding.',
      ar: 'قمصان بولو قطنية مسامية بألوان متعددة مع إمكانية طباعة وتطريز الشعار.',
    },
    image: poloShirtsImg,
    tags: [
      { en: 'Pique Cotton', ar: 'قطن بيكيه' },
      { en: 'Sports & Trade', ar: 'رياضي وتجاري' },
    ],
  },
  {
    id: 'polo-custom',
    sector: 'polo',
    title: { en: 'Custom Embroidered Polo Collection', ar: 'تشكيلة بولو مطرزة حسب الطلب' },
    subtitle: {
      en: 'Contrast-trim and raglan sleeve polo shirts customized with high-density company embroidery.',
      ar: 'قمصان بولو بتفاصيل متباينة وتطريز عالي الدقة لهوية علامتكم التجارية.',
    },
    image: poloCustomImg,
    tags: [
      { en: 'Embroidery', ar: 'تطريز' },
      { en: 'Custom Wear', ar: 'تفصيل خاص' },
    ],
  },
];

export const UI_COPY = {
  nav: {
    about: { en: 'About', ar: 'من نحن' },
    vision: { en: 'Vision & Mission', ar: 'الرؤية والرسالة' },
    services: { en: 'Services', ar: 'الخدمات' },
    catalog: { en: 'Catalog', ar: 'الكتالوج' },
    quote: { en: 'Request Quote', ar: 'طلب عرض سعر' },
  },
  hero: {
    badge: { en: 'Dammam • Kingdom of Saudi Arabia', ar: 'الدمام • المملكة العربية السعودية' },
    ctaPrimary: { en: 'Request a Quote', ar: 'اطلب عرض سعر' },
    ctaSecondary: { en: 'Explore Services & Catalog', ar: 'استكشف الخدمات والكتالوج' },
    stats: [
      { value: '8+', label: { en: 'Core Industry Sectors', ar: 'قطاعات صناعية رئيسية' } },
      { value: '28+', label: { en: 'Specialized Uniform Lines', ar: 'خطوط أزياء متخصصة' } },
      { value: 'KSA', label: { en: 'Kingdom-Wide Delivery', ar: 'توصيل لجميع أنحاء المملكة' } },
    ],
  },
  servicesSection: {
    eyebrow: { en: 'End-to-End Manufacturing & Supply', ar: 'تصنيع وتوريد متكامل' },
    title: { en: 'Comprehensive Uniform Services', ar: 'خدمات الزي الموحد الشاملة' },
    subtitle: {
      en: 'From corporate tailoring and healthcare scrubs to flame-resistant safety gear and precision embroidery.',
      ar: 'من الخياطة المؤسسية والسكراب الطبي إلى معدات السلامة المقاومة للحريق والتطريز الدقيق.',
    },
  },
  catalogSection: {
    eyebrow: { en: 'Product Showcase', ar: 'معرض المنتجات والقطاعات' },
    title: { en: 'Uniform Catalog by Sector', ar: 'كتالوج الأزياء الموحدة حسب القطاع' },
    subtitle: {
      en: 'Filter by industry to inspect our tailored uniform collections and sector-specific apparel.',
      ar: 'تصفح حسب القطاع لاستعراض تشكيلات الأزياء الموحدة المصممة لكل مجال.',
    },
    inquireItem: { en: 'Inquire About This Line', ar: 'استفسر عن هذا القسم' },
  },
  quoteSection: {
    eyebrow: { en: 'Bulk & Custom Orders', ar: 'طلبات الجملة والتفصيل الخاص' },
    title: { en: 'Request a Tailored Uniform Quote', ar: 'اطلب عرض سعر مخصص لشركتك' },
    subtitle: {
      en: 'Share your sector, estimated quantity, and customization requirements. Our Dammam sales team will respond promptly.',
      ar: 'شاركنا قطاع عملك والكمية التقديرية ومتطلبات التخصيص، وسيتواصل معك فريق المبيعات في الدمام.',
    },
  },
};
