"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/menu", label: t.nav.menu },
    { href: "/weddings", label: t.nav.weddings },
    { href: "/catering", label: t.nav.catering },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/faq", label: t.nav.faq },
  ];

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden rounded-full"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-background/98 backdrop-blur-2xl z-50 md:hidden transition-all duration-300",
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-end mb-8">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-6 w-6" />
            </Button>
          </div>

          <nav className="space-y-2">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-6 py-4 rounded-lg text-lg font-medium transition-all",
                  "hover:bg-primary hover:text-primary-foreground",
                  pathname === link.href
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/80"
                )}
                style={{
                  animationDelay: `${index * 50}ms`,
                  animation: isOpen
                    ? "slideInRight 0.3s ease-out forwards"
                    : "none",
                }}
              >
                <span className="text-primary/50 mr-3">0{index + 1}</span>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}
