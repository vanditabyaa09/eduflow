import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { lessons } from '../data/lessons';
import { STATS, WEAK_TOPICS } from '../data/progress';

function Dashboard() {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onboarded = localStorage.getItem('onboarded');
    if (onboarded !== 'true') {
      navigate('/onboarding', { replace: true });
      return;
    }

    const timeout = window.setTimeout(() => {
      setLoaded(true);
    }, 800);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [navigate]);

  const subjectColors = {
    Mathematics: 'bg-blue-100 text-blue-700',
    Science: 'bg-green-100 text-green-700',
    English: 'bg-purple-100 text-purple-700',
    'Social Studies': 'bg-orange-100 text-orange-700',
  };

  return (
    <section className="page mx-auto max-w-6xl pb-24">
      {loaded ? (
        <div className="mx-4 mt-4 rounded-2xl bg-white px-5 pt-6 pb-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h1 className="text-xl font-bold text-gray-900">Good morning, Aarav 👋</h1>
            <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
              🔥 {STATS.streak}-day streak
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-500">Class 9 · Mathematics, Science, English</p>
        </div>
      ) : (
        <div className="mx-4 mt-4 rounded-2xl bg-white px-5 pt-6 pb-5 shadow-sm">
          <div className="h-6 w-48 rounded bg-gray-200 animate-pulse" />
          <div className="mt-3 h-4 w-36 rounded bg-gray-200 animate-pulse" />
        </div>
      )}

      <div className="mx-4 mt-4 rounded-2xl bg-gradient-to-r from-[#3B82F6] to-[#6366F1] p-5 text-white shadow-md">
        <p className="text-xs font-semibold tracking-wider text-blue-100">CONTINUE WHERE YOU LEFT OFF</p>
        <h2 className="mt-2 text-2xl font-bold">Algebra: Linear Equations</h2>
        <p className="mt-1 text-sm text-blue-100">Chapter 3 · 45% complete</p>

        <div className="mt-4 h-2.5 w-full rounded-full bg-white/30">
          <div className="h-2.5 w-[45%] rounded-full bg-blue-100" />
        </div>

        <button
          type="button"
          onClick={() => navigate('/lesson')}
          className="mt-5 inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#3B82F6] transition-all hover:bg-blue-50 active:scale-95"
        >
          ▶ Continue Learning
        </button>
      </div>

      <div className="mx-4 mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">Recommended for You</h3>
          <button
            type="button"
            onClick={() => navigate('/lesson')}
            className="text-sm font-semibold text-[#3B82F6] transition-all hover:text-blue-700 active:scale-95"
          >
            See all →
          </button>
        </div>

        {loaded ? (
          <div className="flex snap-x gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {lessons.map((lesson) => (
              <article
                key={lesson.id}
                onClick={() => navigate('/lesson')}
                className="min-w-[160px] snap-start rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-lg cursor-pointer"
              >
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${subjectColors[lesson.subject] || 'bg-gray-100 text-gray-700'}`}
                >
                  {lesson.subject}
                </span>
                <h4 className="mt-3 line-clamp-2 text-sm font-bold text-gray-900">{lesson.title}</h4>
                <p className="mt-1 text-xs text-gray-500">{lesson.duration}</p>
                <button
                  type="button"
                  onClick={() => navigate('/lesson')}
                  className="mt-4 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#3B82F6] transition-all hover:bg-blue-100 active:scale-95"
                >
                  Start →
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {[1, 2, 3].map((item) => (
              <div key={item} className="min-w-[160px] rounded-xl bg-white p-4 shadow-sm">
                <div className="h-5 w-20 rounded-full bg-gray-200 animate-pulse" />
                <div className="mt-3 h-4 w-28 rounded bg-gray-200 animate-pulse" />
                <div className="mt-2 h-3 w-14 rounded bg-gray-200 animate-pulse" />
                <div className="mt-4 h-7 w-16 rounded-full bg-gray-200 animate-pulse" />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mx-4 mt-8">
        <h3 className="text-lg font-bold text-orange-600">⚠️ Needs Attention</h3>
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
        <p className="mt-3 text-sm text-gray-500">Focus on these to improve your score</p>
      </div>

      <div className="mx-4 mt-8 rounded-2xl bg-white p-5 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900">Weekly Goal</h3>
        <p className="mt-2 text-sm text-gray-700">4 of 6 lessons completed this week</p>
        <div className="mt-3 h-2.5 w-full rounded-full bg-green-100">
          <div className={`h-2.5 rounded-full bg-green-500 ${loaded ? 'w-[65%]' : 'w-0'} transition-all duration-700`} />
        </div>
        <p className="mt-2 text-sm text-green-700">2 more lessons to hit your goal 💪</p>
      </div>

      <div className="mx-4 mt-8 grid grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => navigate('/doubt')}
          className="rounded-xl bg-purple-500 px-3 py-4 text-left text-white shadow transition-all hover:shadow-lg active:scale-95"
        >
          <p className="text-lg">💬</p>
          <p className="mt-1 text-sm font-semibold">Ask a Doubt</p>
        </button>
        <button
          type="button"
          onClick={() => navigate('/progress')}
          className="rounded-xl bg-green-500 px-3 py-4 text-left text-white shadow transition-all hover:shadow-lg active:scale-95"
        >
          <p className="text-lg">📊</p>
          <p className="mt-1 text-sm font-semibold">Progress</p>
        </button>
        <button
          type="button"
          onClick={() => navigate('/pricing')}
          className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 px-3 py-4 text-left text-white shadow transition-all hover:shadow-lg active:scale-95"
        >
          <p className="text-lg">⭐</p>
          <p className="mt-1 text-sm font-semibold">Upgrade</p>
        </button>
      </div>
    </section>
  );
}

export default Dashboard;
