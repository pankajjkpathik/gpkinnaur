import { HeroSlider } from "@/components/HeroSlider";
import { NewsTicker } from "@/components/NewsTicker";
import { SectionHeading } from "@/components/SectionHeading";
import { useEvents } from "@/hooks/use-events";
import { useNotices } from "@/hooks/use-notices";
import { Button } from "@/components/ui/button";
import { Calendar, CheckCircle2, Award, GraduationCap, Newspaper, Image as ImageIcon, Bell } from "lucide-react";
import { Link } from "wouter";
import civilImg from "@assets/civil.png_1781862130521.png";
import mechImg from "@assets/mech.pn_1781862130522.png";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80", caption: "Civil Lab Workshop" },
  { src: "https://images.unsplash.com/photo-1565689157206-0fddef7589a2?auto=format&fit=crop&w=600&q=80", caption: "Mechanical Lab Training" },
  { src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80", caption: "Annual Prize Distribution" },
  { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80", caption: "Kinnaur Valley – College Location" },
  { src: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80", caption: "Technical Education Campus" },
  { src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80", caption: "Student Activities" },
];

const newsClippings = [
  { date: "15 Jun 2025", source: "Dainik Bhaskar", headline: "GP Kinnaur students secure top ranks in HPTSB Diploma exams", tag: "Achievement" },
  { date: "02 May 2025", source: "Himachal Watcher", headline: "New batch of Diploma in Civil Engineering students inducted at GP Kinnaur", tag: "Admission" },
  { date: "18 Mar 2025", source: "HP Education News", headline: "GP Kinnaur holds Anti-Ragging awareness drive for students", tag: "Campus" },
  { date: "10 Feb 2025", source: "Times of HP", headline: "Annual Sports Meet 2025 organised at GP Kinnaur; Civil Dept wins overall trophy", tag: "Sports" },
];

export default function Home() {
  const { data: events, isLoading: eventsLoading } = useEvents();
  const { data: notices } = useNotices();

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSlider />
      <NewsTicker />

      {/* Intro Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-accent font-bold uppercase tracking-widest text-sm mb-2 block">Welcome to</span>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
                Government Polytechnic Kinnaur
              </h1>
              <div className="prose prose-lg text-muted-foreground mb-8">
                <p>
                  Established with a vision to impart quality technical education to the youth of Kinnaur and Himachal Pradesh. 
                  We are currently operating from a dedicated camp at Govt. Polytechnic Rohru, offering fully equipped facilities 
                  and a conducive learning environment.
                </p>
                <p>
                  Our institution creates skilled professionals ready to meet the challenges of the modern industrial landscape through rigorous academic curriculum and practical exposure.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "AICTE Approved",
                  "Highly Qualified Faculty",
                  "Modern Laboratories",
                  "Industry Oriented Curriculum"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-accent" /> {item}
                  </div>
                ))}
              </div>

              <Link href="/about">
                <Button className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                  Read More About Us
                </Button>
              </Link>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-accent/20 rounded-2xl rotate-2" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                {/* Generic college exterior image */}
                <img 
                  src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop" 
                  alt="College Building" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Stats Card */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl border border-slate-100 max-w-xs hidden md:block">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Excellence</p>
                    <p className="font-bold text-primary">Top Rated Institute</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Success</p>
                    <p className="font-bold text-primary">High Placement Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Academic Programs"
            subtitle="Offering diploma courses designed to build strong technical foundations."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Civil Engineering */}
            <Link href="/departments/1" className="block w-full group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
              <img
                src={civilImg}
                alt="Diploma in Civil Engineering"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </Link>
            {/* Mechanical Engineering */}
            <Link href="/departments/2" className="block w-full group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
              <img
                src={mechImg}
                alt="Diploma in Mechanical Engineering"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Events + Notice Board Split */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Events Column */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-heading font-bold text-primary mb-8 flex items-center gap-3">
                <Calendar className="w-6 h-6 text-accent" /> Upcoming Events
              </h3>
              <div className="space-y-6">
                {eventsLoading ? (
                  <div className="h-24 bg-slate-100 rounded-lg animate-pulse" />
                ) : (
                  events?.slice(0, 3).map((event) => (
                    <div key={event.id} className="flex gap-6 items-start group bg-white border border-slate-100 p-4 rounded-xl hover:shadow-lg transition-all hover:border-primary/20">
                      <div className="w-20 h-20 bg-primary/5 rounded-lg flex flex-col items-center justify-center shrink-0 text-primary border border-primary/10">
                        <span className="text-xs font-bold uppercase">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                        <span className="text-2xl font-bold">{new Date(event.date).getDate()}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-slate-800 group-hover:text-primary transition-colors mb-2">{event.title}</h4>
                        <p className="text-sm text-slate-600 line-clamp-2 mb-2">{event.description}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="bg-slate-100 px-2 py-1 rounded">📍 {event.location || 'Campus'}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="mt-8">
                <Link href="/events">
                  <Button variant="ghost" className="text-primary hover:text-accent p-0 hover:bg-transparent">
                    View All Events &rarr;
                  </Button>
                </Link>
              </div>
            </div>

            {/* Notice Board Sidebar */}
            <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
              <div className="bg-[#1a3a6b] px-5 py-3 flex items-center justify-between">
                <h3 className="text-white font-heading font-semibold flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#c8a415]" /> Notice Board
                </h3>
                <span className="text-[#c8a415] text-xs">Latest Updates</span>
              </div>
              <div className="divide-y divide-slate-100">
                {(notices ?? []).length === 0 && (
                  <p className="text-sm text-slate-400 text-center py-8">No notices at this time.</p>
                )}
                {(notices ?? []).slice(0, 5).map((n) => (
                  <div key={n.id} className="px-5 py-4 hover:bg-white transition-colors">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full
                      ${n.category === "Admission" ? "bg-green-100 text-green-700" :
                        n.category === "Exam" ? "bg-orange-100 text-orange-700" :
                        "bg-blue-100 text-blue-700"}`}>
                      {n.category}
                    </span>
                    <p className="text-sm font-medium text-slate-800 mt-1.5 line-clamp-2">{n.title}</p>
                    <p className="text-xs text-slate-400 mt-1">{new Date(n.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 bg-white border-t">
                <Link href="/student-portal" className="text-sm text-[#1a3a6b] font-semibold hover:underline">
                  Visit Student Portal →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <SectionHeading
              title="Photo Gallery"
              subtitle="Glimpses of campus life, labs, and events at GP Kinnaur."
            />
            <ImageIcon className="w-8 h-8 text-[#c8a415] hidden md:block" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <div key={i} className="relative group overflow-hidden rounded-xl shadow-md aspect-video">
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                  <p className="text-white text-sm font-medium px-4 pb-3">{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Clippings Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <SectionHeading
              title="News Clippings"
              subtitle="GP Kinnaur in the news — recent media coverage."
            />
            <Newspaper className="w-8 h-8 text-[#c8a415] hidden md:block" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {newsClippings.map((item, i) => (
              <div key={i} className="flex gap-4 items-start bg-slate-50 border border-slate-100 rounded-xl p-5 hover:shadow-md transition-all group cursor-pointer">
                <div className="w-14 h-14 bg-[#1a3a6b]/10 rounded-lg flex items-center justify-center shrink-0">
                  <Newspaper className="w-6 h-6 text-[#1a3a6b]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full
                      ${item.tag === "Achievement" ? "bg-green-100 text-green-700" :
                        item.tag === "Admission" ? "bg-blue-100 text-blue-700" :
                        item.tag === "Sports" ? "bg-orange-100 text-orange-700" :
                        "bg-purple-100 text-purple-700"}`}>
                      {item.tag}
                    </span>
                    <span className="text-xs text-slate-400">{item.source}</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800 group-hover:text-[#1a3a6b] transition-colors leading-snug">{item.headline}</p>
                  <p className="text-xs text-slate-400 mt-1.5">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Applications are now open for the academic session 2025-2026. Secure your future with technical excellence.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Link href="/admissions">
               <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold px-8 shadow-lg shadow-black/20">
                 Admission Process
               </Button>
             </Link>
             <Link href="/contact">
               <Button size="lg" variant="outline" className="border-white text-primary hover:bg-white hover:text-primary font-bold">
                 Contact Us
               </Button>
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
