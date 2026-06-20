import { Link } from "wouter";
import { Home, ChevronRight } from "lucide-react";

const staff = [
  { sno: 1, name: "Sh. Hari Singh", designation: "Workshop Instructor", department: "Fitting" },
  { sno: 2, name: "Smt. Neeraj Bala", designation: "Assistant Librarian", department: "Library" },
  { sno: 3, name: "Sh. Dhian Singh", designation: "Lab Assistant", department: "" },
  { sno: 4, name: "Sh. Dinesh Kumar", designation: "Lab Assistant", department: "" },
  { sno: 5, name: "Sh. Raj Kumar", designation: "Workshop Attendant", department: "" },
];

export default function NonTeachingStaff() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Title */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="text-2xl font-heading font-bold text-[#1a3a6b]">Non-Teaching Staff</h1>
          <div className="flex items-center gap-1 mt-1 text-sm text-slate-500">
            <Home className="w-3.5 h-3.5" />
            <Link href="/" className="hover:text-[#1a3a6b] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-700 font-medium">Non-Teaching Staff</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#1a3a6b] text-white">
                  <th className="px-6 py-3.5 text-left font-semibold w-20">S.No.</th>
                  <th className="px-6 py-3.5 text-left font-semibold">Name</th>
                  <th className="px-6 py-3.5 text-left font-semibold">Designation</th>
                  <th className="px-6 py-3.5 text-left font-semibold">Department</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {staff.map((s, i) => (
                  <tr key={s.sno} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-6 py-4 text-slate-500">{s.sno}</td>
                    <td className="px-6 py-4 font-medium text-slate-800">{s.name}</td>
                    <td className="px-6 py-4 text-slate-600">{s.designation}</td>
                    <td className="px-6 py-4 text-slate-600">{s.department || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="sm:hidden divide-y">
            {staff.map((s) => (
              <div key={s.sno} className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#1a3a6b]/10 flex items-center justify-center text-xs font-bold text-[#1a3a6b]">{s.sno}</span>
                  <div>
                    <p className="font-semibold text-slate-800">{s.name}</p>
                    <p className="text-xs text-slate-500">{s.designation}{s.department ? ` · ${s.department}` : ""}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-4 text-center">
          Data as per institute records. For any discrepancy, contact the administration office.
        </p>
      </div>
    </div>
  );
}
