import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  SUBJECT_PROGRESS,
  WEEKLY_DATA,
  BADGES,
  WEAK_TOPICS,
  STATS,
} from '../data/progress';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

function Progress() {
  const navigate = useNavigate();
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setAnimateBars(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const subjectColors = {
    Math: { text: 'text-blue-600', bg: 'bg-blue-500' },
    Science: { text: 'text-green-600', bg: 'bg-green-500' },
    English: { text: 'text-orange-600', bg: 'bg-orange-500' },
    Social: { text: 'text-purple-600', bg: 'bg-purple-500' },
  };

  return (
    <section className="page mx-auto max-w-6xl pb-24">
      <header className="bg-white px-5 pt-6 pb-4">
        <h1 className="text-3xl font-bold text-gray-900">Your Progress 📊</h1>
        <p className="mt-1 text-sm text-gray-500">Week of Dec 9 – Dec 15, 2024</p>
      </header>

      <div className="mx-4 mt-2 grid grid-cols-3 gap-3">
        <article className="rounded-2xl bg-blue-500 p-4 text-center text-white shadow-md">
          <p className="text-lg">✅</p>
          <p className="mt-1 text-3xl font-bold">{STATS.lessonsCompleted}</p>
          <p className="mt-1 text-xs">Lessons Done</p>
        </article>
        <article className="rounded-2xl bg-orange-500 p-4 text-center text-white shadow-md">
          <p className="text-lg">🔥</p>
          <p className="mt-1 text-3xl font-bold">{STATS.streak}</p>
          <p className="mt-1 text-xs">Day Streak</p>
        </article>
        <article className="rounded-2xl bg-purple-500 p-4 text-center text-white shadow-md">
          <p className="text-lg">🏆</p>
          <p className="mt-1 text-3xl font-bold">{STATS.masteryScore}%</p>
          <p className="mt-1 text-xs">Mastery Score</p>
        </article>
      </div>

      <article className="mx-4 mt-4 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">Subject-wise Mastery</h2>
        <div className="mt-4">
          {SUBJECT_PROGRESS.map((item) => {
            const color = subjectColors[item.subject] || { text: 'text-gray-700', bg: 'bg-gray-500' };

            return (
              <div key={item.subject} className="mb-4 last:mb-0">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-800">{item.subject}</p>
                  <p className={`text-sm font-bold ${color.text}`}>{item.percent}%</p>
                </div>
                <div className="h-2.5 rounded-full bg-gray-100">
                  <div
                    className={`h-2.5 rounded-full transition-all duration-700 ease-out ${color.bg}`}
                    style={{ width: animateBars ? `${item.percent}%` : '0%' }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </article>

      <article className="mx-4 mt-4 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">Weekly Study Activity</h2>
        <p className="mt-1 text-sm text-gray-500">Minutes studied per day</p>
        <div className="mt-4 h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={WEEKLY_DATA}>
              <XAxis dataKey="day" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} width={28} />
              <Tooltip formatter={(value) => [`${value} min`, 'Study Time']} />
              <Bar dataKey="minutes" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="mx-4 mt-4 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-orange-600">⚠️ Focus Areas</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {WEAK_TOPICS.map((topic) => (
            <span
              key={topic}
              className="rounded-full bg-orange-100 px-3 py-1.5 text-sm font-medium text-orange-700"
            >
              {topic}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => navigate('/lesson')}
          className="mt-4 w-full rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-orange-600 active:scale-95"
        >
          Practice These Now →
        </button>
      </article>

      <article className="mx-4 mt-4 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">🏅 Achievements</h2>
        <div className="mt-4 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {BADGES.map((badge) => (
            <div
              key={badge.label}
              className="min-w-[100px] rounded-xl bg-white px-4 py-3 text-center shadow-sm ring-1 ring-gray-100 transition-shadow hover:shadow-lg cursor-pointer"
            >
              <p className="text-2xl">{badge.icon}</p>
              <p className="mt-1 text-xs font-medium text-gray-700">{badge.label}</p>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

export default Progress;
