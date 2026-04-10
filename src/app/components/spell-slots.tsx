import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface SpellSlot {
  current: number;
  max: number;
}

interface SpellSlotsProps {
  spellSlots: Record<number, SpellSlot>;
}

export function SpellSlots({ spellSlots: initialSlots }: SpellSlotsProps) {
  const [spellSlots, setSpellSlots] = useState(initialSlots);

  const toggleSlot = (level: number, index: number) => {
    setSpellSlots((prev: Record<number, SpellSlot>) => {
      const levelSlots = prev[level];
      if (!levelSlots) return prev;
      
      const newCurrent =
        index < levelSlots.current ? levelSlots.current - 1 : Math.min(levelSlots.current + 1, levelSlots.max);
      
      return {
        ...prev,
        [level]: {
          ...levelSlots,
          current: newCurrent,
        },
      };
    });
  };

  return (
    <Card className="glass-card-intense border-none sm:border-2 border-[#D4AF37]/10">
      <CardHeader className="pb-4">
        <CardTitle className="font-serif text-lg flex items-center gap-3" style={{ fontFamily: 'var(--font-serif)' }}>
          <Sparkles className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
          Spell Slots Management
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {Object.entries(spellSlots).map(([level, slots]) => (
          <article key={level} className="space-y-3" aria-labelledby={`spell-level-${level}-title`}>
            <div className="flex items-center justify-between">
              <h3 id={`spell-level-${level}-title`} className="text-sm font-bold uppercase tracking-widest text-[#D4AF37]">
                Level {level}
              </h3>
              <Badge variant="outline" className="font-mono text-xs bg-muted/30 border-[#D4AF37]/20 font-bold">
                {slots.current} / {slots.max}
              </Badge>
            </div>
            <div className="flex gap-2.5 flex-wrap" role="group" aria-label={`Slots for spell level ${level}`}>
              {Array.from({ length: slots.max }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => toggleSlot(Number(level), idx)}
                  aria-pressed={idx < slots.current}
                  aria-label={`Spell slot ${idx + 1} level ${level}`}
                  className={`h-11 w-11 rounded-xl border-2 transition-all duration-300 transform active:scale-95 ${
                    idx < slots.current
                      ? "bg-[#D4AF37] border-[#D4AF37] text-[#121212] shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                      : "bg-muted/10 border-[#D4AF37]/20 text-muted-foreground hover:border-[#D4AF37]/50"
                  }`}
                >
                  <Sparkles
                    className={`h-4 w-4 mx-auto ${
                      idx < slots.current ? "fill-current" : "opacity-30"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </article>
        ))}
      </CardContent>
    </Card>
  );
}
