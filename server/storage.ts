import { db } from "./db";
import {
  notices, departments, faculty, events,
  type Notice, type InsertNotice,
  type Department, type InsertDepartment,
  type Faculty, type InsertFaculty,
  type Event, type InsertEvent
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getNotices(): Promise<Notice[]>;
  createNotice(notice: InsertNotice): Promise<Notice>;
  deleteNotice(id: number): Promise<void>;
  
  getDepartments(): Promise<Department[]>;
  getDepartment(id: number): Promise<Department | undefined>;
  createDepartment(dept: InsertDepartment): Promise<Department>;
  
  getFaculty(departmentId?: number): Promise<Faculty[]>;
  createFaculty(faculty: InsertFaculty): Promise<Faculty>;
  
  getEvents(): Promise<Event[]>;
  createEvent(event: InsertEvent): Promise<Event>;
}

export class DatabaseStorage implements IStorage {
  async getNotices(): Promise<Notice[]> {
    return await db.select().from(notices).orderBy(notices.date);
  }

  async createNotice(notice: InsertNotice): Promise<Notice> {
    const [newNotice] = await db.insert(notices).values(notice).returning();
    return newNotice;
  }

  async deleteNotice(id: number): Promise<void> {
    await db.delete(notices).where(eq(notices.id, id));
  }

  async getDepartments(): Promise<Department[]> {
    return await db.select().from(departments);
  }

  async getDepartment(id: number): Promise<Department | undefined> {
    const [dept] = await db.select().from(departments).where(eq(departments.id, id));
    return dept;
  }

  async createDepartment(dept: InsertDepartment): Promise<Department> {
    const [newDept] = await db.insert(departments).values(dept).returning();
    return newDept;
  }

  async getFaculty(departmentId?: number): Promise<Faculty[]> {
    if (departmentId) {
      return await db.select().from(faculty).where(eq(faculty.departmentId, departmentId));
    }
    return await db.select().from(faculty);
  }

  async createFaculty(fac: InsertFaculty): Promise<Faculty> {
    const [newFac] = await db.insert(faculty).values(fac).returning();
    return newFac;
  }

  async getEvents(): Promise<Event[]> {
    return await db.select().from(events);
  }

  async createEvent(ev: InsertEvent): Promise<Event> {
    const [newEv] = await db.insert(events).values(ev).returning();
    return newEv;
  }
}

export const storage = new DatabaseStorage();
