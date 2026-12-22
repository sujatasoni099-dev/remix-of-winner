import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, ChevronDown, CornerDownRight, SendHorizontal, MessageCircle, X } from "lucide-react";

import {
  answerQuestion,
  assistantGreeting,
  starterQuestions,
  type AssistantAction,
} from "@/lib/assistantKnowledge";

type Message = {
  id: number;
  from: "user" | "assistant";
  text: string;
  actions: AssistantAction[];
};

type Mode = "launcher" | "open" | "hidden";

export function AssistantWidget() {
  const [mode, setMode] = useState<Mode>("launcher");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: "assistant", text: assistantGreeting.text, actions: assistantGreeting.actions },
  ]);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const open = mode === "open";

  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    // Start each answer at the visitor's question so long replies read from the top.
    const questions = log.querySelectorAll<HTMLElement>('[data-from="user"]');
    const lastQuestion = questions[questions.length - 1];
    log.scrollTop = lastQuestion ? lastQuestion.offsetTop - log.offsetTop - 12 : 0;
  }, [messages, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true });
  }, [open]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (trimmed === "") return;
    const reply = answerQuestion(trimmed);
    setMessages((current) => [
      ...current,
      { id: current.length, from: "user", text: trimmed, actions: [] },
      { id: current.length + 1, from: "assistant", text: reply.text, actions: reply.actions },
    ]);
    setDraft("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    ask(draft);
  };

  const goTo = (href: string) => {
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    // On phones the chat covers the page, so step aside to show the section.
    if (window.matchMedia("(max-width: 639px)").matches) setMode("launcher");
    target.scrollIntoView({ block: "start" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 max-sm:bottom-4 max-sm:right-4">
      <section
        id="interactup-ai-panel"
        aria-label="InteractUp AI assistant"
        data-open={open}
        inert={!open}
        className="assistant-panel color-panel flex flex-col border"
        data-panel="midnight"
      >
        <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="assistant-spark flex size-8 shrink-0 items-center justify-center rounded-full">
              <MessageCircle className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="truncate font-headline text-lg font-medium leading-tight">InteractUp AI</h2>
              <p className="truncate font-mono text-[10px] uppercase text-muted-foreground">Answers from this page · no sign-in</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMode("launcher")}
            aria-label="Minimize InteractUp AI"
            className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring"
          >
            <ChevronDown className="size-4" aria-hidden="true" />
          </button>
        </header>

        <div ref={logRef} role="log" aria-live="polite" className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
          {messages.map((message) => (
            <div
              key={message.id}
              data-from={message.from}
              className={message.from === "user" ? "assistant-bubble-user ml-8 self-end" : "assistant-bubble mr-4 self-start"}
            >
              <p className="whitespace-pre-line text-sm leading-6">{message.text}</p>
              {message.actions.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {message.actions.map((action) =>
                    action.href.startsWith("#") ? (
                      <button key={action.label} type="button" onClick={() => goTo(action.href)} className="assistant-action">
                        <CornerDownRight className="size-3.5 shrink-0" aria-hidden="true" />
                        {action.label}
                      </button>
                    ) : (
                      <a key={action.label} href={action.href} target="_blank" rel="noreferrer" className="assistant-action">
                        {action.label}
                        <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ),
                  )}
                </div>
              ) : null}
            </div>
          ))}

          {messages.length === 1 ? (
            <div className="flex flex-col gap-2 pt-1">
              <p className="font-mono text-[10px] uppercase text-muted-foreground">Quick start</p>
              {starterQuestions.map((question) => (
                <button key={question} type="button" onClick={() => ask(question)} className="assistant-chip">
                  {question}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-border p-3">
          <label htmlFor="interactup-ai-input" className="sr-only">
            Ask InteractUp AI
          </label>
          <input
            id="interactup-ai-input"
            ref={inputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask about streaks, circles, colleges…"
            autoComplete="off"
            className="h-10 min-w-0 flex-1 border border-input bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
          />
          <button
            type="submit"
            aria-label="Send question"
            disabled={draft.trim() === ""}
            className="assistant-send flex size-10 shrink-0 items-center justify-center transition-opacity disabled:opacity-50"
          >
            <SendHorizontal className="size-4" aria-hidden="true" />
          </button>
        </form>
      </section>

      {mode === "hidden" ? (
        <button
          type="button"
          onClick={() => setMode("launcher")}
          aria-label="Show InteractUp AI"
          className="assistant-tab fixed bottom-0 right-0 flex h-7 w-9 items-center justify-center"
        >
          <MessageCircle className="size-3.5" aria-hidden="true" />
        </button>
      ) : null}

      {mode === "launcher" ? (
        <div className="assistant-launcher flex items-center rounded-full border">
          <button
            type="button"
            onClick={() => setMode("open")}
            aria-expanded={false}
            aria-controls="interactup-ai-panel"
            className="flex items-center gap-2 rounded-l-full py-3 pl-4 pr-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-ring"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            InteractUp AI
          </button>
          <button
            type="button"
            onClick={() => setMode("hidden")}
            aria-label="Hide InteractUp AI"
            className="mr-1.5 flex size-7 items-center justify-center rounded-full transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
