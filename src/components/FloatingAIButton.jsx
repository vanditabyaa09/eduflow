import { useNavigate } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';

function FloatingAIButton() {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-20 right-4 z-50">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-[#8B5CF6]/40 animate-ping" />
        <button
          type="button"
          onClick={() => navigate('/doubt')}
          className="relative flex items-center gap-2 rounded-full bg-[#8B5CF6] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-purple-600 active:scale-95"
        >
          <MessageSquare size={18} />
          <span>Ask AI</span>
        </button>
      </div>
    </div>
  );
}

export default FloatingAIButton;
