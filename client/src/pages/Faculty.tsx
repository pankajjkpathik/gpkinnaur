import { Link } from "wouter";
import { Home, ChevronRight } from "lucide-react";

const principal = {
  name: "Sh. Pankaj K. Pathik",
  designation: "Principal",
  qualification: "MCA, CCNA",
  initials: "PK",
};

const civilFaculty = [
  { name: "Er. Punit Sharma", designation: "Head of Department", qualification: "B.Tech. in Civil Engineering", initials: "PS" },
  { name: "Er. Manoj Negi", designation: "Lecturer", qualification: "B.Tech. in Civil Engineering", initials: "MN" },
];

const mechFaculty = [
  { name: "Er. Akshay Rana", designation: "Sr. Lecturer", qualification: "B.Tech. in Mechanical Engineering", initials: "AR" },
  { name: "Er. Rohit Tiwari", designation: "Lecturer", qualification: "M.Tech. in Mechanical Engineering", initials: "RT" },
  { name: "Er. Pankaj Chatanta", designation: "Lecturer (SWF)", qualification: "B.Tech. in Mechanical Engineering", initials: "PC" },
];

const workshopStaff = [
  { name: "Workshop Supdt.", designation: "Workshop Superintendent", qualification: "", initials: "WS", vacant: false },
];

const appliedScienceStaff = [
  { name: "Vacant", designation: "HOD (ASH)", qualification: "", initials: "—", vacant: true },
  { name: "Sh. Surya Negi", designation: "Lecturer", qualification: "M.Sc. in Chemistry", initials: "SN" },
  { name: "Sh. Ravinder Kumar", designation: "Lecturer", qualification: "M.Sc. in Maths", initials: "RK" },
  { name: "Ms. Amonika", designation: "Lecturer", qualification: "M.Phil. in English", initials: "AM" },
];

function FacultyCard({ member }: { member: { name: string; designation: string; qualification: string; initials: string; vacant?: boolean } }) {
  return (
    <div className={`bg-white border rounded-xl p-5 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow
      ${member.vacant ? "opacity-60" : ""}`}>
      <div className={`w-20 h-20 rounded-full border-4 flex items-center justify-center mb-3
        ${member.vacant ? "bg-slate-100 border-slate-200" : "bg-[#1a3a6b]/10 border-[#1a3a6b]/20"}`}>
        <span className={`text-xl font-bold ${member.vacant ? "text-slate-400" : "text-[#1a3a6b]"}`}>{member.initials}</span>
      </div>
      <p className="font-bold text-slate-800 text-sm">{member.name}</p>
      <p className="text-xs text-[#1a3a6b] font-medium mt-0.5">{member.designation}</p>
      {member.qualification && <p className="text-xs text-slate-500 mt-1">{member.qualification}</p>}
    </div>
  );
}

function SectionDivider({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-4 my-8">
      <div className="flex-1 h-px bg-slate-200" />
      <h2 className="text-lg font-heading font-bold text-slate-700 whitespace-nowrap px-2">{title}</h2>
      <div className="flex-1 h-px bg-slate-200" />
    </div>
  );
}

export default function Faculty() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Title */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="text-2xl font-heading font-bold text-[#1a3a6b]">Our Faculty</h1>
          <div className="flex items-center gap-1 mt-1 text-sm text-slate-500">
            <Home className="w-3.5 h-3.5" />
            <Link href="/" className="hover:text-[#1a3a6b] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-700 font-medium">Faculty</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Principal */}
        <h2 className="text-center text-xl font-heading font-bold text-[#1a3a6b] mb-6">Principal</h2>
        <div className="flex justify-center mb-2">
          <div className="w-56">
            <FacultyCard member={principal} />
          </div>
        </div>

        {/* Civil Engineering */}
        <SectionDivider title="Civil Engineering" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {civilFaculty.map((f) => <FacultyCard key={f.name} member={f} />)}
        </div>

        {/* Mechanical Engineering */}
        <SectionDivider title="Mechanical Engineering" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {mechFaculty.map((f) => <FacultyCard key={f.name} member={f} />)}
        </div>

        {/* Workshops */}
        <SectionDivider title="Workshops" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {workshopStaff.map((f) => <FacultyCard key={f.name} member={f} />)}
        </div>

        {/* Applied Science */}
        <SectionDivider title="Applied Science" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {appliedScienceStaff.map((f) => <FacultyCard key={f.name} member={f} />)}
        </div>
      </div>
    </div>
  );
}
