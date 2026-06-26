"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE, delay: i * 0.12 },
  }),
};

const PRODUCTS = [
  {
    id: 1,
    name: "Rượu Sâm Ngọc Linh Đặc Biệt",
    volume: "500ml • 40°",
    price: "1.800.000₫",
    tag: "Bán chạy",
    tagColor: "bg-[#C4A468] text-white",
    img: "/san-pham/PREMIUM.png",
    desc: "Ngâm ủ 3 năm, hương vị thuần khiết từ củ sâm tươi thượng hạng.",
  },
  {
    id: 2,
    name: "Rượu Sâm Mật Ong Rừng",
    volume: "500ml • 35°",
    price: "1.400.000₫",
    tag: "Mới",
    tagColor: "bg-[#3a4a36] text-white",
    img: "/san-pham/PREMIUM.png",
    desc: "Kết hợp sâm Ngọc Linh và mật ong rừng nguyên chất, vị ngọt dịu.",
  },
  {
    id: 3,
    name: "Rượu Sâm Hồng Sâm",
    volume: "700ml • 38°",
    price: "2.200.000₫",
    tag: "Cao cấp",
    tagColor: "bg-[#7a3f2a] text-white",
    img: "/san-pham/PREMIUM.png",
    desc: "Hồng sâm chưng cất kép, tăng cường sinh lực và bồi bổ cơ thể.",
  },
  {
    id: 4,
    name: "Rượu Sâm Quà Tặng",
    volume: "2 chai × 300ml",
    price: "2.600.000₫",
    tag: "Quà tặng",
    tagColor: "bg-[#8a6d2f] text-white",
    img: "/san-pham/PREMIUM.png",
    desc: "Hộp quà sang trọng, lý tưởng biếu tặng dịp lễ Tết và sự kiện.",
  },
  {
    id: 5,
    name: "Rượu Sâm Mini Set",
    volume: "3 chai × 100ml",
    price: "680.000₫",
    tag: "Dùng thử",
    tagColor: "bg-[#4a6741] text-white",
    img: "/san-pham/PREMIUM.png",
    desc: "Bộ ba hương vị để trải nghiệm trước khi chọn sản phẩm ưa thích.",
  },
];

interface Product {
  id: number;
  name: string;
  volume: string;
  price: string;
  tag: string;
  tagColor: string;
  img: string;
  desc: string;
}

function ProductsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="products"
      ref={ref}
      className="relative bg-[#f2efe8] py-20 md:py-28 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,_rgba(196,164,104,0.08)_0%,_transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <motion.p
            variants={fadeUp}
            custom={0}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-[#8a6d2f] text-sm font-semibold tracking-widest uppercase mb-3"
          >
            Dòng sản phẩm
          </motion.p>
          <motion.h2
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-3xl md:text-4xl font-black text-[#1e2d1a] font-[family-name:var(--font-be-vietnam)]"
          >
            Rượu Sâm Ngọc Linh
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index, inView }: { product: Product; index: number; inView: boolean }) {
  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
    >
      <div className="relative h-72 bg-[#dde8dc]/40 flex items-center justify-center overflow-hidden">
        <motion.div
          className="relative w-36 h-60"
          whileHover={{ y: -8, scale: 1.05 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <Image
            src={product.img}
            alt={product.name}
            fill
            className="object-contain drop-shadow-lg"
          />
        </motion.div>

        <span className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-md ${product.tagColor}`}>
          {product.tag}
        </span>
      </div>

      <div className="flex flex-col gap-3 p-5 flex-1">
        <p className="text-xs text-[#8a6d2f] font-semibold tracking-wide uppercase">
          {product.volume}
        </p>
        <h3 className="text-base font-bold text-[#1e2d1a] leading-snug">{product.name}</h3>
        <p className="text-sm text-[#3a4a36]/70 leading-relaxed flex-1">{product.desc}</p>

        <div className="flex items-center justify-between mt-2 pt-4 border-t border-[#3a4a36]/10">
          <span className="text-xl font-black text-[#1e2d1a]">{product.price}</span>
          <motion.button
            className="bg-[#C4A468] hover:bg-[#b8965a] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
          >
            Mua ngay
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductsSection;
