import { expect, it } from "vitest";
import { highestUid } from "../apps/node/src/backend.js";

it("distinguishes an unavailable IMAP status from an empty mailbox", () => {
  expect(() => highestUid(false)).toThrow("mailbox status");
  expect(highestUid({ uidNext: 1 })).toBe(0);
  expect(highestUid({ uidNext: 43 })).toBe(42);
});
