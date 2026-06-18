import { motion } from 'framer-motion';
import { 
  Users, 
  UserPlus, 
  History, 
  ShieldCheck, 
  LayoutDashboard, 
  Settings, 
  LogOut,
  ArrowUpRight,
  Search,
  ChevronRight,
  Filter,
  Zap
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PanelDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-monokai-bg text-monokai-text font-mono flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-monokai-red/10 flex flex-col sticky top-0 h-screen">
        <div className="p-6 border-b border-monokai-red/10 flex items-center gap-2 font-bold text-xl tracking-tighter">
          <div className="w-6 h-6 bg-monokai-red flex items-center justify-center text-monokai-bg text-xs">C</div>
          CLUBOS
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <SidebarItem icon={<LayoutDashboard size={18} />} label="OVERVIEW" active />
          <SidebarItem icon={<Users size={18} />} label="DEPARTMENTS" />
          <SidebarItem icon={<UserPlus size={18} />} label="ONBOARDING" />
          <SidebarItem icon={<ShieldCheck size={18} />} label="PROMOTIONS" />
          <SidebarItem icon={<History size={18} />} label="AUDIT LOGS" />
        </nav>

        <div className="p-4 border-t border-monokai-red/10 space-y-2">
          <SidebarItem icon={<Settings size={18} />} label="SETTINGS" />
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold opacity-40 hover:opacity-100 hover:bg-monokai-red hover:text-monokai-bg transition-all group"
          >
            <LogOut size={18} className="group-hover:scale-110 transition-transform" />
            LOGOUT
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-monokai-red/10 px-8 flex items-center justify-between bg-monokai-bg/50 backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-bold tracking-widest text-monokai-red uppercase">Governance Panel</h2>
            <div className="h-4 w-px bg-monokai-red/20" />
            <div className="text-[10px] font-bold opacity-40 uppercase">Session: active_panel_01</div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-monokai-red opacity-40 group-hover:opacity-100 transition-opacity" size={14} />
              <input 
                type="text" 
                placeholder="SEARCH_REGISTRY..." 
                className="bg-monokai-red/5 border border-monokai-red/10 px-10 py-2 text-[10px] font-bold focus:outline-none focus:border-monokai-red/40 w-64 transition-all"
              />
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-[10px] font-bold">PANEL_ADMIN</div>
                <div className="text-[9px] opacity-40 uppercase">Superuser Access</div>
              </div>
              <div className="w-10 h-10 border border-monokai-red/30 flex items-center justify-center bg-monokai-red/5">
                <Users size={20} className="text-monokai-red" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard label="Total Members" value="482" trend="+12%" />
              <StatCard label="Departments" value="08" trend="Stable" />
              <StatCard label="Pending Promotions" value="03" trend="Critical" highlight />
              <StatCard label="Audit Events" value="1.2k" trend="+156" />
            </div>

            {/* Main Sections Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Department Overview Table */}
              <motion.div variants={itemVariants} className="xl:col-span-2 border border-monokai-red/20 bg-monokai-red/[0.02]">
                <div className="p-6 border-b border-monokai-red/10 flex items-center justify-between">
                  <h3 className="text-xs font-black tracking-widest uppercase">Department Registry</h3>
                  <button className="text-[9px] font-bold border border-monokai-red/30 px-3 py-1 hover:bg-monokai-red hover:text-monokai-bg transition-all">
                    VIEW ALL
                  </button>
                </div>
                <div className="p-0">
                  <table className="w-full text-left border-collapse">
                    <thead className="text-[10px] opacity-40 font-bold uppercase border-b border-monokai-red/10">
                      <tr>
                        <th className="px-6 py-4">Dept_ID</th>
                        <th className="px-6 py-4">Name</th>
                        <th className="px-6 py-4">Lead</th>
                        <th className="px-6 py-4 text-right">Members</th>
                      </tr>
                    </thead>
                    <tbody className="text-[11px] font-medium">
                      <TableRow id="DEPT-DESIGN" name="Creative & Design" lead="Sarah Jenkins" members="42" />
                      <TableRow id="DEPT-TECH" name="Technical Engineering" lead="Alex Rivera" members="128" />
                      <TableRow id="DEPT-OPS" name="Operations & Logistics" lead="David Chen" members="64" />
                      <TableRow id="DEPT-MARK" name="Marketing & PR" lead="Emma Wilson" members="52" />
                    </tbody>
                  </table>
                </div>
              </motion.div>

              {/* Quick Actions / Activity */}
              <motion.div variants={itemVariants} className="space-y-8">
                <div className="border border-monokai-red/20 bg-monokai-red/5 p-6">
                  <h3 className="text-xs font-black tracking-widest uppercase mb-6 flex items-center gap-2">
                    <Zap size={14} className="text-monokai-red" />
                    Quick Actions
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    <ActionButton icon={<UserPlus size={14} />} label="Bulk Onboard Members" />
                    <ActionButton icon={<ShieldCheck size={14} />} label="Initiate Promotion" />
                    <ActionButton icon={<Filter size={14} />} label="Audit Department" />
                  </div>
                </div>

                <div className="border border-monokai-red/10 p-6 space-y-6">
                  <h3 className="text-xs font-black tracking-widest uppercase flex items-center gap-2">
                    <History size={14} />
                    System Log
                  </h3>
                  <div className="space-y-4">
                    <LogEntry time="10:42" msg="DEPT-TECH: Promotion initiated for 23CSE104" type="system" />
                    <LogEntry time="09:15" msg="PANEL: Bulk import successful (42 records)" type="success" />
                    <LogEntry time="08:02" msg="DEPT-OPS: Unauthorized access attempt blocked" type="warning" />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Decorative Grid Overlay (Fixed) */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] bg-[size:40px_40px] bg-[linear-gradient(to_right,#FF6188_1px,transparent_1px),linear-gradient(to_bottom,#FF6188_1px,transparent_1px)] z-[-1]" />
    </div>
  );
};

const SidebarItem = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <button className={`
    w-full flex items-center gap-3 px-4 py-3 text-xs font-bold transition-all group
    ${active 
      ? 'bg-monokai-red text-monokai-bg' 
      : 'opacity-40 hover:opacity-100 hover:bg-monokai-red/10'}
  `}>
    <span className={`${active ? '' : 'group-hover:scale-110'} transition-transform`}>{icon}</span>
    {label}
  </button>
);

const StatCard = ({ label, value, trend, highlight = false }: { label: string, value: string, trend: string, highlight?: boolean }) => (
  <div className={`
    p-6 border ${highlight ? 'border-monokai-red bg-monokai-red/10' : 'border-monokai-red/20 bg-monokai-red/[0.02]'}
    space-y-2 relative overflow-hidden group hover:border-monokai-red transition-all
  `}>
    <div className="text-[10px] font-bold opacity-40 uppercase tracking-widest group-hover:opacity-100 transition-opacity">{label}</div>
    <div className="text-3xl font-black tracking-tighter">{value}</div>
    <div className={`text-[9px] font-bold ${highlight ? 'text-monokai-red' : 'text-monokai-green'} flex items-center gap-1 uppercase`}>
      {trend} <ArrowUpRight size={10} />
    </div>
  </div>
);

const TableRow = ({ id, name, lead, members }: { id: string, name: string, lead: string, members: string }) => (
  <tr className="border-b border-monokai-red/5 hover:bg-monokai-red/5 transition-colors cursor-pointer group">
    <td className="px-6 py-4 font-bold text-monokai-red">{id}</td>
    <td className="px-6 py-4">{name}</td>
    <td className="px-6 py-4 opacity-60 group-hover:opacity-100 transition-opacity">{lead}</td>
    <td className="px-6 py-4 text-right font-bold">{members}</td>
  </tr>
);

const ActionButton = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <button className="flex items-center justify-between w-full px-4 py-3 border border-monokai-red/20 hover:border-monokai-red hover:bg-monokai-red hover:text-monokai-bg transition-all text-[11px] font-black group">
    <span className="flex items-center gap-3">{icon} {label.toUpperCase()}</span>
    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
  </button>
);

const LogEntry = ({ time, msg, type }: { time: string, msg: string, type: 'system' | 'success' | 'warning' }) => (
  <div className="flex gap-3 text-[10px] leading-tight">
    <span className="opacity-30 font-bold">{time}</span>
    <span className={`font-bold ${
      type === 'success' ? 'text-monokai-green' : 
      type === 'warning' ? 'text-monokai-red' : 
      'text-monokai-blue'
    }`}>::</span>
    <span className="opacity-60">{msg}</span>
  </div>
);

export default PanelDashboard;
