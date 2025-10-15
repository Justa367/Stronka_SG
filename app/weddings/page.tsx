"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"
import { Check, Heart, Sparkles, Users, ChefHat } from "lucide-react"
import { GlowingGrid } from "@/components/glowing-grid"

export default function WeddingsPage() {
  const { t } = useLanguage()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
        <GlowingGrid />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background z-[1]" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge variant="secondary" className="mb-4 text-sm px-4 py-1">
            {t.weddings.subtitle}
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">{t.weddings.title}</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">{t.weddings.hero}</p>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
              {t.weddings.packages.title}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground text-balance">{t.weddings.packages.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Basic Package */}
            <Card className="hover:shadow-xl transition-all flex flex-col">
              <CardHeader className="text-center pb-8">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl mb-2">{t.weddings.basic.name}</CardTitle>
                <div className="text-4xl font-bold text-primary">{t.weddings.basic.price}</div>
                <CardDescription className="text-base">{t.menu.perPerson}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ul className="space-y-3 flex-1">
                  {t.weddings.basic.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full mt-8 bg-transparent" variant="outline">
                  <a href="/#contact">{t.weddings.cta}</a>
                </Button>
              </CardContent>
            </Card>

            {/* Premium Package */}
            <Card className="hover:shadow-xl transition-all border-2 border-primary relative flex flex-col">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <Badge className="bg-accent text-accent-foreground px-4 py-1">{t.weddings.premium.popular}</Badge>
              </div>
              <CardHeader className="text-center pb-8 pt-8">
                <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-2xl mb-2">{t.weddings.premium.name}</CardTitle>
                <div className="text-4xl font-bold text-accent">{t.weddings.premium.price}</div>
                <CardDescription className="text-base">{t.menu.perPerson}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ul className="space-y-3 flex-1">
                  {t.weddings.premium.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full mt-8">
                  <a href="/#contact">{t.weddings.cta}</a>
                </Button>
              </CardContent>
            </Card>

            {/* Exclusive Package */}
            <Card className="hover:shadow-xl transition-all flex flex-col">
              <CardHeader className="text-center pb-8">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <ChefHat className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl mb-2">{t.weddings.exclusive.name}</CardTitle>
                <div className="text-4xl font-bold text-primary">{t.weddings.exclusive.price}</div>
                <CardDescription className="text-base">{t.menu.perPerson}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ul className="space-y-3 flex-1">
                  {t.weddings.exclusive.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full mt-8 bg-transparent" variant="outline">
                  <a href="/#contact">{t.weddings.cta}</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t.weddings.features.title}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{t.weddings.features.feature1}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {t.weddings.features.feature1Desc}
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <ChefHat className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">{t.weddings.features.feature2}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {t.weddings.features.feature2Desc}
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{t.weddings.features.feature3}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {t.weddings.features.feature3Desc}
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">{t.weddings.features.feature4}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {t.weddings.features.feature4Desc}
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Gotowi na niezapomniane wesele?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            Skontaktuj się z nami, aby omówić szczegóły Twojego wymarzonego wesela.
          </p>
          <Button asChild size="lg" className="text-base md:text-lg px-8 py-6">
            <a href="/#contact">{t.contact.submit}</a>
          </Button>
        </div>
      </section>
    </div>
  )
}
