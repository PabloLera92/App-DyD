import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Plus, Minus, Moon, Sun, Shield, Zap, Wind } from "lucide-react";
import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { StatCard } from "./stat-card";
import { SkillsList } from "./skills-list";
import { SpellSlots } from "./spell-slots";
import { InventoryGrid } from "./inventory-grid";
import { motion } from "motion/react";
import { Character, StatBlock, StatDetail } from "../../types/dnd";



// Mock character data
const mockCharacter: Character = {
  id: "1",
  name: "Eldrin Starweaver",
  class: "Wizard",
  level: 8,
  race: "High Elf",
  background: "Sage",
  alignment: "Lawful Good",
  avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Eldrin",
  currentHP: 42,
  maxHP: 56,
  tempHP: 0,
  armorClass: 15,
  initiative: 2,
  speed: 30,
  proficiencyBonus: 3,
  equipment: ["Spellbook", "Arcane Focus", "Scholar's Pack"],
  stats: {
    str: { value: 8, modifier: -1 },
    dex: { value: 14, modifier: 2 },
    con: { value: 12, modifier: 1 },
    int: { value: 18, modifier: 4 },
    wis: { value: 14, modifier: 2 },
    cha: { value: 10, modifier: 0 },
  },
  skills: [
    { name: "Arcana", modifier: 10, proficient: true },
    { name: "History", modifier: 7, proficient: true },
    { name: "Intimidation", modifier: 0, proficient: false },
    { name: "Investigation", modifier: 7, proficient: true },
    { name: "Medicine", modifier: 1, proficient: false },
    { name: "Nature", modifier: 4, proficient: false },
    { name: "Perception", modifier: 4, proficient: true },
    { name: "Performance", modifier: 0, proficient: false },
    { name: "Persuasion", modifier: 0, proficient: false },
    { name: "Religion", modifier: 4, proficient: false },
    { name: "Sleight of Hand", modifier: 2, proficient: false },
    { name: "Stealth", modifier: 2, proficient: false },
    { name: "Survival", modifier: 1, proficient: false },
  ],
  spellSlots: {
    1: { current: 3, max: 4 },
    2: { current: 2, max: 3 },
    3: { current: 1, max: 3 },
    4: { current: 0, max: 2 },
  },
  inventory: [
    { id: "1", name: "Spell Book", quantity: 1, equipped: false },
    { id: "2", name: "Component Pouch", quantity: 1, equipped: true },
    { id: "3", name: "Wand of Magic Missiles", quantity: 1, equipped: true },
    { id: "4", name: "Healing Potion", quantity: 3, equipped: false },
    { id: "5", name: "Rations", quantity: 7, equipped: false },
    { id: "6", name: "Rope (50ft)", quantity: 1, equipped: false },
  ],
};

export function CharacterSheet() {
  const navigate = useNavigate();
  const { characterId } = useParams();
  const { theme, toggleTheme } = useTheme();
  const [character, setCharacter] = useState(mockCharacter);

  const adjustHP = (amount: number) => {
    setCharacter((prev: Character) => ({
      ...prev,
      currentHP: Math.max(0, Math.min(prev.maxHP, prev.currentHP + amount)),
    }));
  };

  return (
    <main className="min-h-screen w-full p-4 lg:p-8 pb-32 lg:pb-12 overflow-x-hidden">
      {/* Header */}
      <header className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="rounded-full h-12 w-12 glass-card border-none"
            aria-label="Go back"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>

          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 md:h-20 md:w-20 ring-4 ring-[#D4AF37]/20 border-2 border-[#D4AF37]/40">
              <AvatarImage src={character.avatar} alt="" />
              <AvatarFallback className="bg-[#D4AF37]/10 text-[#D4AF37] font-bold text-xl">
                {character.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1
                className="font-serif text-3xl md:text-4xl mb-1 tracking-tight"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {character.name}
              </h1>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-widest bg-[#D4AF37]/5 border-[#D4AF37]/30 text-[#D4AF37]">
                  Level {character.level}
                </Badge>
                <span className="text-sm font-medium text-muted-foreground">
                  {character.race} {character.class}
                </span>
                <span className="hidden sm:inline text-muted-foreground/30" aria-hidden="true">•</span>
                <span className="text-sm text-muted-foreground italic">
                  {character.background} • {character.alignment}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-1 justify-end">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full h-12 w-12 glass-card border-none"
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

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left Column - Core Stats */}
        <section className="lg:col-span-3 space-y-6" aria-label="Vital signs and attributes">
          {/* HP Card */}
          <Card className="glass-card-intense border-none sm:border-2 border-[#D4AF37]/20 shadow-xl">
            <CardHeader className="text-center pb-2">
              <CardTitle className="font-serif text-sm uppercase tracking-[0.2em] text-muted-foreground" style={{ fontFamily: "var(--font-serif)" }}>
                Vitality
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-6xl font-black font-mono mb-1 text-foreground tracking-tighter">
                  {character.currentHP}
                </div>
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                  / {character.maxHP} Max HP
                </div>
              </div>

              <div className="flex gap-2" role="group" aria-label="Adjust hit points">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => adjustHP(-1)}
                  className="flex-1 font-bold h-10 border-[#D4AF37]/20 hover:bg-red-500/10 hover:text-red-500"
                  aria-label="Decrease HP by 1"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => adjustHP(-5)}
                  className="flex-1 font-bold h-10 border-[#D4AF37]/20 hover:bg-red-500/10 hover:text-red-500"
                  aria-label="Decrease HP by 5"
                >
                  -5
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => adjustHP(5)}
                  className="flex-1 font-bold h-10 border-[#D4AF37]/20 hover:bg-emerald-500/10 hover:text-emerald-500"
                  aria-label="Increase HP by 5"
                >
                  +5
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => adjustHP(1)}
                  className="flex-1 font-bold h-10 border-[#D4AF37]/20 hover:bg-emerald-500/10 hover:text-emerald-500"
                  aria-label="Increase HP by 1"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {character.tempHP > 0 && (
                <article className="text-center py-2 px-4 bg-blue-500/5 rounded-xl border border-blue-500/20">
                  <div className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Temporal</div>
                  <div className="text-xl font-black font-mono text-blue-500">+{character.tempHP}</div>
                </article>
              )}

              <div className="relative h-2.5 w-full bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-600 to-[#D4AF37] transition-all duration-700"
                  style={{
                    width: `${(character.currentHP / character.maxHP) * 100}%`,
                  }}
                  role="progressbar"
                  aria-valuenow={character.currentHP}
                  aria-valuemin={0}
                  aria-valuemax={character.maxHP}
                />
              </div>
            </CardContent>
          </Card>

          {/* Core Info Row */}
          <div className="grid grid-cols-3 gap-3">
            <article className="glass-card-intense p-3 text-center border-[#D4AF37]/10">
              <Shield className="h-4 w-4 mx-auto mb-2 text-[#D4AF37]" aria-hidden="true" />
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">AC</div>
              <div className="text-xl font-black font-mono">{character.armorClass}</div>
            </article>
            <article className="glass-card-intense p-3 text-center border-[#D4AF37]/10">
              <Zap className="h-4 w-4 mx-auto mb-2 text-[#D4AF37]" aria-hidden="true" />
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Init</div>
              <div className="text-xl font-black font-mono">+{character.initiative}</div>
            </article>
            <article className="glass-card-intense p-3 text-center border-[#D4AF37]/10">
              <Wind className="h-4 w-4 mx-auto mb-2 text-[#D4AF37]" aria-hidden="true" />
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Speed</div>
              <div className="text-xl font-black font-mono">{character.speed}</div>
            </article>
          </div>

          {/* Stats List */}
          <section className="space-y-2" aria-labelledby="stats-heading">
            <h2 id="stats-heading" className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1 mb-3">Ability Scores</h2>
            <div className="grid grid-cols-2 gap-3">
              {(Object.entries(character.stats) as [keyof StatBlock, StatDetail][]).map(([key, stat]) => (
                <StatCard
                  key={String(key)}
                  label={String(key).toUpperCase()}
                  value={stat.value}
                  modifier={stat.modifier}
                />
              ))}
            </div>
          </section>
        </section>

        {/* Middle Column - Skills & Spells */}
        <div className="lg:col-span-5 space-y-6">
          <SkillsList skills={character.skills} proficiencyBonus={character.proficiencyBonus} />
          <SpellSlots spellSlots={character.spellSlots} />
        </div>

        {/* Right Column - Inventory */}
        <section className="lg:col-span-4" aria-labelledby="inventory-heading">
          <InventoryGrid inventory={character.inventory} />
        </section>
      </div>
    </main>
  );
}
