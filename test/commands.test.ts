import { describe, expect, it } from "vitest";
import { parseCommands } from "../src/commands.js";

describe("parseCommands", () => {
  it("finds a command alone on its line, any case, any line", () => {
    expect(parseCommands("/take")).toEqual(["take"]);
    expect(parseCommands("Hi!\r\n  /TAKE  \nthanks")).toEqual(["take"]);
  });

  it("ignores commands inside sentences, quotes and code", () => {
    expect(parseCommands("please /take this")).toEqual([]);
    expect(parseCommands("> /take")).toEqual([]);
    expect(parseCommands("```\n/take\n```")).toEqual([]);
    expect(parseCommands("~~~\n/release\n~~~")).toEqual([]);
    expect(parseCommands("    /take")).toEqual([]);
    expect(parseCommands("\t/take")).toEqual([]);
  });

  it("ignores unknown commands and returns each command once", () => {
    expect(parseCommands("/merge\n/take\n/take")).toEqual(["take"]);
    expect(parseCommands("/take\n/release")).toEqual(["take", "release"]);
    expect(parseCommands("/take\n/assign")).toEqual(["take"]);
    expect(parseCommands("/assign\n/release")).toEqual(["take", "release"]);
  });

  it("resolves aliases", () => {
    expect(parseCommands("/assign")).toEqual(["take"]);
    expect(parseCommands("/claim")).toEqual(["take"]);
    expect(parseCommands("/unassign")).toEqual(["release"]);
    expect(parseCommands("/unclaim")).toEqual(["release"]);
  });
});
