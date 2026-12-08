import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "../App";

describe("App theme toggle", () => {
  it("switches themes without changing search results or reading stats", async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggle = screen.getByRole("button", { name: "Dark theme" });
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByRole("main").parentElement?.getAttribute("data-theme")).toBe("light");

    await user.click(toggle);

    expect(toggle.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("main").parentElement?.getAttribute("data-theme")).toBe("dark");

    await user.type(screen.getByRole("searchbox", { name: "Search" }), "hobbit");

    expect(screen.getByRole("heading", { name: "1 books shown" })).toBeTruthy();
    expect(screen.getByRole("article", { name: "The Hobbit by J.R.R. Tolkien" })).toBeTruthy();

    const stats = within(screen.getByRole("region", { name: "Reading stats" }));
    expect(stats.getByLabelText("Total: 1")).toBeTruthy();
    expect(stats.getByLabelText("Read: 1")).toBeTruthy();

    await user.click(toggle);

    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByRole("main").parentElement?.getAttribute("data-theme")).toBe("light");
    expect(screen.getByRole("heading", { name: "1 books shown" })).toBeTruthy();
    expect(stats.getByLabelText("Total: 1")).toBeTruthy();
  });
});
