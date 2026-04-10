import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { D20Icon } from "./d20-icon";
import { motion, AnimatePresence } from "motion/react";
import { Character, StatBlock, StatDetail } from "../../types/dnd";
import { Badge } from "./ui/badge";

const steps = [
  { id: 1, name: "Race", description: "Choose your heritage" },
  { id: 2, name: "Class", description: "Select your path" },
  { id: 3, name: "Stats", description: "Assign ability scores" },
  { id: 4, name: "Equipment", description: "Gather your gear" },
];

const races = [
  { id: "human", name: "Human", bonus: "+1 to all stats" },
  { id: "elf", name: "Elf", bonus: "+2 Dexterity" },
  { id: "dwarf", name: "Dwarf", bonus: "+2 Constitution" },
  { id: "halfling", name: "Halfling", bonus: "+2 Dexterity" },
  { id: "dragonborn", name: "Dragonborn", bonus: "+2 Strength" },
  { id: "tiefling", name: "Tiefling", bonus: "+2 Charisma" },
];

const classes = [
  { id: "fighter", name: "Fighter", hitDie: "d10", description: "Master of martial combat" },
  { id: "wizard", name: "Wizard", hitDie: "d6", description: "Scholar of arcane magic" },
  { id: "rogue", name: "Rogue", hitDie: "d8", description: "Expert in stealth and subterfuge" },
  { id: "cleric", name: "Cleric", hitDie: "d8", description: "Divine spellcaster and healer" },
  { id: "ranger", name: "Ranger", hitDie: "d10", description: "Tracker and wilderness warrior" },
  { id: "paladin", name: "Paladin", hitDie: "d10", description: "Holy warrior with divine powers" },
];

const equipment = [
  { id: "longsword", name: "Longsword", type: "Weapon" },
  { id: "shield", name: "Shield", type: "Armor" },
  { id: "leather-armor", name: "Leather Armor", type: "Armor" },
  { id: "backpack", name: "Adventurer's Pack", type: "Equipment" },
  { id: "spellbook", name: "Spellbook", type: "Magical" },
  { id: "thieves-tools", name: "Thieves' Tools", type: "Equipment" },
];

export function CharacterCreator() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [currentStep, setCurrentStep] = useState(1);
  const [characterData, setCharacterData] = useState<Partial<Character>>({
    name: "",
    race: "",
    class: "",
    stats: {
      str: { value: 10, modifier: 0 },
      dex: { value: 10, modifier: 0 },
      con: { value: 10, modifier: 0 },
      int: { value: 10, modifier: 0 },
      wis: { value: 10, modifier: 0 },
      cha: { value: 10, modifier: 0 },
    },
    equipment: [],
  });

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    console.log("Character created:", characterData);
    navigate("/player");
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return !!(characterData.name && characterData.race);
      case 2:
        return !!characterData.class;
      case 3:
        return true;
      case 4:
        return (characterData.equipment?.length ?? 0) > 0;
      default:
        return false;
    }
  };

  const updateStat = (stat: keyof StatBlock, delta: number) => {
    if (!characterData.stats) return;
    const currentStat = characterData.stats[stat];
    const newValue = Math.min(18, Math.max(8, currentStat.value + delta));
    const newModifier = Math.floor((newValue - 10) / 2);
    
    setCharacterData({
      ...characterData,
      stats: { 
        ...characterData.stats, 
        [stat]: { value: newValue, modifier: newModifier } 
      }
    });
  };

  return (
    <main className="min-h-screen w-full p-4 md:p-8 overflow-x-hidden">
      {/* Header */}
      <header className="max-w-4xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/player")}
              className="rounded-full"
              aria-label="Back to Player Hub"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1
                className="text-3xl md:text-4xl font-serif"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Character Creator
              </h1>
              <p className="text-muted-foreground">Forge your legend</p>
            </div>
          </div>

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

        {/* Progress Indicator */}
        <nav className="relative py-4" aria-label="Creation progress">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-muted -translate-y-1/2" aria-hidden="true" />
          <div
            className="absolute top-1/2 left-0 h-0.5 bg-[#D4AF37] transition-all duration-500 -translate-y-1/2"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            aria-hidden="true"
          />
          
          <div className="relative flex justify-between">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all z-10 ${
                    currentStep > step.id
                      ? "bg-[#D4AF37] text-[#121212]"
                      : currentStep === step.id
                      ? "bg-[#D4AF37] text-[#121212] ring-4 ring-[#D4AF37]/20"
                      : "bg-muted text-muted-foreground"
                  }`}
                  aria-current={currentStep === step.id ? "step" : undefined}
                >
                  {currentStep > step.id ? (
                    <Check className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <span>{step.id}</span>
                  )}
                </div>
                <div className="mt-2 text-center hidden sm:block">
                  <p className="text-xs font-bold uppercase tracking-wider">{step.name}</p>
                </div>
              </div>
            ))}
          </div>
        </nav>
      </header>

      {/* Form Content */}
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.section
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            aria-labelledby="step-title"
          >
            <Card className="glass-card-intense border-none sm:border">
              <CardHeader>
                <CardTitle
                  id="step-title"
                  className="text-2xl font-serif"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {steps[currentStep - 1]?.name || "Character Creation"}
                </CardTitle>
                <p className="text-sm text-muted-foreground">{steps[currentStep - 1]?.description || ""}</p>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Step 1: Race */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="character-name" className="text-base">Character Name</Label>
                      <Input
                        id="character-name"
                        placeholder="Enter your character's name"
                        value={characterData.name}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setCharacterData({ ...characterData, name: e.target.value })
                        }
                        className="glass-card h-12 text-lg"
                      />
                    </div>

                    <div className="space-y-3">
                      <Label className="text-base">Select Race</Label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Race selection">
                        {races.map((race) => (
                          <article
                            key={race.id}
                            role="radio"
                            aria-checked={characterData.race === race.id}
                            tabIndex={0}
                            onClick={() => setCharacterData({ ...characterData, race: race.id })}
                            onKeyDown={(e: React.KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && setCharacterData({ ...characterData, race: race.id })}
                            className={`glass-card p-4 rounded-lg cursor-pointer transition-all hover:scale-[1.01] outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                              characterData.race === race.id
                                ? "ring-2 ring-[#D4AF37] bg-[#D4AF37]/10"
                                : "hover:border-[#D4AF37]/50"
                            }`}
                          >
                            <h4 className="font-bold mb-1">{race.name}</h4>
                            <p className="text-sm text-muted-foreground">{race.bonus}</p>
                          </article>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Class */}
                {currentStep === 2 && (
                  <div className="space-y-3">
                    <Label className="text-base">Select Class</Label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Class selection">
                      {classes.map((cls) => (
                        <article
                          key={cls.id}
                          role="radio"
                          aria-checked={characterData.class === cls.id}
                          tabIndex={0}
                          onClick={() => setCharacterData({ ...characterData, class: cls.id })}
                          onKeyDown={(e: React.KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && setCharacterData({ ...characterData, class: cls.id })}
                          className={`glass-card p-4 rounded-lg cursor-pointer transition-all hover:scale-[1.01] outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                            characterData.class === cls.id
                              ? "ring-2 ring-[#D4AF37] bg-[#D4AF37]/10"
                              : "hover:border-[#D4AF37]/50"
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-bold">{cls.name}</h4>
                            <Badge variant="outline" className="font-mono text-[10px] uppercase">
                              {cls.hitDie}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{cls.description}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Stats */}
                {currentStep === 3 && (
                  <div className="space-y-4">
                    <Label className="text-base">Ability Scores</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                       {characterData.stats && (Object.entries(characterData.stats) as [keyof StatBlock, StatDetail][]).map(([stat, detail]) => (
                        <div key={stat} className="glass-card p-4 rounded-lg text-center flex flex-col">
                          <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter mb-2">
                            {stat}
                          </Label>
                          <div className="flex items-center justify-center gap-2 mt-auto">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => updateStat(stat, -1)}
                              className="h-8 w-8 rounded-md"
                              aria-label={`Decrease ${stat}`}
                            >
                              -
                            </Button>
                            <span className="text-2xl font-bold font-mono w-10" aria-live="polite">
                              {detail.value}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => updateStat(stat, 1)}
                              className="h-8 w-8 rounded-md"
                              aria-label={`Increase ${stat}`}
                            >
                              +
                            </Button>
                          </div>
                          <p className="text-xs font-medium text-[#D4AF37] mt-2">
                            MOD: {detail.modifier >= 0 ? "+" : ""}{detail.modifier}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 4: Equipment */}
                {currentStep === 4 && (
                  <div className="space-y-3">
                    <Label className="text-base">Starting Equipment</Label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {equipment.map((item) => {
                        const isSelected = characterData.equipment?.includes(item.id);
                        return (
                          <article
                            key={item.id}
                            role="checkbox"
                            aria-checked={isSelected}
                            tabIndex={0}
                            onClick={() => {
                              const newList = isSelected
                                ? characterData.equipment?.filter((i) => i !== item.id)
                                : [...(characterData.equipment ?? []), item.id];
                              setCharacterData({ ...characterData, equipment: newList });
                            }}
                            onKeyDown={(e: React.KeyboardEvent) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                const newList = isSelected
                                  ? characterData.equipment?.filter((i: string) => i !== item.id)
                                  : [...(characterData.equipment ?? []), item.id];
                                setCharacterData({ ...characterData, equipment: newList });
                              }
                            }}
                            className={`glass-card p-4 rounded-lg cursor-pointer transition-all hover:scale-[1.01] outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                              isSelected
                                ? "ring-2 ring-[#D4AF37] bg-[#D4AF37]/10"
                                : "hover:border-[#D4AF37]/50"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-bold">{item.name}</h4>
                                <Badge variant="secondary" className="text-[10px] uppercase tracking-tighter h-4">
                                  {item.type}
                                </Badge>
                              </div>
                              {isSelected && (
                                <Check className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.section>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <nav className="flex items-center justify-between mt-8" aria-label="Step navigation">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="glass-card h-12 px-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>

          {currentStep < steps.length ? (
            <Button
              onClick={nextStep}
              disabled={!canProceed()}
              className="bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-[#121212] font-bold h-12 px-8"
            >
              Next
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleComplete}
              disabled={!canProceed()}
              className="bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-[#121212] font-bold h-12 px-8 gap-2"
            >
              <D20Icon className="h-4 w-4" />
              Create Character
            </Button>
          )}
        </nav>
      </div>
    </main>
  );
}
