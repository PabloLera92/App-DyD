import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Moon, Sun, Copy, Users, Activity, Dices } from "lucide-react";
import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { D20Icon } from "./d20-icon";
import { motion } from "motion/react";
import { toast } from "sonner";
import { PartyMember, DiceRoll } from "../../types/dnd";

const mockPartyMembers: PartyMember[] = [
  {
    id: "1",
    name: "Eldrin",
    class: "Wizard",
    level: 8,
    currentHP: 38,
    maxHP: 52,
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Eldrin",
    statusEffects: ["Blessed", "Hasted"],
    isOnline: true,
  },
  {
    id: "2",
    name: "Thora",
    class: "Paladin",
    level: 8,
    currentHP: 72,
    maxHP: 72,
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Thora",
    statusEffects: ["Shield"],
    isOnline: true,
  },
  {
    id: "3",
    name: "Raven",
    class: "Rogue",
    level: 7,
    currentHP: 28,
    maxHP: 48,
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Raven",
    statusEffects: ["Hidden"],
    isOnline: true,
  },
  {
    id: "4",
    name: "Bramble",
    class: "Druid",
    level: 8,
    currentHP: 55,
    maxHP: 55,
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Bramble",
    statusEffects: [],
    isOnline: false,
  },
];

const mockDiceRolls: DiceRoll[] = [
  { player: "Eldrin", dice: "d20", result: 18, action: "Arcana Check", timestamp: "Just now" },
  { player: "Thora", dice: "d20", result: 12, action: "Athletics", timestamp: "1 min ago" },
  { player: "Raven", dice: "2d6", result: 8, action: "Sneak Attack", timestamp: "2 min ago" },
  { player: "Eldrin", dice: "8d6", result: 34, action: "Fireball Damage", timestamp: "5 min ago" },
  { player: "Bramble", dice: "d20", result: 15, action: "Perception", timestamp: "8 min ago" },
];

export function MasterDashboard() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [sessionCode] = useState("DND472");

  const copySessionCode = () => {
    navigator.clipboard.writeText(sessionCode);
    toast.success("Session code copied to clipboard!");
  };

  const getHPColor = (current: number, max: number) => {
    const percentage = (current / max) * 100;
    if (percentage <= 25) return "bg-red-500";
    if (percentage <= 50) return "bg-amber-500";
    return "bg-emerald-500";
  };

  return (
    <main className="min-h-screen w-full p-4 md:p-8 pb-24 lg:pb-8 overflow-x-hidden">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="rounded-full"
              aria-label="Back to landing"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1
                className="text-3xl md:text-4xl font-serif"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Master Dashboard
              </h1>
              <p className="text-muted-foreground">The Crimson Campaign</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <section className="glass-card px-4 py-2 flex items-center gap-2" aria-label="Session code info">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Session:</span>
              <code className="text-lg font-mono font-bold text-[#D4AF37]">
                {sessionCode}
              </code>
              <Button
                variant="ghost"
                size="icon"
                onClick={copySessionCode}
                className="h-8 w-8 hover:bg-[#D4AF37]/10"
                aria-label="Copy session code"
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
              </Button>
            </section>

            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="glass-card rounded-full"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto">
        {/* Stats Overview */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8" aria-label="Party statistics summary">
          <Card className="glass-card-intense border-none sm:border">
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-bold uppercase tracking-tighter flex items-center gap-2 text-muted-foreground">
                <Users className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                Party Members
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-serif">{mockPartyMembers.length}</div>
              <p className="text-xs text-muted-foreground">
                {mockPartyMembers.filter((m) => m.isOnline).length} online now
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card-intense border-none sm:border">
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-bold uppercase tracking-tighter flex items-center gap-2 text-muted-foreground">
                <Activity className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                Party Health
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-serif text-emerald-500">
                {Math.round(
                  (mockPartyMembers.reduce((sum, m) => sum + m.currentHP, 0) /
                    mockPartyMembers.reduce((sum, m) => sum + m.maxHP, 0)) *
                    100
                )}%
              </div>
              <p className="text-xs text-muted-foreground">Average health across party</p>
            </CardContent>
          </Card>

          <Card className="glass-card-intense border-none sm:border">
            <CardHeader className="pb-3">
              <CardTitle className="text-xs font-bold uppercase tracking-tighter flex items-center gap-2 text-muted-foreground">
                <Dices className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                Avg Level
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-serif">
                {Math.round(
                  mockPartyMembers.reduce((sum, m) => sum + m.level, 0) /
                    mockPartyMembers.length
                )}
              </div>
              <p className="text-xs text-muted-foreground">High-tier adventuring group</p>
            </CardContent>
          </Card>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Party Members Section */}
          <section className="lg:col-span-2" aria-labelledby="party-heading">
            <Card className="glass-card-intense h-full border-none sm:border">
              <CardHeader>
                <CardTitle
                  id="party-heading"
                  className="font-serif flex items-center gap-2 text-2xl"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  <Users className="h-6 w-6 text-[#D4AF37]" aria-hidden="true" />
                  Party Members
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div role="list" className="space-y-4">
                  {mockPartyMembers.map((member, index) => (
                    <motion.article
                      key={member.id}
                      role="listitem"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-card p-4 rounded-xl border border-border/50"
                    >
                      <div className="flex items-center gap-4">
                        {/* Avatar */}
                        <div className="relative shrink-0">
                          <img
                            src={member.avatar}
                            alt=""
                            className="h-16 w-16 rounded-full ring-2 ring-[#D4AF37]/30"
                          />
                          {member.isOnline && (
                            <div 
                              className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 border-2 border-background rounded-full" 
                              aria-label="Online"
                              title="Online"
                            />
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-serif text-lg leading-tight">{member.name}</h4>
                              <p className="text-xs text-muted-foreground">
                                Lvl {member.level} {member.class}
                              </p>
                            </div>
                            <Badge variant="outline" className="font-mono text-xs bg-muted/30">
                              {member.currentHP}/{member.maxHP} HP
                            </Badge>
                          </div>

                          {/* HP Bar */}
                          <div className="relative h-2.5 w-full bg-secondary rounded-full overflow-hidden mb-3">
                            <div
                              className={`h-full transition-all duration-700 ${getHPColor(
                                member.currentHP,
                                member.maxHP
                              )}`}
                              style={{
                                width: `${(member.currentHP / member.maxHP) * 100}%`,
                              }}
                              role="progressbar"
                              aria-valuenow={member.currentHP}
                              aria-valuemin={0}
                              aria-valuemax={member.maxHP}
                              aria-label={`${member.name}'s health`}
                            />
                          </div>

                          {/* Status Effects */}
                          {member.statusEffects.length > 0 && (
                            <div className="flex flex-wrap gap-1" aria-label="Current status effects">
                              {member.statusEffects.map((effect, idx) => (
                                <Badge
                                  key={idx}
                                  variant="secondary"
                                  className="text-[10px] px-2 py-0 border border-[#D4AF37]/20 bg-[#D4AF37]/5"
                                >
                                  {effect}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Global Dice Feed */}
          <section className="lg:col-span-1" aria-labelledby="feed-heading">
            <Card className="glass-card-intense flex flex-col h-full border-none sm:border min-h-[500px]">
              <CardHeader>
                <CardTitle
                  id="feed-heading"
                  className="font-serif flex items-center gap-2 text-2xl"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  <D20Icon className="h-6 w-6 text-[#D4AF37]" aria-hidden="true" />
                  Dice Feed
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 overflow-hidden p-0">
                <ScrollArea className="h-full px-6 pb-6 pt-2">
                  <div className="space-y-3" role="log" aria-live="polite" aria-label="Dice roll history">
                    {mockDiceRolls.map((roll, index) => (
                      <motion.article
                        key={index}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-3 rounded-lg border border-border/30 bg-muted/10"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="font-bold text-sm tracking-tight">{roll.player}</span>
                          <time className="text-[10px] uppercase font-bold text-muted-foreground">
                            {roll.timestamp}
                          </time>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1.5 px-2 py-1 bg-[#D4AF37]/10 rounded border border-[#D4AF37]/20">
                            <D20Icon className="h-4 w-4 text-[#D3AF37]" aria-hidden="true" />
                            <span className="font-mono text-sm font-bold text-[#D4AF37]">{roll.dice}</span>
                          </div>
                          <span className="text-muted-foreground font-light">rolled</span>
                          <span className="font-mono font-black text-2xl text-[#D4AF37]">
                            {roll.result}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2 italic border-l-2 border-[#D4AF37]/30 pl-2">
                          {roll.action}
                        </p>
                      </motion.article>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </main>
  );
}
