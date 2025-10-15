"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"
import { Home, Search } from "lucide-react"

export default function NotFound() {
  const { t } = useLanguage()

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-9xl md:text-[12rem] font-bold text-primary/20">{t.notFound.title}</h1>
        </div>

        <div className="mb-8">
          <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
            <Search className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">{t.notFound.subtitle}</h2>
          <p className="text-lg text-muted-foreground text-balance">{t.notFound.description}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="text-base">
            <Link href="/">
              <Home className="mr-2 h-5 w-5" />
              {t.notFound.backHome}
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-base bg-transparent">
            <Link href="/#contact">{t.contact.title}</Link>
          </Button>
        </div>

        <div className="mt-12 pt-12 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">Popularne strony:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Button asChild variant="ghost" size="sm">
              <Link href="/menu">{t.nav.menu}</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/weddings">{t.nav.weddings}</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/catering">{t.nav.catering}</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/gallery">{t.nav.gallery}</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/faq">{t.nav.faq}</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
