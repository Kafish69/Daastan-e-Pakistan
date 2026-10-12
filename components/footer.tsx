import Image from "next/image"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-muted py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Image src="/logo.png" alt="Dastaan-e-Pakistan" width={50} height={50} className="opacity-80" />
              <span className="font-playfair text-lg font-semibold text-foreground">Dastaan-e-Pakistan</span>
            </div>
            <p className="font-playfair text-muted-foreground italic mb-4 leading-relaxed">
              "Preserving the echoes of our heritage, one story at a time"
            </p>
            <p className="font-dm-sans text-sm text-muted-foreground leading-relaxed">
              A digital sanctuary for Pakistan's most cherished folktales, where ancient wisdom meets modern
              storytelling.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-foreground font-semibold mb-4">Explore</h3>
            <div className="space-y-2">
              <Link
                href="/stories"
                className="block font-dm-sans text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                All Stories
              </Link>
              <Link
                href="/stories?category=romance"
                className="block font-dm-sans text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Love Tales
              </Link>
              <Link
                href="/stories?category=tragedy"
                className="block font-dm-sans text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Tragic Stories
              </Link>
              <Link
                href="/stories?category=mystical"
                className="block font-dm-sans text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Mystical Tales
              </Link>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="font-playfair text-foreground font-semibold mb-4">Connect</h3>
            <div className="space-y-2">
              <Link
                href="/about"
                className="block font-dm-sans text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/submit"
                className="block font-dm-sans text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Submit a Story
              </Link>
              <Link
                href="/contact"
                className="block font-dm-sans text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </Link>
              <Link
                href="/newsletter"
                className="block font-dm-sans text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Newsletter
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 text-center">
          <p className="font-dm-sans text-sm text-muted-foreground">
            © 2024 Dastaan-e-Pakistan. All rights reserved. Made with ❤️ for preserving our cultural heritage.
          </p>
        </div>
      </div>
    </footer>
  )
}
