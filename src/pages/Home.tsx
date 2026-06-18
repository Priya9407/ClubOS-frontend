import { motion } from "framer-motion";
import { ChevronRight, Zap, Target, Users } from "lucide-react";
import TerminalButton from "../components/TerminalButton";

const Home = () => {
  const handleLogin = () => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080';
    window.location.href = `${backendUrl}/oauth2/authorization/google?prompt=select_account`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-monokai-bg text-monokai-text selection:bg-monokai-red selection:text-monokai-bg">
      {/* Navigation */}
      <nav className="border-b border-monokai-red/10 px-6 py-4 flex items-center justify-between sticky top-0 bg-monokai-bg/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
          <div className="w-6 h-6 bg-monokai-red flex items-center justify-center text-monokai-bg text-xs">
            C
          </div>
          CLUBOS
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium opacity-60">
          <h4>Coding Skills for Young Generation of Programmers</h4>
        </div>
        <button
          onClick={handleLogin}
          className="text-xs font-bold border border-monokai-red/30 px-4 py-2 hover:bg-monokai-red hover:text-monokai-bg transition-all"
        >
          LOGIN
        </button>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="px-6 pt-24 pb-32 max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center space-y-8"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1 border border-monokai-red/20 bg-monokai-red/5 text-[10px] font-bold tracking-[0.2em] text-monokai-red"
            >
              <Users className="w-3 h-3" />
              Code {"{Y}"} Gen
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-8xl font-black tracking-tighter leading-tight uppercase"
            >
              Your Club. <br />
              <span className="text-monokai-red">Your Contribution.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="max-w-2xl mx-auto text-lg md:text-xl opacity-60 font-medium leading-relaxed"
            >
              The central hub for all club operations. Claim tasks, manage your
              department, and track your progress in real-time. Built by
              members, for members.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <TerminalButton
                onClick={handleLogin}
                className="w-full sm:w-auto text-lg px-12 py-4"
              >
                Enter Workspace <ChevronRight className="w-5 h-5" />
              </TerminalButton>
            </motion.div>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section className="border-y border-monokai-red/10 bg-monokai-red/[0.02]">
          <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-3 gap-px bg-monokai-red/10">
            <FeatureCard
              icon={<Zap className="w-6 h-6 text-monokai-red" />}
              title="Claim Your Tasks"
              description="Browse and bid for high-impact tasks. Earn points for your department and climb the leaderboards."
            />
            <FeatureCard
              icon={<Target className="w-6 h-6 text-monokai-red" />}
              title="Department Control"
              description="Manage projects, coordinate with your team leads, and ensure your department stays ahead of the curve."
            />
            <FeatureCard
              icon={<Users className="w-6 h-6 text-monokai-red" />}
              title="Member Network"
              description="Stay connected with every department. See who's leading what and find new opportunities to contribute."
            />
          </div>
        </section>

        {/* Call to Action */}
        <section className="px-6 py-32 text-center max-w-4xl mx-auto">
          <div className="border-2 border-monokai-red p-12 relative overflow-hidden group">
            <div className="relative z-10 space-y-6">
              <h2 className="text-3xl md:text-5xl font-black tracking-tight uppercase">
                Access Workspace
              </h2>
              <p className="opacity-60 max-w-lg mx-auto">
                Ready to contribute? Log in with your registered club email to
                access your personalized dashboard and tasks.
              </p>
              <TerminalButton onClick={handleLogin} className="mt-8">
                Login with Google
              </TerminalButton>
            </div>
            {/* Decorative background grid */}
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[size:20px_20px] bg-[linear-gradient(to_right,#FF6188_1px,transparent_1px),linear-gradient(to_bottom,#FF6188_1px,transparent_1px)]" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-monokai-red/10 px-6 py-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 opacity-40 text-xs font-bold uppercase">
          <div className="space-y-2">
            <div>CLUBOS // CENTRAL OPERATIONS</div>
            <div>STABLE RELEASE 2026.06.15</div>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-monokai-red transition-all">
              GUIDELINES
            </a>
            <a href="#" className="hover:text-monokai-red transition-all">
              SUPPORT
            </a>
            <a href="#" className="hover:text-monokai-red transition-all">
              CREDITS
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) => (
  <div className="bg-monokai-bg p-12 space-y-6 hover:bg-monokai-red/[0.02] transition-all">
    <div className="p-3 border border-monokai-red/20 inline-block bg-monokai-red/5">
      {icon}
    </div>
    <h3 className="text-xl font-bold tracking-tight uppercase">{title}</h3>
    <p className="text-sm opacity-60 leading-relaxed font-medium">
      {description}
    </p>
  </div>
);

export default Home;
