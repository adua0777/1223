import React from 'react';
import { motion } from 'motion/react';
import { Droplets, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            <span className="block text-white">Kiến Thức Về</span>
            <span className="block bg-gradient-to-r from-emerald-400 to-purple-500 bg-clip-text text-transparent">
              Xử Lý Nước Thải
            </span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-400">
            Nền tảng học tập hiện đại cung cấp quy trình, công nghệ và dữ liệu thực tế về hệ thống xử lý nước thải bền vững.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link
            to="/knowledge"
            className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-full transition-all flex items-center space-x-2 shadow-lg shadow-emerald-500/20"
          >
            <span>Khám phá ngay</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/quiz"
            className="px-8 py-3 bg-[#1a0b2e] border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 font-bold rounded-full transition-all"
          >
            Làm bài kiểm tra
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {[
            {
              icon: Droplets,
              title: "Quy trình chuẩn",
              desc: "Tìm hiểu các bước xử lý từ sơ cấp đến nâng cao.",
              color: "text-blue-400"
            },
            {
              icon: Zap,
              title: "Công nghệ mới",
              desc: "Cập nhật các công nghệ sinh học và hóa lý hiện đại.",
              color: "text-yellow-400"
            },
            {
              icon: ShieldCheck,
              title: "Hiệu quả cao",
              desc: "Phân tích số liệu và đánh giá hiệu suất hệ thống.",
              color: "text-emerald-400"
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              className="p-8 bg-[#1a0b2e]/30 backdrop-blur-sm border border-emerald-500/10 rounded-3xl text-left space-y-4"
            >
              <div className={`p-3 bg-gray-800/50 rounded-2xl w-fit ${feature.color}`}>
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
