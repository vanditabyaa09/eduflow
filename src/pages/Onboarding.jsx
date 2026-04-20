import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [selectedTopics, setSelectedTopics] = useState([]);

  const classes = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];
  const subjects = [
    'Mathematics',
    'Science',
    'English',
    'Social Studies',
    'Hindi',
    'Computer Science',
  ];
  const topics = [
    'Algebra',
    'Fractions',
    'Trigonometry',
    'Photosynthesis',
    'Chemical Reactions',
    'Civics',
    'Grammar',
    'Geometry',
    'Force & Motion',
  ];

  const toggleSelection = (value, list, setList) => {
    setList((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  const handleBack = () => {
    if (currentStep === 1) {
      navigate('/');
      return;
    }

    if (currentStep <= 4) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const canContinueStep1 = selectedClass !== '';
  const canContinueStep2 = selectedSubjects.length > 0;
  const canContinueStep3 = selectedTopics.length > 0;

  return (
    <section className="page mx-auto min-h-screen w-full max-w-3xl px-6 py-8">
      <style>{`
        @keyframes scaleIn {
          0% { transform: scale(0.7); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in {
          animation: scaleIn 0.35s ease-out forwards;
        }
      `}</style>

      {currentStep <= 3 ? (
        <>
          <div className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <button
                type="button"
                onClick={handleBack}
                className="text-2xl text-gray-700"
                aria-label="Go back"
              >
                ←
              </button>
              <Link
                to="/pricing"
                className="rounded-full border border-gray-300 px-3 py-1 text-xs font-semibold text-gray-700 transition-all hover:bg-gray-50 active:scale-95"
              >
                View Plans
              </Link>
            </div>
            <p className="mb-3 text-sm font-medium text-gray-600">Step {currentStep} of 3</p>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`h-1.5 rounded-full ${step <= currentStep ? 'bg-[#3B82F6]' : 'bg-gray-200'}`}
                />
              ))}
            </div>
          </div>

          {currentStep === 1 ? (
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Which class are you in?</h1>
              <p className="mt-2 text-gray-600">We'll personalize your content based on this</p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {classes.map((item) => {
                  const isSelected = selectedClass === item;

                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSelectedClass(item)}
                      className={`flex h-24 items-center justify-center rounded-2xl border text-lg font-bold transition ${
                        isSelected
                          ? 'border-[#3B82F6] bg-[#3B82F6] text-white'
                          : 'border-gray-200 bg-white text-gray-800 hover:border-blue-200'
                      }`}
                    >
                      <span>{item}</span>
                      {isSelected ? <span className="ml-2 text-base">✓</span> : null}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                disabled={!canContinueStep1}
                className="mt-8 w-full rounded-full bg-[#3B82F6] px-6 py-4 text-base font-semibold text-white transition-all hover:bg-blue-600 active:scale-95 disabled:cursor-not-allowed disabled:bg-blue-300"
              >
                Continue →
              </button>
            </div>
          ) : null}

          {currentStep === 2 ? (
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Which subjects do you study?</h1>
              <p className="mt-2 text-gray-600">Select all that apply</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {subjects.map((subject) => {
                  const isSelected = selectedSubjects.includes(subject);

                  return (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => toggleSelection(subject, selectedSubjects, setSelectedSubjects)}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                        isSelected
                          ? 'border-[#3B82F6] bg-[#3B82F6] text-white'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-blue-200'
                      }`}
                    >
                      {subject}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                disabled={!canContinueStep2}
                className="mt-8 w-full rounded-full bg-[#3B82F6] px-6 py-4 text-base font-semibold text-white transition-all hover:bg-blue-600 active:scale-95 disabled:cursor-not-allowed disabled:bg-blue-300"
              >
                Continue →
              </button>
            </div>
          ) : null}

          {currentStep === 3 ? (
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Where do you struggle most?</h1>
              <p className="mt-2 text-gray-600">Don't worry — we'll help you master these first</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {topics.map((topic) => {
                  const isSelected = selectedTopics.includes(topic);

                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => toggleSelection(topic, selectedTopics, setSelectedTopics)}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                        isSelected
                          ? 'border-[#3B82F6] bg-[#3B82F6] text-white'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-blue-200'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setCurrentStep(4)}
                disabled={!canContinueStep3}
                className="mt-8 w-full rounded-full bg-[#3B82F6] px-6 py-4 text-base font-semibold text-white transition-all hover:bg-blue-600 active:scale-95 disabled:cursor-not-allowed disabled:bg-blue-300"
              >
                Build My Plan →
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <div className="mx-auto mt-12 max-w-xl rounded-3xl bg-white p-8 text-center shadow-md">
          <div className="mx-auto flex h-20 w-20 animate-scale-in items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">
            ✓
          </div>
          <h1 className="mt-6 text-3xl font-bold text-gray-900">
            Your Personalized Learning Plan is Ready! 🎉
          </h1>
          <p className="mt-3 text-gray-600">
            We've analyzed your class, subjects, and weak areas to build a custom path just for you.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-[#3B82F6]">
              {selectedClass}
            </span>
            <span className="rounded-full bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700">
              {selectedSubjects.length} subjects selected
            </span>
            <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
              {selectedTopics.length} weak topics
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              localStorage.setItem('onboarded', 'true');
              navigate('/dashboard');
            }}
            className="mt-8 w-full rounded-full bg-[#3B82F6] px-6 py-4 text-base font-semibold text-white transition-all hover:bg-blue-600 active:scale-95"
          >
            Go to Dashboard →
          </button>
        </div>
      )}
    </section>
  );
}

export default Onboarding;
