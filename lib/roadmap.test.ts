import { expect, test } from "vitest";
import { canBuy } from "./roadmap";

test("the archers ring can be bought with 6,594,000 cash", () => {
  expect(canBuy(2100000, 6594000)).toBe(true);
});

test("the Necklace of anguish cannot be bought with 6,594,000 cash", () => {
  expect(canBuy(17225079, 6594000)).toBe(false);
});
