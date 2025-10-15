"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/lib/language-context"
import { Clock, Truck, Leaf, UtensilsCrossed, ChefHat } from "lucide-react"
import { RevealOnScroll } from "@/components/reveal-on-scroll"
import { FloatingCard } from "@/components/floating-card"

const weeklyMenu = {
  monday: {
    soup: "Rosół z makaronem",
    main: "Pierś z kurczaka w sosie pieczarkowym, ziemniaki, buraczki",
    salad: "Surówka z kapusty pekińskiej",
    dessert: "Kompot z owoców",
  },
  tuesday: {
    soup: "Krem z pomidorów",
    main: "Kotlet schabowy panierowany, ziemniaki, mizeria",
    salad: "Surówka z marchewki",
    dessert: "Jabłko",
  },
  wednesday: {
    soup: "Żurek",
    main: "Gulasz wołowy, kasza gryczana, kapusta zasmażana",
    salad: "Surówka z buraczków",
    dessert: "Budyń waniliowy",
  },
  thursday: {
    soup: "Krem z brokułów",
    main: "Filet z dorsza, ryż, zestaw surówek",
    salad: "Surówka coleslaw",
    dessert: "Galaretka owocowa",
  },
  friday: {
    soup: "Barszcz czerwony",
    main: "Pierogi ruskie ze skwarkami, śmietana",
    salad: "Surówka z kapusty kiszonej",
    dessert: "Sernik",
  },
}

export default function MenuPage() {
  const { t } = useLanguage()

  const days = [
    { key: "monday" as const, label: t.menu.monday, icon: "🍲", isVege: false },
    { key: "tuesday" as const, label: t.menu.tuesday, icon: "🥩", isVege: false },
    { key: "wednesday" as const, label: t.menu.wednesday, icon: "🍖", isVege: false },
    { key: "thursday" as const, label: t.menu.thursday, icon: "🐟", isVege: false },
    { key: "friday" as const, label: t.menu.friday, icon: "🥟", isVege: true }, // Added vege flag to Friday
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 text-center">
          <RevealOnScroll>
            <Badge variant="secondary" className="mb-4 text-sm px-4 py-1">
              {t.menu.title}
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">{t.menu.title}</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">{t.menu.subtitle}</p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <Tabs defaultValue="monday" className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 gap-2 h-auto bg-muted/50 p-2">
                {days.map((day) => (
                  <TabsTrigger
                    key={day.key}
                    value={day.key}
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-3 text-sm md:text-base relative"
                  >
                    <span className="mr-2">{day.icon}</span>
                    {day.label}
                    {day.isVege && <Leaf className="h-4 w-4 text-green-500 absolute -top-1 -right-1" />}
                  </TabsTrigger>
                ))}
              </TabsList>

              {days.map((day) => (
                <TabsContent key={day.key} value={day.key} className="mt-8">
                  <Card className="border-2 border-primary/20">
                    <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                          <UtensilsCrossed className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl md:text-3xl flex items-center gap-2">
                            {day.label}
                            {day.isVege && (
                              <Badge variant="secondary" className="bg-green-500/20 text-green-700 dark:text-green-400">
                                <Leaf className="h-3 w-3 mr-1" />
                                Wege
                              </Badge>
                            )}
                          </CardTitle>
                          <CardDescription>{t.menu.title}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-6">
                          <div className="p-4 rounded-lg bg-muted/50 border-l-4 border-primary">
                            <h3 className="font-semibold text-primary mb-2 flex items-center gap-2">
                              <span className="text-2xl">🍜</span>
                              {t.menu.soup}
                            </h3>
                            <p className="text-base leading-relaxed">{t.menu.items[day.key].soup}</p>
                          </div>

                          <div className="p-4 rounded-lg bg-muted/50 border-l-4 border-accent">
                            <h3 className="font-semibold text-accent mb-2 flex items-center gap-2">
                              <span className="text-2xl">🍽️</span>
                              {t.menu.main}
                            </h3>
                            <p className="text-base leading-relaxed">{t.menu.items[day.key].main}</p>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <div className="p-4 rounded-lg bg-muted/50 border-l-4 border-primary">
                            <h3 className="font-semibold text-primary mb-2 flex items-center gap-2">
                              <span className="text-2xl">🥗</span>
                              {t.menu.salad}
                            </h3>
                            <p className="text-base leading-relaxed">{t.menu.items[day.key].salad}</p>
                          </div>

                          <div className="p-4 rounded-lg bg-muted/50 border-l-4 border-accent">
                            <h3 className="font-semibold text-accent mb-2 flex items-center gap-2">
                              <span className="text-2xl">🍰</span>
                              {t.menu.dessert}
                            </h3>
                            <p className="text-base leading-relaxed">{t.menu.items[day.key].dessert}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </RevealOnScroll>

          {/* Pricing Card */}
          <RevealOnScroll delay={200}>
            <Card className="max-w-2xl mx-auto mt-12 bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/20">
              <CardHeader className="text-center">
                <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <ChefHat className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-3xl md:text-4xl">{t.menu.price}</CardTitle>
                <CardDescription className="text-3xl md:text-4xl font-bold text-foreground mt-2">
                  25 PLN
                </CardDescription>
                <p className="text-base text-muted-foreground">{t.menu.perPerson}</p>
              </CardHeader>
              <CardContent>
                <Button asChild size="lg" className="w-full text-lg">
                  <a href="/#contact">{t.menu.order}</a>
                </Button>
              </CardContent>
            </Card>
          </RevealOnScroll>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t.menu.info.title}</h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FloatingCard delay={0}>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{t.menu.info.delivery}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{t.menu.info.deliveryDesc}</CardDescription>
              </CardContent>
            </FloatingCard>

            <FloatingCard delay={100}>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Leaf className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">{t.menu.info.fresh}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{t.menu.info.freshDesc}</CardDescription>
              </CardContent>
            </FloatingCard>

            <FloatingCard delay={200}>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <UtensilsCrossed className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{t.menu.info.diet}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{t.menu.info.dietDesc}</CardDescription>
              </CardContent>
            </FloatingCard>

            <FloatingCard delay={300}>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">{t.menu.info.time}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{t.menu.info.timeDesc}</CardDescription>
              </CardContent>
            </FloatingCard>
          </div>
        </div>
      </section>
    </div>
  )
}
