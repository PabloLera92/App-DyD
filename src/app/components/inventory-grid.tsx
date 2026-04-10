import { Package, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { InventoryItem } from "../../types/dnd";

interface InventoryGridProps {
  inventory: InventoryItem[];
}

export function InventoryGrid({ inventory }: InventoryGridProps) {
  return (
    <Card className="flex flex-col h-full border-none shadow-none lg:border lg:shadow-sm">
      <CardHeader className="px-4 py-3">
        <CardTitle className="text-sm font-serif flex items-center gap-2" style={{ fontFamily: 'var(--font-serif)' }}>
          <Package className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
          Inventory
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-full px-4 pb-4">
          <div 
            className="grid grid-cols-1 gap-2" 
            role="list"
            aria-label="Items in inventory"
          >
            {inventory.map((item) => (
              <article
                key={item.id}
                role="button"
                tabIndex={0}
                aria-pressed={item.equipped}
                aria-label={`${item.name}, ${item.quantity} units, ${item.equipped ? 'equipped' : 'not equipped'}`}
                className={`p-3 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md select-none outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  item.equipped
                    ? "bg-[#D4AF37]/10 border-[#D4AF37]"
                    : "bg-card border-border hover:border-[#D4AF37]/50"
                }`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    // Toggle logic will be added by Agent 02
                  }
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {item.equipped && (
                        <Check className="h-3 w-3 text-[#D4AF37] shrink-0" aria-hidden="true" />
                      )}
                      <h4 className="font-medium text-sm truncate">
                        {item.name}
                      </h4>
                    </div>
                    {item.equipped && (
                      <Badge
                        variant="outline"
                        className="text-[10px] h-4 bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]"
                      >
                        Equipped
                      </Badge>
                    )}
                  </div>
                  <Badge
                    variant="secondary"
                    className="shrink-0 font-mono text-xs bg-muted/50"
                  >
                    ×{item.quantity}
                  </Badge>
                </div>
              </article>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
