import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Plus, LogIn, User, ArrowLeft, Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { D20Icon } from "./d20-icon";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { motion } from "motion/react";
import { Character } from "../../types/dnd";

const mockCharacters: Character[] = [
  {
    id: "1",
    name: "Eldrin Starweaver",
    class: "Wizard",
    level: 8,
    race: "High Elf",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Eldrin",
    lastPlayed: "2 days ago",
    currentHP: 42,
    maxHP: 56,
    tempHP: 0,
    armorClass: 15,
    initiative: 2,
    speed: 30,
    proficiencyBonus: 3,
    stats: { 
      str: { value: 8, modifier: -1 }, 
      dex: { value: 14, modifier: 2 }, 
      con: { value: 12, modifier: 1 }, 
      int: { value: 18, modifier: 4 }, 
      wis: { value: 14, modifier: 2 }, 
      cha: { value: 10, modifier: 0 } 
    },
    background: "Sage",
    alignment: "Lawful Good",
    skills: [],
    inventory: [],
    spellSlots: {},
    equipment: ["spellbook", "potion"]
  },
  {
    id: "2",
    name: "Thora Ironheart",
    class: "Paladin",
    level: 8,
    race: "Dwarf",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Thora",
    lastPlayed: "1 week ago",
    currentHP: 72,
    maxHP: 80,
    tempHP: 10,
    armorClass: 18,
    initiative: 0,
    speed: 25,
    proficiencyBonus: 3,
    stats: { 
      str: { value: 16, modifier: 3 }, 
      dex: { value: 10, modifier: 0 }, 
      con: { value: 16, modifier: 3 }, 
      int: { value: 8, modifier: -1 }, 
      wis: { value: 12, modifier: 1 }, 
      cha: { value: 14, modifier: 2 } 
    },
    background: "Soldier",
    alignment: "Lawful Good",
    skills: [],
    inventory: [],
    spellSlots: {},
    equipment: ["shield", "hammer"]
  },
  {
    id: "3",
    name: "Raven Shadowstep",
    class: "Rogue",
    level: 7,
    race: "Half-Elf",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Raven",
    lastPlayed: "3 weeks ago",
    currentHP: 45,
    maxHP: 45,
    tempHP: 0,
    armorClass: 16,
    initiative: 4,
    speed: 30,
    proficiencyBonus: 3,
    stats: { 
      str: { value: 10, modifier: 0 }, 
      dex: { value: 18, modifier: 4 }, 
      con: { value: 14, modifier: 2 }, 
      int: { value: 12, modifier: 1 }, 
      wis: { value: 10, modifier: 0 }, 
      cha: { value: 14, modifier: 2 } 
    },
    background: "Criminal",
    alignment: "Chaotic Neutral",
    skills: [],
    inventory: [],
    spellSlots: {},
    equipment: ["dagger", "rope"]
  },
];

export function PlayerHub() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [sessionCode, setSessionCode] = useState("");
  const [isJoinDialogOpen, setIsJoinDialogOpen] = useState(false);

  const handleJoinSession = () => {
    if (sessionCode.trim()) {
      console.log("Joining session:", sessionCode);
      setIsJoinDialogOpen(false);
    }
  };

  return (
    <main className="min-h-screen w-full p-4 md:p-8 overflow-x-hidden">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="rounded-full"
              aria-label={t('common.back')}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1
                className="text-3xl md:text-4xl font-serif"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {t('hub.title')}
              </h1>
              <p className="text-muted-foreground">{t('hub.subtitle')}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Dialog open={isJoinDialogOpen} onOpenChange={setIsJoinDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white gap-2" aria-label="Join a game session">
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Join Session</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="glass-card-intense border-none sm:border">
                <DialogHeader>
                  <DialogTitle className="font-serif text-2xl" style={{ fontFamily: "var(--font-serif)" }}>
                    Join Session
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="session-code">Session ID</Label>
                    <Input
                      id="session-code"
                      placeholder="Enter 6-digit code"
                      value={sessionCode}
                      onChange={(e) => setSessionCode(e.target.value)}
                      maxLength={6}
                      className="glass-card text-center text-2xl tracking-widest font-mono h-14"
                    />
                  </div>
                  <Button
                    onClick={handleJoinSession}
                    className="w-full h-12 bg-[#3b82f6] hover:bg-[#2563eb] text-white text-lg"
                  >
                    Join Session
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="glass-card rounded-full"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Characters Grid */}
      <section className="max-w-7xl mx-auto" aria-labelledby="characters-heading">
        <h2 id="characters-heading" className="sr-only">Your Characters</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Create New Character Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card
              role="button"
              tabIndex={0}
              aria-label="Create a new character"
              onClick={() => navigate("/character/create")}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && navigate("/character/create")}
              className="glass-card-intense h-full cursor-pointer group hover:scale-[1.02] transition-all duration-300 border-2 border-dashed hover:border-[#D4AF37] outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <CardContent className="flex flex-col items-center justify-center p-8 py-12 text-center h-full min-h-[280px]">
                <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-4 group-hover:bg-[#D4AF37]/20 transition-colors">
                  <Plus className="h-10 w-10 text-[#D4AF37]" aria-hidden="true" />
                </div>
                <h3
                  className="text-xl font-serif mb-2"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {t('hub.create')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t('hub.createDesc')}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Character Cards */}
          {mockCharacters.map((character, index) => (
            <motion.div
              key={character.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * (index + 2) }}
            >
              <article
                role="button"
                tabIndex={0}
                aria-label={`View ${character.name}, Level ${character.level} ${character.race} ${character.class}`}
                onClick={() => navigate(`/character/${character.id}`)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && navigate(`/character/${character.id}`)}
                className="glass-card-intense cursor-pointer group hover:scale-[1.02] transition-all duration-300 border-2 hover:border-[#D4AF37]/50 overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <div className="p-0">
                  {/* Avatar Section */}
                  <div className="relative h-40 bg-gradient-to-br from-[#D4AF37]/20 to-transparent flex items-center justify-center">
                    <div className="absolute inset-0 opacity-10" aria-hidden="true">
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage: `radial-gradient(circle, #D4AF37 1px, transparent 1px)`,
                          backgroundSize: "20px 20px",
                        }}
                      />
                    </div>
                    <img
                      src={character.avatar}
                      alt=""
                      className="h-24 w-24 rounded-full ring-4 ring-[#D4AF37]/30 relative z-10"
                    />
                  </div>

                  {/* Info Section */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3 gap-2">
                      <div className="flex-1 min-w-0">
                        <h3
                          className="text-xl font-serif truncate mb-1"
                          style={{ fontFamily: "var(--font-serif)" }}
                        >
                          {character.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {character.race} {character.class}
                        </p>
                      </div>
                      <Badge className="bg-[#D4AF37] text-[#121212] shrink-0 font-bold">
                        Lvl {character.level}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <D20Icon className="h-3 w-3" aria-hidden="true" />
                      <span>Last played {character.lastPlayed}</span>
                    </div>
                  </div>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
