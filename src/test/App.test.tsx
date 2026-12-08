import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App, { AppContent } from "../App";
import { importedPapers } from "../generated/papers";
import { chatbotPost } from "../posts/chatbot";

const chatbotTitle = chatbotPost.variants.en?.title ?? "";
const firstPaper = importedPapers[0];
const firstPaperTitle = firstPaper?.variants[firstPaper.defaultLang]?.title ?? "";

describe("App", () => {
  it("renders the journal home page with papers, engineering posts, and left publications index", () => {
    render(<App />);

    const feed = screen.getByRole("region", { name: "Publications" });
    expect(within(feed).getByText(chatbotTitle)).toBeInTheDocument();
    if (firstPaperTitle) {
      expect(within(feed).getByText(firstPaperTitle)).toBeInTheDocument();
    }
    expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Papers" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Engineering" })).toBeInTheDocument();

    const indexAside = screen.getByLabelText("Publications index");
    expect(indexAside).toBeInTheDocument();
    expect(indexAside).toHaveTextContent("Publications");
    expect(indexAside).toHaveTextContent("Papers");
    expect(indexAside).toHaveTextContent("Engineering");
    if (firstPaper) {
      expect(indexAside.querySelector(`a[href="/papers/${firstPaper.slug}"]`)).toBeInTheDocument();
    }
    expect(indexAside.querySelector(`a[href="/posts/${chatbotPost.slug}"]`)).toBeInTheDocument();

    const indexButton = screen.getByRole("button", { name: "Index" });
    expect(indexButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(indexButton);
    expect(indexButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByLabelText("Mobile publications index")).toBeInTheDocument();
  });

  it("filters publications by Papers and Engineering categories", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppContent />
      </MemoryRouter>,
    );

    const feed = screen.getByRole("region", { name: "Publications" });

    fireEvent.click(screen.getByRole("button", { name: "Papers" }));
    expect(within(feed).queryByText(chatbotTitle)).not.toBeInTheDocument();
    if (firstPaperTitle) {
      expect(within(feed).getByText(firstPaperTitle)).toBeInTheDocument();
    }

    fireEvent.click(screen.getByRole("button", { name: "Engineering" }));
    expect(within(feed).getByText(chatbotTitle)).toBeInTheDocument();
    if (firstPaperTitle) {
      expect(within(feed).queryByText(firstPaperTitle)).not.toBeInTheDocument();
    }

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(within(feed).getByText(chatbotTitle)).toBeInTheDocument();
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

    const feed = screen.getByRole("region", { name: "Publications" });
    expect(within(feed).getByText(chatbotTitle)).toBeInTheDocument();
  });
});
