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

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
};

const STORY_STATS = [
  { value: "2.500m", label: "Độ cao vùng trồng sâm" },
  { value: "15+", label: "Năm kinh nghiệm chưng cất" },
  { value: "100%", label: "Sâm Ngọc Linh chính gốc" },
];

function StorySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="story"
      ref={ref}
      className="relative bg-[#e8e4d8] overflow-hidden py-20 md:py-28"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_20%_50%,_rgba(196,164,104,0.10)_0%,_transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <StoryImages inView={inView} />
          <StoryCopy inView={inView} />
        </div>
      </div>
    </section>
  );
}

function StoryImages({ inView }: { inView: boolean }) {
  return (
    <motion.div
      className="relative h-[420px] md:h-[520px]"
      variants={fadeIn}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      <motion.div
        className="absolute left-0 top-0 w-[68%] h-[80%] rounded-2xl overflow-hidden shadow-xl"
        initial={{ opacity: 0, x: -24 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
      >
        <Image
          src="/background/bg-hero.jpg"
          alt="Vùng trồng Sâm Ngọc Linh Quảng Nam"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#1e2d1a]/20" />
      </motion.div>

      <motion.div
        className="absolute right-0 bottom-0 w-[52%] h-[56%] rounded-2xl overflow-hidden shadow-xl border-4 border-[#e8e4d8]"
        initial={{ opacity: 0, x: 24, y: 16 }}
        animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
      >
        <Image
          src="/background/bg-hero.jpg"
          alt="Quy trình chưng cất rượu sâm truyền thống"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#8a6d2f]/15" />
      </motion.div>

      <motion.div
        className="absolute left-[58%] top-[38%] -translate-x-1/2 -translate-y-1/2 bg-[#e8e4d8] rounded-xl px-4 py-3 shadow-lg border border-[#C4A468]/30 text-center z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, ease: EASE, delay: 0.45 }}
      >
        <p className="text-2xl font-black text-[#1e2d1a]">15+</p>
        <p className="text-[10px] text-[#3a4a36] font-medium leading-tight">
          Năm kinh
          <br />
          nghiệm
        </p>
      </motion.div>
    </motion.div>
  );
}

function StoryCopy({ inView }: { inView: boolean }) {
  return (
    <div className="flex flex-col gap-7">
      <motion.p
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="text-[#8a6d2f] text-sm font-semibold tracking-widest uppercase"
      >
        Câu chuyện thương hiệu
      </motion.p>

      <motion.h2
        custom={1}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="text-3xl md:text-4xl font-black text-[#1e2d1a] leading-tight font-[family-name:var(--font-be-vietnam)]"
      >
        Từ đỉnh núi Ngọc Linh
        <br />
        <span className="text-[#8a6d2f]">đến từng giọt tinh tuý</span>
      </motion.h2>

      <motion.p
        custom={2}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="text-[#3a4a36] text-base leading-relaxed"
      >
        Sâm Ngọc Linh — loài sâm quý hiếm bậc nhất Việt Nam — chỉ sinh
        trưởng ở độ cao trên 2.000m thuộc dãy Trường Sơn, Quảng Nam.
        Chúng tôi hợp tác trực tiếp với đồng bào địa phương, thu hái thủ
        công và chưng cất theo phương pháp truyền thống để giữ trọn
        dưỡng chất tự nhiên trong từng chai rượu.
      </motion.p>

      <motion.p
        custom={3}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="text-[#3a4a36] text-base leading-relaxed"
      >
        Mỗi lô sản phẩm đều được kiểm định hàm lượng saponin — hoạt chất
        quý nhất của sâm — trước khi đến tay khách hàng. Cam kết không
        pha tạp, không phụ gia.
      </motion.p>

      <StatsGrid inView={inView} />

      <motion.a
        custom={5}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        href="#products"
        className="self-start bg-[#1e2d1a] hover:bg-[#2d4226] text-amber-50 font-semibold px-7 py-3 rounded-lg transition-colors"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        XEM SẢN PHẨM
      </motion.a>
    </div>
  );
}

function StatsGrid({ inView }: { inView: boolean }) {
  return (
    <motion.div
      custom={4}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="grid grid-cols-3 gap-4 pt-2 border-t border-[#3a4a36]/20"
    >
      {STORY_STATS.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-1">
          <span className="text-2xl font-black text-[#1e2d1a]">{stat.value}</span>
          <span className="text-xs text-[#3a4a36]/70 leading-snug">{stat.label}</span>
        </div>
      ))}
    </motion.div>
  );
}

export default StorySection;
