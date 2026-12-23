"use client";

import * as React from "react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Moon, Sun, Check } from "lucide-react";
import { Slider } from "@/components/ui/slider";

export function Settings() {
  const { setTheme, theme } = useTheme();
  const [animationSpeed, setAnimationSpeed] = React.useState(15);

  React.useEffect(() => {
    document.body.style.setProperty("--animation-speed", `${animationSpeed}s`);
  }, [animationSpeed]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Open appearance and animation settings</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="glass-card">
        <DropdownMenuLabel>Theme</DropdownMenuLabel>
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
          {theme === "light" && <Check className="ml-2 h-4 w-4" />}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
          {theme === "dark" && <Check className="ml-2 h-4 w-4" />}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
          {theme === "system" && <Check className="ml-2 h-4 w-4" />}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Animation Speed</DropdownMenuLabel>
        <div className="p-2">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Slow</span>
            <Slider
              defaultValue={[animationSpeed]}
              max={50}
              min={1}
              step={1}
              onValueChange={(value) => setAnimationSpeed(value[0] ?? animationSpeed)}
              className="slider-track"
              aria-label="Background animation speed"
            />
            <span className="text-sm text-muted-foreground">Fast</span>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
