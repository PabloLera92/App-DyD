import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { User, Crown, Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";
import { D20Icon } from "./d20-icon";
import { motion } from "motion/react";

export function LoginScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#D4AF37_1px,transparent_1px)] [background-size:3rem_3rem]" />
      </div>

      {/* Top Right Controls */}
      <nav className="absolute top-6 right-6 flex items-center gap-3 z-10" aria-label="Quick controls">
        <Button
          variant="outline"
          size="icon"
          onClick={toggleTheme}
          className="glass-card h-10 w-10 border-none shadow-sm rounded-full"
          aria-label={t('common.toggleTheme')}
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </Button>
      </nav>

      <div className="w-full max-w-6xl z-0">
        {/* Header */}
        <header className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center mb-6"
          >
            <D20Icon className="h-20 w-20 md:h-24 md:w-24 text-[#D4AF37] drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif mb-4 tracking-tight"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {t('login.title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg md:text-xl font-medium"
          >
            {t('login.subtitle')}
          </motion.p>
        </header>

        {/* Role Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {/* Player Card */}
          <motion.article
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            role="button"
            tabIndex={0}
            onClick={() => navigate("/player")}
            onKeyDown={(e: React.KeyboardEvent) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                navigate("/player");
              }
            }}
            aria-label={t('login.player')}
            className="glass-card-intense group relative overflow-hidden rounded-3xl p-8 md:p-12 cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/10 border-2 border-transparent hover:border-blue-500/30 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4"
          >
            <div className="flex flex-col items-center text-center space-y-8 relative z-10">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full scale-150 group-hover:scale-[2] transition-transform duration-500" />
                <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-2xl group-hover:rotate-[5deg] transition-transform duration-500">
                  <User className="h-14 w-14 text-white" />
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-serif" style={{ fontFamily: "var(--font-serif)" }}>
                  {t('login.player')}
                </h2>
                <p className="text-muted-foreground md:text-lg max-w-xs mx-auto">
                  {t('login.playerDesc')}
                </p>
              </div>

              <Button
                size="lg"
                className="w-full h-12 text-lg font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-500/20 group-hover:shadow-blue-500/30 transition-all rounded-xl"
              >
                <D20Icon className="h-5 w-5 mr-3" aria-hidden="true" />
                {t('login.continue')}
              </Button>
            </div>
          </motion.article>

          {/* Dungeon Master Card */}
          <motion.article
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            role="button"
            tabIndex={0}
            onClick={() => navigate("/master")}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && navigate("/master")}
            aria-label={t('login.master')}
            className="glass-card-intense group relative overflow-hidden rounded-3xl p-8 md:p-12 cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-red-500/10 border-2 border-transparent hover:border-red-500/30 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-4"
          >
            <div className="flex flex-col items-center text-center space-y-8 relative z-10">
              <div className="relative">
                <div className="absolute inset-0 bg-red-500/20 blur-3xl rounded-full scale-150 group-hover:scale-[2] transition-transform duration-500" />
                <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-2xl group-hover:rotate-[-5deg] transition-transform duration-500">
                  <Crown className="h-14 w-14 text-white" />
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-serif" style={{ fontFamily: "var(--font-serif)" }}>
                  {t('login.master')}
                </h2>
                <p className="text-muted-foreground md:text-lg max-w-xs mx-auto">
                  {t('login.masterDesc')}
                </p>
              </div>

              <Button
                size="lg"
                className="w-full h-12 text-lg font-bold bg-red-600 hover:bg-red-700 text-white shadow-xl shadow-red-500/20 group-hover:shadow-red-500/30 transition-all rounded-xl"
              >
                <D20Icon className="h-5 w-5 mr-3" aria-hidden="true" />
                {t('login.continue')}
              </Button>
            </div>
          </motion.article>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 md:mt-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-muted-foreground font-medium italic"
          >
            {t('login.footer')}
          </motion.p>
        </footer>
      </div>
    </main>
  );
}
