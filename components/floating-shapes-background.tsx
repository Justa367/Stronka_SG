"use client"

export function FloatingShapesBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Animated gradient blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-blob" />
      <div
        className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl animate-blob"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl animate-blob"
        style={{ animationDelay: "4s" }}
      />

      {/* Geometric shapes */}
      <div className="absolute top-20 left-[10%] w-32 h-32 border-2 border-primary/20 rotate-45 animate-float" />
      <div
        className="absolute top-1/2 right-[15%] w-24 h-24 border-2 border-secondary/20 rounded-full animate-float"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute bottom-32 left-[20%] w-20 h-20 border-2 border-accent/20 rotate-12 animate-float"
        style={{ animationDelay: "2s" }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 animate-gradient" />
    </div>
  )
}
