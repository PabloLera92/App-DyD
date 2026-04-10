import { useState } from "react";
import { Dices, Wifi } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { motion, AnimatePresence } from "motion/react";

const diceTypes = [
  { name: "d4", sides: 4 },
  { name: "d6", sides: 6 },
  { name: "d8", sides: 8 },
  { name: "d10", sides: 10 },
  { name: "d12", sides: 12 },
  { name: "d20", sides: 20 },
  { name: "d100", sides: 100 },
];

export function DiceBar() {
  const [rolling, setRolling] = useState(false);
  const [lastRoll, setLastRoll] = useState<{ dice: string; result: number } | null>(null);
  const [isConnected] = useState(true);

  const rollDice = (dice: string, sides: number) => {
    setRolling(true);
    
    // Simulate rolling animation
    setTimeout(() => {
      const result = Math.floor(Math.random() * sides) + 1;
      setLastRoll({ dice, result });
      setRolling(false);
    }, 500);
  };

  return (
    <nav aria-label="Quick Dice Roller">
      {/* Mobile: Bottom sticky bar */}
      <section className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-t border-[#D4AF37]/20 shadow-[0_-4px_20px_rgba(0,0,0,0.3)] safe-placeholder">
        <div className="container mx-auto p-4 pb-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <Badge variant={isConnected ? "default" : "destructive"} className="gap-1.5 text-[10px] font-bold uppercase tracking-wider h-5 bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20">
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#10b981] animate-pulse" />
              {isConnected ? "Live" : "Offline"}
            </Badge>
            
            <AnimatePresence>
              {lastRoll && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0, y: 10 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-2 bg-[#D4AF37] text-[#121212] px-4 py-1.5 rounded-full text-sm font-black shadow-lg shadow-[#D4AF37]/20"
                >
                  <span className="font-mono">{lastRoll.dice}</span>
                  <span aria-hidden="true">→</span>
                  <span className="font-mono text-lg">{lastRoll.result}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="flex gap-2.5 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide" role="toolbar" aria-label="Dice options">
            {diceTypes.map((dice) => (
              <Button
                key={dice.name}
                variant="outline"
                size="sm"
                onClick={() => rollDice(dice.name, dice.sides)}
                disabled={rolling}
                aria-label={`Roll ${dice.name}`}
                className={`shrink-0 font-mono h-11 px-4 border-[#D4AF37]/30 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] ${
                  rolling ? "animate-pulse" : ""
                }`}
              >
                <Dices className="h-4 w-4 mr-2 text-[#D4AF37]" aria-hidden="true" />
                {dice.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Desktop: Right side panel */}
      <section className="hidden lg:block fixed right-8 bottom-8 z-50" aria-labelledby="desktop-dice-title">
        <Card className="w-64 shadow-2xl glass-card-intense border-[#D4AF37]/20 rounded-2xl overflow-hidden">
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 id="desktop-dice-title" className="font-serif text-sm font-bold tracking-widest uppercase text-muted-foreground">
                Dice Roller
              </h3>
              <Badge variant={isConnected ? "default" : "destructive"} className="gap-1.5 text-[10px] uppercase font-bold bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20">
                <span className="flex h-1 w-1 rounded-full bg-[#10b981] animate-pulse" />
                {isConnected ? "Live" : "Offline"}
              </Badge>
            </div>

            <AnimatePresence>
              {lastRoll && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-[#D4AF37]/5 border border-[#D4AF37]/20 text-[#D4AF37] p-4 rounded-xl text-center relative overflow-hidden"
                >
                  <div className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-60 italic">Last Roll</div>
                  <div className="flex items-center justify-center gap-3">
                    <span className="font-mono text-sm font-bold">{lastRoll.dice}</span>
                    <span className="text-muted-foreground/30" aria-hidden="true">→</span>
                    <span className="font-mono text-4xl font-black">{lastRoll.result}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-2 gap-2.5" role="toolbar" aria-label="Dice options">
              {diceTypes.map((dice) => (
                <Button
                  key={dice.name}
                  variant="outline"
                  size="sm"
                  onClick={() => rollDice(dice.name, dice.sides)}
                  disabled={rolling}
                  aria-label={`Roll ${dice.name}`}
                  className={`font-mono border-[#D4AF37]/20 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] h-10 ${
                    rolling ? "animate-pulse" : ""
                  }`}
                >
                  <Dices className="h-3.5 w-3.5 mr-2 text-[#D4AF37]/60" aria-hidden="true" />
                  {dice.name}
                </Button>
              ))}
            </div>
          </div>
        </Card>
      </section>
    </nav>
  );
}
