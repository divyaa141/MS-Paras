import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";

describe("M/S PARAS STONES Website", () => {
  test("renders M/S PARAS STONES branding and primary navigation", () => {
    render(<App />);

    expect(screen.getAllByText(/M\/S PARAS STONES/i).length).toBeGreaterThan(0);

    const nav = screen.getByRole("navigation");
    expect(within(nav).getByRole("link", { name: /^Home$/i })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: /^About Us$/i })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: /^Products$/i })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: /^Gallery$/i })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: /^Contact$/i })).toBeInTheDocument();
  });

  test("renders clickable tel links for both phone numbers and WhatsApp link", () => {
    render(<App />);

    const primaryLinks = screen.getAllByRole("link", { name: /9835164152/i });
    expect(
      primaryLinks.some((el) => el.getAttribute("href") === "tel:+919835164152")
    ).toBe(true);

    const altLinks = screen.getAllByRole("link", { name: /9709241020/i });
    expect(
      altLinks.some((el) => el.getAttribute("href") === "tel:+919709241020")
    ).toBe(true);

    const waLinks = screen.getAllByRole("link", { name: /WhatsApp/i });
    expect(
      waLinks.some((el) => (el.getAttribute("href") || "").includes("https://wa.me/"))
    ).toBe(true);
  });

  test("filters tile categories interactively", () => {
    render(<App />);

    const kitchenTab = screen.getByRole("tab", { name: /Kitchen Tiles/i });
    fireEvent.click(kitchenTab);

    expect(kitchenTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("heading", { name: "Kitchen Tiles" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Bathroom Tiles" })).not.toBeInTheDocument();
  });

  test("prepares enquiry summary with WhatsApp handoff on contact form submit", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/Your Name/i), {
      target: { value: "Rahul Sharma" },
    });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), {
      target: { value: "9876543210" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Prepare Enquiry/i }));

    expect(screen.getByText(/Enquiry prepared for Rahul Sharma/i)).toBeInTheDocument();
    const openWaLink = screen.getByRole("link", { name: /Open in WhatsApp/i });
    expect(openWaLink.getAttribute("href")).toContain("https://wa.me/");
  });

  test("contains no legacy Somany branding in rendered output", () => {
    const { container } = render(<App />);
    expect(container.textContent).not.toMatch(/somany/i);
  });
});
