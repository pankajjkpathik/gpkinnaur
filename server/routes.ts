import type { Express, Request, Response, NextFunction } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import nodemailer from "nodemailer";

const RECIPIENT_EMAIL = "gpckinnaur@gmail.com";

function createTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

async function sendMail(subject: string, html: string) {
  const transporter = createTransporter();
  if (!transporter) {
    console.log("[Email] SMTP not configured — skipping email send. Set SMTP_USER and SMTP_PASS env vars.");
    return;
  }
  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: RECIPIENT_EMAIL,
      subject,
      html,
    });
    console.log(`[Email] Sent: ${subject}`);
  } catch (err) {
    console.error("[Email] Failed to send:", err);
  }
}

declare module "express-session" {
  interface SessionData {
    staffLoggedIn?: boolean;
    staffUsername?: string;
  }
}

const STAFF_CREDENTIALS = [
  { username: "principal", password: "gpkinnaur@admin", role: "Principal" },
  { username: "admin", password: "gpkinnaur@admin", role: "Admin Staff" },
];

function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (req.session?.staffLoggedIn) return next();
  res.status(401).json({ message: "Unauthorized" });
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post("/api/auth/login", (req, res) => {
    const { username, password } = req.body;
    const staff = STAFF_CREDENTIALS.find(s => s.username === username && s.password === password);
    if (!staff) return res.status(401).json({ message: "Invalid credentials" });
    req.session.staffLoggedIn = true;
    req.session.staffUsername = staff.username;
    res.json({ username: staff.username, role: staff.role });
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy(() => res.json({ success: true }));
  });

  app.get("/api/auth/me", (req, res) => {
    if (!req.session.staffLoggedIn) return res.status(401).json({ message: "Not logged in" });
    const staff = STAFF_CREDENTIALS.find(s => s.username === req.session.staffUsername);
    res.json({ username: req.session.staffUsername, role: staff?.role });
  });

  app.get(api.notices.list.path, async (req, res) => {
    const notices = await storage.getNotices();
    res.json(notices);
  });

  app.post(api.notices.create.path, requireAuth, async (req, res) => {
    const notice = await storage.createNotice(req.body);
    res.status(201).json(notice);
  });

  app.delete("/api/notices/:id", requireAuth, async (req, res) => {
    await storage.deleteNotice(Number(req.params.id));
    res.json({ success: true });
  });

  app.get(api.departments.list.path, async (req, res) => {
    const depts = await storage.getDepartments();
    res.json(depts);
  });

  app.get(api.departments.get.path, async (req, res) => {
    const dept = await storage.getDepartment(Number(req.params.id));
    if (!dept) return res.status(404).json({ message: "Department not found" });
    res.json(dept);
  });

  app.get(api.faculty.list.path, async (req, res) => {
    const deptId = req.query.departmentId ? Number(req.query.departmentId) : undefined;
    const faculty = await storage.getFaculty(deptId);
    res.json(faculty);
  });

  app.get(api.events.list.path, async (req, res) => {
    const events = await storage.getEvents();
    res.json(events);
  });

  app.post("/api/contact", async (req, res) => {
    const { fullName, email, phone, subject, message } = req.body;
    if (!fullName || !email || !subject || !message) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    await sendMail(
      `[GP Kinnaur Website] Contact: ${subject}`,
      `<h2>New Contact Form Submission</h2>
       <p><strong>Name:</strong> ${fullName}</p>
       <p><strong>Email:</strong> ${email}</p>
       <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
       <p><strong>Subject:</strong> ${subject}</p>
       <p><strong>Message:</strong></p><p>${message.replace(/\n/g, "<br>")}</p>`
    );
    res.json({ success: true });
  });

  app.post("/api/alumni-register", async (req, res) => {
    const d = req.body;
    if (!d.name || !d.email || !d.branch) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    await sendMail(
      `[GP Kinnaur Website] Alumni Registration — ${d.name}`,
      `<h2>New Alumni Registration</h2>
       <p><strong>Name:</strong> ${d.name}</p>
       <p><strong>Father's Name:</strong> ${d.fatherName}</p>
       <p><strong>Branch:</strong> ${d.branch}</p>
       <p><strong>Batch/Passing Year:</strong> ${d.batchYear}</p>
       <p><strong>Date of Birth:</strong> ${d.dateOfBirth}</p>
       <p><strong>Professional Profile:</strong> ${d.professionalProfile}</p>
       <p><strong>Designation/Sector:</strong> ${d.designation}</p>
       <p><strong>Salary Package:</strong> ${d.salaryPackage || "Not provided"}</p>
       <p><strong>Contact No.:</strong> ${d.contactNo}</p>
       <p><strong>Email:</strong> ${d.email}</p>
       <p><strong>Address:</strong> ${d.address}</p>`
    );
    res.json({ success: true });
  });

  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const depts = await storage.getDepartments();
  if (depts.length === 0) {
    const civil = await storage.createDepartment({
      name: "Civil Engineering",
      code: "CE",
      description: "The Department of Civil Engineering offers a 3-year Diploma program. It focuses on planning, designing, and constructing infrastructure while ensuring environmental safety.",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80"
    });

    const mech = await storage.createDepartment({
      name: "Mechanical Engineering",
      code: "ME",
      description: "The Mechanical Engineering department provides comprehensive training in manufacturing, thermal engineering, and machine design, preparing students for modern industry challenges.",
      image: "https://images.unsplash.com/photo-1537462713505-a11101d36727?auto=format&fit=crop&q=80"
    });

    await storage.createNotice({
      title: "Admission Open for 2025-26 Session",
      content: "Applications are invited for Diploma courses in Civil and Mechanical Engineering.",
      date: new Date().toISOString().split('T')[0],
      category: "Admission",
      link: "#"
    });

    await storage.createNotice({
      title: "Exam Schedule Dec 2025",
      content: "Final semester theory exams to commence from 15th December.",
      date: new Date().toISOString().split('T')[0],
      category: "Exam",
      link: "#"
    });

    await storage.createFaculty({
      name: "Er. Amit Kumar",
      designation: "HOD",
      departmentId: civil.id,
      qualification: "M.Tech Structural Engineering",
      email: "amit.civil@gpkinnaur.edu.in"
    });

    await storage.createFaculty({
      name: "Er. Priya Sharma",
      designation: "Lecturer",
      departmentId: mech.id,
      qualification: "B.Tech Mechanical",
      email: "priya.mech@gpkinnaur.edu.in"
    });
    
    await storage.createEvent({
        title: "Annual Sports Meet 2025",
        description: "Inter-departmental sports competition to be held in the main ground.",
        date: new Date('2025-10-15'),
        location: "College Ground",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80"
    });
  }
}
