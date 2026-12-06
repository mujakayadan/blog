import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App, { AppContent } from "../App";
import { importedPapers } from "../generated/papers";
import { chatbotPost } from "../posts/chatbot";

const chatbotTitle = chatbotPost.variants.en?.title ?? "";
const firstPaperTitle = importedPapers[0]?.variants[importedPapers[0].defaultLang]?.title ?? "";

describe("App", () => {
  it("renders the journal home page with papers and engineering posts", () => {
    render(<App />);

    expect(screen.getByText(chatbotTitle)).toBeInTheDocument();
    if (firstPaperTitle) {
      expect(screen.getByText(firstPaperTitle)).toBeInTheDocument();
    }
    expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Papers" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Engineering" })).toBeInTheDocument();
  });

  it("filters publications by Papers and Engineering categories", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppContent />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Papers" }));
    expect(screen.queryByText(chatbotTitle)).not.toBeInTheDocument();
    if (firstPaperTitle) {
      expect(screen.getByText(firstPaperTitle)).toBeInTheDocument();
    }

    fireEvent.click(screen.getByRole("button", { name: "Engineering" }));
    expect(screen.getByText(chatbotTitle)).toBeInTheDocument();
    if (firstPaperTitle) {
      expect(screen.queryByText(firstPaperTitle)).not.toBeInTheDocument();
    }

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByText(chatbotTitle)).toBeInTheDocument();
  });

  it("navigates to the engineering post detail view when clicking the card title", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppContent />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole("link", { name: chatbotTitle }));

    expect(screen.getByRole("heading", { name: chatbotTitle })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Demo Video" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Prerequisites" })).toBeInTheDocument();
  });

  it("redirects unknown routes to the home page", () => {
    render(
      <MemoryRouter initialEntries={["/non-existent"]}>
        <AppContent />
      </MemoryRouter>,
    );

    expect(screen.getByText(chatbotTitle)).toBeInTheDocument();
  });
});
