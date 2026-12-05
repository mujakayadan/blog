import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SharedChat } from "../components/SharedChat";
import { PortfolioChatApiError } from "../services/portfolioChatApi";

const sendPortfolioChatMessageMock = vi.fn();

vi.mock("../services/portfolioChatApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../services/portfolioChatApi")>();
  return {
    ...actual,
    sendPortfolioChatMessage: (...args: unknown[]) => sendPortfolioChatMessageMock(...args),
  };
});

describe("SharedChat", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("opens chat window and sends a message", async () => {
    sendPortfolioChatMessageMock.mockResolvedValue({
      response: "Hello from YARBA!",
      conversation_id: "conv-1",
    });

    render(<SharedChat />);

    fireEvent.click(screen.getByRole("button", { name: "Open chat" }));
    expect(screen.getByRole("dialog", { name: "Chat with Virtual Muja" })).toBeInTheDocument();

    const textarea = screen.getByPlaceholderText("Type your message...");
    fireEvent.change(textarea, { target: { value: "Tell me about your projects" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(screen.getByText("Tell me about your projects")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("Hello from YARBA!")).toBeInTheDocument();
    });

    expect(sendPortfolioChatMessageMock).toHaveBeenCalledWith({
      message: "Tell me about your projects",
      conversation_id: null,
      history: [],
    });
  });

  it("shows API error message when request fails", async () => {
    sendPortfolioChatMessageMock.mockRejectedValue(
      new PortfolioChatApiError("Service unavailable", 503),
    );

    render(<SharedChat />);

    fireEvent.click(screen.getByRole("button", { name: "Open chat" }));
    fireEvent.change(screen.getByPlaceholderText("Type your message..."), {
      target: { value: "Hi" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    await waitFor(() => {
      expect(screen.getByText("Service unavailable")).toBeInTheDocument();
    });
  });
});
