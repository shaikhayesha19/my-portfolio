import Link from "next/link"
import { Sparkles, Star, Music, Calendar, MessageCircle, Folder, ListTodo, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen p-4 md:p-8 polka-dots">
      <div className="max-w-7xl mx-auto">
        {/* Header Window */}
        <div className="window-border bg-card p-6 mb-6 gingham-pink scallop-top">
          <div className="bg-card/95 p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-4xl md:text-6xl font-bold text-primary flex items-center gap-3">
                <Star className="w-10 h-10 fill-primary sparkle" />
                my portfolio ♡
                <Star className="w-10 h-10 fill-secondary sparkle" />
              </h1>
              <div className="text-sm text-muted-foreground">
                <span className="blink text-secondary">●</span> online now!
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <Link href="/">
                <Button variant="outline" className="button-3d bg-card">
                  home
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" className="button-3d bg-card">
                  about
                </Button>
              </Link>
              <Link href="/projects">
                <Button variant="outline" className="button-3d bg-card">
                  projects
                </Button>
              </Link>
              <Link href="/todo">
                <Button variant="outline" className="button-3d bg-card">
                  to-do list
                </Button>
              </Link>
              <Link href="/shop">
                <Button variant="outline" className="button-3d bg-card">
                  shop
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="button-3d bg-card">
                  contact
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="window-border bg-card p-6 gingham-mint">
            <div className="bg-card/90 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b-2 border-primary">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-2xl font-bold text-primary">welcome!! ☆</h2>
              </div>
              <div className="space-y-4 text-foreground">
                <p className="leading-relaxed">
                  <span className="text-2xl">✿</span> hello and welcome to my personal website! this is my little corner
                  of the internet where i showcase my skills and projects~
                </p>
                <p className="leading-relaxed">
                  i'm a <span className="font-bold text-primary">web developer</span> who loves creating
                  <span className="text-secondary font-bold"> interactive</span> and
                  <span className="text-accent font-bold"> fun</span> experiences!
                </p>
                <div className="flex items-center gap-2 text-sm bg-secondary/20 p-3 rounded border-2 border-secondary/40">
                  <Music className="w-4 h-4 text-secondary" />
                  <span>currently vibing to: nostalgic 2000s hits ♪</span>
                </div>
              </div>
            </div>
          </div>

          <div className="window-border bg-card p-6">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b-2 border-secondary">
              <Star className="w-5 h-5 text-secondary fill-secondary" />
              <h2 className="text-2xl font-bold text-secondary">quick links ★</h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/about">
                <div className="button-3d bg-primary/20 hover:bg-primary/30 p-4 rounded transition-colors cursor-pointer">
                  <MessageCircle className="w-6 h-6 text-primary mb-2" />
                  <p className="font-bold text-primary">about me</p>
                  <p className="text-xs text-muted-foreground">learn more!</p>
                </div>
              </Link>
              <Link href="/projects">
                <div className="button-3d bg-secondary/20 hover:bg-secondary/30 p-4 rounded transition-colors cursor-pointer">
                  <Folder className="w-6 h-6 text-secondary mb-2" />
                  <p className="font-bold text-secondary">my projects</p>
                  <p className="text-xs text-muted-foreground">check them out!</p>
                </div>
              </Link>
              <Link href="/todo">
                <div className="button-3d bg-accent/30 hover:bg-accent/40 p-4 rounded transition-colors cursor-pointer">
                  <ListTodo className="w-6 h-6 text-accent-foreground mb-2" />
                  <p className="font-bold text-accent-foreground">to-do app</p>
                  <p className="text-xs text-muted-foreground">stay organized!</p>
                </div>
              </Link>
              <Link href="/shop">
                <div className="button-3d bg-primary/30 hover:bg-primary/40 p-4 rounded transition-colors cursor-pointer">
                  <ShoppingBag className="w-6 h-6 text-primary mb-2" />
                  <p className="font-bold text-primary">shop demo</p>
                  <p className="text-xs text-muted-foreground">filter & sort!</p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Featured Section */}
        <div className="window-border bg-card p-6 mb-6 gingham-pattern">
          <div className="bg-card/90 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b-2 border-accent">
              <Calendar className="w-5 h-5 text-accent-foreground" />
              <h2 className="text-2xl font-bold text-accent-foreground">latest updates ✧</h2>
            </div>
            <div className="space-y-3">
              <div className="flex gap-3 items-start bg-primary/10 p-3 rounded border-2 border-primary/30">
                <span className="text-sm font-mono text-primary">12/21/25</span>
                <span className="text-sm leading-relaxed">
                  launched my portfolio website with a nostalgic Y2K aesthetic! ✨
                </span>
              </div>
              <div className="flex gap-3 items-start bg-secondary/10 p-3 rounded border-2 border-secondary/30">
                <span className="text-sm font-mono text-secondary">12/20/25</span>
                <span className="text-sm leading-relaxed">added to-do list app with localStorage persistence 📝</span>
              </div>
              <div className="flex gap-3 items-start bg-accent/10 p-3 rounded border-2 border-accent/30">
                <span className="text-sm font-mono text-accent-foreground">12/19/25</span>
                <span className="text-sm leading-relaxed">
                  built filterable product showcase with sorting features 🛍️
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="window-border bg-card p-4 text-center">
          <p className="text-sm text-muted-foreground">
            made with <span className="text-primary">♡</span> by me
            <span className="mx-2">★</span>
            {new Date().getFullYear()}
            <span className="mx-2">★</span>
            <Link href="/contact" className="text-primary hover:underline">
              get in touch!
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
