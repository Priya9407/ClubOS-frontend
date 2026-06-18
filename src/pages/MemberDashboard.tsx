import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Clock, 
  Award, 
  ArrowRight,
  Layout,
  ClipboardList,
  User
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MemberDashboard = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem('clubos_role') || 'MEMBER';

  const handleLogout = () => {
    localStorage.removeItem('clubos_token');
    localStorage.removeItem('clubos_role');
    navigate('/');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-monokai-bg text-monokai-text font-mono flex flex-col">
      {/* Top Navigation */}
      <nav className="border-b border-monokai-red/10 px-8 py-4 flex items-center justify-between bg-monokai-bg/80 backdrop-blur-md z-50 sticky top-0">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
          <div className="w-6 h-6 bg-monokai-red flex items-center justify-center text-monokai-bg text-xs">C</div>
          CLUBOS
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 border-r border-monokai-red/10 pr-6 mr-6">
            <div className="text-right">
              <div className="text-[10px] font-bold uppercase">{role}</div>
              <div className="text-[9px] opacity-40 uppercase tracking-tighter">Active Session</div>
            </div>
            <div className="w-8 h-8 border border-monokai-red/30 flex items-center justify-center bg-monokai-red/5">
              <User size={16} className="text-monokai-red" />
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="text-[10px] font-bold border border-monokai-red/30 px-4 py-2 hover:bg-monokai-red hover:text-monokai-bg transition-all"
          >
            LOGOUT
          </button>
        </div>
      </nav>

      <main className="flex-1 p-8 max-w-6xl mx-auto w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {/* Welcome Header */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-4xl font-black tracking-tighter">WELCOME BACK, <span className="text-monokai-red">CONTRIBUTOR.</span></h1>
            <p className="opacity-40 text-sm max-w-xl leading-relaxed">
              Successfully authenticated. You are now logged in as a <strong>{role}</strong>. 
              Your personalized workspace is being initialized.
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatusCard icon={<CheckCircle2 className="text-monokai-green" />} label="Completed Tasks" value="12" />
            <StatusCard icon={<Clock className="text-monokai-yellow" />} label="Active Bids" value="03" />
            <StatusCard icon={<Award className="text-monokai-blue" />} label="Total Points" value="850" />
          </motion.div>

          {/* Content Areas */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Active Workspace */}
            <motion.div variants={itemVariants} className="border border-monokai-red/20 bg-monokai-red/[0.02] p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-black tracking-widest uppercase flex items-center gap-2">
                  <Layout size={14} className="text-monokai-red" />
                  Active Workspace
                </h2>
                <div className="text-[9px] font-bold text-monokai-green bg-monokai-green/10 px-2 py-1 uppercase">Operational</div>
              </div>
              <p className="text-sm opacity-60 leading-relaxed">
                Your department's active tasks and progress tracking will appear here. 
                Stay tuned as we sync your data with the central repository.
              </p>
              <button className="flex items-center gap-2 text-[11px] font-bold text-monokai-red hover:translate-x-1 transition-transform">
                OPEN WORKSPACE <ArrowRight size={14} />
              </button>
            </motion.div>

            {/* Task Registry */}
            <motion.div variants={itemVariants} className="border border-monokai-red/20 bg-monokai-red/[0.02] p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-black tracking-widest uppercase flex items-center gap-2">
                  <ClipboardList size={14} className="text-monokai-red" />
                  New Tasks
                </h2>
                <div className="text-[9px] font-bold opacity-30 uppercase tracking-widest">05 Available</div>
              </div>
              <p className="text-sm opacity-60 leading-relaxed">
                Check for new opportunities to contribute to your department. 
                Points earned will directly influence your rank and eligibility.
              </p>
              <button className="flex items-center gap-2 text-[11px] font-bold text-monokai-red hover:translate-x-1 transition-transform">
                BROWSE REGISTRY <ArrowRight size={14} />
              </button>
            </motion.div>
          </div>

          {/* System Footer */}
          <motion.div variants={itemVariants} className="pt-8 border-t border-monokai-red/10 text-[10px] opacity-20 font-bold uppercase tracking-widest flex justify-between">
            <div>System_Status: Operational</div>
            <div>Auth_Ref: {localStorage.getItem('clubos_token')?.substring(0, 12)}...</div>
          </motion.div>
        </motion.div>
      </main>

      {/* Decorative Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] bg-[size:40px_40px] bg-[linear-gradient(to_right,#FF6188_1px,transparent_1px),linear-gradient(to_bottom,#FF6188_1px,transparent_1px)] z-[-1]" />
    </div>
  );
};

const StatusCard = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
  <div className="p-6 border border-monokai-red/10 bg-monokai-red/[0.01] hover:border-monokai-red/30 transition-all flex items-center gap-6">
    <div className="p-3 border border-monokai-red/10 bg-monokai-red/5">
      {icon}
    </div>
    <div>
      <div className="text-[10px] font-bold opacity-40 uppercase tracking-widest">{label}</div>
      <div className="text-2xl font-black tracking-tighter">{value}</div>
    </div>
  </div>
);

export default MemberDashboard;
