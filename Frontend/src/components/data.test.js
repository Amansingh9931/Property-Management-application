import { money } from "./data.js";

test("formats Indian currency values", () => {
  expect(money(123456)).toBe("₹1,23,456");
  expect(money(28000, true)).toBe("₹0.3L");
});
