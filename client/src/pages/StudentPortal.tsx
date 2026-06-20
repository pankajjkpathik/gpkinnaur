import { useNotices } from "@/hooks/use-notices";
import { Link } from "wouter";
import { 
  CalendarDays, Clock, BarChart2, BookOpen, FileText,
  ClipboardList, Users, ExternalLink, Bell, ChevronRight
} from "lucide-react";
import gpLogo from "@assets/logo.png_1781861437559.jpeg";

const resources = [
  {
    icon: CalendarDays,
    label: "Academic Calendar",
    desc: "Session 2025-26 academic schedule",
    href: "/students/academic-calendar",
    color: "bg-blue-50 text-blue-600 border-blue-200",
  },
  {
    icon: Clock,
    label: "Time Table",
    desc: "Class-wise weekly timetable",
    href: "/students/timetable",
    color: "bg-green-50 text-green-600 border-green-200",
  },
  {
    icon: BarChart2,
    label: "Results",
    desc: "Semester results via HPTSB portal",
    href: "https://www.hptechboard.com",
    external: true,
    color: "bg-purple-50 text-purple-600 border-purple-200",
  },
  {
    icon: BookOpen,
    label: "Syllabus",
    desc: "Diploma programme syllabus",
    href: "/students/syllabus",
    color: "bg-orange-50 text-orange-600 border-orange-200",
  },
  {
    icon: FileText,
    label: "Lesson Plan",
    desc: "Subject-wise lesson plans",
    href: "/students/lesson-plan",
    color: "bg-teal-50 text-teal-600 border-teal-200",
  },
  {
    icon: ClipboardList,
    label: "Sessionals",
    desc: "Internal assessment marks",
    href: "/students/sessionals",
    color: "bg-red-50 text-red-600 border-red-200",
  },
  {
    icon: Users,
    label: "Attendance",
    desc: "Month-wise attendance records",
    href: "/students/attendance",
    color: "bg-indigo-50 text-indigo-600 border-indigo-200",
  },
  {
    icon: FileText,
    label: "Exam Forms",
    desc: "Theory & practical exam form download",
    href: "https://www.hptechboard.com",
    external: true,
    color: "bg-yellow-50 text-yellow-600 border-yellow-200",
  },
];

const quickLinks = [
  { label: "HP Takniki Shiksha Board", href: "https://www.hptechboard.com", external: true },
  { label: "Anti-Ragging Committee", href: "/anti-ragging" },
  { label: "AICTE Mandatory Disclosure", href: "#" },
  { label: "Alumni Registration", href: "/alumni/register" },
  { label: "Grievance Portal", href: "#" },
  { label: "Scholarship Schemes (NSP)", href: "https://scholarships.gov.in", external: true },
];

export default function StudentPortal() {
  const { data: notices } = useNotices();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Title Bar */}
      <div className="bg-[#1a3a6b] text-white border-b-4 border-[#c8a415]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-xl font-heading font-bold">Student Portal</h1>
          <p className="text-white/60 text-sm">Academic Session 2025-26 · Government Polytechnic, Kinnaur (HP)</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main — Academic Resources */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-xl font-heading font-bold text-[#1a3a6b] mb-5 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#c8a415]" /> Academic Resources
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {resources.map((r) => {
                  const Icon = r.icon;
                  const content = (
                    <div className={`flex items-start gap-4 p-4 rounded-xl border bg-white hover:shadow-md transition-all cursor-pointer group`}>
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center border ${r.color} shrink-0`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <p className="font-semibold text-slate-800 group-hover:text-[#1a3a6b] transition-colors">{r.label}</p>
                          {r.external && <ExternalLink className="w-3 h-3 text-slate-400" />}
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{r.desc}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-[#1a3a6b] transition-colors shrink-0 mt-1" />
                    </div>
                  );
                  return r.external ? (
                    <a key={r.label} href={r.href} target="_blank" rel="noopener noreferrer">{content}</a>
                  ) : (
                    <Link key={r.label} href={r.href}>{content}</Link>
                  );
                })}
              </div>
            </div>

            {/* Important Links */}
            <div>
              <h2 className="text-xl font-heading font-bold text-[#1a3a6b] mb-5 flex items-center gap-2">
                <ExternalLink className="w-5 h-5 text-[#c8a415]" /> Important Links
              </h2>
              <div className="bg-white rounded-xl border divide-y">
                {quickLinks.map((link) => (
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50 transition-colors group"
                    >
                      <span className="text-sm font-medium text-slate-700 group-hover:text-[#1a3a6b]">{link.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                    </a>
                  ) : (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50 transition-colors group"
                    >
                      <span className="text-sm font-medium text-slate-700 group-hover:text-[#1a3a6b]">{link.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </Link>
                  )
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar — Notices + Info */}
          <div className="space-y-6">
            {/* Notice Board */}
            <div className="bg-white rounded-xl border overflow-hidden">
              <div className="bg-[#1a3a6b] px-5 py-3 flex items-center justify-between">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#c8a415]" /> Notice Board
                </h3>
                <Link href="/notices" className="text-[#c8a415] text-xs hover:underline">View All</Link>
              </div>
              <div className="divide-y">
                {(notices ?? []).length === 0 && (
                  <p className="text-sm text-slate-400 text-center py-8">No notices at this time.</p>
                )}
                {(notices ?? []).map((n) => (
                  <div key={n.id} className="px-5 py-4">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full mr-2
                      ${n.category === "Admission" ? "bg-green-100 text-green-700" :
                        n.category === "Exam" ? "bg-orange-100 text-orange-700" :
                        "bg-blue-100 text-blue-700"}`}>
                      {n.category}
                    </span>
                    <p className="text-sm font-medium text-slate-800 mt-2">{n.title}</p>
                    <p className="text-xs text-slate-400 mt-1">{new Date(n.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-[#1a3a6b] text-white rounded-xl p-5 space-y-3">
              <h3 className="font-semibold text-[#c8a415]">Need Help?</h3>
              <p className="text-sm text-white/80">Visit the institute office or contact:</p>
              <div className="text-sm space-y-1">
                <p>📞 01786-252440</p>
                <p>✉️ gpkinnaurgrediffmail.com</p>
                <p>🕐 Mon–Sat: 9:00 AM – 5:00 PM</p>
              </div>
              <Link href="/contact" className="inline-block mt-2 text-[#c8a415] text-sm hover:underline">
                Contact Us →
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
