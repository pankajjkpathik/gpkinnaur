import { Link } from "wouter";
import { Home, ChevronRight, Eye, Target, CheckCircle2, MapPin, Phone, Mail, Building2 } from "lucide-react";

const keyFeatures = [
  "AICTE Approved Institution",
  "Affiliated to HP Takniki Shiksha Board",
  "Experienced & Qualified Faculty",
  "Well-Equipped Laboratories",
  "Library with Technical Resources",
  "Industry-Oriented Curriculum",
  "Placement Assistance",
  "Scholarships for Eligible Students",
  "Sports & Extracurricular Activities",
  "Safe & Conducive Learning Environment",
];

const quickInfo = [
  { label: "Established", value: "2013" },
  { label: "Type", value: "Government" },
  { label: "Affiliation", value: "HPTSB" },
  { label: "Approval", value: "AICTE" },
  { label: "Courses", value: "2 Diploma" },
  { label: "Location", value: "Kinnaur, HP (Camp at GP, Rohru)" },
];

export default function AboutInstitute() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Title */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="text-2xl font-heading font-bold text-[#1a3a6b]">About The Institute</h1>
          <div className="flex items-center gap-1 mt-1 text-sm text-slate-500">
            <Home className="w-3.5 h-3.5" />
            <Link href="/" className="hover:text-[#1a3a6b] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-700 font-medium">About</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left / Main Content */}
          <div className="lg:col-span-2 space-y-6">

            {/* Introduction */}
            <div className="bg-white rounded-xl border shadow-sm p-7">
              <h2 className="text-lg font-heading font-bold text-slate-800 mb-1 flex items-center gap-2">
                <span className="w-5 h-0.5 bg-[#c8a415] inline-block" />
                Introduction
              </h2>
              <div className="w-12 h-1 bg-[#c8a415] rounded mb-5" />
              <div className="text-slate-600 text-sm leading-relaxed space-y-4">
                <p>
                  Government Polytechnic, Kinnaur is a premier technical education institution established
                  by the Government of Himachal Pradesh under the Department of Technical Education.
                  The institute is dedicated to providing quality technical education and training to
                  students, preparing them for successful careers in engineering and allied fields.
                </p>
                <p>
                  Currently, the institute is operating from the campus of Government Polytechnic, Rohru,
                  District Shimla as a transit campus. The institute offers Diploma programs in Civil
                  Engineering and Mechanical Engineering, approved by AICTE and affiliated to HP Takniki
                  Shiksha Board, Dharamshala.
                </p>
                <p>
                  Our institution focuses on developing technical competence, practical skills, and
                  professional ethics among students. We are committed to producing skilled technicians
                  who can contribute to the nation's development.
                </p>
              </div>
            </div>

            {/* Vision & Mission */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border shadow-sm p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center">
                    <Eye className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-800">Our Vision</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To be a center of excellence in technical education, producing competent professionals who contribute to the
                  technological and economic development of the nation with ethical values and social responsibility.
                </p>
              </div>

              <div className="bg-white rounded-xl border shadow-sm p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-green-50 border border-green-100 flex items-center justify-center">
                    <Target className="w-5 h-5 text-green-600" />
                  </div>
                  <h3 className="font-bold text-slate-800">Our Mission</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To provide quality technical education through innovative teaching methods, practical training, and industry
                  collaboration, fostering creativity, entrepreneurship, and lifelong learning among students.
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div className="bg-white rounded-xl border shadow-sm p-7">
              <h2 className="text-lg font-heading font-bold text-slate-800 mb-1">Key Features</h2>
              <div className="w-12 h-1 bg-[#c8a415] rounded mb-5" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {keyFeatures.map((feature) => (
                  <div key={feature} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                    <span className="text-sm text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Principal's Message */}
            <div className="bg-white rounded-xl border shadow-sm p-7">
              <h2 className="text-lg font-heading font-bold text-slate-800 mb-1">Principal's Message</h2>
              <div className="w-12 h-1 bg-[#c8a415] rounded mb-5" />
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="shrink-0 flex flex-col items-center gap-2">
                  <div className="w-24 h-24 rounded-full bg-[#1a3a6b]/10 border-4 border-[#1a3a6b]/20 flex items-center justify-center">
                    <Building2 className="w-10 h-10 text-[#1a3a6b]" />
                  </div>
                  <p className="text-xs font-semibold text-center text-slate-700">Principal</p>
                  <p className="text-xs text-center text-slate-500">Govt. Polytechnic Kinnaur</p>
                </div>
                <div className="text-slate-600 text-sm leading-relaxed space-y-3 flex-1">
                  <p>
                    "Welcome to Government Polytechnic, Kinnaur. It gives me immense pleasure to lead this institution
                    that is committed to imparting quality technical education to the youth of Kinnaur and surrounding districts.
                  </p>
                  <p>
                    Our institute strives to create a holistic learning environment where academic excellence meets
                    practical training. We have a dedicated team of qualified faculty members who are committed to
                    providing the best possible education to our students.
                  </p>
                  <p>
                    I invite prospective students to join our programs and take the first step towards a rewarding
                    engineering career. Together, let us build a stronger, more technically empowered Himachal Pradesh.
                  </p>
                  <p className="font-semibold text-slate-700">— Principal, Government Polytechnic Kinnaur"</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">

            {/* Quick Information */}
            <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
              <div className="bg-[#1a3a6b] px-5 py-3 flex items-center gap-2">
                <span className="text-[#c8a415] text-lg">💡</span>
                <h3 className="text-white font-semibold text-sm">Quick Information</h3>
              </div>
              <div className="divide-y text-sm">
                {quickInfo.map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-start px-5 py-3.5 gap-3">
                    <span className="text-slate-500">{label}</span>
                    <span className="font-semibold text-slate-800 text-right">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Administration */}
            <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
              <div className="bg-[#1a3a6b] px-5 py-3">
                <h3 className="text-white font-semibold text-sm">Administration</h3>
              </div>
              <div className="p-5 space-y-4 text-sm">
                <div>
                  <p className="font-semibold text-slate-700 mb-1">Controlling Authority:</p>
                  <p className="text-slate-600">Director, Department of Technical Education, Himachal Pradesh</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-700 mb-1">Head of Institution:</p>
                  <p className="text-slate-600">Principal, Government Polytechnic Kinnaur</p>
                </div>
              </div>
            </div>

            {/* Contact Card */}
            <div className="bg-[#1a3a6b] rounded-xl p-5 text-white space-y-3">
              <h3 className="font-bold text-[#c8a415]">Contact Information</h3>
              <div className="space-y-2.5 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#c8a415] shrink-0 mt-0.5" />
                  <span className="text-white/80">Camp at GP, Rohru, Distt. Shimla (HP)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#c8a415] shrink-0" />
                  <span className="text-white/80">01781-292440</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#c8a415] shrink-0" />
                  <span className="text-white/80 text-xs">gpkinnaur@rediffmail.com</span>
                </div>
              </div>
              <Link href="/contact" className="inline-block mt-2 text-[#c8a415] text-sm hover:underline">
                View full contact details →
              </Link>
            </div>

            {/* Courses Offered */}
            <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
              <div className="bg-slate-700 px-5 py-3">
                <h3 className="text-white font-semibold text-sm">Courses Offered</h3>
              </div>
              <div className="divide-y text-sm">
                <Link href="/departments/1" className="flex items-center justify-between px-5 py-4 hover:bg-slate-50 group transition-colors">
                  <div>
                    <p className="font-semibold text-slate-800 group-hover:text-[#1a3a6b]">Diploma in Civil Engineering</p>
                    <p className="text-xs text-slate-500">3 Years · 60 Seats</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#1a3a6b]" />
                </Link>
                <Link href="/departments/2" className="flex items-center justify-between px-5 py-4 hover:bg-slate-50 group transition-colors">
                  <div>
                    <p className="font-semibold text-slate-800 group-hover:text-[#1a3a6b]">Diploma in Mechanical Engineering</p>
                    <p className="text-xs text-slate-500">3 Years · 60 Seats</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#1a3a6b]" />
                </Link>
              </div>
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
}
