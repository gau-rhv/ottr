import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card, CardContent } from '@/components/ui/card'
import { Marquee } from '@/components/ui/3d-testimonails'

// Unique reviews data
const testimonials = [
    {
        name: 'Ava Green',
        username: '@ava',
        body: 'Ottr made my prompts 10x faster and cheaper!',
        img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
        country: '🇦🇺 Australia',
    },
    {
        name: 'Ana Miller',
        username: '@ana',
        body: 'The cost savings on GPT-4o are insane.',
        img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop',
        country: '🇩🇪 Germany',
    },
    {
        name: 'Mateo Rossi',
        username: '@mat',
        body: 'My LLM pipelines are much more stable now.',
        img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop',
        country: '🇮🇹 Italy',
    },
    {
        name: 'Maya Patel',
        username: '@maya',
        body: 'The compression algorithm is practically magic.',
        img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop',
        country: '🇮🇳 India',
    },
    {
        name: 'Noah Smith',
        username: '@noah',
        body: 'Best prompt optimizer I have ever used.',
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
        country: '🇺🇸 USA',
    },
    {
        name: 'Lucas Stone',
        username: '@luc',
        body: 'Very customizable and simple to integrate.',
        img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop',
        country: '🇫🇷 France',
    },
    {
        name: 'Haruto Sato',
        username: '@haru',
        body: 'Halved my token usage overnight!',
        img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=100&auto=format&fit=crop',
        country: '🇯🇵 Japan',
    },
    {
        name: 'Emma Lee',
        username: '@emma',
        body: 'Quality remains exactly the same. Perfect.',
        img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop',
        country: '🇨🇦 Canada',
    },
    {
        name: 'Carlos Ray',
        username: '@carl',
        body: 'Paid for itself in three days.',
        img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=100&auto=format&fit=crop',
        country: '🇪🇸 Spain',
    },
]

function TestimonialCard({ img, name, username, body, country }: (typeof testimonials)[number]) {
    return (
        <Card className="w-64 backdrop-blur-md bg-black/40 border-white/10 shrink-0">
            <CardContent className="p-4">
                <div className="flex items-center gap-3">
                    <Avatar className="size-10 border border-white/10">
                        <AvatarImage src={img} alt={username} />
                        <AvatarFallback>{name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <figcaption className="text-sm font-medium text-white flex items-center gap-1">
                            {name} <span className="text-xs">{country}</span>
                        </figcaption>
                        <p className="text-xs font-medium text-muted-foreground">{username}</p>
                    </div>
                </div>
                <blockquote className="mt-3 text-sm text-zinc-300 leading-relaxed">{body}</blockquote>
            </CardContent>
        </Card>
    )
}

export function TestimonialsDemo() {
    return (
        <div className="relative flex h-[500px] w-full max-w-5xl mx-auto flex-row items-center justify-center overflow-hidden gap-4 [perspective:800px]">
            <div
                className="flex flex-row items-center gap-4"
                style={{
                    transform:
                        'translateX(-50px) translateY(0px) translateZ(-100px) rotateX(20deg) rotateY(-15deg) rotateZ(10deg)',
                    transformStyle: 'preserve-3d'
                }}
            >
                {/* Vertical Marquee (downwards) */}
                <Marquee vertical pauseOnHover repeat={3} className="[--duration:50s]">
                    {testimonials.slice(0, 3).map((review) => (
                        <TestimonialCard key={review.username} {...review} />
                    ))}
                </Marquee>
                {/* Vertical Marquee (upwards) */}
                <Marquee vertical pauseOnHover reverse repeat={3} className="[--duration:40s]">
                    {testimonials.slice(3, 6).map((review) => (
                        <TestimonialCard key={review.username} {...review} />
                    ))}
                </Marquee>
                {/* Vertical Marquee (downwards) */}
                <Marquee vertical pauseOnHover repeat={3} className="[--duration:45s]">
                    {testimonials.slice(6, 9).map((review) => (
                        <TestimonialCard key={review.username} {...review} />
                    ))}
                </Marquee>
                {/* Vertical Marquee (upwards) */}
                <Marquee vertical pauseOnHover reverse repeat={3} className="[--duration:55s] hidden md:flex">
                    {testimonials.map((review) => (
                        <TestimonialCard key={review.username + '2'} {...review} />
                    ))}
                </Marquee>
            </div>

            {/* Gradient overlays for vertical marquee */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-background to-transparent z-10"></div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent z-10"></div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background to-transparent z-10"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background to-transparent z-10 hidden lg:block"></div>
        </div>
    )
}
