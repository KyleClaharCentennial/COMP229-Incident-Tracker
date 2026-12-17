import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

// Unit tests for the Navbar component: the links change when the user signs in
const renderNavbar = () => render(<MemoryRouter><Navbar /></MemoryRouter>);

describe("Navbar", () => {
  beforeEach(() => { cleanup(); localStorage.clear(); });

  it("shows Sign In and Sign Up when signed out", () => {
    renderNavbar();
    expect(screen.getByText("Sign In")).toBeInTheDocument();
    expect(screen.getByText("Sign Up")).toBeInTheDocument();
    expect(screen.queryByText("My Profile")).not.toBeInTheDocument();
  });

  it("shows My Profile and Sign Out when signed in", () => {
    localStorage.setItem("auth", JSON.stringify({ token: "abc", user: { _id: "1", name: "Kyle" } }));
    renderNavbar();
    expect(screen.getByText("My Profile")).toBeInTheDocument();
    expect(screen.getByText("Sign Out")).toBeInTheDocument();
    expect(screen.getByText("Hello, Kyle")).toBeInTheDocument();
  });
});
