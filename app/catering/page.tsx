"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/language-context";
import {
  Coffee,
  UtensilsCrossed,
  Flame,
  Check,
  Sparkles,
  Award,
  Clock,
} from "lucide-react";

export default function CateringPage() {
  const { t } = useLanguage();

  const cateringOffers = [
    {
      name: "Uczta na talerzu",
      price: "298 zł",
      subtitle: "Zestaw dla 4 osób",
      icon: UtensilsCrossed,
      color: "primary",
      features: [
        "Półmisek swojskich mięs pieczonych na zimno",
        "Roladki szynkowe z kremem chrzanowym",
        "Zielony naleśnik z łososiem wędzonym",
        "Galaretki wieprzowe z czerwoną cebulą",
        "Sałatka tatarska z jajkiem",
        "Sałatka szpinakowa z serem lazur, gruszkami i orzechami",
      ],
    },
    {
      name: "Patera kanapek",
      price: "280 zł",
      subtitle: "30 sztuk lunchowych kanapek i tartinek",
      icon: Coffee,
      color: "accent",
      features: [
        "Tartinki z wędzonym łososiem",
        "Kanapka z szynką swojską wędzoną",
        "Kanapka z jajkiem przepiórczym i kiełkami",
        "Tartinka z salami peperoni",
        "Mini bułeczka z pieczonym kurczakiem",
      ],
    },
    {
      name: "Koryto regionalne",
      price: "780 zł",
      subtitle: "Tradycyjne polskie smaki dla 8 osób",
      icon: Flame,
      color: "primary",
      features: [
        "4 szt. Rolada wieprzowa z sosem pieczeniowym",
        "4 szt. Kotlet devolay",
        "4 szt. Pieczona polędwiczka wieprzowa z suszonymi pomidorami",
        "4 szt. Golonko pieczone bez kości",
        "4 szt. Schab z pieczarkami",
        "2 kg Ziemniaki opiekane z rozmarynem",
        "1,5 kg Kapusta zasmażana ze skwarkami",
        "1 kg Sałatka Colesław",
        "1 kg Kopytka ziemniaczane z boczkiem i cebulką",
      ],
    },
    {
      name: "Coffee Break",
      price: "45 zł",
      subtitle: "Na osobę",
      icon: Coffee,
      color: "accent",
      features: [
        "Kawa, herbata, woda mineralna",
        "Świeże ciasta i ciasteczka",
        "Owoce sezonowe",
        "Soki naturalne",
      ],
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background z-[1]" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge variant="secondary" className="mb-4 text-sm px-4 py-1">
            {t.catering.subtitle}
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            {t.catering.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            {t.catering.hero}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
              {t.catering.offers.title}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground text-balance">
              {t.catering.offers.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {cateringOffers.map((offer, index) => {
              const Icon = offer.icon;
              const isHighlighted = index === 2;

              return (
                <Card
                  key={index}
                  className={`hover:shadow-xl transition-all flex flex-col ${
                    isHighlighted ? "border-2 border-primary" : ""
                  }`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`h-14 w-14 rounded-full bg-${offer.color}/10 flex items-center justify-center`}
                      >
                        <Icon className={`h-7 w-7 text-${offer.color}`} />
                      </div>
                      <div className="text-right">
                        <div
                          className={`text-3xl font-bold text-${offer.color}`}
                        >
                          {offer.price}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {offer.subtitle}
                        </p>
                      </div>
                    </div>
                    <CardTitle className="text-2xl mb-2">
                      {offer.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <ul className="space-y-2 mb-6 flex-1">
                      {offer.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check
                            className={`h-5 w-5 text-${offer.color} shrink-0 mt-0.5`}
                          />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      asChild
                      className={`w-full mt-auto ${
                        isHighlighted ? "" : "bg-transparent"
                      }`}
                      variant={isHighlighted ? "default" : "outline"}
                    >
                      <a href="/#contact">{t.catering.cta}</a>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            {t.catering.features.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">
                  {t.catering.features.feature1}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {t.catering.features.feature1Desc}
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">
                  {t.catering.features.feature2}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {t.catering.features.feature2Desc}
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <UtensilsCrossed className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">
                  {t.catering.features.feature3}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {t.catering.features.feature3Desc}
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">
                  {t.catering.features.feature4}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {t.catering.features.feature4Desc}
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
            Planujecie event firmowy?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            Skontaktuj się z nami, aby omówić szczegóły i otrzymać
            spersonalizowaną ofertę dopasowaną do Waszych potrzeb.
          </p>
          <Button asChild size="lg" className="text-base md:text-lg px-8 py-6">
            <a href="/#contact">{t.catering.cta}</a>
          </Button>
        </div>
      </section>
    </div>
  );
}
