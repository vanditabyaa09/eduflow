import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { lessons } from '../data/lessons';

function Lesson() {
  const navigate = useNavigate();
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResult, setShowResult] = useState({});

  const lesson = lessons[currentLessonIndex] ?? lessons[0];

  const stepRows = useMemo(() => {
    const parts = lesson.example.split(/Step\s+\d+:/g).map((item) => item.trim()).filter(Boolean);

    if (parts.length <= 1) {
      return [lesson.example];
    }

    return parts.slice(1);
  }, [lesson.example]);

  const finalAnswer = useMemo(() => {
    const matches = lesson.example.match(/x\s*=\s*-?\d+/g);
    if (!matches || matches.length === 0) {
      return 'Review the final step above';
    }

    return matches[matches.length - 1];
  }, [lesson.example]);

  const handleAnswerSelect = (questionIndex, optionIndex) => {
    if (showResult[questionIndex]) {
      return;
    }

    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionIndex,
    }));

    setShowResult((prev) => ({
      ...prev,
      [questionIndex]: true,
    }));
  };

  const handleNextLesson = () => {
    setCurrentLessonIndex((prev) => {
      const nextIndex = Math.min(prev + 1, lessons.length - 1);
      return nextIndex;
    });
    setSelectedAnswers({});
    setShowResult({});
  };

  const handlePreviousLesson = () => {
    setCurrentLessonIndex((prev) => {
      const nextIndex = Math.max(prev - 1, 0);
      return nextIndex;
    });
    setSelectedAnswers({});
    setShowResult({});
  };

  return (
    <section className="page min-h-screen bg-[#F8FAFF] pb-40">
      <header className="sticky top-0 z-30 bg-white px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="text-sm font-medium text-gray-700 transition-all hover:text-gray-900 active:scale-95"
          >
            ← Back
          </button>
          <p className="text-sm font-semibold text-gray-900">{lesson.subject}</p>
          <p className="text-sm text-gray-600">{lesson.duration}</p>
        </div>
        <div className="mt-3 h-1.5 w-full rounded-full bg-blue-100">
          <div className="h-1.5 w-[45%] rounded-full bg-[#3B82F6]" />
        </div>
      </header>

      <div className="pb-24">
        <article className="mx-4 mt-4 rounded-2xl bg-gradient-to-r from-[#3B82F6] to-[#6366F1] p-5 text-white">
          <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
            {lesson.chapter}
          </span>
          <h1 className="mt-3 text-3xl font-bold">{lesson.title}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-blue-100">
            <span>{lesson.subject}</span>
            <span>•</span>
            <span>{lesson.duration}</span>
          </div>
        </article>

        <article className="mx-4 mt-3 rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-[#3B82F6]">📖 Explanation</p>
          <p className="mt-3 text-gray-700">{lesson.explanation}</p>
          <div className="mt-4 rounded-xl bg-gray-100 px-4 py-3 text-center font-mono text-lg font-semibold text-gray-800">
            2x + 3 = 7
          </div>
        </article>

        <article className="mx-4 mt-3 rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-[#3B82F6]">💡 Worked Example</p>
          <div className="mt-4 space-y-3">
            {stepRows.map((step, index) => (
              <div key={`${step}-${index}`} className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#3B82F6]">
                  {index + 1}
                </span>
                <span className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700">{step}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-green-100 px-4 py-3 text-sm font-semibold text-green-700">
            Final Answer: {finalAnswer}
          </div>
        </article>

        <section className="mx-4 mt-5">
          <h2 className="text-lg font-bold text-gray-900">✏️ Practice Questions</h2>
          <div className="mt-3 space-y-3">
            {lesson.questions.map((question, questionIndex) => {
              const selectedIndex = selectedAnswers[questionIndex];
              const answered = Boolean(showResult[questionIndex]);
              const isCorrect = selectedIndex === question.correctIndex;

              return (
                <article key={question.question} className="rounded-2xl bg-white p-5 shadow-sm">
                  <p className="text-sm font-bold text-gray-900">{question.question}</p>
                  <div className="mt-3 space-y-2">
                    {question.options.map((option, optionIndex) => {
                      const letters = ['A', 'B', 'C', 'D'];
                      let optionClass = 'border-gray-300 bg-white text-gray-700';
                      let marker = '';

                      if (answered) {
                        if (optionIndex === question.correctIndex) {
                          optionClass = 'border-green-500 bg-green-50 text-green-700';
                          marker = ' ✅';
                        } else if (optionIndex === selectedIndex && optionIndex !== question.correctIndex) {
                          optionClass = 'border-red-500 bg-red-50 text-red-700';
                          marker = ' ❌';
                        }
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={answered}
                          onClick={() => handleAnswerSelect(questionIndex, optionIndex)}
                          className={`w-full rounded-lg border px-4 py-3 text-left text-sm font-medium ${optionClass} disabled:cursor-not-allowed`}
                        >
                          {letters[optionIndex]}. {option}
                          {marker}
                        </button>
                      );
                    })}
                  </div>

                  {answered ? (
                    <p className={`mt-3 text-sm font-medium ${isCorrect ? 'text-green-700' : 'text-red-600'}`}>
                      {isCorrect
                        ? 'Correct! Well done 🎉'
                        : `Not quite — the answer is ${question.options[question.correctIndex]}`}
                    </p>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>

        <article className="mx-4 mt-3 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] p-5 text-white">
          <p className="text-xs font-semibold uppercase tracking-wide text-purple-100">🤖 AI Tip</p>
          <p className="mt-2 text-sm text-white/95">{lesson.aiTip}</p>
        </article>
      </div>

      <div className="fixed inset-x-0 bottom-16 z-30 border-t bg-white px-4 py-3 shadow-[0_-4px_12px_rgba(15,23,42,0.08)]">
        <div className="mx-auto flex max-w-3xl gap-3">
          <button
            type="button"
            onClick={handlePreviousLesson}
            className="flex-1 rounded-full border border-gray-300 px-4 py-3 text-sm font-semibold text-gray-700"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={handleNextLesson}
            className="flex-1 rounded-full bg-[#3B82F6] px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-600 active:scale-95"
          >
            Next Lesson →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Lesson;
