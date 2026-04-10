import { Circle, Disc } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";

import { Skill, SpellSlot } from "../../types/dnd";

interface SkillsListProps {
  skills: Skill[];
  proficiencyBonus: number;
}

export function SkillsList({ skills, proficiencyBonus }: SkillsListProps) {
  return (
    <Card className="flex flex-col h-full border-none sm:border">
      <CardHeader className="px-4 py-3">
        <CardTitle className="text-sm font-serif flex items-center justify-between" style={{ fontFamily: 'var(--font-serif)' }}>
          <span className="font-bold tracking-tight">Skills</span>
          <Badge variant="secondary" className="text-[10px] font-mono font-bold bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/20">
            Prof: +{proficiencyBonus}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-full px-4 pb-4">
          <div 
            className="grid grid-cols-1 gap-1" 
            role="list"
            aria-label="Character skills"
          >
            {skills.map((skill) => (
              <article
                key={skill.name}
                role="listitem"
                className="flex items-center justify-between p-2 hover:bg-[#D4AF37]/5 rounded-lg cursor-default transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="shrink-0" aria-hidden="true">
                    {skill.proficient ? (
                      <Disc className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                    ) : (
                      <Circle className="h-3.5 w-3.5 text-muted-foreground/40" />
                    )}
                  </div>
                  <span className={`text-sm tracking-tight ${skill.proficient ? "font-bold text-foreground" : "text-muted-foreground"}`}>
                    {skill.name}
                  </span>
                </div>
                <Badge variant="outline" className="font-mono font-bold text-sm h-7 min-w-8 justify-center bg-muted/40 border-none">
                  {skill.modifier >= 0 ? "+" : ""}
                  {skill.modifier}
                </Badge>
              </article>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
