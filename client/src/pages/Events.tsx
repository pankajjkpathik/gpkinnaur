import { useEvents } from "@/hooks/use-events";
import { SectionHeading } from "@/components/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin } from "lucide-react";

export default function Events() {
  const { data: events, isLoading } = useEvents();

  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Campus Events" subtitle="Stay updated with activities and workshops." />

      {isLoading ? (
        <div className="text-center">Loading Events...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events?.map((event) => (
            <Card key={event.id} className="hover:shadow-lg transition-all group overflow-hidden">
              <div className="h-48 overflow-hidden relative">
                <img 
                   src={event.image || "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop"} 
                   alt={event.title}
                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-center shadow-lg">
                  <div className="text-xs font-bold uppercase text-muted-foreground">
                    {new Date(event.date).toLocaleString('default', { month: 'short' })}
                  </div>
                  <div className="text-2xl font-bold text-primary leading-none">
                    {new Date(event.date).getDate()}
                  </div>
                </div>
              </div>
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold font-heading mb-3 group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                  {event.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="w-4 h-4 text-accent" />
                  {event.location || "Main Auditorium"}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
