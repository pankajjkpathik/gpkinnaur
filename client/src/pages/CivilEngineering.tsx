import { useState } from "react";
import { Link } from "wouter";
import { Home, ChevronRight, GraduationCap, Briefcase, Mail, Award, BookOpen, HardHat, Ruler, Layers } from "lucide-react";

type Tab = "about" | "career" | "hod" | "faculty";

const faculty = [
  {
    name: "Er. Punit Sharma",
    designation: "HOD",
    qualification: "B.Tech. in Civil Engineering",
    experience: "13+ Years",
    initials: "PS",
  },
  {
    name: "Er. Manoj Negi",
    designation: "Lecturer",
    qualification: "M.Tech in Civil Engineering",
    experience: "6+ Years",
    initials: "MN",
  },
];

const careerOptions = [
  { icon: HardHat, title: "Site Engineer / Supervisor", desc: "Oversee construction sites, manage labour and materials, ensure quality and safety compliance." },
  { icon: Ruler, title: "Structural Engineer", desc: "Design and analyse structures such as buildings, bridges, and dams for strength and safety." },
  { icon: Layers, title: "Surveyor", desc: "Use modern instruments to measure and map land for construction and infrastructure planning." },
  { icon: Briefcase, title: "Construction Manager", desc: "Manage overall planning, coordination, and control of construction projects from inception to completion." },
  { icon: BookOpen, title: "Draftsman / CAD Technician", desc: "Prepare technical drawings and plans using AutoCAD and other design software." },
  { icon: Award, title: "Government Services (JE)", desc: "Qualify for Junior Engineer posts in HPPWD, HPJP, NHM, and other government departments through competitive exams." },
];

const labs = [
  "Concrete Technology & Material Testing Lab",
  "Surveying Lab",
  "Soil Mechanics Lab",
  "Fluid Mechanics & Hydraulics Lab",
  "Environmental Engineering Lab",
  "CAD / Drawing Hall",
];

export default function CivilEngineering() {
  const [activeTab, setActiveTab] = useState<Tab>("about");

  const sidebarItems: { key: Tab; label: string }[] = [
    { key: "about", label: "About the Department" },
    { key: "career", label: "Career Options" },
    { key: "hod", label: "HOD Message" },
    { key: "faculty", label: "Faculty Details" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Title */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="text-2xl font-heading font-bold text-[#1a3a6b]">Civil Engineering</h1>
          <div className="flex items-center gap-1 mt-1 text-sm text-slate-500">
            <Home className="w-3.5 h-3.5" />
            <Link href="/" className="hover:text-[#1a3a6b] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/departments" className="hover:text-[#1a3a6b] transition-colors">Departments</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-700 font-medium">Civil Engineering</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Left Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-xl border overflow-hidden shadow-sm sticky top-20">
              {sidebarItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setActiveTab(item.key)}
                  className={`w-full text-left px-5 py-3.5 text-sm font-medium border-b last:border-b-0 transition-all
                    ${activeTab === item.key
                      ? "bg-[#1a3a6b] text-white"
                      : "text-slate-700 hover:bg-slate-50 hover:text-[#1a3a6b]"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Quick Facts */}
            <div className="mt-6 bg-white rounded-xl border shadow-sm overflow-hidden">
              <div className="bg-[#1a3a6b] px-5 py-3">
                <h3 className="text-white font-semibold text-sm">Quick Facts</h3>
              </div>
              <div className="divide-y text-sm">
                {[
                  ["Intake", "60 Seats"],
                  ["Duration", "3 Years (6 Semesters)"],
                  ["Entry Level", "10th (Matric) Pass"],
                  ["Lateral Entry", "B.E./B.Tech. (2nd Year)"],
                  ["Affiliated to", "HP Takniki Shiksha Board"],
                  ["Approved by", "AICTE, New Delhi"],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between items-start px-5 py-3 gap-2">
                    <span className="text-slate-500 shrink-0">{label}</span>
                    <span className="font-semibold text-slate-800 text-right">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">

            {/* ── About the Department ── */}
            {activeTab === "about" && (
              <div className="bg-white rounded-xl border shadow-sm p-7 space-y-6">
                <h2 className="text-xl font-heading font-bold text-[#1a3a6b] border-b pb-3">About the Department</h2>

                <div>
                  <h3 className="font-bold text-slate-800 text-base mb-2">Overview</h3>
                  <div className="text-slate-600 text-sm leading-relaxed space-y-3">
                    <p>
                      Diploma in Civil Engineering is a foundational qualification for a career in the design, construction, and
                      maintenance of the physical and naturally built environment. This includes essential infrastructure such as
                      roads, bridges, canals, dams, airports, sewerage systems, pipelines, and buildings. Civil Engineering is a
                      discipline that deals with creating a sustainable and resilient world.
                    </p>
                    <p>
                      Throughout the three-year program, you will gain a solid foundation in structural analysis, building
                      materials, geotechnical engineering, hydraulics, surveying, and construction management. You will learn
                      to use industry-standard software for drafting and design. The curriculum is designed to provide both
                      theoretical knowledge and practical skills to meet the challenges of the modern construction industry and
                      to develop innovative solutions for a better future.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800 text-base mb-2">Course at a Glance</h3>
                  <div className="text-slate-600 text-sm leading-relaxed space-y-3">
                    <p>
                      The diploma program includes a mandatory 4-week Industrial Training period after the 4th semester,
                      providing you with real-world experience at reputable construction companies or government
                      departments. This practical exposure is a crucial part of the curriculum, helping to deepen your skills and
                      understanding of the industry.
                    </p>
                    <p>
                      Upon successful completion of the diploma, you are eligible for direct admission into the second year of a
                      Bachelor of Engineering (B.E.) or Bachelor of Technology (B.Tech.) degree program through the Lateral
                      Entry scheme. Furthermore, this diploma is recognized as equivalent to the 10+2 (senior secondary)
                      qualification by the state board of school education, opening up various other educational and career
                      pathways.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800 text-base mb-3">Laboratories & Facilities</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {labs.map((lab) => (
                      <div key={lab} className="flex items-center gap-2 bg-slate-50 border rounded-lg px-4 py-2.5">
                        <div className="w-2 h-2 rounded-full bg-[#c8a415] shrink-0" />
                        <span className="text-sm text-slate-700">{lab}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800 text-base mb-3">Programme Highlights</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      ["4-Week Industrial Training", "Mandatory after 4th Semester"],
                      ["Practical Curriculum", "50% Practical-based Learning"],
                      ["Lateral Entry", "Eligible for B.E./B.Tech. 2nd Year"],
                      ["Equivalence", "Equivalent to 10+2 (Senior Secondary)"],
                    ].map(([title, desc]) => (
                      <div key={title} className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                        <p className="font-semibold text-[#1a3a6b] text-sm">{title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── Career Options ── */}
            {activeTab === "career" && (
              <div className="bg-white rounded-xl border shadow-sm p-7 space-y-6">
                <h2 className="text-xl font-heading font-bold text-[#1a3a6b] border-b pb-3">Career Options</h2>
                <p className="text-sm text-slate-600">
                  A Diploma in Civil Engineering opens doors to a wide range of career paths in both the public and private
                  sectors. Here are some of the most popular career options available to our graduates:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {careerOptions.map((c) => {
                    const Icon = c.icon;
                    return (
                      <div key={c.title} className="flex gap-4 items-start p-4 border rounded-xl hover:shadow-md transition-all hover:border-[#1a3a6b]/30 bg-slate-50">
                        <div className="w-10 h-10 rounded-lg bg-[#1a3a6b]/10 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-[#1a3a6b]" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 text-sm">{c.title}</p>
                          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{c.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-[#1a3a6b] rounded-xl p-5 text-white">
                  <h3 className="font-bold mb-2 text-[#c8a415]">Government Job Opportunities</h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    Civil Engineering diploma holders can apply for <strong className="text-white">Junior Engineer (JE)</strong> posts in HPPWD, HPJP, HPSEBL, NHM, 
                    PHE, Irrigation & Public Health Department and other government organisations through the HP Technical Service Selection Board (HPTSB) examinations.
                  </p>
                </div>
              </div>
            )}

            {/* ── HOD Message ── */}
            {activeTab === "hod" && (
              <div className="bg-white rounded-xl border shadow-sm p-7 space-y-6">
                <h2 className="text-xl font-heading font-bold text-[#1a3a6b] border-b pb-3">Message from HOD</h2>
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="shrink-0 flex flex-col items-center gap-2">
                    <div className="w-28 h-28 rounded-full bg-[#1a3a6b]/10 border-4 border-[#1a3a6b]/20 flex items-center justify-center">
                      <span className="text-4xl font-bold text-[#1a3a6b]">PS</span>
                    </div>
                    <p className="font-bold text-slate-800 text-sm text-center">Er. Punit Sharma</p>
                    <p className="text-xs text-[#1a3a6b] font-medium text-center">Head of Department</p>
                    <p className="text-xs text-slate-500 text-center">B.Tech. in Civil Engineering</p>
                  </div>

                  <div className="text-slate-600 text-sm leading-relaxed space-y-4 flex-1">
                    <p>
                      "Welcome to the Department of Civil Engineering at Government Polytechnic, Kinnaur. On behalf of our 
                      faculty and staff, I am delighted to welcome you to one of the most fundamental and impactful engineering 
                      disciplines.
                    </p>
                    <p>
                      Civil Engineering is the backbone of modern civilisation — from the roads you drive on to the bridges you 
                      cross, from the buildings you inhabit to the dams that power our cities. Our three-year diploma program is 
                      carefully designed to equip students with the technical expertise, practical skills, and professional values 
                      needed to excel in this dynamic field.
                    </p>
                    <p>
                      At GP Kinnaur, we are committed to providing a nurturing environment where curiosity is encouraged, 
                      innovation is celebrated, and every student is guided to reach their full potential. Our experienced 
                      faculty brings real-world insights into the classroom, bridging the gap between academia and industry.
                    </p>
                    <p>
                      I encourage all students to make the most of the resources, laboratories, and industrial training 
                      opportunities available to you. Your hard work today will build the infrastructure of tomorrow.
                    </p>
                    <p className="font-semibold text-slate-700">— Er. Punit Sharma, HOD — Civil Engineering"</p>
                  </div>
                </div>
              </div>
            )}

            {/* ── Faculty Details ── */}
            {activeTab === "faculty" && (
              <div className="bg-white rounded-xl border shadow-sm p-7 space-y-6">
                <h2 className="text-xl font-heading font-bold text-[#1a3a6b] border-b pb-3">Faculty Details</h2>

                {/* Desktop Table */}
                <div className="overflow-x-auto rounded-lg border hidden sm:block">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#1a3a6b] text-white">
                        <th className="px-5 py-3 text-left font-semibold">Image</th>
                        <th className="px-5 py-3 text-left font-semibold">Name</th>
                        <th className="px-5 py-3 text-left font-semibold">Designation</th>
                        <th className="px-5 py-3 text-left font-semibold">Qualification</th>
                        <th className="px-5 py-3 text-left font-semibold">Experience</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {faculty.map((f, i) => (
                        <tr key={f.name} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                          <td className="px-5 py-4">
                            <div className="w-12 h-12 rounded-full bg-[#1a3a6b]/10 border-2 border-[#1a3a6b]/20 flex items-center justify-center">
                              <span className="text-sm font-bold text-[#1a3a6b]">{f.initials}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4 font-semibold text-slate-800">{f.name}</td>
                          <td className="px-5 py-4">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold
                              ${f.designation === "HOD" ? "bg-[#1a3a6b] text-white" : "bg-blue-100 text-blue-700"}`}>
                              {f.designation}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-slate-600">{f.qualification}</td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5">
                              <GraduationCap className="w-4 h-4 text-[#c8a415]" />
                              <span className="font-medium text-slate-700">{f.experience}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="sm:hidden space-y-4">
                  {faculty.map((f) => (
                    <div key={f.name} className="border rounded-xl p-4 flex items-start gap-4">
                      <div className="w-14 h-14 rounded-full bg-[#1a3a6b]/10 border-2 border-[#1a3a6b]/20 flex items-center justify-center shrink-0">
                        <span className="font-bold text-[#1a3a6b]">{f.initials}</span>
                      </div>
                      <div className="space-y-1">
                        <p className="font-bold text-slate-800">{f.name}</p>
                        <span className={`px-2 py-0.5 rounded text-xs font-bold
                          ${f.designation === "HOD" ? "bg-[#1a3a6b] text-white" : "bg-blue-100 text-blue-700"}`}>
                          {f.designation}
                        </span>
                        <p className="text-xs text-slate-500">{f.qualification}</p>
                        <p className="text-xs font-medium text-slate-700">Experience: {f.experience}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-50 border rounded-xl p-4 text-sm text-slate-600">
                  <p><strong className="text-slate-800">Note:</strong> The department also engages guest lecturers and industry experts for specialized topics and practical training sessions throughout the academic year.</p>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
}
