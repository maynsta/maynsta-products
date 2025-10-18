"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react"

interface ProductCardProps {
  name: string
  description: string
  details: string
  url: string
  icon: React.ReactNode
}

export function ProductCard({ name, description, details, url, icon }: ProductCardProps) {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <Card className="p-6 hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50">
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/10 rounded-[30px] text-primary">{icon}</div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-foreground mb-2">{name}</h3>
            <p className="text-muted-foreground leading-relaxed">{description}</p>
          </div>
        </div>

        {showDetails && (
          <div className="pl-[68px] pr-4 fade-in-up">
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{details}</p>
          </div>
        )}

        <div className="flex gap-3 pl-[68px]">
          <Button onClick={() => window.open(`https://${url}`, "_blank")} className="rounded-[30px] font-medium">
            Visit Product
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" onClick={() => setShowDetails(!showDetails)} className="rounded-[30px] font-medium">
            {showDetails ? (
              <>
                Less
                <ChevronUp className="ml-2 h-4 w-4" />
              </>
            ) : (
              <>
                More
                <ChevronDown className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  )
}
