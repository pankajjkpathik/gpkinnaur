import { Link } from "wouter";
import { Home, ChevronRight, Briefcase, UserPlus } from "lucide-react";

const alumni = [
  { name: "Rohit Kumar", branch: "Mechanical Engineering", company: "Engineer at Suzuki Motors", initials: "RK" },
  { name: "Manjeet Kumar", branch: "Mechanical Engineering", company: "Engineer at IDMC Ltd.", initials: "MK" },
  { name: "Sachin", branch: "Mechanical Engineering", company: "Engineer at IDMC Ltd.", initials: "SC" },
  { name: "Happy", branch: "Mechanical Engineering", company: "Engineer at IDMC Ltd.", initials: "HP" },
  { name: "Rishav Bharol", branch: "Mechanical Engineering", company: "Engineer at Godrej & Boyce", initials: "RB" },
  { name: "Pradeep Kumar", branch: "Mechanical Engineering", company: "Engineer at Dr. Reddy Pvt. Ltd.", initials: "PK" },
  { name: "Pradeep Kumar", branch: "Mechanical Engineering", company: "Engineer at Krishna Maruti", initials: "PK" },
  { name: "Sachet Majtoo", branch: "Mechanical Engineering", company: "Engineer at Krishna Maruti", initials: "SM" },
  { name: "Ankush Sharma", branch: "Mechanical Engineering", company: "Engineer at Krishna Maruti", initials: "AS" },
  { name: "Sachin", branch: "Mechanical Engineering", company: "Engineer at Krishna Maruti", initials: "SC" },
  { name: "Vikas Thakur", branch: "Mechanical Engineering", company: "Engineer at Centum Electronics Ltd.", initials: "VT" },
  { name: "Dhairya Bragta", branch: "Mechanical Engineering", company: "Engineer at Jayshree Polymer", initials: "DB" },
];

export default function OurAlumni() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Title */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="text-2xl font-heading font-bold text-[#1a3a6b]">Our Alumni</h1>
          <div className="flex items-center gap-1 mt-1 text-sm text-slate-500">
            <Home className="w-3.5 h-3.5" />
            <Link href="/" className="hover:text-[#1a3a6b] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-700 font-medium">Alumni</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Register CTA */}
        <div className="bg-[#1a3a6b] rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-white font-bold">Are you an alumnus of GP Kinnaur?</p>
            <p className="text-white/70 text-sm mt-0.5">Register to be featured in our alumni network and stay connected.</p>
          </div>
          <Link
            href="/alumni/register"
            className="flex items-center gap-2 px-5 py-2.5 bg-[#c8a415] hover:bg-[#b8940f] text-white font-bold text-sm rounded-lg transition-colors whitespace-nowrap"
          >
            <UserPlus className="w-4 h-4" />
            Register Now
          </Link>
        </div>

        {/* Alumni Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
          {alumni.map((a, i) => (
            <div key={i} className="bg-white rounded-xl border shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-[#1a3a6b]/10 border-4 border-[#1a3a6b]/20 flex items-center justify-center mb-3">
                <span className="text-lg font-bold text-[#1a3a6b]">{a.initials}</span>
              </div>
              <p className="font-bold text-slate-800 text-sm">{a.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">{a.branch}</p>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-[#1a3a6b] font-medium bg-blue-50 px-3 py-1.5 rounded-full">
                <Briefcase className="w-3 h-3" />
                {a.company}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Showing placed alumni. To be featured, <Link href="/alumni/register" className="text-[#1a3a6b] underline">register here</Link>.
        </p>
      </div>
    </div>
  );
}
