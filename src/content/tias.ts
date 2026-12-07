/**
 * Tias, the grumpy kitten who lives at the bottom of the profile sidebar.
 * Everything she says lives here; she picks one line at random from the matching list.
 * Keep lines short (they share one or two lines with the hunger meter) and lowercase:
 * she can't be bothered with capitals unless she's yelling.
 */
export const tias = {
  name: "Tias",
  /** Shown as the panel title, like a path in the editor. */
  path: "~/tias",

  lines: {
    /** First thing on screen (also the server-rendered line). */
    initial: "zzz…",
    sleeping: ["zzz…", "…five more minutes", "(dreaming about fish)", "zzz… mrrp… zzz…"],
    dozeOff: ["*curls up*", "boring. nap time.", "wake me when there's food."],
    /** Poked while asleep. */
    woken: ["WHO WOKE ME.", "hssss.", "i was SLEEPING.", "you'll regret that."],
    /** Poked while asleep, between midnight and 6am Kendari time. `{time}` = local time. */
    wokenAtNight: ["it's {time} in kendari. GO TO BED.", "{time}?? are you serious."],
    yawn: ["*yaaawn*", "*stretches*", "mrrh."],
    idle: [
      "what.",
      "hmph.",
      "i'm not cute. go away.",
      "stop reading avied's cv.",
      "avied is mine. hands off.",
      "i let avied live here.",
    ],
    /** Poked while awake. */
    poked: ["don't.", "touch me again. i dare you.", "excuse me??", "rude.", "-_-"],
    /** Poked three times in a row. */
    fedUp: ["THAT'S IT.", "you're blocked.", "i'm telling avied."],
    stillAngry: ["DO NOT.", "back. off.", "i will bite."],
    calmDown: ["…fine. whatever.", "i'm still mad.", "hmph."],
    curiousPointer: ["is that… a mouse?", "what's that?", "…?"],
    curiousScroll: ["where are we going?", "what's down there?", "wait for me."],
    hungry: ["feed me.", "the bowl. is. EMPTY.", "meow (it's a threat)", "i'm wasting away here."],
    pokedWhileHungry: ["food. not pokes.", "do i look like i want pokes?"],
    sulk: ["fine. i'll starve. *sulks*", "…too weak. napping."],
    eating: ["nom nom nom", "*crunch crunch*", "…acceptable."],
    eatingPoked: ["i'm EATING.", "mine. MINE."],
    bribed: ["bribery. …accepted.", "this changes nothing. *nom*"],
    full: ["i'm full. take it back.", "already ate. rude.", "do i look hungry to you?"],
    /** Fed while asleep with a full belly: she doesn't bother waking up. */
    fullAsleep: ["(sniffs. goes back to sleep)", "zzz… (not hungry)"],
    foodComa: ["*food coma*", "so… full… zzz"],
    petted: ["prrr… don't tell anyone.", "…okay. just a little.", "this changes nothing. prrr", "…left a bit."],
    petRefused: ["no.", "did i say you could touch me?", "hands. off."],
    pettedAsleep: ["(purrs in her sleep)", "prr… zzz…"],
    pettedHungry: ["pets don't fill bowls."],

    /* Reactions to what the visitor does around the site (not announced to screen readers). */
    typingStart: ["what are you typing?", "ooh. a message.", "let me see."],
    /** Typing woke her up. */
    typingWokeHer: ["*clack clack* …some of us are sleeping.", "keyboard. loud. ugh."],
    typing: ["typo. probably.", "tell avied i said hi.", "add \"buy tias food\".", "…i'm reading over your shoulder."],
    typingLong: ["that's an essay.", "wow. keep going, i guess."],
    /** The message mentions her. */
    typingName: ["you wrote my name. obviously.", "tias. excellent choice of topic."],
    typingDone: ["…that's it?", "go on then. send it."],
    sending: ["sending… (i'm supervising)"],
    sent: ["sent. avied better reply fast.", "delivered. you're welcome."],
    sendFailed: ["it broke. not my fault.", "didn't send. blame the human."],
    cv: ["hiring avied? good. more food money.", "take the cv. leave the treats."],
    external: ["leaving? …fine. didn't care anyway.", "you'll be back."],
    mail: ["emailing avied? mention me."],
    copy: ["did you just copy that?", "ctrl+c. i saw that."],
    copyEmail: ["got the email? tell avied i'm hungry."],
    /** Hovering a link with her name in it (the avied-tias.love email). */
    nameSpotted: ["that's my name in there. obviously.", "avied-tias.love. you're welcome."],
    /** Back on the tab after a while away. */
    back: ["oh. you're back.", "where were you?", "hmph. took your time."],
  },

  /** Said when the visitor opens a file (key = the file's href, see `files` in site.ts). */
  files: {
    "/": ["home. finally.", "back to the main file."],
    "/things-shipped": ["avied built all that? …not bad.", "none of these are cat apps. disappointing."],
    "/my-lectures": ["nothing here yet. like my bowl.", "lectures? wake me when it's done."],
    "/my-publications": ["papers. so many words.", "did avied cite me? no? rude."],
    other: ["new file? ugh.", "where are we now?"],
  } as Record<string, string[]>,

  /** Said once per visit, the first time a homepage section scrolls into view (key = section id). */
  sections: {
    work: ["the projects. none of them about cats."],
    about: ["i'm the best part of avied. not mentioned. typical."],
    experience: ["lots of jobs. no cat-sitting. noted."],
    education: ["i'm self-taught."],
    teaching: ["avied teaches. i judge."],
    stack: ["my stack: nap, eat, nap."],
    feedback: ["no review from me. yet."],
    contact: ["gonna message avied? be nice."],
  } as Record<string, string[]>,

  actions: {
    pet: "pet",
    feed: "feed",
    /** Screen-reader label for the kitten herself. `{mood}` = current mood. */
    poke: "Tias the kitten, {mood}. Poke her.",
    open: "Check on Tias the kitten ({mood})",
    close: "Close",
  },

  /** Mood names, as shown next to the status dot. */
  moods: {
    sleeping: "sleeping",
    waking: "waking up",
    idle: "grumpy",
    curious: "curious",
    annoyed: "annoyed",
    angry: "angry",
    hungry: "hungry",
    eating: "eating",
    happy: "purring",
    watching: "watching",
  },
};

export type TiasLineKey = keyof typeof tias.lines;
export type Mood = keyof typeof tias.moods;
