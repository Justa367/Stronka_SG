"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { X, ZoomIn } from "lucide-react"
import { cn } from "@/lib/utils"

interface GalleryItem {
  id: number
  category: string
  title: string
  image: string
}

interface ModernGalleryProps {
  items: GalleryItem[]
}

export function ModernGallery({ items }: ModernGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null)

  return (
    <>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
        {items.map((item, index) => (
          <Card
            key={item.id}
            className={cn(
              "group relative overflow-hidden cursor-pointer break-inside-avoid",
              "hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary",
              "animate-in fade-in-0 zoom-in-95",
            )}
            style={{ animationDelay: `${index * 50}ms` }}
            onClick={() => setSelectedImage(item)}
          >
            <div className="relative overflow-hidden">
              <div
                className="w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage: `url(${item.image})`,
                  aspectRatio: index % 3 === 0 ? "4/5" : index % 3 === 1 ? "1/1" : "4/3",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="h-12 w-12 rounded-full bg-primary/90 flex items-center justify-center">
                  <ZoomIn className="h-6 w-6 text-primary-foreground" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-lg font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground capitalize">{item.category}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl p-0 overflow-hidden border-2">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          {selectedImage && (
            <div className="relative">
              <img
                src={selectedImage.image || "/placeholder.svg"}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/95 to-transparent p-6">
                <h3 className="text-2xl font-bold mb-2">{selectedImage.title}</h3>
                <p className="text-muted-foreground capitalize">{selectedImage.category}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
