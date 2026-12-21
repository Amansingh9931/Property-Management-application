import { fireEvent, render, screen } from "@testing-library/react";
import { ToastProvider } from "./ToastProvider.jsx";
import { useToast } from "./useToast.js";

function ToastTrigger() {
  const notify = useToast();
  return <button onClick={() => notify("Saved successfully.")}>Save</button>;
}

test("shows and announces a toast notification", () => {
  render(
    <ToastProvider>
      <ToastTrigger />
    </ToastProvider>,
  );

  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(screen.getByRole("status")).toHaveTextContent("Saved successfully.");
});
