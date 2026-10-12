import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PageLayout } from "@/components/page-layout"

const stories = [
  {
    id: "heer-ranjha",
    title: "Heer Ranjha",
    summary: "A timeless tale of forbidden love that defied all boundaries",
    poeticLine: "In the fields of Punjab, love bloomed eternal...",
    image: "romantic couple in traditional Pakistani attire in vintage sepia tones",
    category: "Romance",
  },
  {
    id: "sassi-punnu",
    title: "Sassi Punnu",
    summary: "The story of unwavering devotion across the deserts of Balochistan",
    poeticLine: "Through endless sands, her heart called his name...",
    image: "desert landscape with traditional Pakistani architecture in muted colors",
    category: "Devotion",
  },
  {
    id: "sohni-mahiwal",
    title: "Sohni Mahiwal",
    summary: "Love that flowed like the mighty rivers of Punjab",
    poeticLine: "Where waters meet, souls unite beyond death...",
    image: "river scene with traditional boat in nostalgic golden hour lighting",
    category: "Tragedy",
  },
  {
    id: "laila-majnu",
    title: "Laila Majnu",
    summary: "Madness and love intertwined in the deserts of Arabia",
    poeticLine: "In madness, he found the truest form of love...",
    image: "desert night scene with stars and traditional Middle Eastern architecture",
    category: "Passion",
  },
  {
    id: "mirza-sahiban",
    title: "Mirza Sahiban",
    summary: "A tale of love, betrayal, and ultimate sacrifice",
    poeticLine: "Trust broken, love remained unshaken...",
    image: "traditional Pakistani village scene with horseback riders",
    category: "Betrayal",
  },
  {
    id: "yusuf-zulaikha",
    title: "Yusuf Zulaikha",
    summary: "Divine beauty and earthly desire in ancient Egypt",
    poeticLine: "Beauty so pure, it moved both earth and heaven...",
    image: "ancient Egyptian palace with Islamic architectural elements",
    category: "Spiritual",
  },
  {
    id: "shah-jo-risalo",
    title: "Shah Jo Risalo",
    summary: "The mystical poetry of Shah Abdul Latif Bhittai",
    poeticLine: "In every verse, the soul of Sindh awakens...",
    image: "traditional Sindhi landscape with shrine and devotees",
    category: "Mystical",
  },
  {
    id: "adam-durkhanai",
    title: "Adam Durkhanai",
    summary: "A Pashto tale of honor, love, and tribal customs",
    poeticLine: "In the mountains, honor and love dance together...",
    image: "mountainous landscape with traditional Pashtun architecture",
    category: "Honor",
  },
  {
    id: "noori-jam-tamachi",
    title: "Noori Jam Tamachi",
    summary: "The tragic love story from the shores of Sindh",
    poeticLine: "By the river's edge, love met its destiny...",
    image: "riverside scene with traditional Sindhi boats and architecture",
    category: "Tragedy",
  },
]

export default function StoriesPage() {
  return (
    <PageLayout>
      {/* Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-3">
              <Image src="/logo.png" alt="Dastaan-e-Pakistan Logo" width={40} height={40} className="rounded-sm" />
              <span className="font-playfair text-xl font-semibold text-foreground">Dastaan-e-Pakistan</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/stories" className="text-primary font-medium">
                Stories
              </Link>
              <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">Our Collection of Tales</h1>
          <p className="font-dm-sans text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Journey through the most cherished stories of our heritage. Each tale carries the whispers of generations,
            the echoes of love, loss, and the eternal human spirit.
          </p>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stories.map((story) => (
              <Link key={story.id} href={`/stories/${story.id}`} className="group">
                <Card className="story-card-hover bg-card border-border overflow-hidden h-full group-hover:border-primary/30 transition-all duration-300">
                  {/* Story Image */}
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={`/abstract-geometric-shapes.png?height=300&width=400&query=${story.image}`}
                      alt={story.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-dm-sans font-medium">
                        {story.category}
                      </span>
                    </div>

                    {/* Poetic Line Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="font-playfair text-white text-sm italic leading-relaxed">"{story.poeticLine}"</p>
                    </div>
                  </div>

                  {/* Story Content */}
                  <CardContent className="p-6">
                    <h3 className="font-playfair text-xl font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors">
                      {story.title}
                    </h3>
                    <p className="font-dm-sans text-muted-foreground leading-relaxed mb-4 text-sm">{story.summary}</p>

                    {/* Read More Button */}
                    <div className="flex items-center justify-between">
                      <Button
                        variant="ghost"
                        className="text-primary hover:text-primary-foreground hover:bg-primary font-dm-sans p-0 h-auto text-sm group-hover:translate-x-1 transition-transform"
                      >
                        Read Story →
                      </Button>

                      {/* Reading Time */}
                      <span className="text-xs text-muted-foreground font-dm-sans">5 min read</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-4">Have a Story to Share?</h2>
          <p className="font-dm-sans text-muted-foreground mb-8 leading-relaxed">
            Help us preserve the rich tapestry of Pakistani folklore by sharing stories from your family or region.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-dm-sans px-8 py-3">
            Submit Your Story
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-6">
            <Image
              src="/logo.png"
              alt="Dastaan-e-Pakistan"
              width={60}
              height={60}
              className="mx-auto mb-4 opacity-80"
            />
          </div>
          <p className="font-playfair text-lg text-muted-foreground italic mb-4">
            "Preserving the echoes of our heritage, one story at a time"
          </p>
          <p className="font-dm-sans text-sm text-muted-foreground">© 2024 Dastaan-e-Pakistan. All rights reserved.</p>
        </div>
      </footer>
    </PageLayout>
  )
}
