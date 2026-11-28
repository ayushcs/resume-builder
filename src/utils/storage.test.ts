import { describe, expect, it } from "vitest";
import {
  DEFAULT_SETTINGS,
  EMPTY_RESUME,
  SAMPLE_RESUME,
} from "../data/defaults";
import {
  RESUME_STORAGE_KEY,
  SETTINGS_STORAGE_KEY,
  loadResumeData,
  loadResumeSettings,
  normalizeResumeData,
  parseImportedJson,
  saveResumeData,
  saveResumeSettings,
  slugifyFilename,
} from "./storage";

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => (map.has(key) ? map.get(key)! : null),
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
  };
}

describe("resume localStorage persistence", () => {
  it("returns sample resume when storage is empty", () => {
    const mem = createMemoryStorage();
    const loaded = loadResumeData(mem);
    expect(loaded.personal.fullName).toBe(SAMPLE_RESUME.personal.fullName);
    expect(loaded.experience.length).toBeGreaterThan(0);
  });

  it("persists and reloads user edits including cleared blank state", () => {
    const mem = createMemoryStorage();
    expect(saveResumeData(EMPTY_RESUME, mem)).toBe(true);
    const reloaded = loadResumeData(mem);
    expect(reloaded).toEqual(EMPTY_RESUME);

    const custom = {
      ...EMPTY_RESUME,
      personal: { ...EMPTY_RESUME.personal, fullName: "Priya Sharma" },
    };
    saveResumeData(custom, mem);
    expect(loadResumeData(mem).personal.fullName).toBe("Priya Sharma");
  });

  it("falls back gracefully on corrupt JSON in storage", () => {
    const mem = createMemoryStorage();
    mem.setItem(RESUME_STORAGE_KEY, "{not valid json");
    expect(loadResumeData(mem).personal.fullName).toBe(
      SAMPLE_RESUME.personal.fullName,
    );
  });

  it("persists and validates template settings", () => {
    const mem = createMemoryStorage();
    expect(loadResumeSettings(mem)).toEqual(DEFAULT_SETTINGS);

    saveResumeSettings(
      {
        template: "executive",
        accentColor: "#047857",
        paperSize: "letter",
        fontScale: "lg",
      },
      mem,
    );
    expect(loadResumeSettings(mem)).toEqual({
      template: "executive",
      accentColor: "#047857",
      paperSize: "letter",
      fontScale: "lg",
    });

    mem.setItem(
      SETTINGS_STORAGE_KEY,
      JSON.stringify({ template: "unknown", paperSize: "tabloid" }),
    );
    expect(loadResumeSettings(mem)).toEqual(DEFAULT_SETTINGS);
  });
});

describe("import and filename helpers", () => {
  it("parses exported bundle and plain ResumeData JSON", () => {
    const bundle = parseImportedJson(
      JSON.stringify({
        data: { personal: { fullName: "Neha Verma" } },
        settings: { template: "tech" },
      }),
    );
    expect(bundle.data.personal.fullName).toBe("Neha Verma");
    expect(bundle.settings?.template).toBe("tech");

    const direct = parseImportedJson(
      JSON.stringify({ personal: { fullName: "Rohan Das" }, experience: [] }),
    );
    expect(direct.data.personal.fullName).toBe("Rohan Das");
  });

  it("rejects unrelated JSON objects", () => {
    expect(() => parseImportedJson('{"foo":"bar"}')).toThrow();
  });

  it("normalizes partial data safely", () => {
    const normalized = normalizeResumeData({
      personal: { fullName: "Alex", photoUrl: "data:image/png;base64,abc" },
      experience: [{ role: "Dev", highlights: ["Shipped", 123] }],
      interests: ["Sketching", 42],
    });
    expect(normalized.personal.fullName).toBe("Alex");
    expect(normalized.personal.photoUrl).toBe("data:image/png;base64,abc");
    expect(normalized.personal.email).toBe("");
    expect(normalized.experience[0].highlights).toEqual(["Shipped"]);
    expect(normalized.interests).toEqual(["Sketching"]);
  });

  it("slugifies filenames cleanly", () => {
    expect(slugifyFilename("Ayush Srivastava!")).toBe("aarav-mehta");
    expect(slugifyFilename("   ")).toBe("resume");
  });
});
