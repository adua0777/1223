import React, { useState } from 'react';
import { motion } from 'motion/react';
import { knowledgeData } from '../data/mockData';
import { Card } from '../components/Card';
import { SearchBar } from '../components/SearchBar';
import { Tag } from 'lucide-react';

export const Knowledge = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(knowledgeData.map(item => item.category)));

  const filteredData = knowledgeData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? item.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Kiến Thức Chuyên Ngành</h2>
          <p className="text-gray-400 mt-1">Tìm hiểu về các công nghệ và quy trình xử lý nước thải.</p>
        </div>
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Tìm kiếm công nghệ..." />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${!selectedCategory ? 'bg-emerald-500 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
        >
          Tất cả
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === cat ? 'bg-emerald-500 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredData.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="h-full flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-emerald-500/90 backdrop-blur-sm text-white text-xs font-bold rounded-full flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-grow space-y-3">
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm line-clamp-2">
                  {item.description}
                </p>
                <div className="pt-4 border-t border-emerald-500/10">
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {item.content}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredData.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">Không tìm thấy nội dung phù hợp.</p>
        </div>
      )}
    </div>
  );
};
