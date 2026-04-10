import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Moon, Sun, Users, Wifi, WifiOff, Swords, Heart, Shield } from "lucide-react";
import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { PartyMember } from "../../types/dnd";

const mockPartyMembers: PartyMember[] = [
  {
    id: "1",
    name: "Eldrin Starweaver",
    class: "Wizard",
    level: 8,
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Eldrin",
    currentHP: 38,
    maxHP: 52,
    isActive: true,
    statusEffects: ["Blessed", "Hasted"],
    lastRoll: { player: "Eldrin", dice: "d20", result: 18, action: "Arcana Check", timestamp: "Just now" },
    isOnline: true,
  },
  {
    id: "2",
    name: "Thora Ironheart",
    class: "Paladin",
    level: 8,
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Thora",
    currentHP: 72,
    maxHP: 72,
    isActive: true,
    statusEffects: ["Divine Shield"],
    lastRoll: { player: "Thora", dice: "d20", result: 12, action: "Athletics", timestamp: "1 min ago" },
    isOnline: true,
  },
  {
    id: "3",
    name: "Raven Shadowstep",
    class: "Rogue",
    level: 7,
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Raven",
    currentHP: 28,
    maxHP: 48,
    isActive: true,
    statusEffects: ["Hidden"],
    lastRoll: { player: "Raven", dice: "2d6", result: 8, action: "Sneak Attack", timestamp: "2 min ago" },
    isOnline: true,
  },
  {
    id: "4",
    name: "Bramble Oakshield",
    class: "Druid",
    level: 8,
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Bramble",
    currentHP: 55,
    maxHP: 55,
    isActive: false,
    statusEffects: [],
    lastRoll: { player: "Bramble", dice: "d20", result: 15, action: "Perception", timestamp: "8 min ago" },
    isOnline: false,
  },
];

export function SessionDashboard() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [isConnected] = useState(true);

  const getHPColor = (current: number, max: number) => {
    const percentage = (current / max) * 100;
    if (percentage <= 25) return "bg-red-500";
    if (percentage <= 50) return "bg-amber-500";
    return "bg-emerald-500";
  };

  return (
    <main className="container mx-auto p-4 lg:p-8 pb-24 lg:pb-8 overflow-x-hidden">
      {/* Header */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
            The Crimson Campaign
          </h1>
          <p className="text-muted-foreground">Session #12 • The Lost Vault</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Badge variant={isConnected ? "default" : "destructive"} className="gap-2 px-3 py-1">
            {isConnected ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
            {isConnected ? "Connected" : "Disconnected"}
          </Badge>
          
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full glass-card border-none shadow-sm"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        </div>
      </header>

      {/* Session Info Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8" aria-label="Session summary stats">
        <Card className="glass-card-intense border-none sm:border">
          <CardHeader className="pb-3">
            <CardTitle className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4" aria-hidden="true" />
              Party Members
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-serif">{mockPartyMembers.length}</div>
            <p className="text-xs text-muted-foreground">
              {mockPartyMembers.filter(m => m.isActive).length} active in session
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card-intense border-none sm:border">
          <CardHeader className="pb-3">
            <CardTitle className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-muted-foreground">
              <Swords className="h-4 w-4" aria-hidden="true" />
              Average Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-serif">
              {Math.round(mockPartyMembers.reduce((sum, m) => sum + m.level, 0) / mockPartyMembers.length)}
            </div>
            <p className="text-xs text-muted-foreground">Heroic Tier</p>
          </CardContent>
        </Card>

        <Card className="glass-card-intense border-none sm:border">
          <CardHeader className="pb-3">
            <CardTitle className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-muted-foreground">
              <Heart className="h-4 w-4" aria-hidden="true" />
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
            <p className="text-xs text-muted-foreground">Total Vitality</p>
          </CardContent>
        </Card>
      </section>

      {/* Party Members Grid */}
      <section aria-labelledby="members-heading">
        <h2 id="members-heading" className="text-2xl font-serif mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
          Party Status
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {mockPartyMembers.map((member) => (
            <article
              key={member.id}
              role="button"
              tabIndex={0}
              aria-label={`View ${member.name}'s sheet`}
              className={`group glass-card-intense border-none sm:border rounded-xl cursor-pointer transition-all hover:scale-[1.01] hover:shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                !member.isActive ? "opacity-60" : ""
              }`}
              onClick={() => navigate(`/character/${member.id}`)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && navigate(`/character/${member.id}`)}
            >
              <div className="p-6">
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <Avatar className="h-20 w-20 ring-2 ring-[#D4AF37]/30 group-hover:ring-[#D4AF37] transition-all">
                      <AvatarImage src={member.avatar} alt="" />
                      <AvatarFallback className="bg-[#D4AF37]/10 text-[#D4AF37] font-bold">
                        {member.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    {member.isActive && (
                      <div 
                        className="absolute -bottom-1 -right-1 h-5 w-5 bg-green-500 border-2 border-background rounded-full" 
                        aria-label="Active"
                      />
                    )}
                  </div>

                  {/* Character Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-serif text-xl leading-tight group-hover:text-[#D4AF37] transition-colors" style={{ fontFamily: 'var(--font-serif)' }}>
                          {member.name}
                        </h3>
                        <p className="text-sm text-muted-foreground font-medium uppercase tracking-tighter">
                          Level {member.level} {member.class}
                        </p>
                      </div>
                      <Badge variant="outline" className="shrink-0 font-bold border-[#D4AF37]/30 text-[#D4AF37]">
                        <Shield className="h-3 w-3 mr-1" aria-hidden="true" />
                        LVL {member.level}
                      </Badge>
                    </div>

                    {/* HP Bar */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase mb-1 text-muted-foreground tracking-widest">
                        <span>Vitality</span>
                        <span className="font-mono">
                          {member.currentHP} / {member.maxHP}
                        </span>
                      </div>
                      <div className="relative h-2 w-full bg-secondary rounded-full overflow-hidden">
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
                        />
                      </div>
                    </div>

                    {/* Status Effects */}
                    {member.statusEffects.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4" aria-label="Status effects">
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

                    {/* Last Roll */}
                    {member.lastRoll && (
                      <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground border-t border-border/40 pt-3 flex items-center gap-2">
                        <span className="shrink-0">Last Roll:</span>
                        <span className="font-mono font-black text-[#D4AF37] truncate">
                          {member.lastRoll.dice} → {member.lastRoll.result} ({member.lastRoll.action})
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
