import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { ThemeProvider, ThemeToggle } from "./ThemeProvider";

describe("ThemeToggle", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
    document.documentElement.removeAttribute("data-theme");
  });

  it("renders a single button that toggles between dark and light themes", () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(1);

    const toggle = screen.getByTestId("theme-toggle");
    expect(document.documentElement).toHaveClass("dark");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(toggle).toHaveTextContent(/light/i);

    fireEvent.click(toggle);
    expect(document.documentElement).not.toHaveClass("dark");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(localStorage.getItem("lifelink-theme")).toBe("light");
    expect(toggle).toHaveTextContent(/dark/i);

    fireEvent.click(toggle);
    expect(document.documentElement).toHaveClass("dark");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(localStorage.getItem("lifelink-theme")).toBe("dark");
    expect(toggle).toHaveTextContent(/light/i);
  });
});
