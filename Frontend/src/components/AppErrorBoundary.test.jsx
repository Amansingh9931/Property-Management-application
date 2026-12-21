import { render, screen } from "@testing-library/react";
import AppErrorBoundary from "./AppErrorBoundary.jsx";

function BrokenChild() {
  throw new Error("test failure");
}

test("renders a recovery screen when a child crashes", () => {
  const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
  render(
    <AppErrorBoundary>
      <BrokenChild />
    </AppErrorBoundary>,
  );

  expect(screen.getByRole("heading", { name: "We couldn’t load this page." }))
    .toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Refresh page" })).toBeInTheDocument();
  errorSpy.mockRestore();
});
