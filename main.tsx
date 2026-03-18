import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { quizData } from '../data/mockData';
import { Card } from '../components/Card';
import { CheckCircle2, XCircle, RefreshCcw, ChevronRight, ChevronLeft, Send } from 'lucide-react';

export const Quiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [shortAnswers, setShortAnswers] = useState<Record<number, string>>({});

  const multipleChoiceQuestions = quizData.filter(q => q.type === 'multiple');
  const shortAnswerQuestions = quizData.filter(q => q.type === 'short');

  const handleSelectOption = (questionId: number, option: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  const handleShortAnswerChange = (questionId: number, value: string) => {
    setShortAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const calculateScore = () => {
    let score = 0;
    multipleChoiceQuestions.forEach(q => {
      if (answers[q.id] === q.answer) score++;
    });
    return score;
  };

  const resetQuiz = () => {
    setAnswers({});
    setShortAnswers({});
    setShowResult(false);
    setCurrentStep(0);
  };

  if (showResult) {
    const score = calculateScore();
    return (
      <div className="pt-24 pb-12 px-4 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <Card className="p-12 text-center space-y-8">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <div className="space-y-2">
              <h2 className="text-4xl font-bold text-white">Hoàn Thành!</h2>
              <p className="text-gray-400 text-lg">Bạn đã trả lời đúng {score}/{multipleChoiceQuestions.length} câu trắc nghiệm.</p>
            </div>

            <div className="space-y-6 text-left mt-8">
              <h3 className="text-xl font-bold text-emerald-400 border-b border-emerald-500/20 pb-2">Gợi ý trả lời tự luận:</h3>
              {shortAnswerQuestions.map((q, idx) => (
                <div key={q.id} className="space-y-2">
                  <p className="text-white font-medium">{idx + 1}. {q.question}</p>
                  <div className="p-4 bg-gray-800/50 rounded-xl border border-emerald-500/10">
                    <p className="text-emerald-400 text-sm font-bold mb-1">Đáp án gợi ý:</p>
                    <p className="text-gray-300 text-sm italic">{q.answer}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={resetQuiz}
              className="mt-8 px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-full transition-all flex items-center space-x-2 mx-auto"
            >
              <RefreshCcw className="w-5 h-5" />
              <span>Làm lại bài tập</span>
            </button>
          </Card>
        </motion.div>
      </div>
    );
  }

  const allQuestions = [...multipleChoiceQuestions, ...shortAnswerQuestions];
  const currentQuestion = allQuestions[currentStep];

  return (
    <div className="pt-24 pb-12 px-4 max-w-3xl mx-auto">
      <div className="mb-8 space-y-2">
        <div className="flex justify-between items-end">
          <h2 className="text-3xl font-bold text-white">Ôn Tập Kiến Thức</h2>
          <span className="text-emerald-400 font-mono">Câu {currentStep + 1} / {allQuestions.length}</span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-emerald-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / allQuestions.length) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="p-8 space-y-8">
            <h3 className="text-2xl font-bold text-white leading-tight">
              {currentQuestion.question}
            </h3>

            {currentQuestion.type === 'multiple' ? (
              <div className="grid grid-cols-1 gap-4">
                {currentQuestion.options?.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleSelectOption(currentQuestion.id, option)}
                    className={`p-4 text-left rounded-xl border transition-all duration-200 flex items-center justify-between group ${
                      answers[currentQuestion.id] === option
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                        : 'bg-gray-800/30 border-gray-700 text-gray-400 hover:border-emerald-500/50 hover:text-gray-200'
                    }`}
                  >
                    <span>{option}</span>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      answers[currentQuestion.id] === option ? 'border-emerald-500 bg-emerald-500' : 'border-gray-600'
                    }`}>
                      {answers[currentQuestion.id] === option && <CheckCircle2 className="w-3 h-3 text-white" />}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <textarea
                value={shortAnswers[currentQuestion.id] || ''}
                onChange={(e) => handleShortAnswerChange(currentQuestion.id, e.target.value)}
                placeholder="Nhập câu trả lời của bạn tại đây..."
                className="w-full h-40 p-4 bg-gray-800/30 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
              />
            )}

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                disabled={currentStep === 0}
                className="px-6 py-2 flex items-center space-x-2 text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Quay lại</span>
              </button>

              {currentStep === allQuestions.length - 1 ? (
                <button
                  onClick={() => setShowResult(true)}
                  className="px-8 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-full transition-all flex items-center space-x-2 shadow-lg shadow-emerald-500/20"
                >
                  <span>Nộp bài</span>
                  <Send className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => setCurrentStep(prev => Math.min(allQuestions.length - 1, prev + 1))}
                  className="px-8 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-full transition-all flex items-center space-x-2 shadow-lg shadow-emerald-500/20"
                >
                  <span>Tiếp tục</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
