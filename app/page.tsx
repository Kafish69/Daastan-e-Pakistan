import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PageLayout } from "@/components/page-layout"
import { ScrollAnimation } from "@/components/scroll-animations"
import { ParallaxSection } from "@/components/parallax-section"

export default function HomePage() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="hero-gradient min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background Image with Parallax */}
        <ParallaxSection speed={0.3} className="absolute inset-0 z-0">
          <Image
            src="/pakistani-landscape.png"
            alt="Pakistani Landscape"
            fill
            className="object-cover opacity-20"
            priority
          />
        </ParallaxSection>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="scaleIn" delay={200}>
            <div className="mb-8">
              <Image
                src="/logo.png"
                alt="Dastaan-e-Pakistan"
                width={120}
                height={120}
                className="mx-auto mb-6 opacity-90"
              />
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="fadeInUp" delay={400}>
            <h1 className="hero-title font-playfair font-bold text-foreground mb-6 text-shadow leading-tight">
              Dastaan-e-Pakistan
            </h1>
          </ScrollAnimation>

          <ScrollAnimation animation="fadeInUp" delay={600}>
            <p className="hero-subtitle font-playfair text-muted-foreground mb-8 italic leading-relaxed">
              "Where forgotten whispers of love and loss live forever"
            </p>
          </ScrollAnimation>

          <ScrollAnimation animation="fadeInUp" delay={800}>
            <div className="prose prose-lg md:prose-xl max-w-3xl mx-auto mb-12 text-foreground/80">
              <p className="font-dm-sans leading-relaxed">
                Pakistan's soil is rich with tales that have shaped our cultural identity for centuries. From the
                passionate love of Heer Ranjha in Punjab's green fields to the tragic devotion of Sohni Mahiwal by the
                river Chenab, these stories are the heartbeat of our nation. Each tale carries the essence of our
                ancestors' dreams, their struggles with love and loss, and their unwavering faith in the power of true
                emotion.
              </p>
              <p className="font-dm-sans leading-relaxed mt-4">
                These are not just stories—they are the living memory of Pakistan, passed down through generations of
                storytellers, poets, and lovers who believed that some tales are too beautiful to be forgotten.
              </p>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animation="fadeInUp" delay={1000}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="btn-hover-lift bg-primary hover:bg-primary/90 text-primary-foreground font-dm-sans px-8 py-3 text-lg focus-ring"
              >
                <Link href="/stories">Explore Our Stories</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="btn-hover-lift border-primary text-primary hover:bg-primary hover:text-primary-foreground font-dm-sans px-8 py-3 text-lg bg-transparent focus-ring"
              >
                Listen to Tales
              </Button>
            </div>
          </ScrollAnimation>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Featured Stories Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <ScrollAnimation animation="fadeInUp" delay={200}>
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Legendary Pakistani Tales
            </h2>
            <p className="font-dm-sans text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Experience the most cherished stories from Pakistan's rich folklore—tales of love, sacrifice, and devotion
              that have echoed through our valleys and deserts for generations.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Heer Ranjha",
              summary: "The eternal love story of Punjab, where Heer's beauty and Ranjha's devotion created a legend",
              image: "romantic couple in traditional Pakistani attire in vintage sepia tones",
              link: "/stories/heer-ranjha",
            },
            {
              title: "Sohni Mahiwal",
              summary: "A potter's love that transcended death, flowing like the eternal waters of river Chenab",
              image: "river scene with traditional boat in nostalgic golden hour lighting",
              link: "/stories/sohni-mahiwal",
            },
            {
              title: "Sassi Punnu",
              summary: "Through Balochistan's endless deserts, Sassi's unwavering love became a beacon of devotion",
              image: "desert landscape with traditional Pakistani architecture in muted colors",
              link: "/stories/sassi-punnu",
            },
          ].map((story, index) => (
            <ScrollAnimation key={index} animation="fadeInUp" delay={400 + index * 200}>
              <Card className="story-card-hover bg-card border-border overflow-hidden h-full">
                <div className="aspect-[4/3] relative">
                  <Image
                    src={`/abstract-geometric-shapes.png?height=300&width=400&query=${story.image}`}
                    alt={story.title}
                    fill
                    className="object-cover image-fade-in"
                    onLoad={(e) => e.currentTarget.classList.add("loaded")}
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-playfair text-xl font-semibold text-card-foreground mb-3">{story.title}</h3>
                  <p className="font-dm-sans text-muted-foreground leading-relaxed mb-4">{story.summary}</p>
                  <Button
                    asChild
                    variant="ghost"
                    className="text-primary hover:text-primary-foreground hover:bg-primary font-dm-sans p-0 h-auto focus-ring"
                  >
                    <Link href={story.link}>Read Story →</Link>
                  </Button>
                </CardContent>
              </Card>
            </ScrollAnimation>
          ))}
        </div>
      </section>
    </PageLayout>
  )
}
