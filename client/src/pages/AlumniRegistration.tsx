import { useState } from "react";
import { Link } from "wouter";
import { Home, ChevronRight, Send, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  fatherName: z.string().min(2, "Father's name is required"),
  branch: z.string().min(2, "Branch is required"),
  batchYear: z.string().min(4, "Passing year is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  professionalProfile: z.string().min(1, "Please select a profile"),
  designation: z.string().min(2, "Designation / sector is required"),
  salaryPackage: z.string().optional(),
  contactNo: z.string().min(10, "Valid contact number is required"),
  email: z.string().email("Valid email is required"),
  address: z.string().min(5, "Address is required"),
});

type FormData = z.infer<typeof schema>;

const profiles = ["Government Job", "Private Job", "Self Employed", "Higher Studies", "Other"];

export default function AlumniRegistration() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await apiRequest("POST", "/api/alumni-register", data);
      setSubmitted(true);
    } catch {
      toast({ title: "Submission failed", description: "Please try again or contact us directly.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border shadow-sm p-10 max-w-md w-full text-center">
          <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-800 mb-2">Registration Successful!</h2>
          <p className="text-slate-600 text-sm mb-6">
            Thank you for registering. Your details have been submitted to the institute. We will review and feature you in our alumni network soon.
          </p>
          <Link href="/alumni" className="inline-block px-6 py-2.5 bg-[#1a3a6b] text-white rounded-lg text-sm font-semibold hover:bg-[#15305a] transition-colors">
            Back to Alumni Page
          </Link>
        </div>
      </div>
    );
  }

  const inputClass = (err?: boolean) =>
    `w-full px-3 py-2.5 text-sm border rounded-lg outline-none transition-all
    ${err ? "border-red-400 focus:ring-2 focus:ring-red-200" : "border-slate-300 focus:border-[#1a3a6b] focus:ring-2 focus:ring-[#1a3a6b]/20"}`;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Title */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="text-2xl font-heading font-bold text-[#1a3a6b]">Alumni Registration</h1>
          <div className="flex items-center gap-1 mt-1 text-sm text-slate-500">
            <Home className="w-3.5 h-3.5" />
            <Link href="/" className="hover:text-[#1a3a6b] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/alumni" className="hover:text-[#1a3a6b] transition-colors">Alumni</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-700 font-medium">Registration</span>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl border shadow-sm p-7">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* Row 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Name <span className="text-red-500">*</span></label>
                <input {...register("name")} className={inputClass(!!errors.name)} placeholder="Full name" />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Father's Name <span className="text-red-500">*</span></label>
                <input {...register("fatherName")} className={inputClass(!!errors.fatherName)} placeholder="Father's full name" />
                {errors.fatherName && <p className="text-xs text-red-500 mt-1">{errors.fatherName.message}</p>}
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Branch <span className="text-red-500">*</span></label>
                <select {...register("branch")} className={inputClass(!!errors.branch) + " bg-white"}>
                  <option value="">Select branch</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                </select>
                {errors.branch && <p className="text-xs text-red-500 mt-1">{errors.branch.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Batch / Passing Out Year <span className="text-red-500">*</span></label>
                <input {...register("batchYear")} className={inputClass(!!errors.batchYear)} placeholder="e.g. 2023" maxLength={4} />
                {errors.batchYear && <p className="text-xs text-red-500 mt-1">{errors.batchYear.message}</p>}
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth <span className="text-red-500">*</span></label>
                <input type="date" {...register("dateOfBirth")} className={inputClass(!!errors.dateOfBirth)} />
                {errors.dateOfBirth && <p className="text-xs text-red-500 mt-1">{errors.dateOfBirth.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Professional Profile <span className="text-red-500">*</span></label>
                <select {...register("professionalProfile")} className={inputClass(!!errors.professionalProfile) + " bg-white"}>
                  <option value="">Select a profile</option>
                  {profiles.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                {errors.professionalProfile && <p className="text-xs text-red-500 mt-1">{errors.professionalProfile.message}</p>}
              </div>
            </div>

            {/* Designation */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Enter your designation in which sector you are working? <span className="text-red-500">*</span>
              </label>
              <input {...register("designation")} className={inputClass(!!errors.designation)} placeholder="e.g. Engineer at XYZ Company" />
              {errors.designation && <p className="text-xs text-red-500 mt-1">{errors.designation.message}</p>}
            </div>

            {/* Row 4 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Salary Package Details</label>
                <input {...register("salaryPackage")} className={inputClass()} placeholder="e.g. 4.5 LPA" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Contact No. <span className="text-red-500">*</span></label>
                <input {...register("contactNo")} className={inputClass(!!errors.contactNo)} placeholder="10-digit mobile number" maxLength={10} />
                {errors.contactNo && <p className="text-xs text-red-500 mt-1">{errors.contactNo.message}</p>}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email ID <span className="text-red-500">*</span></label>
              <input type="email" {...register("email")} className={inputClass(!!errors.email)} placeholder="your@email.com" />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Present Address <span className="text-red-500">*</span></label>
              <textarea {...register("address")} rows={3} className={inputClass(!!errors.address)} placeholder="Enter your current address" />
              {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address.message}</p>}
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 px-7 py-2.5 bg-[#1a3a6b] hover:bg-[#15305a] text-white font-semibold text-sm rounded-lg transition-colors disabled:opacity-60"
              >
                {loading ? "Submitting..." : (<><Send className="w-4 h-4" /> Submit</>)}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
