import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { AppContent } from "../App";
import { importedPapers } from "../generated/papers";

describe("PaperReader", () => {
  it("renders /papers/crowns-and-ballots with EN/TR toggle and Copy BibTeX", async () => {
    const paper = importedPapers.find((item) => item.slug === "crowns-and-ballots");
    expect(paper).toBeDefined();
    if (!paper) return;

    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    render(
      <MemoryRouter initialEntries={["/papers/crowns-and-ballots"]}>
        <AppContent />
      </MemoryRouter>,
    );

    const enTitle = paper.variants.en?.title ?? "";
    const trTitle = paper.variants.tr?.title ?? "";

    expect(screen.getByRole("heading", { name: enTitle })).toBeInTheDocument();
    expect(document.querySelectorAll("table").length).toBeGreaterThan(0);
    expect(screen.getByText(/Governing system/)).toBeInTheDocument();
    expect(screen.queryByText(/`text/)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /download pdf/i })).toHaveAttribute(
      "href",
      paper.variants.en?.pdfUrl,
    );

    const trButton = screen.getByRole("button", { name: "TR" });
    fireEvent.click(trButton);

    expect(screen.getByRole("heading", { name: trTitle })).toBeInTheDocument();
    expect(screen.getByText("Özet")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "EN" }));
    expect(screen.getByRole("heading", { name: enTitle })).toBeInTheDocument();

    if (paper.bibtex) {
      fireEvent.click(screen.getByRole("button", { name: /copy bibtex/i }));
      await waitFor(() => {
        expect(writeTextMock).toHaveBeenCalledWith(paper.bibtex);
        expect(screen.getByRole("button", { name: /copied bibtex/i })).toBeInTheDocument();
      });
    }
  });

  it("renders /papers/genoformer with content, PDF link, and no language switcher", () => {
    const paper = importedPapers.find((item) => item.slug === "genoformer");
    expect(paper).toBeDefined();
    if (!paper) return;

    render(
      <MemoryRouter initialEntries={["/papers/genoformer"]}>
        <AppContent />
      </MemoryRouter>,
    );

    const enTitle = paper.variants.en?.title ?? "";
    expect(screen.getByRole("heading", { name: enTitle })).toBeInTheDocument();
    expect(document.querySelectorAll("table").length).toBeGreaterThan(0);
    const abstractSection = screen.getByLabelText("Abstract");
    expect(abstractSection.querySelector("strong")).toHaveTextContent("Genoformer");
    expect(abstractSection.querySelector(".katex")).not.toBeNull();
    expect(abstractSection.textContent).not.toContain("**Genoformer**");
    expect(screen.queryByRole("group", { name: "Language switcher" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /download pdf/i })).toHaveAttribute(
      "href",
      paper.variants.en?.pdfUrl,
    );
  });

  it("renders /papers/fairfield-wildlife with content, PDF link, and no language switcher", () => {
    const paper = importedPapers.find((item) => item.slug === "fairfield-wildlife");
    expect(paper).toBeDefined();
    if (!paper) return;

    render(
      <MemoryRouter initialEntries={["/papers/fairfield-wildlife"]}>
        <AppContent />
      </MemoryRouter>,
    );

    const enTitle = paper.variants.en?.title ?? "";
    expect(screen.getByRole("heading", { name: enTitle })).toBeInTheDocument();
    expect(document.querySelectorAll("table").length).toBeGreaterThan(0);
    expect(document.body.textContent).not.toContain("\\title{");
    expect(document.body.textContent).not.toContain("\\author{");
    expect(document.body.textContent).not.toContain("***Index Terms");
    expect(screen.queryByRole("group", { name: "Language switcher" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /download pdf/i })).toHaveAttribute(
      "href",
      paper.variants.en?.pdfUrl,
    );
  });

  it("renders /papers/rf-energy-harvesting with tables, KaTeX, and PDF link", () => {
    const paper = importedPapers.find((item) => item.slug === "rf-energy-harvesting");
    expect(paper).toBeDefined();
    if (!paper) return;

    render(
      <MemoryRouter initialEntries={["/papers/rf-energy-harvesting"]}>
        <AppContent />
      </MemoryRouter>,
    );

    const enTitle = paper.variants.en?.title ?? "";
    expect(screen.getByRole("heading", { name: enTitle })).toBeInTheDocument();
    expect(document.querySelectorAll("table").length).toBeGreaterThan(0);
    expect(document.querySelector(".katex")).not.toBeNull();
    expect(screen.getByRole("link", { name: /download pdf/i })).toHaveAttribute(
      "href",
      paper.variants.en?.pdfUrl,
    );
  });

  it("renders /papers/foliation-light-5d-sfed with tables, KaTeX, and PDF link", () => {
    const paper = importedPapers.find((item) => item.slug === "foliation-light-5d-sfed");
    expect(paper).toBeDefined();
    if (!paper) return;

    render(
      <MemoryRouter initialEntries={["/papers/foliation-light-5d-sfed"]}>
        <AppContent />
      </MemoryRouter>,
    );

    const enTitle = paper.variants.en?.title ?? "";
    expect(screen.getByRole("heading", { name: enTitle })).toBeInTheDocument();
    expect(document.querySelectorAll("table").length).toBeGreaterThan(0);
    expect(document.querySelector(".katex")).not.toBeNull();
    expect(screen.getByRole("link", { name: /download pdf/i })).toHaveAttribute(
      "href",
      paper.variants.en?.pdfUrl,
    );
  });

  it("renders /papers/foliation-unification-11d with tables, KaTeX, and PDF link", () => {
    const paper = importedPapers.find((item) => item.slug === "foliation-unification-11d");
    expect(paper).toBeDefined();
    if (!paper) return;

    render(
      <MemoryRouter initialEntries={["/papers/foliation-unification-11d"]}>
        <AppContent />
      </MemoryRouter>,
    );

    const enTitle = paper.variants.en?.title ?? "";
    expect(screen.getByRole("heading", { name: enTitle })).toBeInTheDocument();
    expect(document.querySelectorAll("table").length).toBeGreaterThan(0);
    expect(document.querySelector(".katex")).not.toBeNull();
    expect(screen.getByRole("link", { name: /download pdf/i })).toHaveAttribute(
      "href",
      paper.variants.en?.pdfUrl,
    );
  });

  it("renders /papers/egg-sexing-shape-index with tables, KaTeX, and PDF link", () => {
    const paper = importedPapers.find((item) => item.slug === "egg-sexing-shape-index");
    expect(paper).toBeDefined();
    if (!paper) return;

    render(
      <MemoryRouter initialEntries={["/papers/egg-sexing-shape-index"]}>
        <AppContent />
      </MemoryRouter>,
    );

    const enTitle = paper.variants.en?.title ?? "";
    expect(screen.getByRole("heading", { name: enTitle })).toBeInTheDocument();
    expect(document.querySelectorAll("table").length).toBeGreaterThan(0);
    expect(document.querySelector(".katex")).not.toBeNull();
    expect(screen.getByRole("link", { name: /download pdf/i })).toHaveAttribute(
      "href",
      paper.variants.en?.pdfUrl,
    );
  });

  it("renders /papers/egg-sexing-cnn-sorter with tables, KaTeX, and PDF link", () => {
    const paper = importedPapers.find((item) => item.slug === "egg-sexing-cnn-sorter");
    expect(paper).toBeDefined();
    if (!paper) return;

    render(
      <MemoryRouter initialEntries={["/papers/egg-sexing-cnn-sorter"]}>
        <AppContent />
      </MemoryRouter>,
    );

    const enTitle = paper.variants.en?.title ?? "";
    expect(screen.getByRole("heading", { name: enTitle })).toBeInTheDocument();
    expect(document.querySelectorAll("table").length).toBeGreaterThan(0);
    expect(document.querySelector(".katex")).not.toBeNull();
    expect(screen.getByRole("link", { name: /download pdf/i })).toHaveAttribute(
      "href",
      paper.variants.en?.pdfUrl,
    );
  });
});
