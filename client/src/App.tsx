import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/Layout";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Departments from "@/pages/Departments";
import DepartmentDetail from "@/pages/DepartmentDetail";
import Admissions from "@/pages/Admissions";
import Events from "@/pages/Events";
import Contact from "@/pages/Contact";
import StaffLogin from "@/pages/StaffLogin";
import StaffDashboard from "@/pages/StaffDashboard";
import StudentPortal from "@/pages/StudentPortal";
import CivilEngineering from "@/pages/CivilEngineering";
import MechanicalEngineering from "@/pages/MechanicalEngineering";
import AboutInstitute from "@/pages/AboutInstitute";
import Faculty from "@/pages/Faculty";
import NonTeachingStaff from "@/pages/NonTeachingStaff";
import AdminStaff from "@/pages/AdminStaff";
import Committees from "@/pages/Committees";
import AntiRagging from "@/pages/AntiRagging";
import OurAlumni from "@/pages/OurAlumni";
import AlumniRegistration from "@/pages/AlumniRegistration";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      {/* Staff pages — no site layout wrapper */}
      <Route path="/staff-login" component={StaffLogin} />
      <Route path="/staff-dashboard" component={StaffDashboard} />
      {/* Student portal — with layout */}
      <Route path="/student-portal">
        <Layout><StudentPortal /></Layout>
      </Route>
      {/* Main site */}
      <Route>
        <Layout>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={AboutInstitute} />
            <Route path="/departments" component={Departments} />
            <Route path="/departments/1" component={CivilEngineering} />
            <Route path="/departments/2" component={MechanicalEngineering} />
            <Route path="/departments/:id" component={DepartmentDetail} />
            <Route path="/staff/faculty" component={Faculty} />
            <Route path="/staff/non-teaching" component={NonTeachingStaff} />
            <Route path="/staff/admin" component={AdminStaff} />
            <Route path="/staff/committees" component={Committees} />
            <Route path="/anti-ragging" component={AntiRagging} />
            <Route path="/alumni" component={OurAlumni} />
            <Route path="/alumni/register" component={AlumniRegistration} />
            <Route path="/admissions" component={Admissions} />
            <Route path="/events" component={Events} />
            <Route path="/contact" component={Contact} />
            <Route component={NotFound} />
          </Switch>
        </Layout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
