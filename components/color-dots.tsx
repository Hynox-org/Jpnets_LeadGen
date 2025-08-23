"use client"

export function ColorDots() {
  const colors = [
    { name: "blue", class: "bg-primary hover:bg-primary/80" },
    { name: "red", class: "bg-secondary hover:bg-secondary/80" },
    { name: "green", class: "bg-tertiary hover:bg-tertiary/80" },
    { name: "yellow", class: "bg-accent hover:bg-accent/80" },
  ]

  return (
    <div className="flex space-x-3">
      {colors.map((color, index) => (
        <div
          key={color.name}
          className={`w-4 h-4 rounded-full ${color.class} transition-all duration-300 hover:scale-125 hover:animate-pulse-glow cursor-pointer animate-scale-in`}
          style={{ animationDelay: `${index * 0.1}s` }}
        />
      ))}
    </div>
  )
}
