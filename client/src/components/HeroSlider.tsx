import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import s1 from '@assets/urni.jpg';
import s2 from '@assets/s2_1781861437557.jpeg';
import s3 from '@assets/s3_1781861437557.jpeg';
import s4 from '@assets/s4_1781861437558.jpeg';
import s5 from '@assets/s5_1781861437558.jpeg';

export function HeroSlider() {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 4500 })]);

  const slides = [
    {
      image: s1,
      title: "Campus Life at GP Kinnaur",
      subtitle: "Building future engineers and technicians in the heart of Himachal Pradesh.",
      cta: "Explore Courses",
      link: "/departments"
    },
    {
      image: s2,
      title: "Quality Technical Education",
      subtitle: "Modern classrooms and experienced faculty shaping tomorrow's professionals.",
      cta: "About Institute",
      link: "/about"
    },
    {
      image: s3,
      title: "Excellence & Achievement",
      subtitle: "Our students excel in academics, sports, and cultural activities.",
      cta: "View Events",
      link: "/events"
    },
    {
      image: s4,
      title: "Community & Outreach",
      subtitle: "Engaging with society through meaningful initiatives and programmes.",
      cta: "Learn More",
      link: "/about"
    },
    {
      image: s5,
      title: "Culture & Heritage",
      subtitle: "Celebrating Kinnaur's rich traditions alongside technical excellence.",
      cta: "Apply Now",
      link: "/admissions"
    }
  ];

  return (
    <div className="relative overflow-hidden h-[480px] md:h-[560px] bg-slate-900 group">
      <div className="embla h-full" ref={emblaRef}>
        <div className="embla__container h-full flex">
          {slides.map((slide, index) => (
            <div className="embla__slide relative flex-[0_0_100%] min-w-0" key={index}>
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
              </div>
              <div className="relative z-10 h-full flex items-center max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                <div className="max-w-2xl text-white space-y-5">
                  <h2 className="text-3xl md:text-5xl font-heading font-bold leading-tight drop-shadow-lg">
                    {slide.title}
                  </h2>
                  <p className="text-base md:text-lg text-slate-200 drop-shadow-md max-w-lg">
                    {slide.subtitle}
                  </p>
                  <Link href={slide.link}>
                    <Button size="lg" className="bg-[#c8a415] hover:bg-[#b8940f] text-white font-semibold px-7 py-5 rounded-none mt-2 shadow-xl transition-all">
                      {slide.cta} <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
