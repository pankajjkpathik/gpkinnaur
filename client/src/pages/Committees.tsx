import { Link } from "wouter";
import { Home, ChevronRight, Users } from "lucide-react";

const committees = [
  {
    name: "Internal Quality Cell",
    members: [
      "Er. Puneet Sharma, HOD (CE)",
      "Er. Akshay Rana, Sr. Lect. (ME)",
    ],
  },
  {
    name: "Student Counselling Committee",
    members: [
      "Er. Puneet Sharma, HOD (CE)",
      "Sh. Surya Kumar, Lecturer",
      "Mrs. Amonika, Lecturer",
    ],
  },
  {
    name: "Training & Placement Committee",
    members: [
      "Er. Rohit Tiwari, Lecturer",
      "Er. Manoj Kumar, Lecturer",
    ],
  },
  {
    name: "Student Grievance Cell",
    members: [
      "Sh. Ravinder Singh, Lecturer",
      "Er. Abhay Thakur, W/S Supdt.",
      "Sh. Ramesh Sharma, Instructor",
    ],
  },
  {
    name: "Women Grievance / Sexual Harrassment Committee",
    members: [
      "Smt. Amonika, Lecturer",
      "Smt. Neeraj Bal, Asstt. Librarian",
      "Smt. Anjali, JAO, IT",
      "Ms. Draupadi, Clerk",
    ],
  },
  {
    name: "Institution Purchase Committee",
    members: [
      "Er. Puneet Sharma, HOD (CE)",
      "Er. Akshay Rana, Sr. Lecturer",
      "Er. Rohit Tiwari, Lecturer",
    ],
  },
  {
    name: "SC/ST/OBC Grievance Committee",
    members: [
      "Sh. Surya Kumar, Lecturer",
      "Smt. Amonika, Lecturer",
      "Er. Rohit Tiwari, Lecturer",
    ],
  },
];

export default function Committees() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Title */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="text-2xl font-heading font-bold text-[#1a3a6b]">Committees</h1>
          <div className="flex items-center gap-1 mt-1 text-sm text-slate-500">
            <Home className="w-3.5 h-3.5" />
            <Link href="/" className="hover:text-[#1a3a6b] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-700 font-medium">Committees</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {committees.map((committee) => (
            <div key={committee.name} className="bg-white rounded-xl border shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="bg-[#1a3a6b]/5 border-b px-5 py-4 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#1a3a6b]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Users className="w-4 h-4 text-[#1a3a6b]" />
                </div>
                <h3 className="font-bold text-[#1a3a6b] text-sm leading-snug">{committee.name}</h3>
              </div>
              <ul className="px-5 py-4 space-y-2">
                {committee.members.map((member, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c8a415] mt-1.5 shrink-0" />
                    {member}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-5 text-sm text-slate-600">
          <p><strong className="text-slate-800">Note:</strong> All committees are constituted as per AICTE / HP Takniki Shiksha Board guidelines. Committee composition is subject to revision by the institute administration as required.</p>
        </div>
      </div>
    </div>
  );
}
