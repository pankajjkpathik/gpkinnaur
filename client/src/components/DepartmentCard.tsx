import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen } from "lucide-react";
import { Link } from "wouter";
import type { Department } from "@shared/routes";

interface DepartmentCardProps {
  department: Department;
}

export function DepartmentCard({ department }: DepartmentCardProps) {
  return (
    <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-300 border-t-4 border-t-primary hover:-translate-y-1">
      <div className="h-48 overflow-hidden relative">
        <img 
          src={department.image || "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=800&auto=format&fit=crop"} 
          alt={department.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300" />
      </div>
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <span className="inline-block px-2 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded uppercase tracking-wider">
            {department.code}
          </span>
        </div>
        <CardTitle className="text-xl font-heading text-primary group-hover:text-accent transition-colors">
          {department.name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
          {department.description}
        </p>
      </CardContent>
      <CardFooter>
        <Link href={`/departments/${department.id}`} className="w-full">
          <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
            View Details <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
