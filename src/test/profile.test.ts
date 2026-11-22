import { describe, expect, it } from "vitest";

import { experiences, profile } from "@/data/profile";

describe("profile contact data", () => {
  it("WhatsApp link points to the phone number on the LinkedIn profile", () => {
    const localDigits = profile.phone.replace(/\D/g, "");
    expect(localDigits).toBe("085236755265");
    expect(profile.whatsapp).toBe(`https://wa.me/62${localDigits.slice(1)}`);
  });

  it("current job is IT Staff at RSUD Nganjuk", () => {
    const current = experiences.find((e) => e.current);
    expect(current?.org).toBe("RSUD Nganjuk");
    expect(current?.roles[0]?.title).toBe("IT Staff");
  });
});
