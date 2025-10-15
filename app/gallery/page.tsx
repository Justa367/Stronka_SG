"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { MagneticButton } from "@/components/magnetic-button";
import { ModernGallery } from "@/components/modern-gallery";

type Category = "all" | "weddings" | "corporate" | "daily";

const galleryItems = [
  {
    id: 1,
    category: "corporate",
    title: "Bankiet w Banku Polskim",
    image: "/bankiet_bp.jpg",
  },
  {
    id: 2,
    category: "corporate",
    title: "Konferencja biznesowa",
    image: "/konferencja2.jpg",
  },
  {
    id: 3,
    category: "daily",
    title: "Słodki poczęstunek",
    image: "/slodki-poczestunek.jpg",
  },
  {
    id: 4,
    category: "weddings",
    title: "Przystawki",
    image: "/przystawki.jpg",
  },
  {
    id: 5,
    category: "corporate",
    title: "Impreza firmowa",
    image: "/konferencja.jpg",
  },
  {
    id: 6,
    category: "daily",
    title: "Przystawki",
    image: "/przystawki.jpg",
  },
  {
    id: 7,
    category: "weddings",
    title: "Zimna płyta",
    image: "/zimna-plyta.jpg",
  },
  {
    id: 8,
    category: "corporate",
    title: "Paleta serów",
    image: "/paleta-serow.jpg",
  },
  {
    id: 9,
    category: "daily",
    title: "Desery",
    image: "/ciacho.jpg",
  },
  {
    id: 10,
    category: "weddings",
    title: "Słodki poczęstunek",
    image: "/slodki-poczestunek.jpg",
  },
  {
    id: 11,
    category: "corporate",
    title: "Coffee break",
    image: "/cb.jpg",
  },
  {
    id: 12,
    category: "coroprate",
    title: "Koryto",
    image: "/koryto.jpg",
  },
];

export default function GalleryPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 text-center">
          <RevealOnScroll>
            <Badge variant="secondary" className="mb-4 text-sm px-4 py-1">
              {t.gallery.title}
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              {t.gallery.title}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              {t.gallery.subtitle}
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 border-b border-border bg-background/80 backdrop-blur-sm sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            <Button
              variant={activeCategory === "all" ? "default" : "outline"}
              onClick={() => setActiveCategory("all")}
              className={cn(
                "transition-all",
                activeCategory === "all" && "shadow-lg scale-105"
              )}
            >
              {t.gallery.categories.all}
            </Button>
            <Button
              variant={activeCategory === "weddings" ? "default" : "outline"}
              onClick={() => setActiveCategory("weddings")}
              className={cn(
                "transition-all",
                activeCategory === "weddings" && "shadow-lg scale-105"
              )}
            >
              {t.gallery.categories.weddings}
            </Button>
            <Button
              variant={activeCategory === "corporate" ? "default" : "outline"}
              onClick={() => setActiveCategory("corporate")}
              className={cn(
                "transition-all",
                activeCategory === "corporate" && "shadow-lg scale-105"
              )}
            >
              {t.gallery.categories.corporate}
            </Button>
            <Button
              variant={activeCategory === "daily" ? "default" : "outline"}
              onClick={() => setActiveCategory("daily")}
              className={cn(
                "transition-all",
                activeCategory === "daily" && "shadow-lg scale-105"
              )}
            >
              {t.gallery.categories.daily}
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <ModernGallery items={filteredItems} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              {t.contact.title}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
              {t.contact.subtitle}
            </p>
            <MagneticButton
              asChild
              size="lg"
              className="text-base md:text-lg px-8 py-6"
            >
              <a href="/#contact">{t.contact.title}</a>
            </MagneticButton>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
