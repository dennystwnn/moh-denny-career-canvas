import { describe, expect, it } from "vitest";

import { certifications, education, publications } from "@/data/profile";

describe("resume data", () => {
  it("lists the three Dicoding certifications from the resume", () => {
    const dicoding = certifications.filter((c) => c.issuer === "Dicoding Indonesia").map((c) => c.title);
    expect(dicoding).toEqual([
      "Belajar Jaringan Komputer untuk Pemula",
      "Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)",
      "Belajar Dasar-Dasar DevOps",
    ]);
  });

  it("every certification and publication has a url field the owner can fill", () => {
    for (const item of [...certifications, ...publications]) {
      expect(typeof item.url).toBe("string");
    }
  });

  it("education shows GPA 3,54", () => {
    expect(education[0]?.gpa).toBe("3,54");
  });
});
