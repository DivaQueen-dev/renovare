import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';

export default function NotFound() {
  const navigate = useNavigate();
  const { user } = useApp();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center p-6">
      <p className="font-heading text-8xl font-black text-primary mb-4">404</p>
      <h1 className="font-heading text-2xl font-bold text-foreground mb-2">Page not found</h1>
      <p className="text-muted-foreground text-sm mb-8">This page doesn't exist on RENOVARE — yet.</p>
      <button
        onClick={() => navigate('/home')}
        className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-renovare-red-hover transition-all active:scale-95"
      >
        Back to Home
      </button>
    </div>
  );
}
