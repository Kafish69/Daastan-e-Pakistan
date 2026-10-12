"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Play, Pause, Volume2, VolumeX } from "lucide-react"
import { PageLayout } from "@/components/page-layout"
import { useEffect, useRef, useState } from "react"

// Story data - in a real app, this would come from a database
const storyData: Record<string, any> = {
  "sohni-mahiwal": {
    title: "Sohni Mahiwal",
    subtitle: "Love That Flowed Like the Eternal Rivers",
    category: "Tragedy",
    readTime: "15 min read",
    image: "river scene with traditional boat in nostalgic golden hour lighting",
    audioFile: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SPOTDOWNLOADERCOM-Par-Chanaa-De-WdM0iwlEoTIUPV8F88o4sHCchqzoPo.MP3",
    poeticIntro:
      "By the banks of river Chenab, where waters whisper ancient secrets, bloomed a love so pure that even death could not contain it...",
    content: `
      <p>In the ancient city of Gujrat, by the flowing waters of river Chenab, lived Sohni, the most beautiful potter's daughter in all of Punjab. Her beauty was like the morning sun reflecting on the river—radiant, pure, and impossible to ignore. She worked alongside her father, shaping clay into vessels of exquisite beauty, each piece bearing the touch of her gentle hands.</p>
      
      <p>From the distant lands of Bukhara came Izzat Baig, a wealthy trader known for his fine fabrics and precious goods. But when his eyes fell upon Sohni, all his worldly treasures seemed worthless. He began visiting the potter's shop daily, not for clay vessels, but to catch a glimpse of the maiden who had captured his heart completely.</p>
      
      <p>Love, like the river Chenab, knows no boundaries. Despite the differences in their social status and backgrounds, Sohni and Izzat Baig—whom she lovingly called Mahiwal (the buffalo herder, for he had taken up this humble profession to stay near her)—fell deeply in love. Their meetings were secret, stolen moments by the riverbank where they would share their dreams and promises of eternal devotion.</p>
      
      <p>But fate, cruel as winter winds, had other plans. Sohni's family, discovering her secret love affair, hastily arranged her marriage to another potter. The wedding was conducted with all traditional ceremonies, but Sohni's heart remained by the river, waiting for her beloved Mahiwal.</p>
      
      <p>Mahiwal, heartbroken but undeterred, settled on the opposite bank of the Chenab. Every night, when the world slept and the moon cast silver paths on the water, Sohni would steal away from her husband's house. She would take a large earthen pot, use it as a float, and swim across the treacherous waters to meet her beloved.</p>
      
      <p>For months, this dangerous ritual continued. The lovers would meet in the darkness, sharing their pain and finding solace in each other's arms. Mahiwal would wait by the shore, his heart counting every moment until he could see Sohni's silhouette approaching across the moonlit waters.</p>
      
      <p>Sohni's sister-in-law, suspicious of her nightly disappearances, began to watch her closely. One fateful night, she discovered Sohni's secret and, in a moment of jealous cruelty, replaced the sturdy earthen pot with an unbaked one that would dissolve in water.</p>
      
      <p>That night, as Sohni entered the river with her usual confidence, the unbaked pot began to crumble in the water. Realizing her fate, she did not cry out or struggle. Instead, she called out to Mahiwal one last time, her voice carrying across the waters like a prayer: "My love, if our union was not destined in this world, let us meet in the next."</p>
      
      <p>Mahiwal, seeing his beloved drowning, plunged into the river without hesitation. The strong currents of Chenab, which had witnessed their love for so many nights, now claimed them both. They died as they had lived in those final months—together, their love stronger than the fear of death.</p>
      
      <p>The people of Gujrat say that on moonlit nights, you can still see two figures by the river Chenab—Sohni and Mahiwal, finally united in death, their love story flowing eternal like the waters that both separated and connected them. Fishermen often speak of hearing soft whispers carried by the river breeze, the voices of lovers who chose death over separation.</p>
      
      <p>Their tomb stands by the river even today, a testament to a love that transcended all earthly boundaries. Couples come from far and wide to pray at their shrine, believing that Sohni and Mahiwal's eternal love will bless their own relationships with the same depth and devotion.</p>
    `,
    moralLesson:
      "True love knows no boundaries of class, religion, or social status. It teaches us that some bonds are so strong that not even death can break them, and that love, in its purest form, is the most powerful force in the universe.",
    relatedStories: ["heer-ranjha", "sassi-punnu", "laila-majnu"],
  },
  "heer-ranjha": {
    title: "Heer Ranjha",
    subtitle: "The Eternal Love of Punjab",
    category: "Romance",
    readTime: "12 min read",
    image: "romantic couple in traditional Pakistani attire in vintage sepia tones",
    poeticIntro:
      "In the golden fields of Punjab, where the wheat dances with the wind, there lived a love so pure that even the heavens wept...",
    content: `
      <p>In the village of Jhang, there lived a beautiful maiden named Heer, daughter of the wealthy Chuchak family. Her beauty was legendary, spoken of in whispers across the Punjab, like the morning dew that graces the mustard fields.</p>
      
      <p>Ranjha, a young man from the Ranjha clan of Takht Hazara, was known for his melodious voice and his skill with the flute. When family disputes arose over land, he left his home, carrying nothing but his flute and a heart full of dreams.</p>
      
      <p>Fate, as it often does in tales of true love, brought them together by the banks of the River Chenab. When Heer first heard Ranjha's flute echoing across the waters, her heart recognized a melody it had been waiting to hear all her life.</p>
      
      <p>Their love bloomed like the jasmine flowers in Heer's garden—pure, fragrant, and impossible to contain. They would meet in secret, under the ancient banyan tree, where Ranjha would play his flute and Heer would dance, their souls intertwining like the branches above them.</p>
      
      <p>But love, especially one so pure, often faces the harshest trials. Heer's family, bound by tradition and social expectations, had already arranged her marriage to Saida Khera. The news struck the lovers like lightning strikes the tallest tree—sudden, devastating, and irreversible.</p>
      
      <p>Years passed, but their love remained undiminished. When they finally reunited, both had been transformed by suffering. Their reunion was brief but profound, a moment of pure recognition that transcended the physical world.</p>
      
      <p>Legend says that when Heer breathed her last, Ranjha's flute cracked, and he too departed from this world. But their love story didn't end with death—it became eternal, woven into the very fabric of Punjabi culture.</p>
    `,
    moralLesson:
      "True love transcends all boundaries—social, physical, and even death itself. It teaches us that some connections are so profound they become part of the eternal story of humanity.",
    relatedStories: ["sassi-punnu", "sohni-mahiwal", "mirza-sahiban"],
  },
  "laila-majnu": {
    title: "Laila Majnu",
    subtitle: "When Love Becomes Divine Madness",
    category: "Passion",
    readTime: "14 min read",
    image: "desert night scene with stars and traditional Middle Eastern architecture",
    poeticIntro:
      "In the vast deserts of Arabia, where stars whisper secrets to the sand, lived a love so intense it transformed a man into legend...",
    content: `
      <p>In the tribe of Banu Amir lived a young man named Qais, known for his intelligence, poetry, and noble heart. His life changed forever when he met Laila, a maiden whose beauty was like the first light of dawn breaking over the desert dunes.</p>
      
      <p>Their love began in childhood, innocent and pure, growing stronger with each passing day. Qais would compose poetry for Laila, verses so beautiful that they moved even the hardest hearts to tears. But as their love deepened, it became an obsession that consumed Qais entirely.</p>
      
      <p>When Qais publicly declared his love for Laila, reciting passionate poetry about her in the marketplace, society branded him as 'Majnu'—the mad one. His behavior became increasingly erratic as his love grew beyond all earthly bounds.</p>
      
      <p>Laila's family, scandalized by Majnu's public displays of affection, refused his marriage proposal and wed her to another man. This separation drove Majnu deeper into madness. He wandered into the desert, living among wild animals, composing poetry, and calling out Laila's name to the winds.</p>
      
      <p>Even in her forced marriage, Laila's heart belonged to Majnu. She would secretly read his poetry, each verse a reminder of their impossible love. Their few meetings were filled with pain and longing, as they could never be together in the way their hearts desired.</p>
      
      <p>Majnu's love became so pure and intense that it transcended physical desire, becoming a spiritual quest. His madness was not insanity but a divine intoxication, a complete surrender to love that mystics and poets have celebrated for centuries.</p>
      
      <p>When Laila died, Majnu was found dead by her grave, having finally achieved the union he had sought all his life. Their story became a symbol of love that goes beyond the physical world, representing the soul's longing for the divine.</p>
    `,
    moralLesson:
      "True love can elevate the human spirit to divine heights. Sometimes what the world calls madness is actually the highest form of devotion and spiritual awakening.",
    relatedStories: ["heer-ranjha", "sohni-mahiwal", "sassi-punnu"],
  },
}

interface StoryPageProps {
  params: {
    id: string
  }
}

export default function StoryPage({ params }: StoryPageProps) {
  const story = storyData[params.id]
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    if (story?.audioFile && audioRef.current) {
      // Auto-play for Sohni Mahiwal
      if (params.id === "sohni-mahiwal") {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true)
          })
          .catch((error) => {
            console.log("Auto-play prevented:", error)
          })
      }
    }
  }, [story, params.id])

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  if (!story) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-playfair text-2xl text-foreground mb-4">Story Not Found</h1>
            <Link href="/stories">
              <Button variant="outline">Return to Stories</Button>
            </Link>
          </div>
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout>
      {story.audioFile && (
        <audio
          ref={audioRef}
          src={story.audioFile}
          loop
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      )}

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/20 to-background">
        <div className="max-w-4xl mx-auto">
          {/* Story Metadata */}
          <div className="flex items-center space-x-4 mb-6">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-dm-sans font-medium">
              {story.category}
            </span>
            <span className="text-muted-foreground text-sm font-dm-sans">{story.readTime}</span>
          </div>

          {/* Title */}
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
            {story.title}
          </h1>
          <p className="font-playfair text-xl md:text-2xl text-muted-foreground italic mb-8 leading-relaxed">
            {story.subtitle}
          </p>

          {/* Poetic Introduction */}
          <div className="bg-card border border-border rounded-lg p-8 mb-8">
            <p className="font-playfair text-lg text-card-foreground italic leading-relaxed text-center">
              "{story.poeticIntro}"
            </p>
          </div>

          {story.audioFile && (
            <div className="mb-12">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-playfair text-lg font-semibold text-foreground">Listen While You Read</h3>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={togglePlay}
                    className="flex items-center space-x-2 bg-transparent"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span className="font-dm-sans">{isPlaying ? "Pause" : "Play"} Song</span>
                  </Button>
                  <Button variant="ghost" size="sm" onClick={toggleMute} className="p-2">
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
              <div className="bg-muted/30 rounded-lg p-4 text-center">
                <p className="font-dm-sans text-sm text-muted-foreground">
                  {params.id === "sohni-mahiwal"
                    ? "Par Chanaa De - A soulful melody that captures the essence of Sohni and Mahiwal's eternal love"
                    : "Immerse yourself in the emotions of this tale with our curated soundtrack"}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Story Content */}
      <article className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Story Image */}
          <div className="aspect-[16/10] relative mb-12 rounded-lg overflow-hidden">
            <Image
              src={`/abstract-geometric-shapes.png?height=400&width=640&query=${story.image}`}
              alt={story.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Story Text */}
          <div
            className="prose prose-lg max-w-none font-dm-sans leading-relaxed text-foreground prose-headings:font-playfair prose-headings:text-foreground prose-p:text-foreground prose-p:leading-relaxed prose-p:mb-6"
            dangerouslySetInnerHTML={{ __html: story.content }}
          />

          {/* Moral Lesson */}
          <div className="mt-16 bg-accent/30 border-l-4 border-primary rounded-r-lg p-8">
            <h3 className="font-playfair text-xl font-semibold text-foreground mb-4">The Lesson Within</h3>
            <p className="font-dm-sans text-foreground leading-relaxed italic">{story.moralLesson}</p>
          </div>
        </div>
      </article>

      {/* Related Stories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            More Tales of Love and Loss
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {story.relatedStories.map((relatedId: string) => {
              const relatedStory = storyData[relatedId]
              if (!relatedStory) return null

              return (
                <Link key={relatedId} href={`/stories/${relatedId}`}>
                  <Card className="story-card-hover bg-card border-border overflow-hidden h-full hover:border-primary/30 transition-all duration-300">
                    <div className="aspect-[4/3] relative">
                      <Image
                        src={`/abstract-geometric-shapes.png?height=200&width=300&query=${relatedStory.image}`}
                        alt={relatedStory.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-playfair text-lg font-semibold text-card-foreground mb-2">
                        {relatedStory.title}
                      </h3>
                      <p className="font-dm-sans text-sm text-muted-foreground">{relatedStory.subtitle}</p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
