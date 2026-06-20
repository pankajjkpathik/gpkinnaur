import { ReactNode, useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import gpLogo from "@assets/logo.png_1781861437559.jpeg";
import hpLogo from "@assets/hp.png_1781861437556.png";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col font-body">
      <UtilityBar />
      <InstitutionalHeader />
      <Navbar />
      <main className="flex-grow bg-slate-50">{children}</main>
      <Footer />
    </div>
  );
}

interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    children: [
      { label: "Institute", href: "/about" },
      { label: "AICTE Approval", href: "/about/aicte" },
      { label: "HPTSB Affiliation", href: "/about/hptsb" },
    ],
  },
  {
    label: "Departments",
    children: [
      { label: "Civil Engineering", href: "/departments/1" },
      { label: "Mechanical Engineering", href: "/departments/2" },
    ],
  },
  { label: "Admission", href: "/admissions" },
  {
    label: "Staff",
    children: [
      { label: "Faculty", href: "/staff/faculty" },
      { label: "Non-Teaching Staff", href: "/staff/non-teaching" },
      { label: "Admin Staff", href: "/staff/admin" },
      { label: "Committees", href: "/staff/committees" },
    ],
  },
  { label: "Anti-Ragging", href: "/anti-ragging" },
  {
    label: "Alumni",
    children: [
      { label: "Our Alumni", href: "/alumni" },
      { label: "Alumni Registration", href: "/alumni/register" },
    ],
  },
  {
    label: "RTI",
    children: [
      { label: "RTI Home", href: "/rti" },
      { label: "RTI Act 2005", href: "/rti/act-2005" },
      { label: "Disclosure under Section 4(1)B", href: "/rti/section-4-1b" },
      { label: "Suo-moto Disclosure", href: "/rti/suo-moto" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

function DropdownMenu({
  items,
  onClose,
}: {
  items: { label: string; href: string }[];
  onClose: () => void;
}) {
  return (
    <div className="absolute top-full left-0 mt-0 bg-white shadow-xl border border-gray-200 min-w-[230px] z-50 py-1">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onClose}
          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#1a3a6b] hover:text-white border-l-2 border-transparent hover:border-[#c8a415] transition-all"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}

function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [location] = useLocation();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [location]);

  return (
    <nav ref={navRef} className="bg-[#1a3a6b] sticky top-0 z-50 shadow-md">
      {/* Desktop Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hidden lg:flex items-left w-full">
          <div className="flex items-center justify-start flex-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="relative group">
                {item.children ? (
                  <button
                    className={`flex items-center gap-1 px-3.5 py-3.5 text-[13px] font-medium transition-all whitespace-nowrap border-b-2
                      ${
                        openMenu === item.label
                          ? "bg-[#c8a415] text-white border-[#c8a415]"
                          : "text-white/90 border-transparent hover:bg-white/10 hover:text-white"
                      }`}
                    onMouseEnter={() => setOpenMenu(item.label)}
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3 h-3 transition-transform ${openMenu === item.label ? "rotate-180" : ""}`}
                    />
                    {openMenu === item.label && (
                      <div
                        className="absolute top-full left-0"
                        onMouseEnter={() => setOpenMenu(item.label)}
                        onMouseLeave={() => setOpenMenu(null)}
                      >
                        <DropdownMenu
                          items={item.children}
                          onClose={() => setOpenMenu(null)}
                        />
                      </div>
                    )}
                  </button>
                ) : (
                  <Link
                    href={item.href!}
                    className={`flex items-center px-3.5 py-3.5 text-[13px] font-medium transition-all whitespace-nowrap border-b-2
                      ${
                        location === item.href
                          ? "bg-[#c8a415] text-white border-[#c8a415]"
                          : "text-white/90 border-transparent hover:bg-white/10 hover:text-white"
                      }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
          {/* Action Buttons */}
          <div className="flex items-center gap-2 pl-3 border-l border-white/20 ml-2">
            <Link
              href="/student-portal"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded text-[12px] font-bold bg-[#c8a415] hover:bg-[#b8940f] text-white transition-colors whitespace-nowrap"
            >
              Student Portal
            </Link>
            <Link
              href="/staff-login"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded text-[12px] font-bold bg-white/15 hover:bg-white/25 text-white border border-white/30 transition-colors whitespace-nowrap"
            >
              Staff Login
            </Link>
          </div>
        </div>

        {/* Mobile header row */}
        <div className="lg:hidden flex items-center justify-between h-12">
          <Link href="/" className="text-white font-heading font-bold text-sm">
            GP Kinnaur
          </Link>
          <button
            className="text-white/80 hover:text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#122d56] border-t border-white/10 max-h-[75vh] overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="border-b border-white/10">
              {item.children ? (
                <>
                  <button
                    className="w-full flex items-center justify-between px-5 py-3 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors"
                    onClick={() =>
                      setMobileExpanded(
                        mobileExpanded === item.label ? null : item.label,
                      )
                    }
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${mobileExpanded === item.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  {mobileExpanded === item.label && (
                    <div className="bg-[#0f2446]">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-8 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href!}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-5 py-3 text-sm font-medium transition-colors
                    ${location === item.href ? "bg-[#c8a415] text-white" : "text-white/90 hover:text-white hover:bg-white/10"}`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          {/* Mobile action buttons */}
          <div className="flex gap-3 px-5 py-4 border-t border-white/20">
            <Link
              href="/student-portal"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2 rounded text-sm font-bold bg-[#c8a415] hover:bg-[#b8940f] text-white transition-colors"
            >
              Student Portal
            </Link>
            <Link
              href="/staff-login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2 rounded text-sm font-bold bg-white/15 hover:bg-white/25 text-white border border-white/30 transition-colors"
            >
              Staff Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

function UtilityBar() {
  return (
    <div className="bg-slate-800 text-slate-200 text-xs hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-8">
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5">
            <Phone className="w-3 h-3" /> 01781-292440
          </span>
          <span className="flex items-center gap-1.5">
            <Mail className="w-3 h-3" /> gpkinnaur@rediffmail.com
          </span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://paydirect.eduqfix.com/app/VVCO30lzy1+8f9Cwn903U0k6styIKc5RHS16JRoA/10880/32805"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-green-600 text-white hover:bg-green-700 transition-colors"
          >
            Online Fee
          </a>
          <a
            href="https://paydirect.eduqfix.com/app/VVCO30lzy1+8f9Cwn903U0k6styIKc5RHS16JRoA/10880/32805"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-orange-500 text-white hover:bg-orange-600 transition-colors"
          >
            Placements
          </a>
          <Link
            href="/student-grievance"
            className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors"
          >
            Student Grievance
          </Link>
          <Link
            href="/mandatory-disclosure"
            className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            Mandatory Disclosure
          </Link>
        </div>
      </div>
    </div>
  );
}

function InstitutionalHeader() {
  return (
    <div className="bg-white border-b border-gray-200 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: Emblem + Name */}
        <div className="flex items-center gap-4">
          {/* GP Kinnaur Logo */}
          <div className="w-20 h-20 shrink-0">
            <img
              src={gpLogo}
              alt="GP Kinnaur Logo"
              className="w-full h-full object-contain"
            />
          </div>
          {/* Text block */}
          <div>
            <h1 className="text-2xl md:text-3xl font-heading font-bold text-[#1a3a6b] leading-tight">
              Government Polytechnic, Kinnaur (HP)
            </h1>
            <p className="text-sm text-gray-600 mt-0.5">
              Department of Technical Education, Himachal Pradesh
            </p>
            <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#1a3a6b]" />
              Camp at Government Polytechnic Rohru, Distt. Shimla (HP)
            </p>
            <div className="flex items-center gap-3 mt-1.5">
              <span className="text-[11px] border border-[#1a3a6b]/40 text-[#1a3a6b] px-2 py-0.5 rounded-sm font-medium">
                Affiliated: HP Takniki Shiksha Board
              </span>
              <span className="text-[11px] border border-green-600/40 text-green-700 px-2 py-0.5 rounded-sm font-medium">
                Approved: AICTE
              </span>
            </div>
          </div>
        </div>
        {/* Right: HP Govt logo */}
        <div className="hidden md:flex flex-col items-center gap-1 shrink-0">
          <div className="w-20 h-20">
            <img
              src={hpLogo}
              alt="Himachal Pradesh Government"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-heading text-lg font-bold mb-4">
              GP Kinnaur
            </h3>
            <p className="text-sm leading-relaxed mb-4">
              Government Polytechnic Kinnaur is committed to providing quality
              technical education and creating skilled professionals for the
              nation's development.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading text-lg font-bold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/departments"
                  className="hover:text-white transition-colors"
                >
                  Departments
                </Link>
              </li>
              <li>
                <Link
                  href="/admissions"
                  className="hover:text-white transition-colors"
                >
                  Admission Process
                </Link>
              </li>
              <li>
                <Link
                  href="/notices"
                  className="hover:text-white transition-colors"
                >
                  Tenders & Notices
                </Link>
              </li>
              <li>
                <a
                  href="https://hptechboard.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  HP Takniki Shiksha Board
                </a>
              </li>
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h3 className="text-white font-heading text-lg font-bold mb-4">
              Courses
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/departments/1"
                  className="hover:text-white transition-colors"
                >
                  Civil Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/departments/2"
                  className="hover:text-white transition-colors"
                >
                  Mechanical Engineering
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-heading text-lg font-bold mb-4">
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-0.5" />
                <span>
                  Govt. Polytechnic Kinnaur
                  <br />
                  (Camp At Govt. Polytechnic Rohru)
                  <br />
                  Distt. Shimla, HP - 171207
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent" />
                <span>+91 1781-292440</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent" />
                <span>principal.gpkinnaur@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 bg-slate-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            © {new Date().getFullYear()} Government Polytechnic Kinnaur. All
            rights reserved.
          </p>
          <p className="text-sm text-slate-500">Designed with excellence.</p>
        </div>
      </div>
    </footer>
  );
}
