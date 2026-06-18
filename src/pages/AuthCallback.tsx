import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const AuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    const role = searchParams.get('role');

    if (token && role) {
      // Store credentials in localStorage
      localStorage.setItem('clubos_token', token);
      localStorage.setItem('clubos_role', role);

      // Brief delay to show the terminal initialization feel
      const timeout = setTimeout(() => {
        if (role === 'PANEL') {
          navigate('/panel');
        } else {
          // Redirect to the generic member dashboard
          navigate('/dashboard');
        }
      }, 1500);

      return () => clearTimeout(timeout);
    } else {
      // If no token found, something went wrong
      navigate('/?error=auth_failed');
    }
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen bg-monokai-bg flex flex-col items-center justify-center font-mono text-monokai-red">
      <div className="border-2 border-monokai-red p-8 space-y-4 text-center relative overflow-hidden">
        <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4" />
        <div className="text-sm font-black tracking-widest uppercase">Initializing_Secure_Session</div>
        <div className="text-[10px] opacity-40 font-bold uppercase animate-pulse">
          Verifying_Credentials...
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-2 h-2 bg-monokai-red" />
        <div className="absolute top-0 right-0 w-2 h-2 bg-monokai-red" />
        <div className="absolute bottom-0 left-0 w-2 h-2 bg-monokai-red" />
        <div className="absolute bottom-0 right-0 w-2 h-2 bg-monokai-red" />
      </div>
      
      {/* Background Decorative Grid */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[size:40px_40px] bg-[linear-gradient(to_right,#FF6188_1px,transparent_1px),linear-gradient(to_bottom,#FF6188_1px,transparent_1px)]" />
    </div>
  );
};

export default AuthCallback;
