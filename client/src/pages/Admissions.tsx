import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Check, Download, ExternalLink } from "lucide-react";

export default function Admissions() {
  return (
    <div className="py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Admissions" subtitle="Join us and build your future." />

        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-100 mb-12">
          <h3 className="text-2xl font-heading font-bold text-primary mb-6">Admission Process</h3>
          <p className="text-lg text-slate-600 mb-6">
            Admissions to diploma courses are conducted through a centralized counseling process organized by the 
            <strong> Himachal Pradesh Takniki Shiksha Board, Dharamshala</strong> based on the merit of the Polytechnic Admission Test (PAT).
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
             <div>
               <h4 className="font-bold text-lg mb-4">Eligibility Criteria</h4>
               <ul className="space-y-3">
                 {["Passed 10th Standard (Matriculation)", "Minimum 35% marks in qualifying exam", "Valid PAT Score (for counseling rounds)", "Bonafide Himachali status (for state quota)"].map((item, i) => (
                   <li key={i} className="flex items-center gap-3 text-slate-600">
                     <Check className="w-5 h-5 text-green-500 shrink-0" /> {item}
                   </li>
                 ))}
               </ul>
             </div>
             <div>
               <h4 className="font-bold text-lg mb-4">Key Documents Required</h4>
               <ul className="space-y-3">
                 {["10th Marksheet & Certificate", "Himachali Bonafide Certificate", "Category Certificate (if applicable)", "Passport Size Photographs", "PAT Admit Card/Result"].map((item, i) => (
                   <li key={i} className="flex items-center gap-3 text-slate-600">
                     <div className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" /> {item}
                   </li>
                 ))}
               </ul>
             </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 border-t">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white gap-2" onClick={() => window.open('https://hptechboard.com', '_blank')}>
              Visit HP Tech Board <ExternalLink className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              Download Prospectus <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
