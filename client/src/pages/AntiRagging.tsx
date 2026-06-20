import { Link } from "wouter";
import { Home, ChevronRight, ExternalLink, ShieldAlert } from "lucide-react";

const ragingActs = [
  "Any conduct by any student or students whether by words spoken or written or by an act which has the effect of teasing, treating or handling with rudeness a fresher or any other student;",
  "Indulging in rowdy or undisciplined activities by any student or students which causes or is likely to cause annoyance, hardship, physical or psychological harm or to raise fear or apprehension thereof in any fresher or any other student;",
  "Asking any student to do any act which such student will not in the ordinary course do and which has the effect of causing or generating a sense of shame, or torment or embarrassment so as to adversely affect the physique or psyche of such fresher or any other student;",
  "Any act by a senior student that prevents, disrupts or disturbs the regular academic activity of any other student or a fresher;",
  "Exploiting the services of a fresher or any other student for completing the academic tasks assigned to an individual or a group of students.",
  "Any act of financial extortion or forceful expenditure burden put on a fresher or any other student by students;",
  "Any act of physical abuse including all variants of it: sexual abuse, homosexual assaults, stripping, forcing obscene and lewd acts, gestures, causing bodily harm or any other danger to health or person;",
  "Any act or abuse by spoken words, emails, posts, public insults which would also include deriving perverted pleasure, vicarious or sadistic thrill from actively or passively participating in the is comiture to fresher or any other student;",
  "Any act that affects the mental health and self-confidence of a fresher or any other student with or without on intent to derive a sadistic pleasure or showing off power, authority or superiority by a student over any fresher or any other student.",
];

const importantLinks = [
  { label: "Anti-Ragging rules (AICTE)", href: "https://www.aicte-india.org/sites/default/files/Regulation_for_Prevention_Prohibition_and_Punishment_of_Ragging-2009.pdf" },
  { label: "Himachal Pradesh Prohibition of Ragging Act 2009", href: "https://himachalservices.nic.in/departments/education.html" },
  { label: "Anti-Ragging Committee", href: "/staff/committees" },
  { label: "Anti-Ragging Squad", href: "/staff/committees" },
];

export default function AntiRagging() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Title */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="text-2xl font-heading font-bold text-[#1a3a6b]">Anti-Ragging</h1>
          <div className="flex items-center gap-1 mt-1 text-sm text-slate-500">
            <Home className="w-3.5 h-3.5" />
            <Link href="/" className="hover:text-[#1a3a6b] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-700 font-medium">Anti-Ragging</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Alert Banner */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex gap-3 mb-6">
          <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div className="text-sm text-red-800">
            <strong>Zero Tolerance Policy:</strong> Government Polytechnic, Kinnaur strictly prohibits ragging in any form.
            Any student found indulging in ragging activities will face strict disciplinary action as per law.
            <strong> Anti-Ragging Helpline: 1800-180-5522 (Toll Free)</strong>
          </div>
        </div>

        <div className="bg-white rounded-xl border shadow-sm p-7 space-y-7">
          <h2 className="text-lg font-heading font-bold text-slate-800 uppercase tracking-wide border-b pb-3">
            Anti Ragging Information
          </h2>

          {/* Intro */}
          <p className="text-sm text-slate-600 leading-relaxed">
            Ragging, inside/outside the institution, is an offence. As per the Himachal Pradesh Educational Institution
            (Prohibition of Ragging) Act 2009, every offence under this Act shall be cognizable, non-bailable and
            compoundable with the permission of court. If any student is found indulging in ragging activities directly
            or indirectly, strict action will be taken against him/her as per law.
          </p>

          {/* Legal Definition */}
          <div>
            <h3 className="font-bold text-slate-800 mb-3">The legal definition of ragging is as follows:</h3>
            <div className="text-sm text-slate-600 leading-relaxed space-y-2">
              <p>
                "Ragging" means the doing of any act which causes, or is likely to cause any physical, psychological
                or physiological harm of apprehension or shame or Embarrassment to a student and includes:
              </p>
              <p className="pl-4">1. Teasing or abusing of playing Practical joke on or causing hurt to any student.</p>
              <p className="pl-4">
                2. Asking any student to do any act, or perform anything, which he/she would not, in the ordinary
                course, be willing to do or perform.
              </p>
              <p className="mt-3">
                Ragging is different from other crimes because the motive is solely to get perverse pleasure. Ragging
                is also different from other crimes as it is actively promoted by certain sections of the society.
                Following types of abuses and activities will be termed as ragging:
              </p>
              <ul className="space-y-1.5 mt-2">
                <li><strong>Physical abuse:</strong> for example, forcing to eat, drinks or smoke, forcing to dress or undress.</li>
                <li><strong>Verbal abuse:</strong> for example swear words and phrases, direct or indirect derogatory references to the person's appearance, attire, religion, caste, family or chosen field of study.</li>
                <li>
                  <strong>Forced activity:</strong> for example.
                  <ul className="pl-4 mt-1 space-y-1">
                    {["Chores for seniors e.g. copying notes, cleaning rooms, etc.",
                      "Missing classes, Not being allowed to study.",
                      "Staying awake late or getting up at unreasonable times.",
                      "Singing or dancing or performing in any other way.",
                      "Using foul language or shouting or cheering loudly.",
                      "Misbehaving with strangers, particularly women.",
                      "Reading or browsing porno-graphic/objectionable material."
                    ].map((item, i) => (
                      <li key={i}>
                        {String.fromCharCode(97 + i)}. {item}
                      </li>
                    ))}
                  </ul>
                </li>
              </ul>
            </div>
          </div>

          {/* Constitutes Acts */}
          <div>
            <h3 className="font-bold text-slate-800 mb-3">Ragging also constitutes one or more of any of the following acts:</h3>
            <ul className="space-y-2.5">
              {ragingActs.map((act, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {act}
                </li>
              ))}
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="font-bold text-slate-800 mb-3">Important Links</h3>
            <div className="space-y-2">
              {importantLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#1a3a6b] hover:underline"
                >
                  <ExternalLink className="w-4 h-4 text-[#c8a415]" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
