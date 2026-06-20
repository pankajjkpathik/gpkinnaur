import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertNoticeSchema, type Notice } from "@shared/schema";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  LogOut, Bell, Trash2, Plus, Users, FileText,
  CheckCircle2, LayoutDashboard, X
} from "lucide-react";
import gpLogo from "@assets/logo.png_1781861437559.jpeg";

const noticeFormSchema = insertNoticeSchema.extend({
  title: z.string().min(3, "Title must be at least 3 characters"),
  content: z.string().min(5, "Content is required"),
});
type NoticeForm = z.infer<typeof noticeFormSchema>;

export default function StaffDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [showNoticeForm, setShowNoticeForm] = useState(false);

  const { data: me, isLoading: meLoading } = useQuery<{ username: string; role: string }>({
    queryKey: ["/api/auth/me"],
  });

  const { data: notices } = useQuery<Notice[]>({
    queryKey: ["/api/notices"],
  });

  const { data: faculty } = useQuery<any[]>({
    queryKey: ["/api/faculty"],
  });

  const logoutMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/auth/logout"),
    onSuccess: () => {
      queryClient.clear();
      setLocation("/staff-login");
    },
  });

  const noticeForm = useForm<NoticeForm>({
    resolver: zodResolver(noticeFormSchema),
    defaultValues: {
      title: "",
      content: "",
      date: new Date().toISOString().split("T")[0],
      category: "General",
      link: "",
    },
  });

  const createNoticeMutation = useMutation({
    mutationFn: (data: NoticeForm) => apiRequest("POST", "/api/notices", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notices"] });
      noticeForm.reset({ title: "", content: "", date: new Date().toISOString().split("T")[0], category: "General", link: "" });
      setShowNoticeForm(false);
      toast({ title: "Notice published successfully" });
    },
  });

  const deleteNoticeMutation = useMutation({
    mutationFn: (id: number) => apiRequest("DELETE", `/api/notices/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notices"] });
      toast({ title: "Notice deleted" });
    },
  });

  useEffect(() => {
    if (!meLoading && !me) {
      setLocation("/staff-login");
    }
  }, [meLoading, me, setLocation]);

  if (meLoading || !me) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-pulse text-slate-400">Loading...</div>
      </div>
    );
  }

  const stats = [
    { label: "Total Notices", value: notices?.length ?? 0, icon: Bell, color: "bg-blue-50 text-blue-600" },
    { label: "Faculty Members", value: faculty?.length ?? 0, icon: Users, color: "bg-green-50 text-green-600" },
    { label: "Departments", value: 2, icon: LayoutDashboard, color: "bg-purple-50 text-purple-600" },
    { label: "Programmes", value: 2, icon: FileText, color: "bg-orange-50 text-orange-600" },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top Bar */}
      <div className="bg-[#1a3a6b] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <img src={gpLogo} alt="GP Kinnaur" className="w-9 h-9 object-contain" />
            <div>
              <p className="font-heading font-bold text-sm leading-tight">Staff Dashboard</p>
              <p className="text-white/60 text-xs">GP Kinnaur</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold">{me.username}</p>
              <p className="text-xs text-[#c8a415]">{me.role}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-white/80 hover:text-white hover:bg-white/10"
              onClick={() => logoutMutation.mutate()}
            >
              <LogOut className="w-4 h-4 mr-1.5" /> Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome */}
        <div className="bg-white rounded-xl border px-6 py-4 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
          <p className="text-slate-700">
            Logged in as <strong>{me.username}</strong> · Role: <span className="text-[#1a3a6b] font-semibold">{me.role}</span>
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="bg-white rounded-xl border p-5 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${s.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{s.value}</p>
                  <p className="text-xs text-slate-500">{s.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Notice Management */}
        <div className="bg-white rounded-xl border overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b bg-slate-50">
            <h2 className="font-heading font-bold text-[#1a3a6b] flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#c8a415]" /> Notice Board Management
            </h2>
            <Button
              size="sm"
              className="bg-[#1a3a6b] hover:bg-[#122d56] text-white"
              onClick={() => setShowNoticeForm(!showNoticeForm)}
            >
              {showNoticeForm ? <><X className="w-4 h-4 mr-1" />Cancel</> : <><Plus className="w-4 h-4 mr-1" />Add Notice</>}
            </Button>
          </div>

          {/* New Notice Form */}
          {showNoticeForm && (
            <div className="px-6 py-5 border-b bg-blue-50">
              <h3 className="font-semibold text-slate-700 mb-4">Publish New Notice</h3>
              <Form {...noticeForm}>
                <form onSubmit={noticeForm.handleSubmit((d) => createNoticeMutation.mutate(d))} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={noticeForm.control} name="title" render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Title *</FormLabel>
                      <FormControl><Input {...field} placeholder="Notice title" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={noticeForm.control} name="content" render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Content *</FormLabel>
                      <FormControl><Input {...field} placeholder="Notice content / details" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={noticeForm.control} name="category" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <FormControl>
                        <select {...field} className="w-full border rounded-md px-3 py-2 text-sm bg-white">
                          <option value="General">General</option>
                          <option value="Exam">Exam</option>
                          <option value="Admission">Admission</option>
                          <option value="Holiday">Holiday</option>
                        </select>
                      </FormControl>
                    </FormItem>
                  )} />
                  <FormField control={noticeForm.control} name="date" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date</FormLabel>
                      <FormControl><Input {...field} type="date" /></FormControl>
                    </FormItem>
                  )} />
                  <FormField control={noticeForm.control} name="link" render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Attachment URL (optional)</FormLabel>
                      <FormControl><Input {...field} value={field.value ?? ""} placeholder="https://..." /></FormControl>
                    </FormItem>
                  )} />
                  <div className="md:col-span-2">
                    <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white" disabled={createNoticeMutation.isPending}>
                      {createNoticeMutation.isPending ? "Publishing..." : "Publish Notice"}
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          )}

          {/* Notices List */}
          <div className="divide-y">
            {(!notices || notices.length === 0) && (
              <p className="text-center text-slate-400 py-10">No notices yet. Click "Add Notice" to publish one.</p>
            )}
            {notices?.map((n) => (
              <div key={n.id} className="flex items-start justify-between px-6 py-4 hover:bg-slate-50 group">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full shrink-0 mt-0.5
                    ${n.category === "Admission" ? "bg-green-100 text-green-700" :
                      n.category === "Exam" ? "bg-orange-100 text-orange-700" :
                      n.category === "Holiday" ? "bg-red-100 text-red-700" :
                      "bg-blue-100 text-blue-700"}`}>
                    {n.category}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 text-sm">{n.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{n.content}</p>
                    <p className="text-xs text-slate-400 mt-1">{new Date(n.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-400 hover:text-red-600 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-4"
                  onClick={() => deleteNoticeMutation.mutate(n.id)}
                  disabled={deleteNoticeMutation.isPending}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Faculty Overview */}
        <div className="bg-white rounded-xl border overflow-hidden">
          <div className="px-6 py-4 border-b bg-slate-50">
            <h2 className="font-heading font-bold text-[#1a3a6b] flex items-center gap-2">
              <Users className="w-5 h-5 text-[#c8a415]" /> Faculty Overview
            </h2>
          </div>
          <div className="divide-y">
            {(!faculty || faculty.length === 0) && (
              <p className="text-center text-slate-400 py-10">No faculty records found.</p>
            )}
            {faculty?.map((f: any) => (
              <div key={f.id} className="flex items-center gap-4 px-6 py-4">
                <div className="w-10 h-10 rounded-full bg-[#1a3a6b]/10 flex items-center justify-center text-[#1a3a6b] font-bold text-sm shrink-0">
                  {f.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{f.name}</p>
                  <p className="text-xs text-slate-500">{f.designation} · {f.qualification}</p>
                </div>
                <div className="ml-auto text-xs text-slate-400">{f.email}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
