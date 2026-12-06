import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App, { AppContent } from "../App";
import { chatbotPost } from "../posts/chatbot";

describe("App", () => {
  it("renders the blog home page with the chatbot post card", () => {
    render(<App />);

    expect(screen.getByText(chatbotPost.title)).toBeInTheDocument();
    expect(screen.getByText("Read more →")).toBeInTheDocument();
  });

  it("navigates to the post detail view when clicking the blog card", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppContent />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByText(chatbotPost.title));

    expect(screen.getByText("Demo Video")).toBeInTheDocument();
    expect(screen.getByText("Prerequisites")).toBeInTheDocument();
  });

  it("redirects unknown routes to the home page", () => {
    render(
      <MemoryRouter initialEntries={["/non-existent"]}>
        <AppContent />
      </MemoryRouter>,
    );

    expect(screen.getByText(chatbotPost.title)).toBeInTheDocument();
  });
});
