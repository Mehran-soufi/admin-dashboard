"use client";
import { useTheme } from "next-themes";
import { Bell, Mail, Moon, Sun } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

function Header() {
  const { setTheme } = useTheme();
  return (
    <header className="z-50 w-full flex items-center justify-center sticky top-0 bg-background py-2">
      <div className="w-11/12 flex items-center justify-between p-2 bg-accent rounded-lg border-2 border-background">
        {/* search */}
        <div className="w-1/2">
          <Input
            type="search"
            placeholder="search ..."
            className="bg-background w-full lg:w-2/3 xl:w-1/2"
          />
        </div>
        {/* main */}
        <div className="flex-1 flex items-center justify-end gap-2">
          {/* toggle mood */}
          <div className="w-8 h-8 rounded-full flex items-center justify-center overflow-hidden bg-background">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="cursor-pointer"
                >
                  <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                  <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  System
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          {/* notification */}
          <div className="hidden lg:flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center relative">
              <Mail size={16} />
              <Badge
                variant="secondary"
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full tabular-nums flex items-center justify-center"
              >
                5
              </Badge>
            </div>
            <div className="relative w-8 h-8 rounded-full bg-background flex items-center justify-center">
              <Bell size={16} />
              <Badge
                variant="secondary"
                className="absolute bg-destructive top-1 right-2 rounded-full p-[2px] font-mono tabular-nums text-sm"
              ></Badge>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
