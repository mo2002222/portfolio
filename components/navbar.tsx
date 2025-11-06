"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Education", href: "#education" },
    { name: "Skills", href: "#skills" },
    { name: "Ai Projects", href: "#ai-projects" },
    { name: "MERN Projects", href: "#mern-projects" },
    { name: "Certificates", href: "/certificates" },
    { name: "Contact", href: "#contact" },
  ];

  const navRef = useRef<HTMLElement | null>(null);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="font-bold text-xl text-primary">Eng/ Mohamed Ali</div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-7">
            {navItems.map((item) => {
              if (item.href.startsWith("#")) {
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      const id = item.href.replace("#", "");
                      const el = document.getElementById(id);
                      const navEl = navRef.current;
                      const navHeight = navEl?.offsetHeight ?? 0;
                      if (el) {
                        const top =
                          el.getBoundingClientRect().top +
                          window.pageYOffset -
                          navHeight -
                          8;
                        window.scrollTo({ top, behavior: "smooth" });
                      } else {
                        window.location.hash = id;
                      }
                    }}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 font-semibold"
                  >
                    {item.name}
                  </a>
                );
              }

              // page route
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 font-semibold mb-[2px]"
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => {
                if (item.href.startsWith("#")) {
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        const id = item.href.replace("#", "");
                        const el = document.getElementById(id);
                        const navEl = navRef.current;
                        const navHeight = navEl?.offsetHeight ?? 0;
                        if (el) {
                          const top =
                            el.getBoundingClientRect().top +
                            window.pageYOffset -
                            navHeight -
                            8;
                          window.scrollTo({ top, behavior: "smooth" });
                        } else {
                          window.location.hash = id;
                        }
                        setIsOpen(false);
                      }}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200 px-2 py-1 font-semibold"
                    >
                      {item.name}
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 px-2 py-1 font-semibold"
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
