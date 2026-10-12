import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="font-playfair text-3xl font-bold text-foreground mb-4">Tale Not Found</h1>
        <p className="font-dm-sans text-muted-foreground mb-8 leading-relaxed">
          The story you're looking for seems to have been lost to time, like whispers in the wind.
        </p>
        <Link href="/stories">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-dm-sans">
            Return to Our Collection
          </Button>
        </Link>
      </div>
    </div>
  )
}
