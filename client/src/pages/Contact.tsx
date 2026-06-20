import { useState } from "react";
import { Link } from "wouter";
import { Home, ChevronRight, MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const schema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

const subjects = [
  "Admission Enquiry",
  "Academic Query",
  "Fee Related",
  "Scholarship",
  "Infrastructure / Facility",
  "Staff Related",
  "Other",
];

export default function Contact() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await apiRequest("POST", "/api/contact", data);
      setSubmitted(true);
    } catch {
      toast({ title: "Sending failed", description: "Please try again or email us directly.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (err?: boolean) =>
    `w-full px-3 py-2.5 text-sm border rounded-lg outline-none transition-all
    ${err ? "border-red-400 focus:ring-2 focus:ring-red-200" : "border-slate-300 focus:border-[#1a3a6b] focus:ring-2 focus:ring-[#1a3a6b]/20"}`;

  const contactDetails = [
    {
      icon: MapPin,
      title: "Address",
      lines: [
        "Government Polytechnic,",
        "Kinnaur (HP)",
        "Camp at GP, Rohru",
        "Distt. Shimla (HP)",
        "Pin Code: 171207",
      ],
    },
    {
      icon: Phone,
      title: "Phone",
      lines: ["01781-292440"],
      link: "tel:01781292440",
    },
    {
      icon: Mail,
      title: "Email",
      lines: ["gpkinnaur@rediffmail.com", "gpckinnaur@gmail.com"],
      link: "mailto:gpckinnaur@gmail.com",
    },
    {
      icon: Clock,
      title: "Office Hours",
      lines: ["Monday – Saturday: 9:00 AM – 5:00 PM", "Second Saturday & Sunday: Closed"],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Title */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="text-2xl font-heading font-bold text-[#1a3a6b]">Contact Us</h1>
          <div className="flex items-center gap-1 mt-1 text-sm text-slate-500">
            <Home className="w-3.5 h-3.5" />
            <Link href="/" className="hover:text-[#1a3a6b] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-700 font-medium">Contact</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Left: Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            {contactDetails.map(({ icon: Icon, title, lines, link }) => (
              <div key={title} className="bg-white rounded-xl border shadow-sm p-5 flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#1a3a6b]/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#1a3a6b]" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm mb-1">{title}</p>
                  {lines.map((line, i) =>
                    link && i === 0 ? (
                      <a key={i} href={link} className="block text-sm text-[#1a3a6b] hover:underline">{line}</a>
                    ) : (
                      <p key={i} className="text-sm text-slate-600">{line}</p>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Form + Map */}
          <div className="lg:col-span-3 space-y-5">

            {/* Contact Form */}
            <div className="bg-white rounded-xl border shadow-sm p-7">
              {submitted ? (
                <div className="text-center py-6">
                  <CheckCircle2 className="w-14 h-14 text-green-500 mx-auto mb-3" />
                  <h3 className="font-bold text-slate-800 text-lg mb-2">Message Sent!</h3>
                  <p className="text-sm text-slate-600">
                    Thank you for contacting us. We will respond to your query as soon as possible.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-sm text-[#1a3a6b] underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-bold text-slate-800 text-lg mb-1">Send us a Message</h2>
                  <div className="w-12 h-1 bg-[#c8a415] rounded mb-5" />
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Full Name <span className="text-red-500">*</span></label>
                        <input {...register("fullName")} className={inputClass(!!errors.fullName)} placeholder="Enter your name" />
                        {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email Address <span className="text-red-500">*</span></label>
                        <input type="email" {...register("email")} className={inputClass(!!errors.email)} placeholder="Enter your email" />
                        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                        <input {...register("phone")} className={inputClass()} placeholder="Enter your phone" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Subject <span className="text-red-500">*</span></label>
                        <select {...register("subject")} className={inputClass(!!errors.subject) + " bg-white"}>
                          <option value="">Select Subject</option>
                          {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Message <span className="text-red-500">*</span></label>
                      <textarea {...register("message")} rows={5} className={inputClass(!!errors.message)} placeholder="Enter your message" />
                      {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="flex items-center gap-2 px-6 py-2.5 bg-[#1a3a6b] hover:bg-[#15305a] text-white font-semibold text-sm rounded-lg transition-colors disabled:opacity-60"
                    >
                      {loading ? "Sending..." : (<><Send className="w-4 h-4" /> Send Message</>)}
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Map */}
            <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
              <div className="bg-[#1a3a6b] px-5 py-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#c8a415]" />
                <h3 className="text-white font-semibold text-sm">Location Map</h3>
                <a
                  href="https://maps.google.com/?q=Government+Polytechnic+Rohru+Shimla+Himachal+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto text-xs text-white/70 hover:text-white underline"
                >
                  Open in Maps ↗
                </a>
              </div>
              <div className="relative">
                <iframe
                  title="GP Rohru (Transit Campus) Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3437.7!2d77.7473!3d31.1988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391b5f7a1234abcd%3A0xabcdef1234567890!2sGovernment+Polytechnic+Rohru!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="px-5 py-3 bg-slate-50 text-xs text-slate-500">
                <strong>Directions:</strong> The institute is located at GP Rohru campus (transit campus). Rohru is well connected by road from Shimla (approximately 115 km).
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
