"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ContactForm } from "@/components/contact-form"
import { useLanguage } from "@/lib/language-context"
import { Leaf, Award, Sparkles, Users, Calendar, Heart, Coffee, ChevronRight } from "lucide-react"
import { AnimatedCounter } from "@/components/animated-counter"
import { FloatingCard } from "@/components/floating-card"
import { RevealOnScroll } from "@/components/reveal-on-scroll"
import { MagneticButton } from "@/components/magnetic-button"
import { GradientText } from "@/components/gradient-text"
import { DotsPattern } from "@/components/dots-pattern"
import { WavePattern } from "@/components/wave-pattern"

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-primary/5 to-accent/5">
        <DotsPattern />
        <WavePattern />
        <RevealOnScroll className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
            <GradientText>{t.hero.title}</GradientText>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            {t.hero.subtitle}
          </p>
          <MagneticButton asChild size="lg" className="text-base md:text-lg px-8 py-6">
            <a href="#contact">
              {t.hero.cta}
              <ChevronRight className="ml-2 h-5 w-5" />
            </a>
          </MagneticButton>
        </RevealOnScroll>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/30 relative z-[1]">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <AnimatedCounter end={15} suffix="+" />
                <p className="text-muted-foreground text-sm md:text-base">Lat doświadczenia</p>
              </div>
              <div className="space-y-2">
                <AnimatedCounter end={500} suffix="+" />
                <p className="text-muted-foreground text-sm md:text-base">Zadowolonych klientów</p>
              </div>
              <div className="space-y-2">
                <AnimatedCounter end={1000} suffix="+" />
                <p className="text-muted-foreground text-sm md:text-base">Zrealizowanych eventów</p>
              </div>
              <div className="space-y-2">
                <AnimatedCounter end={50} suffix="+" />
                <p className="text-muted-foreground text-sm md:text-base">Dań w menu</p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30 relative z-[2]">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 text-balance">
              {t.features.title}
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FloatingCard delay={0} className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Leaf className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{t.features.feature1Title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{t.features.feature1Desc}</CardDescription>
              </CardContent>
            </FloatingCard>

            <FloatingCard delay={100} className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">{t.features.feature2Title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{t.features.feature2Desc}</CardDescription>
              </CardContent>
            </FloatingCard>

            <FloatingCard delay={200} className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{t.features.feature3Title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{t.features.feature3Desc}</CardDescription>
              </CardContent>
            </FloatingCard>

            <FloatingCard delay={300} className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">{t.features.feature4Title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{t.features.feature4Desc}</CardDescription>
              </CardContent>
            </FloatingCard>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 relative z-[3]">
        <div className="container mx-auto px-4">
          <RevealOnScroll className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">{t.services.title}</h2>
            <p className="text-lg md:text-xl text-muted-foreground text-balance">{t.services.subtitle}</p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <RevealOnScroll delay={0}>
              <Card className="group hover:shadow-xl transition-all overflow-hidden border-2 hover:border-primary">
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Calendar className="h-24 w-24 text-primary/40 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{t.services.dailyMenu}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{t.services.dailyMenuDesc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href="/menu">
                      Zobacz menu
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </RevealOnScroll>

            <RevealOnScroll delay={100}>
              <Card className="group hover:shadow-xl transition-all overflow-hidden border-2 hover:border-primary">
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-accent/20 to-accent/5">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Heart className="h-24 w-24 text-accent/40 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                    <Heart className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-2xl">{t.services.weddings}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{t.services.weddingsDesc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href="/weddings">
                      Zobacz ofertę
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
              <Card className="group hover:shadow-xl transition-all overflow-hidden border-2 hover:border-primary">
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Coffee className="h-24 w-24 text-primary/40 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                    <Coffee className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{t.services.corporate}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{t.services.corporateDesc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href="/catering">
                      Zobacz ofertę
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-16 md:py-24 bg-muted/30 relative z-[4]">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <ContactForm />
          </RevealOnScroll>
        </div>
      </section>
    </div>
  )
}
