import { z } from "zod";
import { profile, jobs, education, skills } from "./data";
import { projects } from "./projects";
const field = z
  .string()
  .trim()
  .min(2, "Enter at least two characters.")
  .max(90)
  .regex(/^[^\r\n]+$/);
export const schema = z.object({
  name: field,
  email: z.email().max(150),
  subject: field,
  message: z.string().trim().min(10, "Enter at least ten characters.").max(900),
  website: z.string().max(0),
});
export function draft(data: z.infer<typeof schema>) {
  return (
    "mailto:" +
    profile.email +
    "?subject=" +
    encodeURIComponent(data.subject) +
    "&body=" +
    encodeURIComponent(
      data.message + "\r\n\r\n" + data.name + " <" + data.email + ">",
    )
  );
}
export function request(id: string, auth: boolean) {
  if (!auth) return { status: 401, error: "Sign in required" };
  if (!/^\d+$/.test(id))
    return { status: 400, error: "Expected a numeric project ID" };
  const project = projects[Number(id) - 1];
  return project
    ? { status: 200, title: project.title, url: project.url }
    : { status: 404, error: "Project not found" };
}
export const commands = new Map(
  Object.entries({
    about: profile.intro,
    skills: Object.values(skills).join(" | "),
    projects: projects.map((p) => p.title).join(", "),
    experience: jobs.map((j) => j.role + " @ " + j.company).join(", "),
    education: education.map((e) => e.join(" · ")).join("\n"),
    contact: profile.email,
    whoami: profile.name + " / " + profile.roles[0],
    ping: "pong",
    sudo: "Guest mode. Try help.",
    resume: "Download PDF",
    clear: "",
  }),
);
commands.set(
  "help",
  "help " + Array.from(commands.keys()).slice(0, 7).join(" ") + " resume clear",
);
