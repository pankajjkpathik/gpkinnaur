import { useNotices } from "@/hooks/use-notices";
import { Megaphone, FileText } from "lucide-react";
import { Link } from "wouter";

export function NewsTicker() {
  const { data: notices, isLoading } = useNotices();

  if (isLoading || !notices?.length) return null;

  return (
    <div className="bg-primary text-white border-b border-primary-foreground/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex">
        {/* Label */}
        <div className="bg-accent px-6 py-3 flex items-center gap-2 font-bold z-10 shadow-lg shrink-0">
          <Megaphone className="w-5 h-5 animate-pulse" />
          <span className="hidden sm:inline">LATEST UPDATES</span>
          <span className="sm:hidden">NEWS</span>
        </div>

        {/* Marquee Content */}
        <div className="flex-1 flex items-center overflow-hidden py-3 bg-primary-800 relative">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-12 px-4">
            {notices.map((notice) => (
              <Link 
                key={notice.id} 
                href={notice.link || '#'} 
                className="flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-accent/80" />
                <span className="font-semibold text-accent/90">[{new Date(notice.date).toLocaleDateString()}]</span>
                {notice.title} {notice.category === 'Admission' && <span className="bg-red-500 text-xs px-1.5 py-0.5 rounded">New</span>}
              </Link>
            ))}
             {/* Duplicate for seamless loop */}
             {notices.map((notice) => (
              <Link 
                key={`dup-${notice.id}`} 
                href={notice.link || '#'} 
                className="flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-accent/80" />
                <span className="font-semibold text-accent/90">[{new Date(notice.date).toLocaleDateString()}]</span>
                {notice.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
