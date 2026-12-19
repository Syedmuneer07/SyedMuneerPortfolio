import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Toaster, toast } from "sonner";
import { ArrowUpRight, Terminal } from "lucide-react";
import { draft, schema, commands, request } from "./logic";
import { profile } from "./data";
import { Resume, Social } from "./ui";
export function Playground() {
  const [id, set] = useState("1"),
    [auth, sign] = useState(true),
    [log, write] = useState<string[]>(["help"]);
  return (
    <div className="duo">
      <form className="card" onSubmit={(e) => e.preventDefault()}>
        <small>01 / Local REST simulator</small>
        <h3>Fetch a project</h3>
        <p>Try IDs 1–5, a missing ID or a signed-out request.</p>
        <label>
          GET /projects/
          <input
            aria-label="Project ID"
            maxLength={8}
            value={id}
            onChange={(e) => set(e.target.value)}
          />
        </label>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={auth}
            onChange={(e) => sign(e.target.checked)}
          />
          Signed in
        </label>
        <pre aria-live="polite">
          {JSON.stringify(request(id, auth), null, 2)}
        </pre>
      </form>
      <form
        className="card"
        onSubmit={(e) => {
          e.preventDefault();
          const input = e.currentTarget.elements.namedItem(
            "command",
          ) as HTMLInputElement;
          const cmd = input.value.trim().toLowerCase();
          write(cmd === "clear" ? [] : [cmd, ...log].slice(0, 10));
          input.value = "";
        }}
      >
        <small>02 / Simulated terminal</small>
        <h3>
          <Terminal className="inline" /> Guest session
        </h3>
        <label>
          Enter a command
          <input
            autoComplete="off"
            name="command"
            maxLength={40}
            placeholder="whoami"
            required
          />
        </label>
        <button className="btn">Run command</button>
        <div aria-live="polite" className="log" data-lenis-prevent>
          {log.map((cmd, i) => (
            <pre key={i}>
              $ {cmd}
              {"\n"}
              {cmd === "resume" ? (
                <Resume />
              ) : (
                (commands.get(cmd) ?? "Unknown command. Type help.")
              )}
            </pre>
          ))}
        </div>
      </form>
    </div>
  );
}
export function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });
  const [notice, set] = useState("");
  return (
    <section id="contact">
      <div className="duo">
        <div>
          <small>06 / Contact</small>
          <h2>Let’s build something meaningful.</h2>
          <p>
            Open to junior developer, SDE-1 and full stack software engineering
            roles.
          </p>
          <img
            className="my-5 size-36 rounded-full border border-white/20 object-cover object-top md:size-44"
            src="/syed-muneerul-zakireen.jpeg"
            alt={profile.name}
            width={176}
            height={176}
            loading="lazy"
          />
          <p>{profile.location} · Open to relocation to Hyderabad</p>
          <a href={"mailto:" + profile.email}>{profile.email}</a>
          <Social />
          <Resume />
        </div>
        <form
          className="card"
          noValidate
          onSubmit={handleSubmit(
            async (data) => {
              try {
                const url = draft(data);
                if (url.length > 2000) throw Error();
                await new Promise((resolve) => setTimeout(resolve, 180));
                window.location.href = url;
                set(
                  "Send the draft in your mail app. If it didn’t open, email " +
                    profile.email +
                    " directly.",
                );
                toast("Email draft prepared");
              } catch {
                set(
                  "Please shorten your message or email " +
                    profile.email +
                    " directly.",
                );
                toast.error("Could not open the draft.");
              }
            },
            () => set("Please check the form fields."),
          )}
        >
          {(["name", "email", "subject", "message"] as const).map((k) => (
            <label key={k}>
              {k[0].toUpperCase() + k.slice(1)}
              {k === "message" ? (
                <textarea
                  rows={4}
                  {...register(k)}
                  aria-invalid={!!errors[k]}
                />
              ) : (
                <input
                  type={k === "email" ? "email" : "text"}
                  {...register(k)}
                  aria-invalid={!!errors[k]}
                />
              )}
              {errors[k] && <span role="alert">{errors[k]?.message}</span>}
            </label>
          ))}
          <input
            hidden
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
          <button className="btn light" disabled={isSubmitting}>
            {isSubmitting ? "Preparing…" : "Open email draft"}
            <ArrowUpRight size={17} />
          </button>
          <p role="status">
            {notice || "Opens your email app for review and sending."}
          </p>
        </form>
      </div>
      <Toaster theme="dark" />
    </section>
  );
}
