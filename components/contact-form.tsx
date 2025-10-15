"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"
import { useToast } from "@/hooks/use-toast"

export function ContactForm() {
  const { t } = useLanguage()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    guests: "",
    date: "",
    message: "",
  })

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^(\+48)?[\s-]?\d{3}[\s-]?\d{3}[\s-]?\d{3}$/
    return phoneRegex.test(phone.replace(/\s/g, ""))
  }

  const validateDate = (date: string): boolean => {
    if (!date) return true // Optional field
    const selectedDate = new Date(date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return selectedDate >= today
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = t.contact.errors?.nameRequired || "Imię jest wymagane"
    }

    if (!formData.email.trim()) {
      newErrors.email = t.contact.errors?.emailRequired || "Email jest wymagany"
    } else if (!validateEmail(formData.email)) {
      newErrors.email = t.contact.errors?.emailInvalid || "Nieprawidłowy format email"
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t.contact.errors?.phoneRequired || "Telefon jest wymagany"
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = t.contact.errors?.phoneInvalid || "Nieprawidłowy format telefonu (np. +48 123 456 789)"
    }

    if (!formData.eventType) {
      newErrors.eventType = t.contact.errors?.eventTypeRequired || "Wybierz rodzaj wydarzenia"
    }

    if (formData.guests && Number.parseInt(formData.guests) < 1) {
      newErrors.guests = t.contact.errors?.guestsMin || "Liczba gości musi być większa niż 0"
    }

    if (formData.date && !validateDate(formData.date)) {
      newErrors.date = t.contact.errors?.dateInvalid || "Data nie może być w przeszłości"
    }

    if (!formData.message.trim()) {
      newErrors.message = t.contact.errors?.messageRequired || "Wiadomość jest wymagana"
    } else if (formData.message.trim().length < 10) {
      newErrors.message = t.contact.errors?.messageMin || "Wiadomość musi mieć minimum 10 znaków"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast({
        title: t.contact.errors?.validationFailed || "Błąd walidacji",
        description: t.contact.errors?.checkFields || "Sprawdź poprawność wypełnionych pól",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast({
      title: t.contact.success,
      description: "Wkrótce się z Tobą skontaktujemy.",
    })

    setFormData({
      name: "",
      email: "",
      phone: "",
      eventType: "",
      guests: "",
      date: "",
      message: "",
    })
    setErrors({})
    setIsSubmitting(false)
  }

  const handleFieldChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" })
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl md:text-3xl text-balance">{t.contact.title}</CardTitle>
        <CardDescription className="text-base">{t.contact.subtitle}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">{t.contact.name}</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleFieldChange("name", e.target.value)}
                placeholder="Jan Kowalski"
                className={errors.name ? "border-destructive" : ""}
              />
              {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">{t.contact.email}</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleFieldChange("email", e.target.value)}
                placeholder="jan@example.com"
                className={errors.email ? "border-destructive" : ""}
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">{t.contact.phone}</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleFieldChange("phone", e.target.value)}
                placeholder="+48 123 456 789"
                className={errors.phone ? "border-destructive" : ""}
              />
              {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventType">{t.contact.eventType}</Label>
              <Select value={formData.eventType} onValueChange={(value) => handleFieldChange("eventType", value)}>
                <SelectTrigger id="eventType" className={errors.eventType ? "border-destructive" : ""}>
                  <SelectValue placeholder={t.contact.eventType} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">{t.contact.eventTypes.daily}</SelectItem>
                  <SelectItem value="wedding">{t.contact.eventTypes.wedding}</SelectItem>
                  <SelectItem value="corporate">{t.contact.eventTypes.corporate}</SelectItem>
                  <SelectItem value="other">{t.contact.eventTypes.other}</SelectItem>
                </SelectContent>
              </Select>
              {errors.eventType && <p className="text-sm text-destructive">{errors.eventType}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="guests">{t.contact.guests}</Label>
              <Input
                id="guests"
                type="number"
                min="1"
                value={formData.guests}
                onChange={(e) => handleFieldChange("guests", e.target.value)}
                placeholder="50"
                className={errors.guests ? "border-destructive" : ""}
              />
              {errors.guests && <p className="text-sm text-destructive">{errors.guests}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">{t.contact.date}</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleFieldChange("date", e.target.value)}
                className={errors.date ? "border-destructive" : ""}
              />
              {errors.date && <p className="text-sm text-destructive">{errors.date}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">{t.contact.message}</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => handleFieldChange("message", e.target.value)}
              placeholder="Opisz swoje potrzeby..."
              rows={5}
              className={errors.message ? "border-destructive" : ""}
            />
            {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? t.contact.sending : t.contact.submit}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
