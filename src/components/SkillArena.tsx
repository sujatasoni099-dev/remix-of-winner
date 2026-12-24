import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Download,
  Mic2,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionHeading } from "@/components/SectionHeading";
import { VideoEmbed } from "@/components/VideoEmbed";
import { videos } from "@/data/videos";
import {
  milestoneOptions,
  officialWhatsAppUrl,
  progressionStages,
  speechTopics,
  type TopicCategory,
} from "@/data/interactUpData";
import { simulateStreakResult, type StreakState } from "@/lib/interactUpRules";
import { makeWhatsAppMessageUrl } from "@/lib/whatsapp";

type RecognitionResultLike = ArrayLike<{ transcript: string }>;
type RecognitionEventLike = { results: ArrayLike<RecognitionResultLike> };
type RecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: RecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type RecognitionConstructor = new () => RecognitionLike;
type SpeechWindow = Window & {
  SpeechRecognition?: RecognitionConstructor;
  webkitSpeechRecognition?: RecognitionConstructor;
};

const demoTranscript =
  "Good leadership starts by listening. In a campus community, artificial intelligence can help us understand patterns, but empathy still comes from people. We should use technology to widen access, not replace human judgment. Students need space to question decisions, share lived experience, and take responsibility for the future. If we combine clear evidence with care for one another, our institutions can move faster without losing trust. Progress is strongest when every voice has a chance to shape it.";

const topicLabels: Record<TopicCategory, string> = {
  leadership: "Leadership Core",
  campus: "Campus Reform",
  pitch: "Angel Pitch",
};

function escapeXml(value: string): string {
  return value.replace(/[<>&'\"]/g, (character) => {
    const entities: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '"': "&quot;",
    };
    return entities[character] ?? character;
  });
}

function formatTime(seconds: number): string {
  return `00:${seconds.toString().padStart(2, "0")}`;
}

export function SkillArena() {
  const [compact, setCompact] = useState(false);
  const [activeTab, setActiveTab] = useState("speaker");

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)");
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!compact) return;
    let frame = 0;
    const targets = [
      { id: "speaker-booth", tab: "speaker" },
      { id: "streak-arena", tab: "streak" },
    ].flatMap(({ id, tab }) => {
      const element = document.getElementById(id);
      if (!element) return [];
      const original = element.scrollIntoView;
      const reveal = (options?: boolean | ScrollIntoViewOptions) => {
        setActiveTab(tab);
        window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(() => {
          original.call(element, options ?? { behavior: "smooth", block: "start" });
        });
      };
      // Existing assistant actions call the target directly rather than changing the hash.
      element.scrollIntoView = reveal;
      return [{ id, element, original, reveal }];
    });
    const revealHash = () => {
      targets.find(({ id }) => `#${id}` === window.location.hash)?.reveal();
    };
    const onAnchor = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
      targets.find(({ id }) => `#${id}` === url.hash)?.reveal();
    };
    revealHash();
    document.addEventListener("click", onAnchor, true);
    window.addEventListener("hashchange", revealHash);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("click", onAnchor, true);
      window.removeEventListener("hashchange", revealHash);
      targets.forEach(({ element, original }) => { element.scrollIntoView = original; });
    };
  }, [compact]);

  const [topicCategory, setTopicCategory] = useState<TopicCategory>("leadership");
  const [topicIndex, setTopicIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isDemo, setIsDemo] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [transcript, setTranscript] = useState("");
  const [micMessage, setMicMessage] = useState("Microphone ready");
  const [streak, setStreak] = useState<StreakState>({ days: 14, pods: 41, paused: false });
  const [certificateReady, setCertificateReady] = useState(false);
  const [certificateName, setCertificateName] = useState("");
  const [certificateReference, setCertificateReference] = useState("");
  const [milestone, setMilestone] = useState<(typeof milestoneOptions)[number]["value"]>(milestoneOptions[0].value);
  const [highlight, setHighlight] = useState(
    "Spoke for 30 uninterrupted seconds on AI governance with zero filler words.",
  );
  const [copyMessage, setCopyMessage] = useState("");
  const recognitionRef = useRef<RecognitionLike | null>(null);

  const stopRecognition = () => {
    const recognition = recognitionRef.current;
    if (!recognition) return;
    try {
      recognition.stop();
    } catch {
      setMicMessage("Microphone stopped");
    }
    recognitionRef.current = null;
  };

  const completeTake = () => {
    stopRecognition();
    setIsRecording(false);
    setIsComplete(true);
    setMicMessage(isDemo ? "Sample take complete" : "Take complete");
  };

  useEffect(() => {
    if (!isRecording) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((remaining) => {
        if (remaining <= 1) {
          window.clearInterval(timer);
          completeTake();
          return 0;
        }
        return remaining - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRecording, isDemo]);

  const startTake = (demo = false) => {
    stopRecognition();
    setIsComplete(demo);
    setTranscript("");
    setIsDemo(demo);
    setSecondsLeft(demo ? 0 : 30);
    setIsRecording(!demo);
    setMicMessage(demo ? "Sample take complete" : "Requesting microphone access…");

    if (demo) {
      setTranscript(demoTranscript);
      return;
    }

    const speechWindow = window as SpeechWindow;
    const Recognition = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
    if (!Recognition) {
      setIsDemo(true);
      setTranscript(demoTranscript);
      setMicMessage("Speech recognition unavailable — sample mode is active");
      return;
    }

    const recognition = new Recognition();
    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      const words = Array.from(event.results)
        .map((result) => result[0]?.transcript ?? "")
        .filter(Boolean)
        .join(" ");
      setTranscript(words);
    };
    recognition.onerror = () => {
      setIsDemo(true);
      setTranscript((current) => current || demoTranscript);
      setMicMessage("Microphone unavailable — sample mode is active");
    };
    recognitionRef.current = recognition;
    try {
      recognition.start();
      setMicMessage("Listening to your microphone");
    } catch {
      setIsDemo(true);
      setTranscript(demoTranscript);
      setMicMessage("Microphone unavailable — sample mode is active");
    }
  };

  const resetTake = () => {
    stopRecognition();
    setIsRecording(false);
    setIsComplete(false);
    setIsDemo(false);
    setSecondsLeft(30);
    setTranscript("");
    setMicMessage("Microphone ready");
  };

  const scores = useMemo(() => {
    const words = transcript.trim().split(/\s+/).filter(Boolean);
    const elapsed = isDemo ? 30 : Math.max(1, 30 - secondsLeft);
    const fillerWords = transcript.match(/\b(um|uh|like)\b/gi)?.length ?? 0;
    const wordsPerMinute = Math.round((words.length * 60) / elapsed);
    const fluency = Math.max(52, Math.min(99, 96 - fillerWords * 7));
    const cohesion = words.length ? Math.min(98, 70 + Math.round(words.length / 2)) : 0;
    return { wordsPerMinute, fillerWords, fluency, cohesion };
  }, [isDemo, secondsLeft, transcript]);

  const activeTopicList = speechTopics[topicCategory];
  const activeTopic = activeTopicList[topicIndex % activeTopicList.length] ?? activeTopicList[0];
  const completedPods = Math.min(streak.pods, 50);
  const sovereignProgress = Math.min(100, Math.round((completedPods / 50) * 100));
  const currentMilestone = milestoneOptions.find((option) => option.value === milestone)?.value ?? "Oratory Achievement";
  const postText = `Delighted to share that I just hit the ${currentMilestone} milestone on @InteractUp!\n\n${highlight}\n\nFree, peer-led practice and learning. Next stop: National Oratory Grand Prix 2026. #InteractUp #PublicSpeaking #Leadership${certificateReference ? `\n\nPractice certificate reference: ${certificateReference}` : ""}`;

  const chooseTopic = (category: TopicCategory) => {
    setTopicCategory(category);
    setTopicIndex((current) => shuffledIndex(current, speechTopics[category].length));
  };

  const simulateWin = () => {
    setStreak((current) => simulateStreakResult(current, "win"));
    setCertificateReady(true);
    const reference = typeof globalThis.crypto?.randomUUID === "function"
      ? globalThis.crypto.randomUUID().slice(0, 12).toUpperCase()
      : Date.now().toString(36).toUpperCase();
    setCertificateReference(`IU-${reference}`);
    setMilestone("Rhetoric Architect");
  };

  const resetSimulator = () => {
    setStreak({ days: 14, pods: 41, paused: false });
    setCertificateReady(false);
    setCertificateReference("");
  };

  const downloadCertificate = () => {
    const rootStyles = getComputedStyle(document.documentElement);
    const background = rootStyles.getPropertyValue("--background").trim();
    const foreground = rootStyles.getPropertyValue("--foreground").trim();
    const moss = rootStyles.getPropertyValue("--moss-deep").trim();
    const safeName = escapeXml(certificateName.trim() || "InteractUp Fellow");
    const safeReference = escapeXml(certificateReference || "IU-PRACTICE");
    const certificate = `<?xml version="1.0" encoding="UTF-8"?>
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="1200" height="800" fill="${background}"/>
        <rect x="34" y="34" width="1132" height="732" rx="8" fill="none" stroke="${moss}" stroke-width="3"/>
        <text x="600" y="180" text-anchor="middle" fill="${moss}" font-family="Georgia,serif" font-size="28">INTERACTUP · ORATORY LAB</text>
        <text x="600" y="295" text-anchor="middle" fill="${foreground}" font-family="Georgia,serif" font-size="54">Practice Milestone</text>
        <text x="600" y="400" text-anchor="middle" fill="${foreground}" font-family="Arial,sans-serif" font-size="24">Awarded to</text>
        <text x="600" y="475" text-anchor="middle" fill="${moss}" font-family="Georgia,serif" font-size="48">${safeName}</text>
        <text x="600" y="550" text-anchor="middle" fill="${foreground}" font-family="Arial,sans-serif" font-size="22">for completing a 30-second speaking challenge</text>
        <text x="600" y="690" text-anchor="middle" fill="${moss}" font-family="monospace" font-size="18">${safeReference} · Practice preview, not an official credential</text>
      </svg>`;
    const blob = new Blob([certificate], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const downloadLink = document.createElement("a");
    downloadLink.href = url;
    downloadLink.download = "interactup-practice-certificate.svg";
    downloadLink.click();
    URL.revokeObjectURL(url);
  };

  const copyPost = async () => {
    try {
      await navigator.clipboard.writeText(postText);
      setCopyMessage("Copied to clipboard");
    } catch {
      setCopyMessage("Clipboard access was blocked by your browser");
    }
  };

  const postMilestone = (value: string) => {
    const selected = milestoneOptions.find((option) => option.value === value);
    if (selected) setMilestone(selected.value);
  };

  const handleStreakAction = (result: "win" | "loss") => {
    if (result === "win") {
      simulateWin();
      setHighlight("I kept showing up, practiced with my peers, and moved one step closer to Sovereign Fellow.");
      return;
    }
    setStreak((current) => simulateStreakResult(current, "loss"));
  };

  const displayedScores = isComplete
    ? scores
    : { wordsPerMinute: 135, fillerWords: 1, fluency: 94, cohesion: 98 };

  const heading = (
    <SectionHeading
          eyebrow="Speaking practice"
          title="30-Second Speaker Booth"
          description="Shuffle an impromptu premise, face the clock, and review fluency, pace, filler words, and premise cohesion."
        />
  );

  const booth = (
    <div id="speaker-booth" className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="paper-cutout color-panel relative flex flex-col gap-6 p-5 sm:p-7 lg:col-span-7" data-panel="midnight">
            <span aria-hidden="true" className="tape-strip left-5 top-0 -translate-y-1/2 -rotate-2" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs font-semibold uppercase text-muted-foreground">Randomized impromptu premise</p>
              <div className="flex flex-wrap gap-1" role="group" aria-label="Choose a speaker prompt category">
                {(Object.keys(topicLabels) as TopicCategory[]).map((category) => (
                  <Button
                    key={category}
                    variant={topicCategory === category ? "default" : "ghost"}
                    size="sm"
                    aria-pressed={topicCategory === category}
                    onClick={() => chooseTopic(category)}
                  >
                    {topicLabels[category]}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex min-h-28 items-start justify-between gap-4 rounded-md border border-border bg-bg-soft p-4 sm:p-5">
              <p className="font-headline text-lg italic leading-7 text-foreground sm:text-xl">“{activeTopic}”</p>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0"
                title="Shuffle this category's prompt"
                aria-label="Shuffle prompt"
                onClick={() => setTopicIndex((current) => shuffledIndex(current, activeTopicList.length))}
              >
                <Sparkles aria-hidden="true" />
              </Button>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                <span>Voice resonance stream</span>
                <span className="flex items-center gap-2 text-moss-deep" aria-live="polite">
                  <span className={`size-2 rounded-full ${isRecording ? "animate-pulse bg-primary" : "bg-moss-sage"}`} />
                  {micMessage}
                </span>
              </div>
              <div className={`waveform flex h-20 items-center justify-around gap-1 overflow-hidden rounded-md bg-pine-dark px-4 ${isRecording ? "is-recording" : ""}`} aria-label="Microphone activity waveform" role="img">
                {Array.from({ length: 22 }, (_, index) => <span key={index} className="waveform-bar" />)}
              </div>
              {transcript ? (
                <p className="max-h-24 overflow-y-auto rounded-md border border-border bg-card px-3 py-2 text-xs leading-5 text-muted-foreground" aria-live="polite">
                  {transcript}
                </p>
              ) : null}
              {isDemo ? <p className="text-xs text-muted-foreground">Sample speech is shown because live microphone transcription is unavailable.</p> : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-3xl font-semibold tabular-nums text-foreground" aria-live="polite">{formatTime(secondsLeft)}</span>
                <span className="rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[10px] text-muted-foreground">30-second window</span>
              </div>
              <div className="flex w-full flex-wrap gap-2 sm:w-auto">
                {isRecording ? (
                  <Button className="flex-1 sm:flex-none" onClick={completeTake}>Finish take</Button>
                ) : (
                  <Button className="flex-1 sm:flex-none" onClick={() => startTake(false)}><Mic2 aria-hidden="true" /> Start 30s challenge</Button>
                )}
                <Button variant="outline" className="flex-1 sm:flex-none" onClick={() => startTake(true)} title="Load a sample take without microphone access">Use sample take</Button>
                <Button variant="outline" size="icon" onClick={resetTake} title="Reset speaker booth" aria-label="Reset speaker booth"><RotateCcw aria-hidden="true" /></Button>
              </div>
            </div>
            {isComplete ? <p className="text-sm font-medium text-primary" role="status">Your take is ready for review.</p> : null}
          </div>

          <div className="paper-cutout color-panel relative flex flex-col gap-6 p-5 sm:p-7 lg:col-span-5" data-panel="forest">
            <span aria-hidden="true" className="tape-strip right-5 top-0 -translate-y-1/2 rotate-2" />
            <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase text-moss-deep">{isComplete ? "Your take" : "Sample diagnostic"}</p>
                <h3 className="mt-1 font-headline text-2xl font-semibold text-foreground">Diagnostic scorecard</h3>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-moss-border bg-moss-tint px-2.5 py-1 font-mono text-[10px] font-semibold text-moss-deep"><ShieldCheck aria-hidden="true" className="size-3.5" />{isComplete && displayedScores.fluency < 75 ? "Keep practicing" : "Grade A"}</span>
            </div>
            <div className="flex flex-col gap-5">
              <ScoreMetric label="Fluency velocity" value={`${displayedScores.fluency}%`} progress={displayedScores.fluency} note="Fewer counted filler words raise this score." />
              <ScoreMetric label="Pace cadence" value={`${displayedScores.wordsPerMinute} WPM`} progress={Math.min(100, Math.round((displayedScores.wordsPerMinute / 150) * 100))} note="Reference range: 130–150 words per minute." />
              <ScoreMetric label="Filler words" value={`${displayedScores.fillerWords} detected`} progress={Math.max(0, 100 - displayedScores.fillerWords * 12)} note="Counts “um”, “uh”, and “like” in the transcript." />
              <ScoreMetric label="Premise cohesion" value={`${displayedScores.cohesion}%`} progress={displayedScores.cohesion} note="A lightweight estimate based on transcript length." />
            </div>
            <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
              <Button asChild>
                <a href={makeWhatsAppMessageUrl(`My InteractUp speaker booth diagnostic: ${displayedScores.wordsPerMinute} WPM, ${displayedScores.fillerWords} filler words. Prompt: ${activeTopic}`)} target="_blank" rel="noreferrer"><Send aria-hidden="true" /> Share diagnostic on WhatsApp</a>
              </Button>
              <p className="text-[11px] leading-5 text-muted-foreground">Speech is processed by your browser's recognition service; no recording is saved by this page.</p>
            </div>
          </div>
        </div>
  );

  const streakHeading = (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Keep your progress"
              title="Streak Rewards"
              description="Exam Pause Protection keeps progress intact. A loss pauses the ladder instead of sending your standing back to zero."
            />
            <div className="color-panel flex items-center gap-3 rounded-md border border-moss-border bg-moss-tint p-3 text-sm text-foreground lg:max-w-sm" data-panel="forest">
              <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-primary" />
              <span><strong>Exam Pause Protection active.</strong> Missed sessions do not erase your progress.</span>
            </div>
          </div>
  );

  const stages = (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {progressionStages.map((stage, index) => (
              <article key={stage.number} className={`paper-soft color-panel relative flex min-h-40 flex-col justify-between gap-4 p-5 ${stage.status === "Current" ? "border-primary" : ""}`} data-panel={(["forest", "periwinkle", "midnight", "plum"] as const)[index % 4]}>
                <span className="font-mono text-xs font-semibold text-muted-foreground">Stage {stage.number}{stage.status === "Current" ? " · Current" : ""}</span>
                <div>
                  <h3 className="font-headline text-xl font-semibold text-foreground">{stage.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{stage.detail}</p>
                </div>
                <span className="self-start rounded-full bg-secondary px-2.5 py-1 font-mono text-[10px] font-semibold text-secondary-foreground">{stage.status === "Current" ? `${sovereignProgress}% to Sovereign` : stage.status}</span>
              </article>
            ))}
          </div>
  );

  const simulator = (
    <article className="paper-cutout color-panel flex flex-col gap-5 p-5 sm:p-7 lg:col-span-5" data-panel="midnight">
              <div>
                <p className="font-mono text-xs font-semibold uppercase text-moss-deep">Simulation sandbox</p>
                <h3 className="mt-1 font-headline text-2xl font-semibold text-foreground">Streak Simulator</h3>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">Try a win or loss and see your standing update without resetting.</p>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-md bg-bg-soft p-4">
                <div>
                  <span className="font-mono text-[10px] uppercase text-muted-foreground">Verified streak</span>
                  <p className="font-headline text-3xl font-semibold text-foreground">{streak.days} days</p>
                </div>
                <div className="text-right">
                  <span className="font-mono text-[10px] uppercase text-muted-foreground">System state</span>
                  <p className={`mt-1 inline-flex rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold ${streak.paused ? "bg-secondary text-secondary-foreground" : "bg-moss-tint text-moss-deep"}`}>
                    {streak.paused ? "Exam pause active" : "Active sprint"}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
                <span>{completedPods} / 50 pods toward Sovereign Fellow</span>
                <span>{sovereignProgress}%</span>
              </div>
              <progress className="progress-meter" value={completedPods} max={50} aria-label={`${sovereignProgress}% toward Sovereign Fellow`} />
              <div className="flex flex-wrap gap-2">
                <Button className="flex-1" onClick={() => handleStreakAction("win")}>Simulate win (+1)</Button>
                <Button className="flex-1" variant="outline" onClick={() => handleStreakAction("loss")}>Simulate loss (pauses)</Button>
                <Button variant="outline" size="icon" title="Reset simulator" aria-label="Reset simulator" onClick={resetSimulator}><RotateCcw aria-hidden="true" /></Button>
              </div>
            </article>
  );

  const post = (
    <article className="paper-cutout color-panel relative flex flex-col gap-5 p-5 sm:p-7 lg:col-span-7" data-panel="plum">
              <span aria-hidden="true" className="tape-strip right-6 top-0 -translate-y-1/2 rotate-2" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase text-moss-deep">Share your progress</p>
                  <h3 className="mt-1 font-headline text-2xl font-semibold text-foreground">LinkedIn Post Builder</h3>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 font-mono text-[10px] text-secondary-foreground"><Award aria-hidden="true" className="size-3.5" /> Practice milestone</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-xs font-medium text-muted-foreground">
                  Select milestone
                  <Select value={milestone} onValueChange={postMilestone}>
                    <SelectTrigger aria-label="Select a milestone"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {milestoneOptions.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </label>
                <label className="flex flex-col gap-2 text-xs font-medium text-muted-foreground">
                  Your one-sentence win highlight
                  <Input value={highlight} onChange={(event) => setHighlight(event.target.value)} aria-label="Win highlight" />
                </label>
              </div>

              <div className="whitespace-pre-wrap rounded-md border border-border bg-bg-soft p-4 font-mono text-xs leading-6 text-muted-foreground" aria-live="polite">{postText}</div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] text-muted-foreground">A locally generated practice reference is included when you simulate a win.</span>
                <Button onClick={copyPost}><Copy aria-hidden="true" /> Copy post</Button>
              </div>
              {copyMessage ? <p className="text-xs text-primary" role="status">{copyMessage}</p> : null}

              {certificateReady ? (
                <div className="flex flex-col gap-4 border-t border-border pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase text-moss-deep">InteractUp speaker booth</p>
                      <h4 className="font-headline text-xl font-semibold text-foreground">Your practice certificate is ready</h4>
                    </div>
                    <span className="rounded-full bg-secondary px-2.5 py-1 font-mono text-[10px] text-secondary-foreground">{certificateReference}</span>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Input value={certificateName} onChange={(event) => setCertificateName(event.target.value)} placeholder="Name to print on the certificate" aria-label="Certificate name" />
                    <Button className="shrink-0" onClick={downloadCertificate}><Download aria-hidden="true" /> Download SVG</Button>
                  </div>
                  <p className="text-[11px] leading-5 text-muted-foreground">This file is a local practice preview, not an official or independently verified credential.</p>
                </div>
              ) : (
                <p className="flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground"><Check aria-hidden="true" className="size-4 text-primary" /> Simulate a win to unlock a downloadable practice certificate and link it to your post.</p>
              )}
            </article>
  );

  const notes = (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 text-xs text-muted-foreground">
            <span>Sample scorecard values are for preview; real results depend on browser speech recognition.</span>
            <a href={officialWhatsAppUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-primary">Talk to a WhatsApp coach <ArrowUpRight aria-hidden="true" className="size-3.5" /></a>
          </div>
  );

  return (
    <section id="skill-arena" className="bg-bg-soft py-16 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        {heading}
        <VideoEmbed video={videos.groupDiscussions} compact className="w-full max-w-sm" />
        {compact ? (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="min-w-0">
            <TabsList aria-label="Skill Arena activities" className="grid h-auto w-full grid-cols-3 rounded-none">
              <TabsTrigger value="speaker" className="min-h-11 min-w-0 whitespace-normal px-1 text-xs">Speaker Booth</TabsTrigger>
              <TabsTrigger value="streak" className="min-h-11 min-w-0 whitespace-normal px-1 text-xs">Streak Ladder</TabsTrigger>
              <TabsTrigger value="post" className="min-h-11 min-w-0 whitespace-normal px-1 text-xs">Post &amp; Certificate</TabsTrigger>
            </TabsList>
            <TabsContent value="speaker" forceMount className="mt-6 data-[state=inactive]:hidden">{booth}</TabsContent>
            <TabsContent value="streak" forceMount className="mt-6 data-[state=inactive]:hidden">
              <div id="streak-arena" className="flex flex-col gap-8">
                {streakHeading}
                {stages}
                {simulator}
                {notes}
              </div>
            </TabsContent>
            <TabsContent value="post" forceMount className="mt-6 data-[state=inactive]:hidden">{post}</TabsContent>
          </Tabs>
        ) : (
          <>
            {booth}
            <div id="streak-arena" className="flex flex-col gap-8">
              {streakHeading}
              {stages}
              <div className="grid gap-6 lg:grid-cols-12">
                {simulator}
                {post}
              </div>
              {notes}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function ScoreMetric({ label, value, progress, note }: { label: string; value: string; progress: number; note: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="font-medium text-foreground">{label}</span>
        <span className="font-mono font-semibold text-primary">{value}</span>
      </div>
      <progress className="progress-meter" value={progress} max={100} aria-label={`${label}: ${value}`} />
      <p className="text-[11px] text-muted-foreground">{note}</p>
    </div>
  );
}

function shuffledIndex(current: number, length: number): number {
  if (length <= 1) return 0;
  const next = Math.floor(Math.random() * length);
  return next === current ? (next + 1) % length : next;
}