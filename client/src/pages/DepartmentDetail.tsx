import { useDepartment } from "@/hooks/use-departments";
import { useFaculty } from "@/hooks/use-faculty";
import { useRoute } from "wouter";
import { SectionHeading } from "@/components/SectionHeading";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Mail, GraduationCap } from "lucide-react";

export default function DepartmentDetail() {
  const [match, params] = useRoute("/departments/:id");
  const id = params ? parseInt(params.id) : 0;
  
  const { data: dept, isLoading: deptLoading } = useDepartment(id);
  const { data: faculty, isLoading: facultyLoading } = useFaculty(id.toString());

  if (deptLoading) return <div className="py-20 text-center">Loading...</div>;
  if (!dept) return <div className="py-20 text-center text-red-500">Department not found</div>;

  return (
    <div>
      {/* Department Hero */}
      <div className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={dept.image || "https://images.unsplash.com/photo-1581093588402-40e1d13f9829?q=80&w=1920&auto=format&fit=crop"} 
            alt="Hero" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-accent font-bold tracking-widest uppercase mb-4 block">Department of</span>
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">{dept.name}</h1>
          <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">
            {dept.description}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* About Dept */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          <div className="lg:col-span-2 prose prose-lg">
            <h3 className="font-heading text-primary">Overview</h3>
            <p>
              The {dept.name} department at Govt. Polytechnic Kinnaur is dedicated to producing high-quality diploma engineers. 
              Our curriculum is designed to balance theoretical knowledge with practical skills, ensuring our students are industry-ready.
            </p>
            <h3 className="font-heading text-primary">Laboratories</h3>
            <ul>
              <li>Advanced Computing Lab</li>
              <li>Workshop & Manufacturing Unit</li>
              <li>CAD/CAM Center</li>
              <li>Material Testing Lab</li>
            </ul>
          </div>
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 h-fit">
            <h4 className="font-bold text-lg mb-4">Quick Facts</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Intake Capacity</span>
                <span className="font-semibold">60 Seats</span>
              </li>
              <li className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Duration</span>
                <span className="font-semibold">3 Years</span>
              </li>
              <li className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Entry Level</span>
                <span className="font-semibold">10th Std (Matric)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Faculty Section */}
        <SectionHeading title="Meet Our Faculty" subtitle="Experienced mentors guiding the next generation." />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facultyLoading ? (
            <div>Loading Faculty...</div>
          ) : (
            faculty?.map((f) => (
              <Card key={f.id} className="hover:shadow-lg transition-shadow border-t-4 border-t-transparent hover:border-t-primary">
                <CardHeader className="flex flex-row gap-4 items-center">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden border-2 border-slate-200">
                    {f.image ? (
                      <img src={f.image} alt={f.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl font-bold text-slate-400">{f.name.charAt(0)}</span>
                    )}
                  </div>
                  <div>
                    <CardTitle className="text-lg text-primary">{f.name}</CardTitle>
                    <p className="text-sm font-medium text-slate-600">{f.designation}</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <GraduationCap className="w-4 h-4 text-accent" />
                      <span>{f.qualification}</span>
                    </div>
                    {f.email && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Mail className="w-4 h-4 text-accent" />
                        <a href={`mailto:${f.email}`} className="hover:text-primary transition-colors">{f.email}</a>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
