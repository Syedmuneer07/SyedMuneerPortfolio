import { test, expect } from "vitest";
import { schema, request, draft, commands } from "./logic";
test.each([
  ["1", true, 200],
  ["4", false, 401],
  ["abc", true, 400],
  ["6", true, 404],
] as const)("id %s auth %s", (id, auth, status) =>
  expect(request(id, auth).status).toBe(status),
);
test("form validation, honeypot and mail encoding", () => {
  const valid = {
    name: "Ada",
    email: "a@example.com",
    subject: "A&B",
    message: "Interested in React!",
    website: "",
  };
  expect(schema.safeParse(valid).success).toBe(true);
  for (const invalid of [
    { subject: "a\nbcc:b" },
    { website: "bot" },
    { email: "x" },
    { message: "" },
  ])
    expect(schema.safeParse({ ...valid, ...invalid }).success).toBe(false);
  expect(draft(valid)).toContain("subject=A%26B&body=");
});
test("terminal uses a fixed command map", () => {
  expect(commands.get("constructor")).toBeUndefined();
  expect(commands.get("help")).toContain("whoami");
});
