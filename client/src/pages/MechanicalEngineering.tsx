import { useState } from "react";
import { Link } from "wouter";
import { Home, ChevronRight, GraduationCap, Wrench, Settings, Cpu, Zap, Factory, Award } from "lucide-react";

type Tab = "about" | "career" | "hod" | "faculty";

const faculty = [
  {
    name: "Er. Akshay Rana",
    designation: "Sr. Lecturer",
    qualification: "B.Tech. in Mechanical Engineering",
    experience: "13+ Years",
    initials: "AR",
  },
  {
    name: "Er. Rohit Tiwari",
    designation: "Lecturer",
    qualification: "M.Tech in Manufacturing Technology",
    experience: "6+ Years",
    initials: "RT",
  },
  {
    name: "Er. Pankaj Chatanta",
    designation: "Lecturer (SWF)",
    qualification: "B.Tech. in Mechanical Engineering",
    experience: "10+ Years",
    initials: "PC",
  },
];

const careerOptions = [
  { icon: Factory, title: "Production / Manufacturing Engineer", desc: "Work in manufacturing plants overseeing production lines, quality control, and process improvement." },
  { icon: Settings, title: "Machine Design Engineer", desc: "Design and develop mechanical components and systems used in various industrial applications." },
  { icon: Wrench, title: "Maintenance Engineer", desc: "Ensure smooth operation of machinery in industries, power plants, and manufacturing units." },
  { icon: Zap, title: "Thermal / Energy Engineer", desc: "Work in power generation, HVAC, refrigeration, and other thermal energy sectors." },
  { icon: Cpu, title: "CAD/CAM Technician", desc: "Use AutoCAD, SolidWorks, and CATIA to create detailed designs for manufacturing components." },
  { icon: Award, title: "Government Services (JE)", desc: "Qualify for Junior Engineer posts in HPSEBL, HPPWD, HP Industries, and other government bodies through HPTSB exams." },
];

const labs = [
  "Workshop Practice Lab (Fitting, Welding, Carpentry)",
  "Machine Shop (Lathe, Drilling, Milling)",
  "Thermal Engineering Lab",
  "Fluid Mechanics Lab",
  "Metrology & Quality Control Lab",
  "CAD / CAM Computer Lab",
];

export default function MechanicalEngineering() {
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
          <h1 className="text-2xl font-heading font-bold text-[#1a3a6b]">Mechanical Engineering</h1>
          <div className="flex items-center gap-1 mt-1 text-sm text-slate-500">
            <Home className="w-3.5 h-3.5" />
            <Link href="/" className="hover:text-[#1a3a6b] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/departments" className="hover:text-[#1a3a6b] transition-colors">Departments</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-700 font-medium">Mechanical Engineering</span>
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
                      Diploma in Mechanical Engineering is a comprehensive program designed to provide you with the
                      knowledge and skills to design, manufacture, and maintain mechanical systems. Mechanical Engineering
                      is a broad discipline that involves the application of principles of physics and materials science for the
                      creation of machinery and devices.
                    </p>
                    <p>
                      During the three-year study period, you will be equipped with a solid foundation in thermodynamics, fluid
                      mechanics, manufacturing processes, machine design, and industrial engineering. You will gain hands-on
                      experience with modern machinery and learn to use computer-aided design (CAD) and computer-aided
                      manufacturing (CAM) software. These skills will empower you to take on the challenges of the ever-
                      evolving manufacturing and technology sectors.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800 text-base mb-2">Course at a Glance</h3>
                  <div className="text-slate-600 text-sm leading-relaxed space-y-3">
                    <p>
                      A key component of the curriculum is a 4-week Industrial Training program after the 4th semester. This
                      training takes place at reputable manufacturing companies and workshops, allowing you to apply your
                      theoretical knowledge in a real-world setting and deepen your practical skills.
                    </p>
                    <p>
                      Upon completion of the diploma, you are eligible to take direct admission into the second year of a
                      Bachelor of Engineering (B.E.) or Bachelor of Technology (B.Tech.) degree in Mechanical Engineering under
                      the Lateral Entry scheme. This diploma is also considered equivalent to the 10+2 qualification by the state
                      board of school education.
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
                      ["Hands-On Learning", "50% Practical-based Curriculum"],
                      ["Lateral Entry", "Eligible for B.E./B.Tech. 2nd Year"],
                      ["Equivalence", "Equivalent to 10+2 (Senior Secondary)"],
                    ].map(([title, desc]) => (
                      <div key={title} className="bg-orange-50 border border-orange-100 rounded-lg p-4">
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
                  A Diploma in Mechanical Engineering opens doors to a wide range of career paths across manufacturing,
                  energy, automotive, and public sector organisations. Here are popular career options for our graduates:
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
                    Mechanical Engineering diploma holders can apply for <strong className="text-white">Junior Engineer (JE)</strong> posts in HPSEBL, HP Industries,
                    HPPCL, and other government organisations through the HP Technical Service Selection Board (HPTSB) competitive examinations.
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
                      <span className="text-4xl font-bold text-[#1a3a6b]">AR</span>
                    </div>
                    <p className="font-bold text-slate-800 text-sm text-center">Er. Akshay Rana</p>
                    <p className="text-xs text-[#1a3a6b] font-medium text-center">Sr. Lecturer (i/c HOD)</p>
                    <p className="text-xs text-slate-500 text-center">B.Tech. in Mechanical Engineering</p>
                  </div>

                  <div className="text-slate-600 text-sm leading-relaxed space-y-4 flex-1">
                    <p>
                      "Welcome to the Department of Mechanical Engineering at Government Polytechnic, Kinnaur. It is my
                      honour to lead this department that stands at the intersection of traditional engineering principles
                      and cutting-edge technology.
                    </p>
                    <p>
                      Mechanical Engineering is one of the oldest and most versatile branches of engineering. It is the 
                      discipline that gives motion to machines — from the smallest micro-devices to massive industrial 
                      equipment, from automobiles to power plants. Our diploma program has been carefully structured to 
                      ensure that every student gains both theoretical understanding and practical competence.
                    </p>
                    <p>
                      Our workshop and laboratory facilities give students hands-on experience from day one. The 
                      4-week mandatory industrial training ensures that our graduates step into the workforce with 
                      real-world exposure and professional confidence.
                    </p>
                    <p>
                      I encourage all students to approach every challenge with curiosity and perseverance. Engineering 
                      is not just a profession — it is a commitment to solving problems and improving lives. I look 
                      forward to guiding you on this remarkable journey.
                    </p>
                    <p className="font-semibold text-slate-700">— Er. Akshay Rana, Sr. Lecturer (i/c HOD) — Mechanical Engineering"</p>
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
                              ${f.designation.includes("Sr.") ? "bg-[#1a3a6b] text-white" :
                                f.designation.includes("SWF") ? "bg-purple-100 text-purple-700" :
                                "bg-blue-100 text-blue-700"}`}>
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
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-100 text-blue-700">{f.designation}</span>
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
