import { NavItem, StatItem, IngredientItem, ComparisonRow, TestimonialItem, ComboItem, FooterLinks, ProductItem } from "./types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Trang chủ", href: "#" },
  { label: "Sản phẩm", href: "#" },
  { label: "Công dụng", href: "#" },
  { label: "Thành phần", href: "#" },
  { label: "Đánh giá", href: "#" },
  { label: "Liên hệ", href: "#" },
];

export const STATS: StatItem[] = [
  { value: "50.000+", label: "Khách hàng tin dùng", icon: "users" },
  { value: "4,9/5", label: "Đánh giá thực tế", icon: "star" },
  { value: "52+", label: "Saponin quý hiếm", icon: "leaf" },
  { value: "100%", label: "Từ Sâm Ngọc Linh", icon: "shield" },
];

export const HERO_BADGES: string[] = [
  "Sâm Ngọc Linh Việt Nam",
  "Tăng đề kháng - Giảm mệt mỏi",
  "Không chất bảo quản",
];

export const INGREDIENTS: IngredientItem[] = [
  {
    name: "SÂM NGỌC LINH",
    description:
      "Dược liệu quý hiếm với hơn 52 thành phần hợp chất saponin.",
      image: "/images/san-pham/sam-nl.jpg",
  },
  {
    name: "YẾN SÀO TỰ NHIÊN",
    description:
      "Giàu protein và khoáng chất, hỗ trợ bồi bổ cơ thể và làm đẹp da.",
      image: "/images/san-pham/yen-sam.jpg",
  },
  {
    name: "THẢO MỘC TỰ NHIÊN",
    description:
      "Giúp thanh lọc cơ thể, hỗ trợ tiêu hóa và tạo vị dễ uống.",
      image: "/images/san-pham/thao_moc.jpg",
  },
];
export const COMPARISON_ROWS: ComparisonRow[] = [
  { label: "Nguồn nguyên liệu" },
  { label: "Hàm lượng hoạt chất" },
  { label: "Đa dạng sản phẩm" },
  { label: "Khả năng sử dụng hằng ngày" },
  { label: "Độ an toàn" },
];

export const OUR_FEATURES: string[] = [
  "Sâm Ngọc Linh chuẩn Việt Nam",
  "Hơn 52 Saponin quý hiếm",
  "Đa dạng: trà, nước, yến sâm",
  "Dễ sử dụng mỗi ngày",
  "Không chất bảo quản",
];

export const THEIR_FEATURES: string[] = [
  "Nguyên liệu pha trộn",
  "Ít hoạt chất",
  "Ít lựa chọn sản phẩm",
  "Khó sử dụng lâu dài",
  "Có chất bảo quản",
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Anh Tuấn",
    role: "Doanh nhân",
    rating: 5,
    quote:
      "Mình dùng nước sâm mỗi ngày, cảm thấy cơ thể đỡ mệt và tỉnh táo hơn rõ rệt.",
  },
  {
    name: "Chị Yến",
    role: "Nhân viên văn phòng",
    rating: 5,
    quote:
      "Trà sâm dễ uống, giúp mình thư giãn buổi tối và ngủ ngon hơn.",
  },
  {
    name: "Anh Huy",
    role: "Kinh doanh",
    rating: 5,
    quote:
      "Yến sâm mình mua biếu gia đình, ai cũng khen chất lượng và tiện lợi.",
  },
];

export const COMBOS: ComboItem[] = [
  {
    name: "COMBO TRÀ SÂM",
    price: "390.000đ",
    quantity: "Hộp 20 gói",
    features: [
      "Trà túi lọc tiện lợi",
      "Giúp thư giãn, dễ ngủ",
      "Phù hợp dùng mỗi ngày",
      "Dễ pha, dễ uống",
    ],
    highlight: false,
    image: "/images/san-pham/combo-tra-sam.png",
  },
  {
    name: "COMBO NƯỚC SÂM",
    price: "720.000đ",
    quantity: "12 chai x 100ml",
    features: [
      "Dạng nước hấp thụ nhanh",
      "Tăng năng lượng, giảm mệt mỏi",
      "Tiện lợi mang theo",
      "Freeship toàn quốc",
    ],
    highlight: true,
    image: "/images/san-pham/combo-nuoc-sam.jpg",
  },
  {
    name: "COMBO YẾN SÂM CAO CẤP",
    price: "1.380.000đ",
    quantity: "Hộp 6 hũ",
    features: [
      "Yến sào kết hợp sâm",
      "Bồi bổ cơ thể chuyên sâu",
      "Phù hợp biếu tặng",
      "Bao bì cao cấp",
    ],
    highlight: false,
    image: "/images/san-pham/combo-yen-sam.png",
  },
];

export const FOOTER_LINKS: FooterLinks = {
  about: ["Về chúng tôi", "Nguồn gốc Sâm Ngọc Linh", "Câu chuyện thương hiệu"],
  quick: ["Trang chủ", "Sản phẩm", "Công dụng", "Đánh giá"],
  policy: [
    "Chính sách đổi trả",
    "Chính sách bảo mật",
    "Điều khoản sử dụng",
    "Chính sách vận chuyển",
  ],
};

export const PRODUCTS: ProductItem[] = [
  {
    id: "tra-sam-20",
    name: "Trà Sâm Ngọc Linh Samtramy — Hộp 20 gói",
    category: "Trà sâm",
    price: "996.667đ",
    unit: "Hộp 20 gói × 2g",
    image: "/images/san-pham/tra-sam.png",
    rating: 5,
    reviewCount: 128,
    badges: [{ label: "Bán chạy", variant: "best" }],
  },
  {
    id: "nuoc-sam-6",
    name: "Nước Sâm Ngọc Linh Samtramy — Hộp 6 chai",
    category: "Nước sâm",
    price: "360.000đ",
    unit: "Hộp 6 chai × 70ml",
    image: "/images/san-pham/nuoc-sam.png",
    rating: 5,
    reviewCount: 97,
    badges: [{ label: "Mới", variant: "new" }],
  },
  {
    id: "yen-sam-12",
    name: "Yến Sâm Ngọc Linh Cao Cấp — Hộp 12 hũ",
    category: "Yến sâm",
    price: "1.380.000đ",
    unit: "Hộp 12 hũ × 70ml",
    image: "/images/san-pham/yen-sam.png",
    rating: 5,
    reviewCount: 29,
    badges: [{ label: "Cao cấp", variant: "best" }],
  },
  {
    id: "thach-sam-10",
    name: "Thạch Sâm Ngọc Linh Collagen — Hộp 10 gói",
    category: "Thạch sâm",
    price: "280.000đ",
    originalPrice: "320.000đ",
    unit: "Hộp 10 gói × 20g",
    image: "/images/san-pham/thach-sam-v2.png",
    rating: 4,
    reviewCount: 72,
    badges: [
      { label: "Mới", variant: "new" },
      { label: "Sale", variant: "sale" },
    ],
  },
  {
    id: "dau-gio-sam",
    name: "Dầu Gió Sâm Ngọc Linh",
    category: "Dầu gió",
    price: "90.000đ",
    unit: "Chai 10ml",
    image: "/images/san-pham/dau-gio.png",
  },
];