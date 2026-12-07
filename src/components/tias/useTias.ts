"use client";

import { useEffect, useMemo, useReducer } from "react";
import { profile } from "@/content/site";
import { tias, type Mood, type TiasLineKey } from "@/content/tias";

/*
 * Tias's brain: a small state machine. Every action carries its own `now` and `rand`
 * so the reducer stays pure (React may call it twice in development).
 *
 *   sleeping ──poke──▶ angry ──▶ idle          idle ──ignored──▶ sleeping
 *   sleeping ──nap over──▶ waking ──▶ idle     idle ──poke──▶ annoyed (3 pokes: angry)
 *   idle ──time passes──▶ hungry ──feed──▶ eating ──▶ sleeping (food coma)
 *   hungry ──ignored──▶ sleeping (sulking, wakes up hungry again soon)
 *   idle ──cursor near / fast scroll──▶ curious       idle ──pet──▶ happy (or annoyed)
 *   typing in a form ──▶ watching (wakes her if asleep) ──stops typing──▶ idle
 *   around the site (new file, new section, links, copy, contact sent…) ──▶ a quick reaction
 *
 * Site reactions never interrupt her when she's angry or eating, and mostly not when
 * she's asleep: only the keyboard and the contact form's result get through.
 */

const SECOND = 1000;
const HUNGRY_AFTER = 3 * 60 * SECOND; // since her last meal
const FULL_FOR = 60 * SECOND; // refuses food this soon after eating
const FIRST_MEAL_IN = 75 * SECOND; // first visit: how long until she's hungry
const DOZE_AFTER = 35 * SECOND; // awake and ignored → naps
const NAP_FOR = 90 * SECOND; // wakes up on her own after this
const HUNGRY_NAP_FOR = 25 * SECOND; // hard to sleep on an empty stomach
const SULK_AFTER = 60 * SECOND; // hungry and ignored → sulks off to sleep
const POKE_WINDOW = 6 * SECOND; // three pokes inside this = angry
const CURIOUS_COOLDOWN = 30 * SECOND;
const CHATTER_EVERY = 14 * SECOND; // mutters a new line while nothing happens
const REACT_COOLDOWN = 6 * SECOND; // between reactions to the site (copy, sections…)
const WATCH_FOR = 5 * SECOND; // keeps watching this long after the last keystroke
const TYPING_CHATTER = 7 * SECOND; // comments on the typing at most this often
const LONG_MESSAGE = 400; // characters

const STORAGE_KEY = "tias:fedAt";

type State = {
  mood: Mood;
  /** When the current mood started. */
  since: number;
  /** Temporary moods (angry, eating…) end at `until` and turn into `then`. */
  until: number | null;
  then: Mood | null;
  thenLine: TiasLineKey | null;
  line: string;
  /** When `line` was last changed (for idle chatter). */
  saidAt: number;
  /** Her reply to the visitor's last action, for screen readers (chatter isn't announced). */
  reply: string;
  lastTouch: number;
  pokes: number[];
  fedAt: number;
  lastCurious: number;
  /** Last reaction to something happening around the site. */
  lastReaction: number;
  /** One-off reactions already used this visit, e.g. "section:about". */
  seen: string[];
  now: number;
  /** False in the server render and until the client has read her saved state. */
  ready: boolean;
};

type Action =
  | { type: "hydrate"; now: number; fedAt: number | null }
  | { type: "tick"; now: number; rand: number }
  | { type: "poke"; now: number; rand: number }
  | { type: "pet"; now: number; rand: number }
  | { type: "feed"; now: number; rand: number }
  | { type: "notice"; now: number; rand: number; via: "pointer" | "scroll" }
  | { type: "react"; now: number; rand: number; stimulus: Stimulus };

/** Something the visitor did around the site that Tias may have an opinion about. */
export type Stimulus =
  | { kind: "file"; href: string }
  | { kind: "section"; id: string }
  | { kind: "typing"; length: number; mentionsName: boolean }
  | { kind: "contact"; status: "sending" | "sent" | "error" }
  | { kind: "link"; link: "cv" | "external" | "mail" }
  | { kind: "copy"; email: boolean }
  | { kind: "name" }
  | { kind: "back" };

export type TiasActions = {
  poke: () => void;
  pet: () => void;
  feed: () => void;
  notice: (via: "pointer" | "scroll") => void;
  react: (stimulus: Stimulus) => void;
};

const initialState: State = {
  mood: "sleeping",
  since: 0,
  until: null,
  then: null,
  thenLine: null,
  line: tias.lines.initial,
  saidAt: 0,
  reply: "",
  lastTouch: 0,
  pokes: [],
  fedAt: 0,
  lastCurious: -Infinity,
  lastReaction: -Infinity,
  seen: [],
  now: 0,
  ready: false,
};

function pickFrom(list: readonly string[], rand: number) {
  return list[Math.floor(rand * list.length) % list.length];
}

function pick(key: TiasLineKey, rand: number) {
  const list = tias.lines[key];
  return typeof list === "string" ? list : pickFrom(list, rand);
}

const isHungry = (s: State, now: number) => now - s.fedAt > HUNGRY_AFTER;

/** 0 (starving) … 1 (just ate). */
export const bellyLevel = (s: Pick<State, "fedAt" | "now">) =>
  Math.min(1, Math.max(0, 1 - (s.now - s.fedAt) / HUNGRY_AFTER));

/** "02:14" in Kendari, or null outside midnight–6am. */
function nightTime(now: number) {
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: profile.location.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(now);
  return Number(time.slice(0, 2)) < 6 ? time : null;
}

type EnterOptions = { for?: number; then?: Mood; thenLine?: TiasLineKey; reply?: boolean };

function enter(s: State, mood: Mood, now: number, line: string, opts: EnterOptions = {}): State {
  return {
    ...s,
    mood,
    since: now,
    until: opts.for ? now + opts.for : null,
    then: opts.then ?? null,
    thenLine: opts.thenLine ?? null,
    line,
    saidAt: now,
    reply: opts.reply ? line : s.reply,
  };
}

/** Change what she's saying without changing her mood. */
const say = (s: State, now: number, line: string, reply = true): State => ({
  ...s,
  line,
  saidAt: now,
  reply: reply ? line : s.reply,
});

const defaultLine: Partial<Record<Mood, TiasLineKey>> = {
  idle: "idle",
  hungry: "hungry",
  sleeping: "dozeOff",
};

/** A temporary mood ran out: move on to the next one. */
function expire(s: State, now: number, rand: number): State {
  let next = s.then ?? "idle";
  let lineKey = s.thenLine ?? defaultLine[next] ?? "idle";
  // Whatever she was about to do, an empty stomach comes first.
  if (next === "idle" && isHungry(s, now)) {
    next = "hungry";
    lineKey = "hungry";
  }
  return enter(s, next, now, pick(lineKey, rand));
}

/** Her reaction to something happening around the site. Lines here aren't announced. */
function react(s: State, stimulus: Stimulus, now: number, rand: number): State {
  const asleep = s.mood === "sleeping";
  // Angry or eating: nothing else matters. Asleep: only the keyboard gets through.
  const distractible = !asleep && s.mood !== "angry" && s.mood !== "eating";
  const cooled = now - s.lastReaction > REACT_COOLDOWN;
  const fresh = (key: string) => !s.seen.includes(key);
  const reacted = (t: State, key?: string): State => ({
    ...t,
    lastReaction: now,
    seen: key ? [...t.seen, key] : t.seen,
  });
  const brief = (mood: Mood, line: string, key?: string) =>
    reacted(enter(s, mood, now, line, { for: 4 * SECOND }), key);

  switch (stimulus.kind) {
    case "typing": {
      if (asleep) {
        return reacted(enter(s, "waking", now, pick("typingWokeHer", rand), { for: 2.5 * SECOND }));
      }
      if (!distractible || s.mood === "hungry") return s;
      if (s.mood !== "watching") {
        return reacted(
          enter(s, "watching", now, pick("typingStart", rand), { for: WATCH_FOR, thenLine: "typingDone" }),
        );
      }
      // Already watching: keep watching, and comment every now and then.
      const t: State = { ...s, until: now + WATCH_FOR, lastTouch: now };
      if (now - s.saidAt < TYPING_CHATTER) return t;
      if (stimulus.mentionsName && fresh("typingName")) {
        return reacted(say(t, now, pick("typingName", rand), false), "typingName");
      }
      if (stimulus.length > LONG_MESSAGE && fresh("typingLong")) {
        return reacted(say(t, now, pick("typingLong", rand), false), "typingLong");
      }
      return say(t, now, pick("typing", rand), false);
    }

    case "contact":
      // The one thing she always cares about. Mostly so she can take credit.
      if (stimulus.status === "sending") {
        return reacted(enter(s, "watching", now, pick("sending", rand), { for: 15 * SECOND }));
      }
      return stimulus.status === "sent"
        ? reacted(enter(s, "happy", now, pick("sent", rand), { for: 5 * SECOND }))
        : reacted(enter(s, "annoyed", now, pick("sendFailed", rand), { for: 4 * SECOND }));

    case "file": {
      if (!distractible || s.mood === "watching") return s;
      const lines = tias.files[stimulus.href] ?? tias.files.other;
      return brief("curious", pickFrom(lines, rand));
    }

    case "section": {
      const key = `section:${stimulus.id}`;
      const lines = tias.sections[stimulus.id];
      if (!lines || !distractible || s.mood === "watching" || !cooled || !fresh(key)) return s;
      return reacted(say(s, now, pickFrom(lines, rand), false), key);
    }

    case "link": {
      if (!distractible) return s;
      const { link } = stimulus;
      return brief(link === "cv" ? "happy" : link === "external" ? "annoyed" : "curious", pick(link, rand));
    }

    case "copy":
      if (!distractible || !cooled) return s;
      return brief("curious", pick(stimulus.email ? "copyEmail" : "copy", rand));

    case "name":
      if (!distractible || s.mood === "watching" || !fresh("name")) return s;
      return brief("happy", pick("nameSpotted", rand), "name");

    case "back":
      if (!distractible) return s;
      return brief("annoyed", pick("back", rand));
  }
}

function reducer(state: State, action: Action): State {
  const { now } = action;

  if (action.type === "hydrate") {
    return {
      ...state,
      ready: true,
      now,
      since: now,
      saidAt: now,
      lastTouch: now,
      fedAt: action.fedAt ?? now - (HUNGRY_AFTER - FIRST_MEAL_IN),
    };
  }
  if (!state.ready) return state;

  const { rand } = action;
  const s: State = { ...state, now };
  const idleFor = now - Math.max(s.lastTouch, s.since);

  switch (action.type) {
    case "tick": {
      if (s.until !== null && now >= s.until) return expire(s, now, rand);
      const hungry = isHungry(s, now);
      const chatter = now - s.saidAt > CHATTER_EVERY;

      switch (s.mood) {
        case "sleeping":
          if (now - s.since > (hungry ? HUNGRY_NAP_FOR : NAP_FOR)) {
            return enter(s, "waking", now, pick("yawn", rand), { for: 2.5 * SECOND });
          }
          return chatter ? say(s, now, pick("sleeping", rand), false) : s;
        case "idle":
          if (hungry) return enter(s, "hungry", now, pick("hungry", rand));
          if (idleFor > DOZE_AFTER) return enter(s, "sleeping", now, pick("dozeOff", rand));
          return chatter ? say(s, now, pick("idle", rand), false) : s;
        case "hungry":
          if (idleFor > SULK_AFTER) return enter(s, "sleeping", now, pick("sulk", rand));
          return chatter ? say(s, now, pick("hungry", rand), false) : s;
        default:
          return s;
      }
    }

    case "poke": {
      const pokes = [...s.pokes.filter((t) => now - t < POKE_WINDOW), now];
      const t: State = { ...s, pokes, lastTouch: now };
      const fedUp = pokes.length >= 3;
      const angry = (line: string) =>
        enter({ ...t, pokes: [] }, "angry", now, line, {
          for: 4.5 * SECOND,
          thenLine: "calmDown",
          reply: true,
        });

      switch (t.mood) {
        case "sleeping": {
          const time = nightTime(now);
          return angry(time ? pick("wokenAtNight", rand).replace("{time}", time) : pick("woken", rand));
        }
        case "angry":
          return angry(pick("stillAngry", rand));
        case "eating":
          return say(t, now, pick("eatingPoked", rand));
        case "hungry":
          return fedUp ? angry(pick("fedUp", rand)) : say(t, now, pick("pokedWhileHungry", rand));
        default:
          return fedUp
            ? angry(pick("fedUp", rand))
            : enter(t, "annoyed", now, pick("poked", rand), { for: 3.5 * SECOND, reply: true });
      }
    }

    case "pet": {
      const t: State = { ...s, lastTouch: now };
      switch (t.mood) {
        case "sleeping":
          // Purrs without waking up, and sleeps a little longer for it.
          return say({ ...t, since: now }, now, pick("pettedAsleep", rand));
        case "angry":
          return enter(t, "angry", now, pick("stillAngry", rand), {
            for: 4.5 * SECOND,
            thenLine: "calmDown",
            reply: true,
          });
        case "hungry":
          return say(t, now, pick("pettedHungry", rand));
        case "eating":
          return say(t, now, pick("eatingPoked", rand));
        default: {
          // Moody: sometimes she allows it, less so when she's already annoyed.
          const allows = rand < (t.mood === "annoyed" ? 0.3 : t.mood === "happy" ? 0.9 : 0.6);
          // A second, unrelated number from the same `rand` to choose the line.
          const lineRand = (rand * 97) % 1;
          return allows
            ? enter(t, "happy", now, pick("petted", lineRand), { for: 5 * SECOND, reply: true })
            : enter(t, "annoyed", now, pick("petRefused", lineRand), {
                for: 3 * SECOND,
                reply: true,
              });
        }
      }
    }

    case "feed": {
      const t: State = { ...s, lastTouch: now };
      if (t.mood === "eating") return say(t, now, pick("eatingPoked", rand));
      if (now - t.fedAt < FULL_FOR) {
        return t.mood === "sleeping"
          ? say(t, now, pick("fullAsleep", rand))
          : enter(t, "annoyed", now, pick("full", rand), { for: 3.5 * SECOND, reply: true });
      }
      return enter({ ...t, fedAt: now }, "eating", now, pick(t.mood === "angry" ? "bribed" : "eating", rand), {
        for: 4.5 * SECOND,
        then: "sleeping",
        thenLine: "foodComa",
        reply: true,
      });
    }

    case "react": {
      const next = react(s, action.stimulus, now, rand);
      return next === s ? state : next; // ignored: skip the re-render
    }

    case "notice": {
      if (s.mood !== "idle" || now - s.lastCurious < CURIOUS_COOLDOWN) return state;
      return enter(
        { ...s, lastCurious: now },
        "curious",
        now,
        pick(action.via === "pointer" ? "curiousPointer" : "curiousScroll", rand),
        { for: 4 * SECOND },
      );
    }
  }
}

function readFedAt() {
  try {
    const value = Number(window.localStorage.getItem(STORAGE_KEY));
    return value > 0 && value <= Date.now() ? value : null;
  } catch {
    return null;
  }
}

/** Tias's state and the things a visitor can do to her. Lives as long as the layout. */
export function useTias() {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Wake up the state machine on the client (the server render is a sleeping kitten).
  useEffect(() => {
    dispatch({ type: "hydrate", now: Date.now(), fedAt: readFedAt() });
    const id = window.setInterval(
      () => dispatch({ type: "tick", now: Date.now(), rand: Math.random() }),
      SECOND,
    );
    return () => window.clearInterval(id);
  }, []);

  // Remember when she last ate, so she's still hungry (or full) on the next visit.
  useEffect(() => {
    if (!state.ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(state.fedAt));
    } catch {
      // Private mode / storage disabled: she just forgets.
    }
  }, [state.ready, state.fedAt]);

  // `dispatch` never changes, so neither do these (safe to use in effects).
  const actions = useMemo<TiasActions>(
    () => ({
      poke: () => dispatch({ type: "poke", now: Date.now(), rand: Math.random() }),
      pet: () => dispatch({ type: "pet", now: Date.now(), rand: Math.random() }),
      feed: () => dispatch({ type: "feed", now: Date.now(), rand: Math.random() }),
      notice: (via) => dispatch({ type: "notice", now: Date.now(), rand: Math.random(), via }),
      react: (stimulus) => dispatch({ type: "react", now: Date.now(), rand: Math.random(), stimulus }),
    }),
    [],
  );

  return { state, actions };
}

export type TiasState = State;
