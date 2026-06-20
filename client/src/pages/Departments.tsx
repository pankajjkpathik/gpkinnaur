import { Layout } from "@/components/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import { useDepartments } from "@/hooks/use-departments";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Users, BookOpen, Settings } from "lucide-react";

export default function Departments() {
  const { data: departments, isLoading } = useDepartments();

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading 
        title="Our Departments" 
        subtitle="We offer specialized diploma programs tailored to industry needs." 
      />

      {isLoading ? (
        <div className="text-center py-20">Loading departments...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {departments?.map((dept) => (
            <div key={dept.id} className="flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 group hover:shadow-2xl transition-all duration-300">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={dept.image || "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1000&auto=format&fit=crop"} 
                  alt={dept.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                  <h3 className="text-2xl font-bold text-white font-heading">{dept.name}</h3>
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex gap-4 mb-6">
                   <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-1 rounded-full border">
                      <Users className="w-4 h-4 text-primary" /> Expert Faculty
                   </div>
                   <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-1 rounded-full border">
                      <Settings className="w-4 h-4 text-primary" /> Modern Labs
                   </div>
                </div>

                <p className="text-muted-foreground mb-8 flex-1 leading-relaxed">
                  {dept.description}
                </p>

                <Link href={`/departments/${dept.id}`}>
                  <Button className="w-full bg-slate-900 hover:bg-primary transition-colors text-white py-6 text-lg">
                    Explore Department <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
