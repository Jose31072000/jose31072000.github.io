/* ReelPage prototype. 100% client-side: no network calls, no payments. */
"use strict";

const BRAND_NAME = "ReelPage";

const BOOST_GOAL = 10;
const SCENE_MS = 5200;
const STORAGE_KEY = "reelpage-demo-v2";
const RULE_TEXT = "Only purchased credits can be donated (never free weekly credits). Credits are used exclusively to produce episodes and cannot be redeemed for cash.";
const GENRES = ["Romance", "Thriller", "Sci-Fi", "Mystery", "Fantasy"];
const VOICES = ["Warm", "Low", "Bright", "Hushed", "Steady"];

const PACKS = {
  3: { credits: 3, label: "+3 Episodes · $4.99" },
  8: { credits: 8, label: "+8 Episodes · $9.99" },
};

const PALETTES = {
  heir: { bg0: "#1a0b12", bg1: "#5c243f", accent: "#e7c48a", accent2: "#f3c1c9", light: "#f7e7c1", deep: "#070308" },
  floor: { bg0: "#07110e", bg1: "#1b4638", accent: "#b6ffd2", accent2: "#8fd8ff", light: "#e9fff3", deep: "#020605" },
  orbit: { bg0: "#050814", bg1: "#14306f", accent: "#39e1ff", accent2: "#ff4ad8", light: "#e7fbff", deep: "#02030a" },
  velvet: { bg0: "#14080c", bg1: "#5c1826", accent: "#ff4d5e", accent2: "#f0c36a", light: "#ffe4ea", deep: "#070306" },
  orchard: { bg0: "#101426", bg1: "#334270", accent: "#d5e2ff", accent2: "#9fd8ff", light: "#f4f7ff", deep: "#070814" },
  harbor: { bg0: "#2a160e", bg1: "#d4895a", accent: "#ffd27a", accent2: "#fff6ea", light: "#fff1d6", deep: "#140c08" },
  market: { bg0: "#14160f", bg1: "#5c4a28", accent: "#ffb703", accent2: "#d6ecff", light: "#fff3cc", deep: "#07080a" },
};

const MOTIF_BY_GENRE = { Romance: "ballroom", Thriller: "stair", "Sci-Fi": "orbit", Mystery: "club", Fantasy: "orchard" };
const PALETTE_BY_GENRE = { Romance: "heir", Thriller: "floor", "Sci-Fi": "orbit", Mystery: "velvet", Fantasy: "orchard" };

const SAMPLE_STORY = {
  title: "Glass Orchard",
  genre: "Fantasy",
  synopsis: "A cartographer finds an orchard that grows only on maps.",
  beats: [
    "Lena traces a road that was not on yesterday's map.",
    "The trees are cut from window glass and weather.",
    "A boy inside the fruit asks for his name back.",
    "She folds the map. The orchard follows her home.",
  ],
};

const DEFAULT_CHARACTERS = [
  { id: "adrian", name: "Adrian Vale", role: "Heir", voice: "Low", hue: 350 },
  { id: "elena", name: "Elena Marlowe", role: "Gardener", voice: "Bright", hue: 12 },
  { id: "ivo", name: "Ivo Kessler", role: "Night auditor", voice: "Hushed", hue: 162 },
  { id: "nova", name: "Nova Quill", role: "Courier", voice: "Bright", hue: 192 },
  { id: "lila", name: "Lila Voss", role: "Singer", voice: "Warm", hue: 340 },
  { id: "ruiz", name: "Mateo Ruiz", role: "Detective", voice: "Low", hue: 222 },
];

function sc(kind, variant, a, b) {
  return { kind, variant, duration: SCENE_MS, lines: [{ at: 0, text: a }, { at: 2500, text: b }] };
}

function filmed(variant, a, b) {
  return sc("filmed", variant, a, b);
}

const AUTHORS = {
  nora: { id: "nora", name: "Nora Ellis", handle: "@noraellis", hue: 330, followers: 9020, subscribers: 640, bio: "Writes romance serials with an AI studio and a very patient piano.", viewsRaw: 120400, viewsVerified: 96400, adGross: 128.4 },
  kenji: { id: "kenji", name: "Kenji Sato", handle: "@kenjisato", hue: 200, followers: 7740, subscribers: 410, bio: "Night-shift thrillers and orbital stories, cut with an AI climax.", viewsRaw: 88000, viewsVerified: 70110, adGross: 96.2 },
  mira: { id: "mira", name: "Mira Cole", handle: "@miracole", hue: 24, followers: 6420, subscribers: 318, bio: "Indie romance, shot on a ferry and finished in a kitchen.", viewsRaw: 54020, viewsVerified: 43100, adGross: 61.5 },
  jonah: { id: "jonah", name: "Jonah Park", handle: "@jonahpark", hue: 210, followers: 5104, subscribers: 190, bio: "Urban thrillers filmed after the last train, with a real camera.", viewsRaw: 47200, viewsVerified: 38940, adGross: 54.8 },
  you: { id: "you", name: "Jordan Hale", handle: "@jordanhale", hue: 48, followers: 1284, subscribers: 86, bio: "Your demo creator profile on ReelPage.", viewsRaw: 24110, viewsVerified: 18420, adGross: 42.6 },
};

const SAMPLE_CLIPS = {
  lantern: { id: "lantern", title: "Lantern Test Reel", genre: "Romance", episodeTitle: "The Late Ferry", episodeNumber: 1, duration: 42, blurb: "A 42-second sample of a handheld ferry crossing." },
  alley: { id: "alley", title: "Alley Rehearsal", genre: "Thriller", episodeTitle: "Platform 4", episodeNumber: 1, duration: 71, blurb: "A 71-second sample of a wet platform at night." },
};

const CATALOG = [
  {
    id: "midnight-heir",
    title: "Midnight Heir",
    genre: "Romance",
    motif: "ballroom",
    palette: "heir",
    logline: "A coastal heir comes home for the will and finds the one person who knew him before the money.",
    likeCount: 24891,
    boostStart: 7,
    seedSupporters: [
      { name: "Amina", amount: 3, when: "1h" },
      { name: "Jules", amount: 2, when: "3h" },
      { name: "Noor", amount: 2, when: "5h" },
    ],
    seedComments: [
      { author: "Amina", text: "The umbrella scene is already living in my head rent free.", when: "2h" },
      { author: "Jules", text: "Elena telling him he leaves before the song ends. I folded.", when: "3h" },
      { author: "Noor", text: "If episode 4 is not the gate at dawn I will be unbearable.", when: "5h" },
      { author: "Priya", text: "The pause before he says her name is acting, generated or not.", when: "6h" },
    ],
    episodes: [
      {
        number: 1, title: "The Black Umbrella", format: "hybrid", locked: false,
        scenes: [
          sc("illustrated", 0, "The house keeps its lights on for a man who will not come home.", "I came to return a key. Then I saw her in the rain."),
          sc("illustrated", 1, "Elena. You still cut the white roses too short.", "And you still leave before the song ends, Adrian."),
          sc("climax", 2, "He offers the umbrella. She steps closer than the will allows.", "Stay past midnight, and the house will think you chose me."),
        ],
      },
      {
        number: 2, title: "Salt on the Piano", format: "illustrated", locked: false,
        scenes: [
          sc("illustrated", 1, "The piano still holds the sea in its strings.", "Play it, she says. The lawyer can wait in the hall."),
          sc("illustrated", 0, "His hands remember a summer the money tried to erase.", "One note. Then her name, like a second melody."),
          sc("illustrated", 2, "Salt air lifts the page of an unfinished duet.", "If I sign tonight, I sign the house. Not the song."),
        ],
      },
      {
        number: 3, title: "The Name in the Margin", format: "hybrid", locked: false,
        scenes: [
          sc("illustrated", 2, "The will leaves Elena the greenhouse and nothing else.", "In the margin, pencil: Ask her before you sign."),
          sc("illustrated", 0, "Adrian reads it twice, as if the dead could revise him.", "She finds him at the gate with ink on his thumb."),
          sc("climax", 1, "I am not the heir tonight. I am the man who came back.", "Then stay, she says, and mean it in the morning."),
        ],
      },
      {
        number: 4, title: "Dawn at the Gate", format: "full", locked: true,
        scenes: [
          sc("climax", 0, "Dawn takes the iron gate and turns it gold.", "Stay, he says. Not as the heir. As Adrian."),
          sc("climax", 2, "Elena takes the key and leaves the door open.", "The house dims one light and lets them through."),
        ],
      },
    ],
  },
  {
    id: "last-floor",
    title: "The Last Floor",
    genre: "Thriller",
    motif: "stair",
    palette: "floor",
    logline: "A night auditor learns the hotel's fourteenth floor exists only after midnight.",
    likeCount: 18340,
    boostStart: 4,
    seedSupporters: [
      { name: "Chris P.", amount: 2, when: "2h" },
      { name: "Samira", amount: 1, when: "4h" },
      { name: "Evan", amount: 1, when: "8h" },
    ],
    seedComments: [
      { author: "Samira", text: "I paused on the button panel and counted. Do not count.", when: "1h" },
      { author: "Evan", text: "The bellhop with his mother's voice is unhinged. Respectfully.", when: "4h" },
      { author: "Chris P.", text: "Room 1408 in a hotel with no fourteenth floor. I am unwell.", when: "5h" },
      { author: "Jules", text: "Boosting because I need to see that elevator open.", when: "7h" },
    ],
    episodes: [
      {
        number: 1, title: "After Midnight", format: "hybrid", locked: false,
        scenes: [
          sc("illustrated", 0, "The audit says fourteen floors. The panel says thirteen.", "At 12:01 the missing button warms under my finger."),
          sc("illustrated", 1, "Someone has already pressed it from the inside.", "The doors open on rain, though the city is dry."),
          sc("climax", 2, "A bellhop smiles with my mother's voice.", "Turn around, he says. The shift is not over."),
        ],
      },
      {
        number: 2, title: "Do Not Exit", format: "illustrated", locked: false,
        scenes: [
          sc("illustrated", 1, "The hallway carpet drinks the light and gives none back.", "Every door number is mine if I look too long."),
          sc("illustrated", 2, "I knock. The knock answers from the floor below.", "Do not exit, says the sign, in handwriting I know."),
          sc("illustrated", 0, "The stairwell counts itself out loud.", "I stop counting when the numbers start counting me."),
        ],
      },
      {
        number: 3, title: "Room 1408", format: "hybrid", locked: false,
        scenes: [
          sc("illustrated", 2, "The guest book has my signature dated tomorrow.", "I check the peephole. I am already in the hall."),
          sc("illustrated", 0, "Two of us. One badge. No shadow on the wall.", "He asks which of us clocked in at midnight."),
          sc("climax", 1, "The elevator dings behind both of us.", "Only one reflection steps inside."),
        ],
      },
      {
        number: 4, title: "The Ride Down", format: "full", locked: true,
        scenes: [
          sc("climax", 1, "We ride with a stranger who wears my face kindly.", "Lobby, he whispers. Do not look at the numbers."),
          sc("climax", 0, "The floors blink: 14, 14, 14, then lobby.", "When the doors open, the night auditor is me."),
        ],
      },
    ],
  },
  {
    id: "neon-orbit",
    title: "Neon Orbit",
    genre: "Sci-Fi",
    motif: "orbit",
    palette: "orbit",
    logline: "A memory courier is hired to deliver her own forgotten year to a buyer with her face.",
    likeCount: 22110,
    boostStart: 9,
    seedSupporters: [
      { name: "Noor", amount: 3, when: "30m" },
      { name: "Amina", amount: 3, when: "2h" },
      { name: "Jules", amount: 2, when: "4h" },
      { name: "Evan", amount: 1, when: "6h" },
    ],
    seedComments: [
      { author: "Noor", text: "Delivering your own missing year is a cruel, beautiful job.", when: "1h" },
      { author: "Amina", text: "Customs scanning for grief sent me into orbit.", when: "2h" },
      { author: "Evan", text: "The kitchen memory. I need the full video cut.", when: "3h" },
      { author: "Samira", text: "Ring Three looks like a place I would get arrested. Worth it.", when: "8h" },
    ],
    episodes: [
      {
        number: 1, title: "A Year in a Vial", format: "hybrid", locked: false,
        scenes: [
          sc("illustrated", 0, "Contraband memories ride in glass no bigger than a thumb.", "I was hired to deliver the year I lost."),
          sc("illustrated", 2, "The buyer waits on Ring Three. She has my face.", "Customs scans for grief and waves the happy through."),
          sc("climax", 1, "Open it with me, she says. I want to see who we were.", "The vial answers with a kitchen and a burnt song."),
        ],
      },
      {
        number: 2, title: "Ring Three", format: "illustrated", locked: false,
        scenes: [
          sc("illustrated", 1, "Ring Three sells weather from planets you will never visit.", "She pays me in starlight I cannot spend at home."),
          sc("illustrated", 0, "I hide the vial where my pulse is loudest.", "A scanner pauses over my ribs and apologizes."),
          sc("illustrated", 2, "If I keep the year, the law keeps me.", "If I sell it, I stay the kind of empty that works."),
        ],
      },
      {
        number: 3, title: "Two Skies", format: "hybrid", locked: false,
        scenes: [
          sc("illustrated", 2, "The memory is her laugh over a cheap copper pan.", "I do not remember the laugh. I remember wanting to."),
          sc("illustrated", 0, "We stand under two skies stitched by a neon seam.", "She asks which one I lived, and which one I bought."),
          sc("climax", 1, "I break the seal. Light spills like a year of mornings.", "For a moment I am someone who stayed."),
        ],
      },
      {
        number: 4, title: "Keep the Light", format: "full", locked: true,
        scenes: [
          sc("climax", 0, "We drink the year together above a neon earth.", "Some futures are memories that found their way back."),
          sc("climax", 2, "Keep the light, she says. I have enough dark to sell.", "The courier takes her own hand and does not let go."),
        ],
      },
    ],
  },
  {
    id: "velvet-alibi",
    title: "Velvet Alibi",
    genre: "Romance / Thriller",
    motif: "club",
    palette: "velvet",
    logline: "A lounge singer and a detective agree to lie for each other for one night. The lie starts working.",
    likeCount: 15602,
    boostStart: 2,
    seedSupporters: [
      { name: "Samira", amount: 1, when: "3h" },
      { name: "Chris P.", amount: 1, when: "9h" },
    ],
    seedComments: [
      { author: "LilaFan", text: "One night, one lie, and I already trust Ruiz more than I should.", when: "2h" },
      { author: "Chris P.", text: "The rouge on the glove. I screamed quietly on the train.", when: "4h" },
      { author: "Amina", text: "Her singing only for him is the alibi and the confession.", when: "5h" },
      { author: "Noor", text: "Romance and thriller is my whole personality and this knows it.", when: "7h" },
    ],
    episodes: [
      {
        number: 1, title: "One Night, One Lie", format: "hybrid", locked: false,
        scenes: [
          sc("illustrated", 0, "Detective Ruiz needs an alibi. I need a badge in the room.", "My husband vanished between the second verse and the bridge."),
          sc("illustrated", 1, "We agree: tonight, we were never strangers.", "A spotlight is a poor place to hide, and a perfect one."),
          sc("climax", 2, "If they ask, say I sang only for you.", "He nods like a man signing a statement he wants true."),
        ],
      },
      {
        number: 2, title: "The Second Verse", format: "illustrated", locked: false,
        scenes: [
          sc("illustrated", 1, "He watches the door. I watch the way he almost smiles.", "The lie fits too well, like a dress someone else measured."),
          sc("illustrated", 2, "Last call, and neither of us moves to leave.", "If this is a cover, Ruiz, it is a kind one."),
          sc("illustrated", 0, "Kind is not the same as safe, he answers.", "I sing the bridge anyway. He stays for it."),
        ],
      },
      {
        number: 3, title: "Rouge and Gunmetal", format: "hybrid", locked: false,
        scenes: [
          sc("illustrated", 2, "A glove in the green room. His size. My shade of rouge.", "That was not the plan, I tell the detective."),
          sc("illustrated", 0, "Ruiz pockets the glove. His jaw is a locked door.", "Trust me, he says. I have already started to."),
          sc("climax", 1, "Sirens dye the velvet curtain a cheaper red.", "We walk out together. Love, or strategy."),
        ],
      },
      {
        number: 4, title: "Last Call", format: "full", locked: true,
        scenes: [
          sc("climax", 1, "The spotlight finds two people who should have left.", "She takes his hand. The lie becomes a promise."),
          sc("climax", 2, "Last call, he says, and means the case.", "She answers with the last line of the song, and stays."),
        ],
      },
    ],
  },
  {
    id: "paper-lanterns",
    title: "Paper Lanterns",
    genre: "Romance",
    origin: "filmed",
    authorId: "mira",
    motif: "harbor",
    palette: "harbor",
    logline: "An indie romance shot on the last ferry, about two people who keep missing the ramp.",
    likeCount: 8640,
    boostStart: 3,
    seedSupporters: [
      { name: "Elena", amount: 2, when: "4h" },
      { name: "Jules", amount: 1, when: "1d" },
    ],
    seedComments: [
      { author: "Elena", text: "This looks filmed, not rendered. The ferry horn got me.", when: "3h" },
      { author: "Samira", text: "Indie romance with real salt on the lens. Yes.", when: "6h" },
      { author: "Chris P.", text: "I would follow Mira for the next crossing.", when: "8h" },
    ],
    episodes: [
      {
        number: 1, title: "The Late Ferry", format: "filmed", locked: false,
        scenes: [
          filmed(0, "The ramp is already up. She runs anyway.", "He holds the paper lantern so the wind can see it."),
          filmed(1, "Tickets are for people who planned to arrive.", "They share the railing and the last of the light."),
          filmed(2, "If the boat turns back, she says, I will call it fate.", "He says the captain does not believe in fate."),
        ],
      },
      {
        number: 2, title: "Salt on the Railing", format: "filmed", locked: false,
        scenes: [
          filmed(1, "Morning is a wide shot neither of them asked for.", "She films the wake on a phone with a cracked lens."),
          filmed(0, "He tells the truth in a voice the engine covers.", "She hears it anyway."),
          filmed(2, "They miss the dock on purpose, just once.", "The lantern goes out. The shot holds."),
        ],
      },
      {
        number: 3, title: "A Seat by the Window", format: "filmed", locked: false,
        scenes: [
          filmed(2, "The cafe keeps the window seat for people from the ferry.", "She orders for two and does not explain."),
          filmed(0, "He arrives with salt dried on his cuff.", "The camera stays on their hands, not their faces."),
          filmed(1, "Stay through Thursday, she says. I am shooting the morning boat.", "He nods like a man who already bought the ticket."),
        ],
      },
      {
        number: 4, title: "The Morning Boat", format: "filmed", locked: true,
        scenes: [
          filmed(0, "Dawn is a practical light, not a generated one.", "They board with the commuters and do not look away."),
          filmed(2, "She lowers the camera. He does not perform.", "The ferry leaves the dock in one unbroken take."),
        ],
      },
    ],
  },
  {
    id: "after-hours",
    title: "After Hours",
    genre: "Thriller",
    origin: "filmed",
    authorId: "jonah",
    motif: "market",
    palette: "market",
    logline: "An urban thriller filmed after midnight, when the platform cameras are the only witnesses.",
    likeCount: 10112,
    boostStart: 6,
    seedSupporters: [
      { name: "Noor", amount: 3, when: "2h" },
      { name: "Evan", amount: 2, when: "5h" },
      { name: "Samira", amount: 1, when: "9h" },
    ],
    seedComments: [
      { author: "Noor", text: "Real sodium light. Real wet concrete. I trusted it immediately.", when: "1h" },
      { author: "Evan", text: "The ticket shot is nasty in the best way.", when: "4h" },
      { author: "Amina", text: "Urban thriller without a render pass. More of this.", when: "7h" },
    ],
    episodes: [
      {
        number: 1, title: "Platform 4", format: "filmed", locked: false,
        scenes: [
          filmed(0, "The last train is gone. The camera is still rolling.", "A wet ticket sticks to his shoe."),
          filmed(1, "She watches from the opposite platform, hood up.", "Neither of them waves. That is the plan."),
          filmed(2, "A guard asks for a name. He gives yesterday's.", "The lens flares on the sodium lamp and holds."),
        ],
      },
      {
        number: 2, title: "The Wet Ticket", format: "filmed", locked: false,
        scenes: [
          filmed(1, "The ticket is for a station that closed in March.", "She photographs it with the flash off."),
          filmed(2, "They walk the service tunnel single file.", "His footsteps are the only foley the scene needs."),
          filmed(0, "If we are followed, she says, we were never together.", "The red light of the exit sign counts them out."),
        ],
      },
      {
        number: 3, title: "Door 12", format: "filmed", locked: false,
        scenes: [
          filmed(2, "Door 12 opens onto rain and a loading dock.", "A van idles with the plates taped."),
          filmed(0, "He almost gets in. She almost lets him.", "The shot is handheld because the operator is running."),
          filmed(1, "Leave the ticket, she says. It is the only honest thing here.", "He drops it in a puddle. The camera does not cut."),
        ],
      },
      {
        number: 4, title: "Last Train", format: "filmed", locked: true,
        scenes: [
          filmed(0, "They catch a train that should not be running.", "The car is empty, and the reflections are not."),
          filmed(1, "She sits across from him like a stranger.", "The doors close on a story that was filmed, not imagined."),
        ],
      },
    ],
  },
];

const AI_AUTHORS = { "midnight-heir": "nora", "last-floor": "kenji", "neon-orbit": "kenji", "velvet-alibi": "nora" };
CATALOG.forEach((drama) => {
  if (!drama.origin) drama.origin = "ai";
  if (!drama.authorId) drama.authorId = AI_AUTHORS[drama.id] || "nora";
});

const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';
const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
const ICON_HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.35-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.65-7 9-7 9z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
const ICON_COMMENT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16.5 4 20l4.2-1.6A8 8 0 1 0 6 16.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
const ICON_LIST = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7h11M8 12h11M8 17h11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="4.5" cy="7" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="17" r="1" fill="currentColor"/></svg>';
const ICON_UP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_DOWN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const ICON_USER = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5 19c1.4-3 3.8-4.5 7-4.5S17.6 16 19 19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';

let state = loadState() || seedState();
let draft = freshDraft();
let currentTab = "watch";
let scrubbing = false;
let scrollLock = false;
let resetArmed = false;
let pendingPack = null;
let feedObserver = null;
let tickTimer = 0;
let toastTimer = 0;

const player = {
  mode: "feed",
  dramaId: null,
  episode: 1,
  offset: 0,
  anchor: 0,
  playing: false,
  sceneKey: "",
  preview: null,
  resumeWatch: false,
};

function freshDraft() {
  return {
    path: null,
    step: 1,
    title: "",
    genre: "Romance",
    synopsis: "",
    beats: ["", "", "", ""],
    characterIds: [],
    format: "illustrated",
    showErrors: false,
    errors: [],
    ready: false,
    rendering: false,
    renderToken: 0,
    publishing: false,
    castName: "",
    castRole: "",
    castVoice: "Warm",
    castError: "",
    clipId: "",
    fileName: "",
    fileError: "",
    duration: 0,
    episodeTitle: "",
    episodeNumber: "1",
  };
}

function seedState() {
  const comments = {};
  const boosts = {};
  const likes = {};
  const likeCounts = {};
  CATALOG.forEach((drama) => {
    comments[drama.id] = drama.seedComments.map((item) => ({ ...item }));
    boosts[drama.id] = {
      current: drama.boostStart,
      supporters: drama.seedSupporters.map((item) => ({ ...item })),
    };
    likes[drama.id] = false;
    likeCounts[drama.id] = drama.likeCount;
  });
  return {
    version: 2,
    appMode: "viewer",
    viewerPlan: "free",
    creatorPlan: "free",
    feedFilter: "all",
    following: {},
    subscribed: {},
    weeklyUsed: 0,
    purchasedCredits: 0,
    comments,
    boosts,
    likes,
    likeCounts,
    unlocked: {},
    activeEpisode: {},
    characters: DEFAULT_CHARACTERS.map((item) => ({ ...item })),
    userDramas: [],
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || data.version !== 2 || !data.boosts || !data.comments) return null;
    if (data.appMode !== "creator") data.appMode = "viewer";
    if (data.viewerPlan !== "plus") data.viewerPlan = "free";
    if (data.creatorPlan !== "pro") data.creatorPlan = "free";
    if (!["all", "filmed", "ai"].includes(data.feedFilter)) data.feedFilter = "all";
    data.following = data.following || {};
    data.subscribed = data.subscribed || {};
    data.weeklyUsed = Math.max(0, Number(data.weeklyUsed) || 0);
    data.purchasedCredits = Math.max(0, Number(data.purchasedCredits) || 0);
    data.userDramas = Array.isArray(data.userDramas) ? data.userDramas : [];
    data.characters = Array.isArray(data.characters) && data.characters.length
      ? data.characters
      : DEFAULT_CHARACTERS.map((item) => ({ ...item }));
    data.unlocked = data.unlocked || {};
    data.activeEpisode = data.activeEpisode || {};
    data.likes = data.likes || {};
    data.likeCounts = data.likeCounts || {};
    return data;
  } catch (error) {
    return null;
  }
}

function save() {
  try {
    state.version = 2;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    /* Private mode can block storage. The session still runs. */
  }
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function clip(text, max) {
  const value = String(text || "").trim();
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1).trim()}…`;
}

function fmt(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function formatCount(value) {
  const n = Number(value) || 0;
  if (n >= 10000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(n);
}

function hueFrom(name) {
  let hue = 0;
  for (const ch of name) hue = (hue * 33 + ch.charCodeAt(0)) % 360;
  return hue;
}

function creatorPro() {
  return state.creatorPlan === "pro";
}

function viewerPlus() {
  return state.viewerPlan === "plus";
}

function adsOn() {
  if (state.appMode === "viewer") return !viewerPlus();
  return !creatorPro();
}

function weeklyAllowance() {
  return creatorPro() ? 3 : 1;
}

function authorOf(drama) {
  return AUTHORS[drama.authorId] || AUTHORS.you;
}

function followerCount(authorId) {
  const author = AUTHORS[authorId];
  if (!author) return 0;
  return author.followers + (state.following[authorId] ? 1 : 0);
}

function subscriberCount(authorId) {
  const author = AUTHORS[authorId];
  if (!author) return 0;
  return author.subscribers + (state.subscribed[authorId] ? 1 : 0);
}

function money(value) {
  return `$${Number(value).toFixed(2)}`;
}

function earningsFor(authorId) {
  const author = AUTHORS[authorId] || AUTHORS.you;
  const subs = subscriberCount(author.id);
  const grossAds = author.adGross;
  const adFee = grossAds * 0.029;
  const adNet = grossAds - adFee;
  const adKeep = adNet * 0.9;
  const subGross = subs * 2.99;
  const subFee = subGross * 0.029 + subs * 0.3;
  const subNet = subGross - subFee;
  const subKeep = subNet * 0.9;
  return {
    author,
    subs,
    followers: followerCount(author.id),
    grossAds,
    adFee,
    adNet,
    adKeep,
    subGross,
    subFee,
    subNet,
    subKeep,
    total: adKeep + subKeep,
  };
}

function weeklyRemaining() {
  return Math.max(0, weeklyAllowance() - state.weeklyUsed);
}

function getAllDramas() {
  return [...state.userDramas, ...CATALOG];
}

function passesFilter(drama) {
  if (state.feedFilter === "filmed") return drama.origin === "filmed";
  if (state.feedFilter === "ai") return drama.origin !== "filmed";
  return true;
}

function getVisibleDramas() {
  return getAllDramas().filter(passesFilter);
}

function getDrama(id) {
  return getAllDramas().find((drama) => drama.id === id) || null;
}

function isLocked(drama, episode) {
  return Boolean(episode && episode.locked) && !state.unlocked[drama.id];
}

function getEpisode(drama, number) {
  return drama.episodes.find((episode) => episode.number === Number(number)) || drama.episodes[0];
}

function firstPlayableNumber(drama) {
  const episode = drama.episodes.find((item) => !isLocked(drama, item));
  return episode ? episode.number : drama.episodes[0].number;
}

function lockedEpisode(drama) {
  return drama.episodes.find((episode) => episode.locked) || null;
}

function boostOf(id) {
  return state.boosts[id] || { current: 0, supporters: [] };
}

function ensureBoost(id) {
  if (!state.boosts[id]) state.boosts[id] = { current: 0, supporters: [] };
  return state.boosts[id];
}

function commentsOf(id) {
  if (!state.comments[id]) state.comments[id] = [];
  return state.comments[id];
}

function episodeDuration(episode) {
  return episode.scenes.reduce((sum, scene) => sum + scene.duration, 0);
}

function gradeFor(paletteName) {
  return (PALETTES[paletteName] || PALETTES.heir).accent;
}

function formatName(format) {
  if (format === "filmed") return "Original · Filmed";
  if (format === "full") return "Full AI Video";
  if (format === "hybrid") return "Hybrid + AI Video climax";
  return "Illustrated + Voice";
}

function originLabel(drama) {
  return drama.origin === "filmed" ? "Original · Filmed" : "AI-Generated Drama";
}

function shownEpisode(drama) {
  if (player.mode === "feed" && player.dramaId === drama.id) return getEpisode(drama, player.episode);
  const saved = state.activeEpisode[drama.id] || firstPlayableNumber(drama);
  const episode = getEpisode(drama, saved);
  return isLocked(drama, episode) ? getEpisode(drama, firstPlayableNumber(drama)) : episode;
}

function applyBrand(root) {
  (root || document).querySelectorAll("[data-brand]").forEach((el) => {
    el.textContent = BRAND_NAME;
  });
}

function toast(message) {
  const el = document.querySelector("[data-toast]");
  if (!el) return;
  el.hidden = false;
  el.textContent = message;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.hidden = true;
  }, 2800);
}

function portraitSVG(id, hue) {
  const safe = String(id).replace(/[^a-zA-Z0-9_-]/g, "");
  return `<svg viewBox="0 0 80 80" aria-hidden="true">
    <defs>
      <linearGradient id="pg-${safe}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="hsl(${hue} 48% 48%)"/>
        <stop offset="100%" stop-color="hsl(${hue} 42% 16%)"/>
      </linearGradient>
    </defs>
    <rect width="80" height="80" fill="url(#pg-${safe})"/>
    <circle cx="40" cy="34" r="13" fill="hsl(${hue} 32% 82%)"/>
    <path d="M16 78c4-22 14-30 24-30s20 8 24 30" fill="hsl(${hue} 35% 10%)"/>
    <path d="M24 32c2-16 28-18 32 2-8-10-24-10-32-2z" fill="hsl(${hue} 30% 12%)"/>
  </svg>`;
}

function figure(x, y, fill, accent, style) {
  const hair = `<path d="M${x - 15} ${y + 2} q1 -24 15 -18 q14 -8 17 16" fill="${accent}"/>`;
  const head = `<circle cx="${x}" cy="${y}" r="13" fill="${fill}"/>`;
  if (style === "gown") {
    return `<g>${hair}${head}<path d="M${x} ${y + 12} l-30 158 h60 z" fill="${fill}"/><path d="M${x - 26} ${y + 46} q26 16 52 0" fill="none" stroke="${accent}" stroke-width="3" opacity="0.85"/></g>`;
  }
  if (style === "visor") {
    return `<g><circle cx="${x}" cy="${y}" r="14" fill="${fill}"/><path d="M${x - 16} ${y - 1} h32 v8 h-32 z" fill="${accent}"/><path d="M${x - 18} ${y + 150} l10 -104 h16 l10 104 z" fill="${fill}"/></g>`;
  }
  return `<g>${hair}${head}<path d="M${x - 20} ${y + 150} l8 -102 h24 l8 102 z" fill="${fill}"/></g>`;
}

function stars(seed, count) {
  let s = seed;
  let out = "";
  for (let i = 0; i < count; i += 1) {
    s = (s * 16807 + 11) % 2147483647;
    const x = s % 360;
    s = (s * 16807 + 11) % 2147483647;
    const y = s % 380;
    out += `<circle cx="${x}" cy="${y}" r="${0.7 + (s % 3) * 0.45}" fill="#fff" opacity="${0.3 + (s % 5) * 0.08}"/>`;
  }
  return out;
}

function bokeh(id, pal, spots) {
  return `<g filter="url(#${id}-soft)" opacity="0.75">${spots.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${pal.accent}" opacity="0.38"/>`).join("")}</g>`;
}

function flare(pal) {
  return `<g><polygon points="0,286 360,236 360,262 0,318" fill="${pal.light}" opacity="0.22"/><circle cx="292" cy="148" r="34" fill="${pal.accent2}" opacity="0.32"/></g>`;
}

function ballroom(variant, pal, id) {
  const glowX = [78, 250, 170][variant % 3];
  const fig = [132, 156, 118][variant % 3];
  return `
    <circle cx="${glowX}" cy="120" r="90" fill="url(#${id}-glow)"/>
    <circle cx="248" cy="92" r="22" fill="${pal.light}" opacity="0.85"/>
    <path d="M46 250 V96 q24 -52 48 0 V250 Z" fill="${pal.light}" opacity="0.16" stroke="${pal.accent}" stroke-opacity="0.65"/>
    <path d="M108 250 V108 q22 -46 44 0 V250 Z" fill="${pal.accent2}" opacity="0.1" stroke="${pal.accent}" stroke-opacity="0.4"/>
    <path d="M250 236 V112 q28 -54 56 0 V236 Z" fill="${pal.light}" opacity="0.12" stroke="${pal.accent}" stroke-opacity="0.45"/>
    <line x1="180" y1="0" x2="180" y2="70" stroke="${pal.accent}" stroke-width="1.4"/>
    <ellipse cx="180" cy="86" rx="36" ry="10" fill="none" stroke="${pal.accent}" stroke-width="2"/>
    <circle cx="158" cy="102" r="4" fill="${pal.accent}"/>
    <circle cx="180" cy="110" r="5" fill="${pal.light}"/>
    <circle cx="202" cy="102" r="4" fill="${pal.accent}"/>
    <ellipse cx="180" cy="560" rx="150" ry="26" fill="${pal.accent}" opacity="0.1"/>
    ${bokeh(id, pal, [[40, 470, 18], [70, 500, 10], [300, 490, 16]])}
    <g fill="${pal.accent2}">
      <circle cx="42" cy="430" r="8"/><circle cx="58" cy="422" r="7"/><circle cx="50" cy="412" r="6"/>
    </g>
    ${figure(fig, 360, "#1a0a10", pal.accent, "gown")}
    ${figure(fig + 48, 372, "#12080c", pal.accent2, "coat")}
  `;
}

function stair(variant, pal, id) {
  const flicker = variant === 1 ? "0.35;1;0.45;0.9;0.3" : "0.5;1;0.4;0.85;0.55";
  let treads = "";
  for (let i = 0; i < 8; i += 1) {
    const y = 250 + i * 42;
    const inset = 70 - i * 6;
    treads += `<polygon points="${inset},${y} ${360 - inset},${y} ${360 - inset + 18},${y + 24} ${inset - 18},${y + 24}" fill="${i % 2 ? "#0c1c18" : "#14362c"}" stroke="${pal.accent}" stroke-opacity="0.25"/>`;
  }
  return `
    <polygon points="40,180 320,180 360,640 0,640" fill="#06110e" opacity="0.55"/>
    ${treads}
    <rect x="150" y="78" width="70" height="10" rx="2" fill="${pal.accent}">
      <animate attributeName="opacity" values="${flicker}" dur="2.6s" repeatCount="indefinite"/>
    </rect>
    <rect x="292" y="150" width="36" height="16" rx="2" fill="${pal.accent2}" opacity="0.8"/>
    <path d="M54 210 L18 620" stroke="${pal.light}" stroke-opacity="0.35" stroke-width="4"/>
    ${bokeh(id, pal, [[300, 520, 22], [40, 480, 14]])}
    ${figure(188 + variant * 8, 430, "#04110d", pal.accent, "coat")}
  `;
}

function orbit(variant, pal, id) {
  const shift = [0, 24, -18][variant % 3];
  let spires = "";
  for (let i = 0; i < 9; i += 1) {
    const h = 30 + ((i * 37) % 70);
    spires += `<rect x="${36 + i * 34}" y="${500 - h}" width="16" height="${h}" fill="${i % 2 ? pal.accent : pal.accent2}" opacity="0.85"/>`;
  }
  return `
    ${stars(40 + variant * 17, 36)}
    <circle cx="${70 + shift}" cy="150" r="46" fill="${pal.accent2}" opacity="0.18"/>
    <circle cx="250" cy="780" r="280" fill="#07122e"/>
    <ellipse cx="180" cy="430" rx="210" ry="46" fill="none" stroke="${pal.accent}" stroke-width="8" opacity="0.75"/>
    <ellipse cx="180" cy="430" rx="210" ry="46" fill="none" stroke="${pal.accent2}" stroke-width="2" opacity="0.8"/>
    ${spires}
    ${bokeh(id, pal, [[60, 540, 20], [300, 180, 16], [200, 80, 12]])}
    ${figure(120 + shift, 360, "#07101f", pal.accent, "visor")}
  `;
}

function club(variant, pal, id) {
  const spot = [150, 190, 120][variant % 3];
  return `
    <path d="M0 0 C70 80 40 220 0 320 Z" fill="#3a0d16"/>
    <path d="M360 0 C290 90 330 230 360 340 Z" fill="#3a0d16"/>
    <polygon points="${spot},0 ${spot - 70},520 ${spot + 90},520" fill="${pal.light}" opacity="0.16"/>
    <line x1="${spot + 10}" y1="250" x2="${spot + 10}" y2="430" stroke="${pal.accent2}" stroke-width="3"/>
    <circle cx="${spot + 10}" cy="248" r="8" fill="${pal.accent2}"/>
    <ellipse cx="70" cy="560" rx="54" ry="16" fill="#1a090d"/>
    <ellipse cx="280" cy="575" rx="64" ry="18" fill="#1a090d"/>
    ${bokeh(id, pal, [[80, 500, 16], [290, 150, 18], [40, 180, 10]])}
    ${figure(spot, 340, "#14060a", pal.accent, "gown")}
  `;
}

function orchard(variant, pal, id) {
  const moon = [250, 80, 180][variant % 3];
  let trees = "";
  for (let i = 0; i < 5; i += 1) {
    const x = 40 + i * 68;
    trees += `<line x1="${x}" y1="470" x2="${x}" y2="330" stroke="${pal.light}" stroke-width="2" opacity="0.8"/>
      <circle cx="${x}" cy="300" r="${28 + (i % 3) * 6}" fill="${pal.accent2}" opacity="0.13" stroke="${pal.light}" stroke-opacity="0.7"/>`;
  }
  return `
    <circle cx="${moon}" cy="120" r="42" fill="${pal.light}" opacity="0.9"/>
    <circle cx="${moon}" cy="120" r="70" fill="${pal.light}" opacity="0.12"/>
    ${stars(90 + variant, 18)}
    <polygon points="40,640 150,430 230,640" fill="${pal.deep}" opacity="0.65"/>
    ${trees}
    ${bokeh(id, pal, [[70, 180, 8], [300, 240, 6], [40, 300, 5], [200, 160, 4]])}
    ${figure(168, 400, "#10131f", pal.accent, "coat")}
    <rect x="186" y="430" width="16" height="12" fill="${pal.light}" opacity="0.8" transform="rotate(-12 194 436)"/>
  `;
}

function harbor(variant, pal, id) {
  const sun = [250, 70, 180][variant % 3];
  return `
    <circle cx="${sun}" cy="150" r="54" fill="${pal.light}" opacity="0.95"/>
    <circle cx="${sun}" cy="150" r="90" fill="${pal.accent}" opacity="0.28"/>
    <path d="M0 430 C80 400 140 470 220 430 C280 400 320 450 360 420 V640 H0 Z" fill="#1a4c6e" opacity="0.85"/>
    <path d="M0 470 C90 450 160 500 240 468 C300 446 330 480 360 460 V640 H0 Z" fill="#12384f"/>
    <rect x="40" y="360" width="8" height="150" fill="#2b2118"/>
    <rect x="300" y="340" width="8" height="170" fill="#2b2118"/>
    <path d="M48 360 H292" stroke="${pal.accent2}" stroke-width="3"/>
    <circle cx="70" cy="330" r="10" fill="${pal.accent}"/>
    <circle cx="96" cy="322" r="8" fill="${pal.light}"/>
    <circle cx="118" cy="334" r="7" fill="${pal.accent}"/>
    ${bokeh(id, pal, [[40, 200, 16], [300, 240, 12]])}
    ${figure(150, 390, "#2a160e", pal.accent, "gown")}
    ${figure(196, 400, "#1a100c", pal.light, "coat")}
  `;
}

function market(variant, pal, id) {
  const shift = [0, 16, -12][variant % 3];
  let rain = "";
  for (let i = 0; i < 18; i += 1) rain += `<line x1="${(i * 22 + shift + 8) % 360}" y1="${40 + (i % 5) * 30}" x2="${(i * 22 + shift) % 360}" y2="${78 + (i % 5) * 30}" stroke="${pal.accent2}" stroke-opacity="0.45" stroke-width="1"/>`;
  return `
    <polygon points="0,180 120,80 150,640 0,640" fill="#1b1a16"/>
    <polygon points="360,160 230,70 210,640 360,640" fill="#12110e"/>
    <rect x="${150 + shift}" y="120" width="70" height="18" fill="${pal.accent}"/>
    <rect x="${168 + shift}" y="146" width="36" height="8" fill="${pal.light}" opacity="0.8"/>
    <polygon points="40,640 180,360 320,640" fill="#0c0d10" opacity="0.55"/>
    ${rain}
    ${bokeh(id, pal, [[80, 500, 18], [280, 180, 14]])}
    ${figure(176 + shift, 400, "#0e0f12", pal.accent, "coat")}
  `;
}

function motifMarkup(motif, variant, pal, id, kind) {
  const body = {
    ballroom: ballroom(variant, pal, id),
    stair: stair(variant, pal, id),
    orbit: orbit(variant, pal, id),
    club: club(variant, pal, id),
    orchard: orchard(variant, pal, id),
    harbor: harbor(variant, pal, id),
    market: market(variant, pal, id),
  }[motif] || ballroom(variant, pal, id);
  return body + (kind === "climax" ? flare(pal) : "");
}

function svgWrap(id, pal, body) {
  return `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="${id}-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${pal.bg1}"/>
        <stop offset="100%" stop-color="${pal.bg0}"/>
      </linearGradient>
      <linearGradient id="${id}-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="58%" stop-color="${pal.bg0}" stop-opacity="0"/>
        <stop offset="100%" stop-color="${pal.deep}"/>
      </linearGradient>
      <radialGradient id="${id}-glow" cx="50%" cy="30%" r="48%">
        <stop offset="0%" stop-color="${pal.light}" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="${pal.light}" stop-opacity="0"/>
      </radialGradient>
      <filter id="${id}-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="12"/>
      </filter>
    </defs>
    <rect width="360" height="640" fill="url(#${id}-bg)"/>
    ${body}
    <rect width="360" height="640" fill="url(#${id}-fade)"/>
  </svg>`;
}

function mountScene(stage, drama, scene, index) {
  if (!stage) return;
  const id = `${drama.id}-s${index}`.replace(/[^a-zA-Z0-9_-]/g, "");
  const pal = PALETTES[drama.palette] || PALETTES.heir;
  stage.classList.toggle("climax", scene.kind === "climax");
  stage.classList.toggle("illustrated", scene.kind === "illustrated");
  stage.classList.toggle("filmed", scene.kind === "filmed");
  stage.innerHTML = `<div class="art-frame kb-${index % 4}">${svgWrap(id, pal, motifMarkup(drama.motif, scene.variant || 0, pal, id, scene.kind))}</div>`;
}

function setBadge(badge, kind) {
  if (!badge || badge.dataset.kind === kind) return;
  badge.dataset.kind = kind;
  if (kind === "filmed") {
    badge.className = "format-badge is-filmed";
    badge.textContent = "Filmed scene";
    return;
  }
  const climax = kind === "climax";
  badge.className = `format-badge ${climax ? "is-climax" : "is-illustrated"}`;
  badge.innerHTML = climax
    ? '<span class="dot"></span> AI Video Climax'
    : '<span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span> Illustrated + Voice';
}

function shellHTML() {
  return `<div class="app-shell">
    <h1 class="sr-only">${esc(BRAND_NAME)}</h1>
    <section class="screen screen-watch active" data-screen="watch" aria-label="Watch">
      <header class="watch-head">
        <div class="mode-toggle" role="group" aria-label="App mode">
          <button type="button" data-action="set-mode" data-mode="viewer" aria-pressed="true">Viewer Mode</button>
          <button type="button" data-action="set-mode" data-mode="creator" aria-pressed="false">Creator Mode</button>
        </div>
        <div class="filters" role="group" aria-label="Format filter">
          <button type="button" data-action="set-filter" data-filter="all" aria-pressed="true">All</button>
          <button type="button" data-action="set-filter" data-filter="filmed" aria-pressed="false">Original · Filmed</button>
          <button type="button" data-action="set-filter" data-filter="ai" aria-pressed="false">AI-Generated Drama</button>
        </div>
        <p class="early-note" data-early-note></p>
      </header>
      <div class="feed" data-feed></div>
    </section>
    <section class="screen screen-create" data-screen="create" aria-label="Create"></section>
    <section class="screen screen-plans" data-screen="plans" aria-label="Plans"></section>
    <nav class="tabbar" aria-label="Primary">
      <button type="button" class="tab active" id="tab-watch" data-action="tab" data-tab="watch" aria-current="page">${ICON_PLAY}<span>Watch</span></button>
      <button type="button" class="tab" id="tab-create" data-action="tab" data-tab="create">${ICON_PLUS}<span>Create</span></button>
      <button type="button" class="tab" id="tab-plans" data-action="tab" data-tab="plans">${ICON_USER}<span>Plans</span></button>
    </nav>
    <div class="toast" data-toast hidden role="status"></div>
    <div class="modal-host" data-modal-host></div>
  </div>`;
}

function cardHTML(drama, index, total) {
  return `<article class="card" data-drama="${esc(drama.id)}" style="--grade:${esc(gradeFor(drama.palette))}">
    <div class="stage" data-stage></div>
    <div class="vignette"></div>
    <div class="grade"></div>
    <div class="hold-icon" data-hold>${ICON_PLAY}</div>
    <div class="card-chrome">
      <div class="mid-row">
        <div class="drama-nav">
          <button type="button" class="nav-btn" data-action="prev-drama" aria-label="Previous drama" title="Previous drama">${ICON_UP}<span>Prev</span></button>
          <div class="drama-index">${index + 1} / ${total}</div>
          <button type="button" class="nav-btn" data-action="next-drama" aria-label="Next drama" title="Next drama">${ICON_DOWN}<span>Next</span></button>
        </div>
        <div class="rail">
          <button type="button" class="rail-btn like-btn" data-action="like" data-id="${esc(drama.id)}" aria-pressed="false">${ICON_HEART}<span data-like-count>0</span></button>
          <button type="button" class="rail-btn" data-action="comments" data-id="${esc(drama.id)}">${ICON_COMMENT}<span data-comment-count>0</span></button>
          <button type="button" class="rail-btn" data-action="episodes" data-id="${esc(drama.id)}" aria-label="Episodes">${ICON_LIST}<span>Eps</span></button>
        </div>
      </div>
      <div class="meta">
        <div class="badge-row">
          <span class="origin-pill" data-origin-pill>AI-Generated Drama</span>
          <span class="ad-pill" data-ad ${adsOn() ? "" : "hidden"}>Simulated ad</span>
          <span class="genre-pill" data-genre></span>
          <span class="format-badge is-illustrated" data-format data-kind=""></span>
        </div>
        <div class="author-row">
          <button type="button" class="author-link" data-action="author" data-author="${esc(drama.authorId)}">${portraitSVG(`${drama.id}-au`, authorOf(drama).hue)}<span data-author-name></span></button>
          <button type="button" class="follow-btn" data-action="follow" data-author="${esc(drama.authorId)}">Follow</button>
          <button type="button" class="sub-btn" data-action="subscribe" data-author="${esc(drama.authorId)}">Subscribe<br>($2.99/mo)</button>
        </div>
        <h2 class="drama-title" data-title></h2>
        <div class="ep-row"><p data-ep-label></p><span data-time>0:00</span></div>
        <p class="subtitle" data-subtitle></p>
        <div class="scrub"><input type="range" min="0" max="1000" value="0" data-action="seek" aria-label="Episode progress"></div>
        <div class="control-row">
          <button type="button" class="play-btn" data-action="toggle-play" data-play aria-label="Pause"><span data-play-icon>${ICON_PAUSE}</span></button>
          <button type="button" class="boost-btn" data-role="boost-cta" data-action="boost" data-id="${esc(drama.id)}">Boost Next Episode</button>
        </div>
      </div>
    </div>
    <button type="button" class="tapcatch" data-action="toggle-play" tabindex="-1" aria-hidden="true"></button>
  </article>`;
}

function getCard(id) {
  return document.querySelector(`.card[data-drama="${CSS.escape(id)}"]`);
}

function updateCardMeta(card, drama) {
  if (!card || !drama) return;
  const episode = shownEpisode(drama);
  const author = authorOf(drama);
  card.querySelector("[data-title]").textContent = drama.title;
  card.querySelector("[data-genre]").textContent = drama.genre;
  const early = episode.number >= 3 && state.appMode === "viewer" && viewerPlus() ? " · Early access" : "";
  card.querySelector("[data-ep-label]").textContent = `Episode ${episode.number} · ${episode.title}${early}`;
  const origin = card.querySelector("[data-origin-pill]");
  if (origin) {
    origin.textContent = originLabel(drama);
    origin.className = drama.origin === "filmed" ? "origin-pill is-filmed" : "origin-pill is-ai";
  }
  const nameEl = card.querySelector("[data-author-name]");
  if (nameEl) nameEl.textContent = `${author.name} ${author.handle}`;
  const followBtn = card.querySelector("[data-action=follow]");
  if (followBtn) {
    const on = Boolean(state.following[drama.authorId]);
    followBtn.setAttribute("aria-pressed", on ? "true" : "false");
    followBtn.textContent = on ? "Following" : "Follow";
  }
  const subBtn = card.querySelector("[data-action=subscribe]");
  if (subBtn) {
    const on = Boolean(state.subscribed[drama.authorId]);
    subBtn.setAttribute("aria-pressed", on ? "true" : "false");
    subBtn.innerHTML = on ? "Subscribed" : "Subscribe<br>($2.99/mo)";
  }
  const likes = state.likeCounts[drama.id] || 0;
  const likeBtn = card.querySelector("[data-action=like]");
  likeBtn.setAttribute("aria-pressed", state.likes[drama.id] ? "true" : "false");
  likeBtn.setAttribute("aria-label", `${state.likes[drama.id] ? "Unlike" : "Like"} ${drama.title}, ${formatCount(likes)} likes`);
  card.querySelector("[data-like-count]").textContent = formatCount(likes);
  const commentCount = commentsOf(drama.id).length;
  card.querySelector("[data-comment-count]").textContent = formatCount(commentCount);
  card.querySelector("[data-action=comments]").setAttribute("aria-label", `Comments, ${commentCount}`);
  const boostBtn = card.querySelector("[data-role=boost-cta]");
  const locked = lockedEpisode(drama);
  const boost = boostOf(drama.id);
  if (locked && state.unlocked[drama.id]) {
    boostBtn.textContent = `Watch Episode ${locked.number}`;
    boostBtn.dataset.action = "watch-unlocked";
  } else {
    boostBtn.textContent = `Boost Next Episode · ${boost.current}/${BOOST_GOAL}`;
    boostBtn.dataset.action = "boost";
  }
  boostBtn.dataset.id = drama.id;
  const ad = card.querySelector("[data-ad]");
  if (ad) ad.hidden = !adsOn();
  card.setAttribute("aria-label", `${drama.title}, ${drama.genre}, Episode ${episode.number}, ${episode.title}. ${originLabel(drama)}.`);
}

function syncChrome() {
  document.querySelectorAll("[data-action=set-mode]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.mode === state.appMode ? "true" : "false");
  });
  document.querySelectorAll("[data-action=set-filter]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.filter === state.feedFilter ? "true" : "false");
  });
  const note = document.querySelector("[data-early-note]");
  if (note) {
    if (state.appMode !== "viewer") note.textContent = "Creator Mode · quotas, uploads, and earnings are on Plans.";
    else if (viewerPlus()) note.textContent = "Viewer Plus · Ad-free and Early access are on.";
    else note.textContent = "Free viewing includes simulated ads. Early access arrives with Viewer Plus.";
  }
}

function placeRails() {
  const head = document.querySelector(".watch-head");
  if (!head) return;
  const top = head.offsetHeight + 14;
  document.querySelectorAll(".mid-row").forEach((row) => {
    row.style.top = `${top}px`;
  });
}

function sizeCards() {
  const feed = document.querySelector("[data-feed]");
  if (!feed) return;
  const height = feed.clientHeight;
  if (!height) return;
  feed.querySelectorAll(".card").forEach((card) => {
    card.style.height = `${height}px`;
  });
  placeRails();
}

function observeFeed() {
  if (feedObserver) feedObserver.disconnect();
  const feed = document.querySelector("[data-feed]");
  if (!feed) return;
  feedObserver = new IntersectionObserver((entries) => {
    if (scrollLock || player.mode !== "feed" || currentTab !== "watch") return;
    const best = entries
      .filter((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.6)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!best) return;
    const id = best.target.dataset.drama;
    if (id && id !== player.dramaId) activateDrama(id, { resetTime: true });
  }, { root: feed, threshold: [0.6, 0.85] });
  feed.querySelectorAll(".card").forEach((card) => feedObserver.observe(card));
}

function renderFeed() {
  const dramas = getVisibleDramas();
  const feed = document.querySelector("[data-feed]");
  feed.innerHTML = dramas.map((drama, index) => cardHTML(drama, index, dramas.length)).join("");
  applyBrand(feed);
  dramas.forEach((drama) => {
    const card = getCard(drama.id);
    const episode = shownEpisode(drama);
    const scene = episode.scenes[0];
    mountScene(card.querySelector("[data-stage]"), drama, scene, 0);
    card.querySelector("[data-subtitle]").textContent = scene.lines[0].text;
    setBadge(card.querySelector("[data-format]"), scene.kind);
    card.querySelector("[data-time]").textContent = `0:00 / ${fmt(episodeDuration(episode))}`;
    updateCardMeta(card, drama);
  });
  sizeCards();
  observeFeed();
  if (player.dramaId && getCard(player.dramaId)) {
    document.querySelectorAll(".card").forEach((card) => {
      card.classList.toggle("is-active", card.dataset.drama === player.dramaId);
    });
    const drama = getDrama(player.dramaId);
    updateCardMeta(getCard(player.dramaId), drama);
    syncNav();
  }
}

function syncNav() {
  const dramas = getVisibleDramas();
  const index = dramas.findIndex((drama) => drama.id === player.dramaId);
  document.querySelectorAll("[data-action=prev-drama]").forEach((btn) => {
    btn.disabled = index <= 0;
  });
  document.querySelectorAll("[data-action=next-drama]").forEach((btn) => {
    btn.disabled = index < 0 || index >= dramas.length - 1;
  });
}

function alignFeed(id) {
  const feed = document.querySelector("[data-feed]");
  const card = getCard(id);
  if (!feed || !card) return;
  scrollLock = true;
  feed.scrollTop = card.offsetTop;
  window.requestAnimationFrame(() => {
    scrollLock = false;
  });
}

function activePlayback() {
  if (player.mode === "preview" && player.preview) {
    return { drama: player.preview, episode: player.preview.episodes[0], root: document.querySelector(".preview") };
  }
  const drama = getDrama(player.dramaId);
  if (!drama) return { drama: null, episode: null, root: null };
  return { drama, episode: getEpisode(drama, player.episode), root: getCard(drama.id) };
}

function locate(episode, ms) {
  let cursor = 0;
  for (let i = 0; i < episode.scenes.length; i += 1) {
    const scene = episode.scenes[i];
    if (ms < cursor + scene.duration || i === episode.scenes.length - 1) {
      return { index: i, scene, local: Math.max(0, ms - cursor) };
    }
    cursor += scene.duration;
  }
  return { index: 0, scene: episode.scenes[0], local: 0 };
}

function lineAt(scene, local) {
  let text = scene.lines[0] ? scene.lines[0].text : "";
  scene.lines.forEach((line) => {
    if (line.at <= local + 16) text = line.text;
  });
  return text;
}

function updateFrame(force) {
  if (!player.playing && !force) return;
  const { drama, episode, root } = activePlayback();
  if (!drama || !episode || !root) return;
  const dur = episodeDuration(episode);
  let ms = player.playing ? player.offset + (performance.now() - player.anchor) : player.offset;
  if (ms >= dur) {
    ms = 0;
    player.offset = 0;
    player.anchor = performance.now();
  }
  const spot = locate(episode, ms);
  const key = `${drama.id}:${episode.number}:${spot.index}`;
  const stage = root.querySelector("[data-stage]");
  if (player.sceneKey !== key) {
    player.sceneKey = key;
    mountScene(stage, drama, spot.scene, spot.index);
  }
  if (stage) stage.classList.toggle("is-paused", !player.playing);
  const subtitle = root.querySelector("[data-subtitle]");
  const line = lineAt(spot.scene, spot.local);
  if (subtitle && subtitle.textContent !== line) subtitle.textContent = line;
  setBadge(root.querySelector("[data-format]"), spot.scene.kind);
  const time = root.querySelector("[data-time]");
  if (time) time.textContent = `${fmt(ms)} / ${fmt(dur)}`;
  const range = root.querySelector("[data-action=seek]");
  if (range && !scrubbing) {
    const pct = dur ? (ms / dur) * 100 : 0;
    range.value = String(Math.round(pct * 10));
    range.style.setProperty("--pct", `${pct}%`);
  }
  root.classList.toggle("is-paused", !player.playing);
  const hold = root.querySelector("[data-hold]");
  if (hold) hold.hidden = player.playing;
  const playBtn = root.querySelector("[data-play]");
  if (playBtn) {
    playBtn.setAttribute("aria-label", player.playing ? "Pause" : "Play");
    const icon = playBtn.querySelector("[data-play-icon]");
    if (icon) icon.innerHTML = player.playing ? ICON_PAUSE : ICON_PLAY;
  }
}

function ensureTick() {
  if (tickTimer) return;
  tickTimer = window.setInterval(() => {
    if (player.playing) updateFrame(false);
  }, 100);
}

function pausePlayer() {
  if (!player.playing) return;
  player.offset += performance.now() - player.anchor;
  player.playing = false;
  updateFrame(true);
}

function resumePlayer() {
  if (player.playing) return;
  player.anchor = performance.now();
  player.playing = true;
  updateFrame(true);
  ensureTick();
}

function togglePlay() {
  if (modalOpen()) return;
  if (player.mode !== "preview" && currentTab !== "watch") return;
  if (player.playing) pausePlayer();
  else resumePlayer();
}

function seekFraction(frac) {
  const { episode } = activePlayback();
  if (!episode) return;
  const dur = episodeDuration(episode);
  player.offset = Math.max(0, Math.min(dur - 1, frac * dur));
  player.anchor = performance.now();
  updateFrame(true);
}

function activateDrama(id, options) {
  const opts = options || {};
  const drama = getDrama(id);
  if (!drama) return;
  const changed = player.dramaId !== id;
  player.mode = "feed";
  player.dramaId = id;
  if (changed || opts.resetTime) {
    let episode = getEpisode(drama, state.activeEpisode[id] || firstPlayableNumber(drama));
    if (isLocked(drama, episode)) episode = getEpisode(drama, firstPlayableNumber(drama));
    player.episode = episode.number;
    state.activeEpisode[id] = episode.number;
    player.offset = 0;
    player.anchor = performance.now();
    player.playing = true;
    player.sceneKey = "";
    save();
  }
  document.querySelectorAll(".card").forEach((card) => {
    card.classList.toggle("is-active", card.dataset.drama === id);
  });
  updateCardMeta(getCard(id), drama);
  syncNav();
  updateFrame(true);
  ensureTick();
}

function scrollToDrama(id) {
  sizeCards();
  activateDrama(id, { resetTime: true });
  alignFeed(id);
}

function stepDrama(direction) {
  if (currentTab !== "watch" || modalOpen() || player.mode !== "feed") return;
  const dramas = getVisibleDramas();
  const index = Math.max(0, dramas.findIndex((drama) => drama.id === player.dramaId));
  const next = Math.min(dramas.length - 1, Math.max(0, index + direction));
  if (next !== index) scrollToDrama(dramas[next].id);
}

function showTab(tab) {
  if (!["watch", "create", "plans"].includes(tab)) return;
  if (currentTab === "watch" && tab !== "watch" && player.mode === "feed") {
    player.resumeWatch = player.playing;
    pausePlayer();
  }
  currentTab = tab;
  document.querySelectorAll("[data-screen]").forEach((section) => {
    section.classList.toggle("active", section.dataset.screen === tab);
  });
  document.querySelectorAll(".tab").forEach((button) => {
    const on = button.dataset.tab === tab;
    button.classList.toggle("active", on);
    if (on) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (tab === "create") renderCreate();
  if (tab === "plans") {
    resetArmed = false;
    renderPlans();
  }
  syncChrome();
  if (tab === "watch") {
    const wasPreview = player.mode === "preview";
    player.mode = "feed";
    if (wasPreview) player.playing = false;
    if (!player.dramaId) {
      const first = getAllDramas()[0];
      if (first) activateDrama(first.id, { resetTime: true });
    } else if (player.resumeWatch) {
      player.resumeWatch = false;
      resumePlayer();
    } else {
      player.sceneKey = "";
      updateFrame(true);
    }
    sizeCards();
    if (player.dramaId) alignFeed(player.dramaId);
  }
}

function modalOpen() {
  return Boolean(document.querySelector(".overlay"));
}

function openModal(html) {
  const host = document.querySelector("[data-modal-host]");
  host.innerHTML = html;
  const feed = document.querySelector("[data-feed]");
  if (feed) feed.style.overflow = "hidden";
  const focus = host.querySelector("[data-autofocus]") || host.querySelector("button");
  if (focus) focus.focus();
}

function closeModal() {
  const host = document.querySelector("[data-modal-host]");
  if (host) host.innerHTML = "";
  const feed = document.querySelector("[data-feed]");
  if (feed && currentTab === "watch") feed.style.overflow = "";
}

function openBoost(id) {
  const drama = getDrama(id);
  if (!drama) return;
  const boost = boostOf(id);
  const locked = lockedEpisode(drama);
  const number = locked ? locked.number : 4;
  const unlocked = Boolean(state.unlocked[id]);
  const pct = Math.min(100, (boost.current / BOOST_GOAL) * 100);
  const explain = !unlocked && state.purchasedCredits === 0
    ? (weeklyRemaining() > 0
      ? "You have weekly free credits, but they cannot be donated. Only purchased credits can boost the next episode."
      : "You have no purchased credits yet. Weekly free credits cannot be donated.")
    : "";
  const donateButtons = [1, 2, 3].map((amount) => {
    const disabled = unlocked || state.purchasedCredits < amount;
    return `<button type="button" class="btn-primary" data-action="donate" data-id="${esc(id)}" data-amount="${amount}" ${disabled ? "disabled" : ""}>+${amount}</button>`;
  }).join("");
  openModal(`<div class="overlay"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="boost-title" data-testid="boost-modal">
    <div class="grabber"></div>
    <div class="sheet-head">
      <div>
        <p class="eyebrow">${esc(drama.genre)} · Community boost</p>
        <h2 id="boost-title">${esc(drama.title)}</h2>
      </div>
      <button type="button" class="icon-btn" data-action="close-modal" data-autofocus aria-label="Close">×</button>
    </div>
    <p class="goal-line">${drama.origin === "filmed"
      ? `${boost.current} / ${BOOST_GOAL} credits to unlock Episode ${number} today`
      : `${boost.current} / ${BOOST_GOAL} credits to unlock Episode ${number} in AI Video today`}</p>
    <div class="bar" aria-hidden="true"><div style="width:${pct}%"></div></div>
    ${unlocked ? `<div class="unlock-banner" data-testid="unlocked">${drama.origin === "filmed" ? `Episode ${number} Unlocked!` : `Episode ${number} Unlocked in AI Video!`}</div>` : ""}
    <div class="balances">
      <div class="balance-card"><span>Purchased Credits</span><strong data-testid="purchased">${state.purchasedCredits}</strong></div>
      <div class="balance-card"><span>Weekly Free Credits</span><strong data-testid="weekly">${weeklyRemaining()}</strong><em>Not donatable</em></div>
    </div>
    <p class="rule" data-testid="rule">${esc(RULE_TEXT)}</p>
    ${explain ? `<p class="errors">${esc(explain)}</p>` : ""}
    ${unlocked
      ? `<button type="button" class="btn-primary btn-block" data-action="watch-unlocked" data-id="${esc(id)}">Watch Episode ${number}</button>`
      : `<div class="donate-row">${donateButtons}</div>`}
    <button type="button" class="${state.purchasedCredits === 0 ? "btn-primary" : "btn-ghost"} btn-block" data-action="goto-packs">Get an Extra Credits pack</button>
    <h3>Recent community supporters</h3>
    ${supportersHTML(boost.supporters)}
  </div></div>`);
}

function supportersHTML(list) {
  if (!list.length) return '<p class="empty">No boosts yet. Be the first.</p>';
  return `<ul class="supporters">${list.slice(0, 6).map((item) => `<li class="supporter"><span>${esc(item.name)}</span><strong>+${esc(item.amount)}</strong><em>${esc(item.when)}</em></li>`).join("")}</ul>`;
}

function donate(id, amount) {
  const credits = Number(amount);
  if (![1, 2, 3].includes(credits)) return;
  if (state.unlocked[id]) return;
  if (state.purchasedCredits < credits) return;
  const drama = getDrama(id);
  const boost = ensureBoost(id);
  const need = BOOST_GOAL - boost.current;
  if (!drama || need <= 0) return;
  const spent = Math.min(credits, need);
  state.purchasedCredits -= spent;
  boost.current += spent;
  boost.supporters.unshift({ name: "You", amount: spent, when: "just now" });
  const locked = lockedEpisode(drama);
  const number = locked ? locked.number : 4;
  if (boost.current >= BOOST_GOAL) {
    boost.current = BOOST_GOAL;
    state.unlocked[id] = true;
  }
  save();
  updateCardMeta(getCard(id), drama);
  openBoost(id);
  const filmedDrama = drama.origin === "filmed";
  toast(state.unlocked[id]
    ? (filmedDrama ? `Episode ${number} Unlocked!` : `Episode ${number} Unlocked in AI Video!`)
    : `Donated ${spent} purchased credit${spent === 1 ? "" : "s"}.`);
}

function watchUnlocked(id) {
  const drama = getDrama(id);
  const episode = drama ? lockedEpisode(drama) : null;
  if (!drama || !episode || isLocked(drama, episode)) return;
  playEpisode(id, episode.number);
}

function playEpisode(id, number) {
  const drama = getDrama(id);
  if (!drama) return;
  const episode = getEpisode(drama, number);
  if (isLocked(drama, episode)) {
    openBoost(id);
    return;
  }
  closeModal();
  state.activeEpisode[id] = episode.number;
  player.mode = "feed";
  player.dramaId = id;
  player.episode = episode.number;
  player.offset = 0;
  player.anchor = performance.now();
  player.playing = true;
  player.sceneKey = "";
  player.resumeWatch = false;
  save();
  showTab("watch");
  document.querySelectorAll(".card").forEach((card) => {
    card.classList.toggle("is-active", card.dataset.drama === id);
  });
  updateCardMeta(getCard(id), drama);
  syncNav();
  sizeCards();
  alignFeed(id);
  updateFrame(true);
  ensureTick();
}

function openComments(id) {
  const drama = getDrama(id);
  if (!drama) return;
  const list = commentsOf(id);
  const items = list.length
    ? `<ul class="comment-list">${list.slice(0, 30).map((item) => `<li><div class="comment-top"><strong>${esc(item.author)}</strong><span>${esc(item.when)}</span></div><p>${esc(item.text)}</p></li>`).join("")}</ul>`
    : '<p class="empty">No comments yet. Be the first.</p>';
  openModal(`<div class="overlay"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="comments-title">
    <div class="grabber"></div>
    <div class="sheet-head">
      <h2 id="comments-title">Comments</h2>
      <button type="button" class="icon-btn" data-action="close-modal" aria-label="Close">×</button>
    </div>
    <p class="fine">${esc(drama.title)}</p>
    ${items}
    <form data-comment-form data-drama="${esc(id)}">
      <label class="sr-only" for="comment-input">Write a comment</label>
      <textarea id="comment-input" maxlength="240" placeholder="Share a thought" data-autofocus></textarea>
      <button type="submit" class="btn-primary">Post</button>
    </form>
  </div></div>`);
}

function openEpisodes(id) {
  const drama = getDrama(id);
  if (!drama) return;
  const boost = boostOf(id);
  const items = drama.episodes.map((episode) => {
    const locked = isLocked(drama, episode);
    const current = !locked && player.dramaId === id && player.episode === episode.number;
    const detail = locked ? `Locked · ${boost.current}/${BOOST_GOAL} credits` : formatName(episode.format);
    const action = locked ? "boost" : "play-episode";
    return `<button type="button" class="episode-btn" data-action="${action}" data-id="${esc(id)}" data-ep="${episode.number}" ${current ? 'aria-current="true"' : ""}>
      <strong>Episode ${episode.number}</strong>
      <span>${esc(episode.title)}</span>
      <em>${esc(detail)}</em>
    </button>`;
  }).join("");
  openModal(`<div class="overlay"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="episodes-title">
    <div class="grabber"></div>
    <div class="sheet-head">
      <div>
        <p class="eyebrow">${esc(drama.genre)}</p>
        <h2 id="episodes-title">${esc(drama.title)}</h2>
      </div>
      <button type="button" class="icon-btn" data-action="close-modal" data-autofocus aria-label="Close">×</button>
    </div>
    <p class="lede">${esc(drama.logline || "")}</p>
    <div class="episode-list">${items}</div>
  </div></div>`);
}

function openCheckout(packId) {
  const pack = PACKS[packId];
  if (!pack) return;
  pendingPack = String(packId);
  openModal(`<div class="overlay"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
    <div class="grabber"></div>
    <div class="sheet-head">
      <h2 id="checkout-title">Prototype Simulation — $0 charged</h2>
      <button type="button" class="icon-btn" data-action="close-modal" data-autofocus aria-label="Close">×</button>
    </div>
    <p class="lede">This is a demo checkout. Nothing is charged and no payment is processed.</p>
    <p class="goal-line">${esc(pack.label)}</p>
    <p>Confirming adds <strong>${pack.credits}</strong> purchased episode credits. Donate them to boost a locked episode, or spend them on more episodes. Full AI Video costs 2 credits.</p>
    <div class="btn-row">
      <button type="button" class="btn-ghost" data-action="close-modal">Cancel</button>
      <button type="button" class="btn-primary" data-action="confirm-pack">Add ${pack.credits} purchased credits</button>
    </div>
  </div></div>`);
}

function confirmPack() {
  const pack = PACKS[pendingPack];
  if (!pack) return;
  state.purchasedCredits += pack.credits;
  pendingPack = null;
  save();
  closeModal();
  if (currentTab === "plans") renderPlans();
  if (currentTab === "create") renderCreate();
  toast(`Added ${pack.credits} purchased credits. $0 charged.`);
}

function gotoPacks() {
  closeModal();
  showTab("plans");
  window.requestAnimationFrame(() => {
    const scroller = document.querySelector(".plans-scroll");
    const packs = document.getElementById("packs");
    if (scroller && packs) scroller.scrollTop = packs.offsetTop - 8;
  });
}

function formatAvailability(format) {
  if (format === "hybrid" && !creatorPro()) {
    return { ok: false, reason: "Hybrid + AI Video climax is included in Creator Pro ($14.99/mo)." };
  }
  if (format === "full") {
    if (state.purchasedCredits < 2) return { ok: false, reason: "Full AI Video needs 2 purchased credits." };
    return { ok: true, reason: "Uses 2 purchased credits." };
  }
  if (weeklyRemaining() >= 1) {
    return { ok: true, reason: format === "hybrid" ? "Uses 1 Creator Pro weekly episode." : "Uses 1 weekly free credit." };
  }
  if (state.purchasedCredits >= 1) return { ok: true, reason: "Weekly limit reached. Uses 1 purchased credit." };
  return { ok: false, reason: "Weekly limit reached. Upgrade to Creator Pro or get an Extra Credits pack." };
}

function activeCast() {
  if (!creatorPro()) return [];
  return state.characters.filter((item) => draft.characterIds.includes(item.id)).slice(0, 3);
}

function composeDrama(id) {
  const beats = draft.beats.map((beat) => beat.trim()).filter(Boolean);
  const cast = activeCast();
  const synopsis = draft.synopsis.trim();
  const format = draft.format;
  const scenes = (beats.length ? beats : [draft.title || "Untitled"]).map((beat, index) => {
    const last = index === Math.max(beats.length, 1) - 1;
    const kind = format === "full" || (format === "hybrid" && last) ? "climax" : "illustrated";
    const castLine = cast.length ? cast.map((item) => `${item.name} · ${item.voice}`).join(", ") : "Original cast";
    return {
      kind,
      variant: index % 3,
      duration: SCENE_MS,
      lines: [
        { at: 0, text: clip(beat, 110) },
        { at: 2500, text: clip(synopsis || castLine, 110) },
      ],
    };
  });
  const lead = cast[0] ? cast[0].name : "The lead";
  return {
    id,
    title: draft.title.trim() || "Untitled",
    genre: draft.genre,
    motif: MOTIF_BY_GENRE[draft.genre] || "orchard",
    palette: PALETTE_BY_GENRE[draft.genre] || "orchard",
    logline: synopsis || beats[0] || "An original short drama.",
    origin: "ai",
    authorId: "you",
    userMade: true,
    episodes: [
      { number: 1, title: draft.title.trim() || "Pilot", format, locked: false, scenes },
      {
        number: 2,
        title: "After the Cut",
        format: "full",
        locked: true,
        scenes: [
          sc("climax", 1, clip(synopsis ? `Previously: ${synopsis}` : "The next chapter is rendered in AI Video.", 110), `${lead} steps into the next scene.`),
          sc("climax", 2, "Unlocked in AI Video by community credits.", clip(beats[0] ? `It began when ${beats[0]}` : "The story refuses a quiet ending.", 110)),
        ],
      },
    ],
  };
}

function composeTraditional(id) {
  const motif = draft.genre === "Thriller" ? "market" : "harbor";
  const palette = motif;
  const title = draft.title.trim() || "Untitled";
  const episodeTitle = draft.episodeTitle.trim() || title;
  const number = Math.max(1, Number(draft.episodeNumber) || 1);
  const clip = SAMPLE_CLIPS[draft.clipId];
  const line = clip ? clip.blurb : (draft.fileName ? `Uploaded clip · ${draft.fileName}` : "A filmed vertical scene.");
  const scenes = [0, 1, 2].map((variant) => filmed(variant, line, `${episodeTitle} · episode ${number}`));
  return {
    id,
    title,
    genre: draft.genre,
    motif,
    palette,
    origin: "filmed",
    authorId: "you",
    logline: line,
    userMade: true,
    episodes: [
      { number, title: episodeTitle, format: "filmed", locked: false, scenes },
      {
        number: number + 1,
        title: "The Next Reel",
        format: "filmed",
        locked: true,
        scenes: [
          filmed(1, "The next reel is locked until the community boosts it.", "Shot on location. No AI credits spent."),
          filmed(2, "When it unlocks, it plays as Original · Filmed.", episodeTitle),
        ],
      },
    ],
  };
}

function chargeForPublish(format) {
  if (format === "full") {
    if (state.purchasedCredits < 2) return false;
    state.purchasedCredits -= 2;
    return true;
  }
  if (format === "hybrid" && !creatorPro()) return false;
  if (weeklyRemaining() >= 1) {
    state.weeklyUsed += 1;
    return true;
  }
  if (state.purchasedCredits >= 1) {
    state.purchasedCredits -= 1;
    return true;
  }
  return false;
}

function storyErrors() {
  const errors = [];
  if (draft.title.trim().length < 2) errors.push("Add an episode title.");
  if (!draft.beats.some((beat) => beat.trim())) errors.push("Add at least one scene beat.");
  return errors;
}

function stepsHTML() {
  const labels = draft.path === "traditional" ? ["Upload", "Preview"] : ["Story", "Cast", "Format", "Preview"];
  return `<ol class="steps">${labels.map((label, index) => {
    const number = index + 1;
    const cls = number === draft.step ? "current" : number < draft.step ? "done" : "";
    return `<li class="${cls}"><strong>${number}</strong>${label}</li>`;
  }).join("")}</ol>`;
}

function storyHTML() {
  const placeholders = ["Opening image", "The turn", "What they say", "Cliffhanger"];
  return `<div class="btn-row" style="margin-bottom:12px"><button type="button" class="btn-ghost btn-block" data-action="fill-sample">Fill Sample Story</button></div>
    ${draft.showErrors && draft.errors.length ? `<div class="errors">${draft.errors.map(esc).join("<br>")}</div>` : ""}
    <label class="field"><span>Episode title</span><input type="text" data-field="title" maxlength="60" value="${esc(draft.title)}" placeholder="Episode title"></label>
    <label class="field"><span>Genre</span><select data-field="genre">${GENRES.map((genre) => `<option value="${esc(genre)}" ${draft.genre === genre ? "selected" : ""}>${esc(genre)}</option>`).join("")}</select></label>
    <label class="field"><span>Synopsis</span><textarea data-field="synopsis" maxlength="280" placeholder="What is this episode about?">${esc(draft.synopsis)}</textarea></label>
    ${draft.beats.map((beat, index) => `<label class="field"><span>Scene ${index + 1}</span><textarea data-field="beat" data-index="${index}" maxlength="140" placeholder="${esc(placeholders[index])}">${esc(beat)}</textarea></label>`).join("")}`;
}

function castHTML() {
  const locked = !creatorPro();
  const cards = state.characters.map((item) => {
    const on = !locked && draft.characterIds.includes(item.id);
    return `<button type="button" class="cast-card ${locked ? "is-locked" : ""}" data-action="toggle-character" data-id="${esc(item.id)}" aria-pressed="${on}">
      ${portraitSVG(item.id, item.hue)}
      <span><strong>${esc(item.name)}</strong><small>${esc(item.role)} · ${esc(item.voice)}${locked ? " · Creator Pro" : ""}</small></span>
    </button>`;
  }).join("");
  const form = locked ? "" : `<h3>Add a saved character</h3>
    <label class="field"><span>Name</span><input type="text" data-field="castName" maxlength="32" value="${esc(draft.castName)}" placeholder="Character name"></label>
    <label class="field"><span>Role</span><input type="text" data-field="castRole" maxlength="32" value="${esc(draft.castRole)}" placeholder="Lead, rival, narrator"></label>
    <label class="field"><span>Voice tone</span><select data-field="castVoice">${VOICES.map((voice) => `<option ${draft.castVoice === voice ? "selected" : ""}>${esc(voice)}</option>`).join("")}</select></label>
    ${draft.castError ? `<div class="errors">${esc(draft.castError)}</div>` : ""}
    <button type="button" class="btn-ghost btn-block" data-action="add-character">Save character</button>`;
  return `<h2>Saved characters</h2>
    ${locked ? `<div class="lock-banner"><p><strong>Saved Characters are a Creator Pro feature.</strong> Portraits, roles, and voice tones stay reusable across episodes when you simulate Creator Pro.</p><button type="button" class="btn-primary btn-block" data-action="goto-plans">View Creator Pro</button></div>` : `<p class="fine">Choose up to 3. They show up in the preview.</p>`}
    <div class="cast-grid">${cards}</div>
    ${form}
    <p class="fine">You can continue with an original cast${locked ? " on Free" : ""}.</p>`;
}

function formatCard(id, title, tag, copy) {
  const info = formatAvailability(id);
  const selected = draft.format === id;
  return `<button type="button" class="format-card ${selected ? "selected" : ""}" data-action="pick-format" data-format="${id}" aria-pressed="${selected}">
    <span class="price-tag">${esc(tag)}</span>
    <strong>${esc(title)}</strong>
    <p>${esc(copy)}</p>
    <p>${esc(info.reason)}</p>
  </button>`;
}

function formatHTML() {
  const remaining = weeklyRemaining();
  const limit = remaining === 0 ? `<div class="limit-banner">
      <p><strong>Weekly limit reached.</strong> ${creatorPro() ? "Creator Pro includes 3 hybrid episodes/week." : "Free includes 1 AI episode/week. Traditional uploads stay unlimited."} ${state.purchasedCredits > 0 ? "Illustrated or Hybrid can spend 1 purchased credit. Full AI Video spends 2." : "Upgrade to Creator Pro for 3 episodes/week, or grab an Extra Credits pack."}</p>
      <div class="btn-row">
        ${creatorPro() ? "" : '<button type="button" class="btn-ghost" data-action="goto-plans">Upgrade to Creator Pro</button>'}
        <button type="button" class="btn-primary" data-action="goto-packs">Get an Extra Credits pack</button>
      </div>
    </div>` : "";
  return `<h2>Production format</h2>
    <div class="balance-strip">
      <div class="balance-card"><span>Weekly Free Credits</span><strong>${remaining}</strong></div>
      <div class="balance-card"><span>Purchased Credits</span><strong>${state.purchasedCredits}</strong></div>
    </div>
    ${limit}
    <div class="format-list">
      ${formatCard("illustrated", "Illustrated + Voice", "Included in Free and Creator Pro", "Free includes 1 AI episode/week. Creator Pro includes it too. Painted scenes, Ken Burns motion, and voice subtitles.")}
      ${formatCard("hybrid", "Hybrid + AI Video Climax", "Included in Creator Pro · $14.99/mo", "3 hybrid episodes/week on Creator Pro, plus saved characters, analytics, and no ads.")}
      ${formatCard("full", "Full AI Video", "Requires Extra Credits · 2 credits", "Every scene renders as an AI Video climax. This spend uses purchased credits only.")}
    </div>`;
}

function previewHTML() {
  if (!draft.ready) {
    return `<div class="render-box" data-testid="render-box">
      <p class="eyebrow">Simulated render · $0</p>
      <p data-render-label>Casting voices…</p>
      <div class="bar"><div data-render-bar style="width:0%"></div></div>
      <p class="fine">No model is called. This is a local timing preview.</p>
    </div>`;
  }
  const palette = draft.path === "traditional" ? (draft.genre === "Thriller" ? "market" : "harbor") : (PALETTE_BY_GENRE[draft.genre] || "orchard");
  const costLine = draft.path === "traditional"
    ? "Publishing uses 0 AI credits. Unlimited on Free and Creator Pro."
    : (formatAvailability(draft.format).ok ? `Publishing ${formatAvailability(draft.format).reason.charAt(0).toLowerCase()}${formatAvailability(draft.format).reason.slice(1)}` : formatAvailability(draft.format).reason);
  return `<p class="fine">${esc(costLine)}</p>
    <div class="preview" style="--grade:${esc(gradeFor(palette))}">
      <div class="stage" data-stage></div>
      <div class="vignette"></div>
      <div class="grade"></div>
      <div class="preview-ui">
        <span class="${draft.path === "traditional" ? "origin-pill is-filmed" : "origin-pill is-ai"}">${draft.path === "traditional" ? "Original · Filmed" : "AI-Generated Drama"}</span>
        <span class="format-badge is-illustrated" data-format data-kind=""></span>
        <h3 class="preview-title">${esc(draft.title || "Untitled")}</h3>
        <p class="subtitle" data-subtitle></p>
        <div class="scrub"><input type="range" min="0" max="1000" value="0" data-action="seek" aria-label="Preview progress"></div>
        <div class="control-row">
          <button type="button" class="play-btn" data-action="toggle-play" data-play aria-label="Pause"><span data-play-icon>${ICON_PAUSE}</span></button>
          <span data-time>0:00</span>
        </div>
      </div>
      <div class="hold-icon" data-hold hidden>${ICON_PLAY}</div>
      <button type="button" class="tapcatch" data-action="toggle-play" tabindex="-1" aria-hidden="true"></button>
    </div>`;
}

function footerHTML() {
  if (!draft.path) return "";
  const last = draft.path === "traditional" ? 2 : 4;
  if (draft.step === 1) {
    return `<div class="wizard-footer"><button type="button" class="btn-ghost" data-action="back">Back</button><button type="button" class="btn-primary" data-action="next">Next</button></div>`;
  }
  if (draft.step === last) {
    return `<div class="wizard-footer">
      <button type="button" class="btn-ghost" data-action="back">Back</button>
      <button type="button" class="btn-primary" data-action="publish" ${draft.ready ? "" : "disabled"}>Publish to Feed (Demo)</button>
    </div>`;
  }
  const avail = formatAvailability(draft.format);
  const disabled = draft.path !== "traditional" && draft.step === 3 && !avail.ok ? "disabled" : "";
  const label = draft.path !== "traditional" && draft.step === 3 ? "Render preview" : "Next";
  return `<div class="wizard-footer">
    <button type="button" class="btn-ghost" data-action="back">Back</button>
    <button type="button" class="btn-primary" data-action="next" ${disabled}>${label}</button>
  </div>`;
}

function gateHTML() {
  return `<div class="path-list">
    <button type="button" class="format-card path-card" data-action="choose-path" data-path="traditional">
      <span class="price-tag">0 AI credits · unlimited</span>
      <strong>Traditional Upload (No AI)</strong>
      <p>Upload a vertical clip up to 90 seconds, or use a sample. Free on every plan, including Free and Creator Pro. Publishes as Original · Filmed.</p>
    </button>
    <button type="button" class="format-card path-card" data-action="choose-path" data-path="ai">
      <span class="price-tag">Uses your AI episode quota</span>
      <strong>Create with AI</strong>
      <p>The four-step studio: story, saved characters, Illustrated + Voice, Hybrid climax, or Full AI Video. Publishes as AI-Generated Drama.</p>
    </button>
  </div>`;
}

function uploadHTML() {
  const selected = SAMPLE_CLIPS[draft.clipId];
  return `${draft.showErrors && draft.errors.length ? `<div class="errors">${draft.errors.map(esc).join("<br>")}</div>` : ""}
    <h2>Traditional Upload (No AI)</h2>
    <p class="fine">Costs <strong>0 AI credits</strong>. Unlimited on Free and Creator Pro. Vertical clips only, 90 seconds max.</p>
    <div class="path-list">
      ${Object.values(SAMPLE_CLIPS).map((clip) => `<button type="button" class="format-card ${draft.clipId === clip.id ? "selected" : ""}" data-action="pick-clip" data-clip="${clip.id}" aria-pressed="${draft.clipId === clip.id}"><strong>${esc(clip.title)}</strong><p>${esc(clip.blurb)} · ${clip.duration}s sample</p></button>`).join("")}
    </div>
    <label class="field"><span>Or choose a vertical clip</span><input type="file" accept="video/*" data-field="clipfile"></label>
    ${draft.fileName ? `<p class="fine">Selected file: ${esc(draft.fileName)}${draft.duration ? ` · ${Math.round(draft.duration)}s` : ""}</p>` : ""}
    ${draft.fileError ? `<div class="errors">${esc(draft.fileError)}</div>` : ""}
    <label class="field"><span>Series title</span><input type="text" data-field="title" maxlength="60" value="${esc(draft.title)}" placeholder="Series title"></label>
    <label class="field"><span>Genre</span><select data-field="genre">${GENRES.map((genre) => `<option value="${esc(genre)}" ${draft.genre === genre ? "selected" : ""}>${esc(genre)}</option>`).join("")}</select></label>
    <label class="field"><span>Episode title</span><input type="text" data-field="episodeTitle" maxlength="60" value="${esc(draft.episodeTitle)}" placeholder="Episode title"></label>
    <label class="field"><span>Episode number</span><input type="text" data-field="episodeNumber" maxlength="3" value="${esc(draft.episodeNumber)}" placeholder="1"></label>
    ${selected ? `<p class="fine">Sample ready. You can still rename the series before you publish.</p>` : ""}`;
}

function renderCreate() {
  const screen = document.querySelector('[data-screen="create"]');
  let body = gateHTML();
  if (draft.path === "traditional") body = draft.step === 1 ? uploadHTML() : previewHTML();
  else if (draft.path === "ai") body = draft.step === 1 ? storyHTML() : draft.step === 2 ? castHTML() : draft.step === 3 ? formatHTML() : previewHTML();
  const steps = draft.path ? stepsHTML() : "";
  screen.innerHTML = `<div class="wizard-scroll"><p class="page-kicker"><span data-brand></span> Studio</p><h2 class="page-title">Create</h2>${modeToggleHTML()}${steps}${body}</div>${footerHTML()}`;
  applyBrand(screen);
  syncChrome();
  const previewStep = draft.path === "traditional" ? 2 : 4;
  if (draft.path && draft.step === previewStep && !draft.ready && !draft.rendering) {
    draft.rendering = true;
    startRender();
  } else if (draft.path && draft.step === previewStep && draft.ready) {
    player.sceneKey = "";
    beginPreviewPlayback(player.mode !== "preview");
  }
}

function modeToggleHTML() {
  return `<div class="mode-toggle" role="group" aria-label="App mode" style="margin-bottom:12px">
    <button type="button" data-action="set-mode" data-mode="viewer" aria-pressed="${state.appMode === "viewer"}">Viewer Mode</button>
    <button type="button" data-action="set-mode" data-mode="creator" aria-pressed="${state.appMode === "creator"}">Creator Mode</button>
  </div>`;
}

function startRender() {
  const token = ++draft.renderToken;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const total = reduced ? 420 : 2600;
  const started = performance.now();
  const phases = draft.path === "traditional"
    ? ["Checking the frame…", "Reading the 90-second cut…", "Posting Original · Filmed…"]
    : ["Casting voices…", "Painting scenes…", "Timing subtitles…", "Rendering the climax…"];
  function frame(now) {
    if (token !== draft.renderToken) return;
    const progress = Math.min(1, (now - started) / total);
    const label = document.querySelector("[data-render-label]");
    const bar = document.querySelector("[data-render-bar]");
    if (label) label.textContent = phases[Math.min(phases.length - 1, Math.floor(progress * phases.length))];
    if (bar) bar.style.width = `${progress * 100}%`;
    if (progress < 1) window.requestAnimationFrame(frame);
    else {
      draft.rendering = false;
      draft.ready = true;
      renderCreate();
    }
  }
  window.requestAnimationFrame(frame);
}

function beginPreviewPlayback(reset) {
  player.mode = "preview";
  player.preview = draft.path === "traditional" ? composeTraditional("preview-draft") : composeDrama("preview-draft");
  if (reset) {
    player.offset = 0;
    player.anchor = performance.now();
    player.playing = true;
    player.sceneKey = "";
  }
  updateFrame(true);
  ensureTick();
}

function uploadErrors() {
  const errors = [];
  if (draft.title.trim().length < 2) errors.push("Add a series title.");
  if (draft.episodeTitle.trim().length < 2) errors.push("Add an episode title.");
  if (!draft.clipId && !draft.fileName) errors.push("Choose a sample clip or a video file.");
  if (draft.fileError) errors.push(draft.fileError);
  if (draft.duration > 90) errors.push("Clips must be 90 seconds or shorter.");
  return errors;
}

function goNext() {
  if (draft.path === "traditional" && draft.step === 1) {
    draft.errors = uploadErrors();
    draft.showErrors = draft.errors.length > 0;
    if (draft.showErrors) {
      renderCreate();
      return;
    }
    draft.ready = false;
    draft.rendering = false;
    draft.step = 2;
    renderCreate();
    return;
  }
  if (draft.step === 1) {
    draft.errors = storyErrors();
    draft.showErrors = draft.errors.length > 0;
    if (draft.showErrors) {
      renderCreate();
      return;
    }
    draft.step = 2;
    renderCreate();
    return;
  }
  if (draft.path === "traditional") return;
  if (draft.step === 2) {
    draft.step = 3;
    if (!formatAvailability(draft.format).ok) {
      const fallback = ["illustrated", "hybrid", "full"].find((format) => formatAvailability(format).ok);
      if (fallback) draft.format = fallback;
    }
    renderCreate();
    return;
  }
  if (draft.step === 3) {
    if (!formatAvailability(draft.format).ok) {
      toast(formatAvailability(draft.format).reason);
      return;
    }
    draft.ready = false;
    draft.rendering = false;
    draft.step = 4;
    renderCreate();
  }
}

function goBack() {
  draft.renderToken += 1;
  draft.rendering = false;
  if (player.mode === "preview") {
    player.playing = false;
    player.mode = "feed";
  }
  if (draft.step <= 1) {
    draft.path = null;
    draft.step = 1;
    draft.ready = false;
    renderCreate();
    return;
  }
  draft.step -= 1;
  renderCreate();
}

function fillSample() {
  draft.title = SAMPLE_STORY.title;
  draft.genre = SAMPLE_STORY.genre;
  draft.synopsis = SAMPLE_STORY.synopsis;
  draft.beats = SAMPLE_STORY.beats.slice();
  draft.showErrors = false;
  draft.errors = [];
  draft.ready = false;
  draft.path = "ai";
  draft.step = 1;
  renderCreate();
  toast("Sample story loaded.");
}

function toggleCharacter(id) {
  if (!creatorPro()) {
    toast("Saved Characters are a Creator Pro feature.");
    return;
  }
  const selected = new Set(draft.characterIds);
  if (selected.has(id)) selected.delete(id);
  else if (selected.size >= 3) {
    toast("You can feature up to 3 saved characters.");
    return;
  } else selected.add(id);
  draft.characterIds = [...selected];
  renderCreate();
}

function addCharacter() {
  if (!creatorPro()) return;
  const name = (document.querySelector("[data-field=castName]")?.value || draft.castName).trim();
  const role = (document.querySelector("[data-field=castRole]")?.value || draft.castRole).trim() || "Original";
  const voice = document.querySelector("[data-field=castVoice]")?.value || draft.castVoice || "Warm";
  if (name.length < 2) {
    draft.castError = "Name the character to save them.";
    renderCreate();
    return;
  }
  const id = `c-${Date.now()}`;
  state.characters.push({ id, name, role, voice, hue: hueFrom(name) });
  if (draft.characterIds.length < 3) draft.characterIds.push(id);
  draft.castName = "";
  draft.castRole = "";
  draft.castError = "";
  draft.castVoice = voice;
  save();
  renderCreate();
  toast("Character saved for this demo profile.");
}

function pickFormat(format) {
  const info = formatAvailability(format);
  if (!info.ok) {
    toast(info.reason);
    return;
  }
  draft.format = format;
  draft.ready = false;
  renderCreate();
}

function publishDraft() {
  if (!draft.ready || draft.publishing) return;
  const traditional = draft.path === "traditional";
  if (!traditional && (!formatAvailability(draft.format).ok || !chargeForPublish(draft.format))) {
    toast("Not enough credits for this format.");
    renderCreate();
    return;
  }
  draft.publishing = true;
  const drama = traditional ? composeTraditional(`user-${Date.now()}`) : composeDrama(`user-${Date.now()}`);
  state.userDramas.unshift(drama);
  state.boosts[drama.id] = { current: 0, supporters: [] };
  state.comments[drama.id] = [];
  state.likes[drama.id] = false;
  state.likeCounts[drama.id] = 0;
  state.activeEpisode[drama.id] = 1;
  save();
  draft.renderToken += 1;
  draft = freshDraft();
  player.dramaId = null;
  player.mode = "feed";
  player.playing = false;
  player.sceneKey = "";
  player.preview = null;
  renderFeed();
  showTab("watch");
  scrollToDrama(drama.id);
  toast("Published to your feed (demo).");
}

function setMode(mode) {
  if (mode !== "viewer" && mode !== "creator") return;
  state.appMode = mode;
  save();
  syncChrome();
  document.querySelectorAll("[data-ad]").forEach((el) => { el.hidden = !adsOn(); });
  if (currentTab === "plans") renderPlans();
  if (currentTab === "create") renderCreate();
  toast(mode === "creator" ? "Creator Mode. Quotas, uploads, and earnings are on this profile." : "Viewer Mode. Plans here are Free and Viewer Plus.");
}

function setViewerPlan(plan) {
  if (plan !== "free" && plan !== "plus") return;
  state.viewerPlan = plan;
  state.appMode = "viewer";
  save();
  document.querySelectorAll("[data-ad]").forEach((el) => { el.hidden = !adsOn(); });
  toast(plan === "plus" ? "Viewer Plus is on. Ad-free and Early access. $0 charged." : "Viewer plan set to Free. $0 charged.");
  renderPlans();
  syncChrome();
}

function setCreatorPlan(plan) {
  if (plan !== "free" && plan !== "pro") return;
  state.creatorPlan = plan;
  state.appMode = "creator";
  save();
  document.querySelectorAll("[data-ad]").forEach((el) => { el.hidden = !adsOn(); });
  toast(plan === "pro" ? "Creator Pro is on. 3 hybrid episodes/week, saved characters, analytics, no ads. $0 charged." : "Creator plan set to Free. $0 charged.");
  if (currentTab === "create") renderCreate();
  renderPlans();
  syncChrome();
}

function setFilter(filter) {
  if (!["all", "filmed", "ai"].includes(filter)) return;
  state.feedFilter = filter;
  save();
  syncChrome();
  renderFeed();
  const visible = getVisibleDramas();
  if (!visible.length) return;
  if (!visible.some((drama) => drama.id === player.dramaId)) scrollToDrama(visible[0].id);
  else {
    sizeCards();
    alignFeed(player.dramaId);
    updateFrame(true);
  }
}

function plansHTML() {
  const you = earningsFor("you");
  const allowance = weeklyAllowance();
  const remaining = weeklyRemaining();
  const usedShown = Math.min(state.weeklyUsed, allowance);
  const pct = allowance ? Math.min(100, (state.weeklyUsed / allowance) * 100) : 0;
  const yours = state.userDramas.length
    ? `<div class="your-list">${state.userDramas.map((drama) => `<button type="button" class="your-btn" data-action="open-drama" data-id="${esc(drama.id)}"><strong>${esc(drama.title)}</strong><small>${esc(drama.genre)} · ${esc(originLabel(drama))}</small></button>`).join("")}</div>`
    : '<p class="empty">No episodes published yet. Create one in the studio.</p>';
  const creatorBlock = state.appMode === "creator" ? `
    <div class="meter">
      <div class="meter-top"><span>Weekly AI episode quota</span><span>${usedShown} / ${allowance} used</span></div>
      <div class="bar" role="meter" aria-valuemin="0" aria-valuemax="${allowance}" aria-valuenow="${usedShown}" aria-label="Weekly AI episodes used"><div style="width:${pct}%"></div></div>
      <p>Weekly Free Credits remaining: <strong data-testid="weekly-remaining">${remaining}</strong></p>
      <p class="fine">${creatorPro() ? "Creator Pro includes 3 hybrid AI episodes/week, saved characters, analytics, and no ads. Traditional uploads stay unlimited." : "Free includes 1 AI episode/week and unlimited traditional uploads."}</p>
    </div>
    <div class="section-head"><h2>Creator Earnings</h2><p class="fine" data-testid="followers">${you.followers} followers · <span data-testid="subscribers">${you.subs} paid subscribers</span></p></div>
    <div class="earn-banner" data-testid="keep-rate">Creators keep 90% of net revenue (after payment processing fees)</div>
    <div class="earn-grid">
      <article class="earn-card">
        <span>Followers</span><strong>${you.followers}</strong>
        <p class="fine">Free follows. They do not pay and they are not part of the revenue math.</p>
      </article>
      <article class="earn-card">
        <span>Paid subscribers · $2.99/mo</span><strong>${you.subs}</strong>
        <p class="fine">Gross ${money(you.subGross)}. Processing ${money(you.subFee)}. Net ${money(you.subNet)}. Your 90% is ${money(you.subKeep)}.</p>
      </article>
      <article class="earn-card" data-testid="ad-share">
        <span>Ad revenue share</span><strong>${money(you.adKeep)}</strong>
        <p class="fine">This is a share of actual ad revenue on verified views, not a flat rate per view. Raw plays this month: ${AUTHORS.you.viewsRaw.toLocaleString("en-US")}. Verified views: ${AUTHORS.you.viewsVerified.toLocaleString("en-US")}. A view counts only after 3 seconds of real playback and a device check. More than 40 plays a minute from one device are excluded. Gross ad pool ${money(you.grossAds)}. Processing ${money(you.adFee)}. Net ${money(you.adNet)}. Your 90% is ${money(you.adKeep)}.</p>
      </article>
      <article class="earn-card"><span>Estimated this month</span><strong data-testid="earnings-total">${money(you.total)}</strong></article>
    </div>
    ${creatorPro() ? `<div class="section-head"><h2>Analytics</h2></div><div class="earn-card"><p>Completion 68% · Saves 214 · Verified view rate 76%. Simulated for Creator Pro.</p></div>` : `<div class="lock-banner"><p><strong>Analytics is a Creator Pro feature.</strong> Upgrade to see completion, saves, and the verified view rate.</p></div>`}
    <div class="section-head" id="plan-cards"><h2>Creator Plans</h2></div>
    <div class="plan-list">
      ${planCard("set-creator-plan", "free", state.creatorPlan === "free", "Free", "$0/mo", ["1 AI episode/week", "Unlimited traditional uploads", "Simulated ads"], "Use Free")}
      ${planCard("set-creator-plan", "pro", state.creatorPlan === "pro", "Creator Pro", "$14.99/mo", ["3 Hybrid AI episodes/week", "Saved characters", "Analytics", "No ads"], "Use Creator Pro")}
    </div>` : `
    <div class="section-head" id="plan-cards"><h2>Viewer Plans</h2><p class="fine">More affordable than creating. Switch to Creator Mode for upload quotas and earnings.</p></div>
    <div class="plan-list">
      ${planCard("set-viewer-plan", "free", state.viewerPlan === "free", "Free", "$0/mo", ["Watch the full feed", "Simulated ads", "Follow creators for free"], "Use Free")}
      ${planCard("set-viewer-plan", "plus", state.viewerPlan === "plus", "Viewer Plus", "$4.99/mo", ["Ad-free", "Early access"], "Use Viewer Plus")}
    </div>
    <p class="fine">Early access marks episode 3 and later while Viewer Plus is on. $0 is charged in this prototype.</p>`;
  return `<div class="plans-scroll">
    <p class="page-kicker"><span data-brand></span></p>
    <div class="profile">
      ${portraitSVG("jordan", 48)}
      <div>
        <h2>Jordan Hale</h2>
        <p class="fine">${state.appMode === "creator" ? "Creator Mode" : "Viewer Mode"} · ${state.appMode === "creator" ? (creatorPro() ? "Creator Pro" : "Free") : (viewerPlus() ? "Viewer Plus" : "Free")}</p>
        <button type="button" class="btn-ghost" data-action="author" data-author="you">Open your author profile</button>
      </div>
    </div>
    <p class="fine">Prototype toggles. No payment is made.</p>
    ${modeToggleHTML()}
    ${creatorBlock}
    <div class="meter">
      <div class="meter-top"><span>Purchased Extra Credits</span><strong data-testid="purchased-balance">${state.purchasedCredits}</strong></div>
      <p class="fine">1 credit produces 1 Illustrated or Hybrid episode. Full AI Video costs 2. Only purchased credits can be donated, and they cannot be redeemed for cash.</p>
    </div>
    ${state.appMode === "creator" ? `<div class="section-head"><h2>Your episodes</h2></div>${yours}` : ""}
    <div class="section-head" id="packs"><h2>Extra Credits</h2><p class="fine">Priced in episodes. No opaque coins. A pack adds purchased credits you can donate or spend on AI episodes.</p></div>
    <div class="pack-list">
      <button type="button" class="pack-card" data-action="buy-pack" data-pack="3"><strong>+3 Episodes · $4.99</strong><small class="fine">Tap for simulated checkout</small></button>
      <button type="button" class="pack-card" data-action="buy-pack" data-pack="8"><strong>+8 Episodes · $9.99</strong><small class="fine">Tap for simulated checkout</small></button>
    </div>
    <div class="section-head"><h2>Demo data</h2></div>
    ${resetArmed
      ? '<div class="btn-row"><button type="button" class="btn-ghost" data-action="reset-cancel">Cancel</button><button type="button" class="btn-danger" data-action="reset-confirm">Confirm reset</button></div>'
      : '<button type="button" class="btn-danger btn-block" data-action="reset-ask">Reset Demo Data</button><p class="fine">Clears likes, comments, boosts, credits, follows, subscriptions, plans, and episodes you published.</p>'}
  </div>`;
}

function planCard(action, id, current, name, fee, perks, label) {
  return `<article class="plan-card ${current ? "current" : ""}">
    <header><h3>${name}</h3><span class="fee">${fee}</span></header>
    <ul>${perks.map((perk) => `<li>${perk}</li>`).join("")}</ul>
    <button type="button" class="${current ? "btn-ghost" : "btn-primary"} btn-block" data-action="${action}" data-plan="${id}" ${current ? "disabled" : ""}>${current ? "Current plan" : label}</button>
  </article>`;
}

function renderPlans() {
  const screen = document.querySelector('[data-screen="plans"]');
  screen.innerHTML = plansHTML();
  applyBrand(screen);
}

function resetDemo() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (error) { /* ignore */ }
  state = seedState();
  draft.renderToken += 1;
  draft = freshDraft();
  resetArmed = false;
  pendingPack = null;
  player.dramaId = null;
  player.mode = "feed";
  player.playing = false;
  player.sceneKey = "";
  player.preview = null;
  closeModal();
  renderFeed();
  showTab("plans");
  toast("Demo data reset.");
}

function openAuthor(authorId) {
  const author = AUTHORS[authorId];
  if (!author) return;
  const following = Boolean(state.following[authorId]);
  const subscribed = Boolean(state.subscribed[authorId]);
  const series = getAllDramas().filter((drama) => drama.authorId === authorId);
  openModal(`<div class="overlay"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="author-title" data-testid="author-sheet">
    <div class="grabber"></div>
    <div class="sheet-head">
      <div class="profile">${portraitSVG(`${authorId}-sheet`, author.hue)}
        <div><p class="eyebrow">${esc(author.handle)}</p><h2 id="author-title">${esc(author.name)}</h2></div>
      </div>
      <button type="button" class="icon-btn" data-action="close-modal" data-autofocus aria-label="Close">×</button>
    </div>
    <p>${esc(author.bio)}</p>
    <div class="balances">
      <div class="balance-card"><span>Followers</span><strong data-testid="author-followers">${followerCount(authorId)}</strong></div>
      <div class="balance-card"><span>Paid subscribers</span><strong data-testid="author-subscribers">${subscriberCount(authorId)}</strong></div>
    </div>
    <div class="btn-row">
      <button type="button" class="btn-ghost" data-action="follow" data-author="${esc(authorId)}" aria-pressed="${following}">${following ? "Following" : "Follow"}</button>
      <button type="button" class="btn-primary" data-action="subscribe" data-author="${esc(authorId)}" ${subscribed ? "disabled" : ""}>${subscribed ? "Subscribed" : "Subscribe ($2.99/mo)"}</button>
    </div>
    <h3>Series</h3>
    <div class="your-list">${series.map((drama) => `<button type="button" class="your-btn" data-action="open-drama" data-id="${esc(drama.id)}"><strong>${esc(drama.title)}</strong><small>${esc(originLabel(drama))}</small></button>`).join("") || '<p class="empty">No series yet.</p>'}</div>
  </div></div>`);
}

function toggleFollow(authorId) {
  if (!AUTHORS[authorId]) return;
  state.following[authorId] = !state.following[authorId];
  save();
  refreshAuthor(authorId);
  toast(state.following[authorId] ? `Following ${AUTHORS[authorId].name}. Free.` : `Unfollowed ${AUTHORS[authorId].name}.`);
}

function openSubscribe(authorId) {
  const author = AUTHORS[authorId];
  if (!author) return;
  if (state.subscribed[authorId]) {
    toast(`You already subscribe to ${author.name}.`);
    return;
  }
  openModal(`<div class="overlay"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
    <div class="grabber"></div>
    <div class="sheet-head">
      <h2 id="checkout-title">Prototype Simulation — $0 charged</h2>
      <button type="button" class="icon-btn" data-action="close-modal" data-autofocus aria-label="Close">×</button>
    </div>
    <p class="lede">This is a demo checkout. Nothing is charged and no payment is processed.</p>
    <p class="goal-line">Subscribe to ${esc(author.name)} · $2.99/mo</p>
    <p>Paid subscribers are part of creator earnings. Creators keep 90% of net revenue after payment processing fees.</p>
    <div class="btn-row">
      <button type="button" class="btn-ghost" data-action="close-modal">Cancel</button>
      <button type="button" class="btn-primary" data-action="confirm-subscribe" data-author="${esc(authorId)}">Subscribe · $0 charged</button>
    </div>
  </div></div>`);
}

function confirmSubscribe(authorId) {
  if (!AUTHORS[authorId] || state.subscribed[authorId]) return;
  state.subscribed[authorId] = true;
  save();
  closeModal();
  refreshAuthor(authorId);
  if (currentTab === "plans") renderPlans();
  toast(`Subscribed to ${AUTHORS[authorId].name}. $0 charged.`);
}

function refreshAuthor(authorId) {
  getVisibleDramas().forEach((drama) => {
    if (drama.authorId === authorId) updateCardMeta(getCard(drama.id), drama);
  });
  if (document.querySelector("[data-testid=author-sheet]")) openAuthor(authorId);
}

function readClipFile(file) {
  draft.clipId = "";
  draft.fileName = file.name;
  draft.fileError = "";
  draft.duration = 0;
  const url = URL.createObjectURL(file);
  const video = document.createElement("video");
  video.preload = "metadata";
  video.onloadedmetadata = () => {
    draft.duration = Number.isFinite(video.duration) ? video.duration : 0;
    URL.revokeObjectURL(url);
    draft.fileError = draft.duration > 90 ? "Clips must be 90 seconds or shorter." : "";
    renderCreate();
  };
  video.onerror = () => {
    URL.revokeObjectURL(url);
    draft.fileError = "Could not read that clip on this device. Use a sample clip instead.";
    renderCreate();
  };
  video.src = url;
}

function toggleLike(id) {
  const drama = getDrama(id);
  if (!drama) return;
  state.likes[id] = !state.likes[id];
  state.likeCounts[id] = (state.likeCounts[id] || 0) + (state.likes[id] ? 1 : -1);
  save();
  const card = getCard(id);
  updateCardMeta(card, drama);
  const button = card ? card.querySelector(".like-btn") : null;
  if (button && state.likes[id]) {
    button.classList.remove("pop");
    void button.offsetWidth;
    button.classList.add("pop");
  }
}

function onClick(event) {
  if (event.target.classList && event.target.classList.contains("overlay")) {
    closeModal();
    return;
  }
  const el = event.target.closest("[data-action]");
  if (!el || el.disabled) return;
  const action = el.dataset.action;
  if (action === "seek") return;
  if (action === "tab") showTab(el.dataset.tab);
  else if (action === "prev-drama") stepDrama(-1);
  else if (action === "next-drama") stepDrama(1);
  else if (action === "like") toggleLike(el.dataset.id);
  else if (action === "comments") openComments(el.dataset.id);
  else if (action === "episodes") openEpisodes(el.dataset.id);
  else if (action === "boost") openBoost(el.dataset.id || player.dramaId);
  else if (action === "watch-unlocked") watchUnlocked(el.dataset.id || player.dramaId);
  else if (action === "toggle-play") {
    const card = el.closest(".card");
    if (card && player.mode === "feed" && card.dataset.drama !== player.dramaId) scrollToDrama(card.dataset.drama);
    else togglePlay();
  } else if (action === "close-modal") closeModal();
  else if (action === "donate") donate(el.dataset.id, el.dataset.amount);
  else if (action === "goto-packs") gotoPacks();
  else if (action === "goto-plans") {
    closeModal();
    showTab("plans");
  } else if (action === "play-episode") playEpisode(el.dataset.id, el.dataset.ep);
  else if (action === "fill-sample") fillSample();
  else if (action === "next") goNext();
  else if (action === "back") goBack();
  else if (action === "pick-format") pickFormat(el.dataset.format);
  else if (action === "toggle-character") toggleCharacter(el.dataset.id);
  else if (action === "add-character") addCharacter();
  else if (action === "publish") publishDraft();
  else if (action === "set-mode") setMode(el.dataset.mode);
  else if (action === "set-filter") setFilter(el.dataset.filter);
  else if (action === "set-viewer-plan") setViewerPlan(el.dataset.plan);
  else if (action === "set-creator-plan") setCreatorPlan(el.dataset.plan);
  else if (action === "choose-path") {
    draft.path = el.dataset.path === "traditional" ? "traditional" : "ai";
    draft.step = 1;
    draft.ready = false;
    draft.rendering = false;
    renderCreate();
  } else if (action === "pick-clip") {
    const clip = SAMPLE_CLIPS[el.dataset.clip];
    if (!clip) return;
    draft.clipId = clip.id;
    draft.fileName = "";
    draft.fileError = "";
    draft.duration = clip.duration;
    if (!draft.title) draft.title = clip.title;
    if (!draft.episodeTitle) draft.episodeTitle = clip.episodeTitle;
    draft.genre = clip.genre;
    draft.episodeNumber = String(clip.episodeNumber);
    renderCreate();
  } else if (action === "author") openAuthor(el.dataset.author);
  else if (action === "follow") toggleFollow(el.dataset.author);
  else if (action === "subscribe") openSubscribe(el.dataset.author);
  else if (action === "confirm-subscribe") confirmSubscribe(el.dataset.author);
  else if (action === "buy-pack") openCheckout(el.dataset.pack);
  else if (action === "confirm-pack") confirmPack();
  else if (action === "reset-ask") {
    resetArmed = true;
    renderPlans();
  } else if (action === "reset-cancel") {
    resetArmed = false;
    renderPlans();
  } else if (action === "reset-confirm") resetDemo();
  else if (action === "open-drama") {
    state.feedFilter = "all";
    closeModal();
    showTab("watch");
    renderFeed();
    syncChrome();
    scrollToDrama(el.dataset.id);
  }
}

function onInput(event) {
  const field = event.target.dataset ? event.target.dataset.field : "";
  if (field === "beat") draft.beats[Number(event.target.dataset.index)] = event.target.value;
  else if (field === "title" || field === "synopsis" || field === "castName" || field === "castRole" || field === "episodeTitle" || field === "episodeNumber") draft[field] = event.target.value;
  if (event.target.matches && event.target.matches("[data-action=seek]")) {
    const card = event.target.closest(".card");
    if (card && player.mode === "feed" && card.dataset.drama !== player.dramaId) return;
    seekFraction(Number(event.target.value) / 1000);
  }
}

function onChange(event) {
  const field = event.target.dataset ? event.target.dataset.field : "";
  if (field === "genre") draft.genre = event.target.value;
  if (field === "castVoice") draft.castVoice = event.target.value;
  if (field === "clipfile" && event.target.files && event.target.files[0]) readClipFile(event.target.files[0]);
}

function onSubmit(event) {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.hasAttribute("data-comment-form")) return;
  event.preventDefault();
  const id = form.dataset.drama;
  const text = form.querySelector("textarea").value.trim();
  if (!text) return;
  commentsOf(id).unshift({ author: "You", text, when: "now" });
  save();
  const drama = getDrama(id);
  updateCardMeta(getCard(id), drama);
  openComments(id);
  toast("Comment posted (demo).");
}

function onKey(event) {
  if (event.key === "Escape" && modalOpen()) {
    closeModal();
    return;
  }
  const tag = document.activeElement ? document.activeElement.tagName : "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  if (modalOpen()) return;
  if (event.key === "ArrowDown") {
    event.preventDefault();
    stepDrama(1);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    stepDrama(-1);
  } else if (event.code === "Space") {
    event.preventDefault();
    togglePlay();
  }
}

function endScrub() {
  if (!scrubbing) return;
  scrubbing = false;
  updateFrame(true);
}

function init() {
  document.title = `${BRAND_NAME} — AI Short Dramas`;
  const meta = document.querySelector('meta[name="application-name"]');
  if (meta) meta.setAttribute("content", BRAND_NAME);
  document.getElementById("app").innerHTML = shellHTML();
  applyBrand(document);
  document.addEventListener("click", onClick);
  document.addEventListener("input", onInput);
  document.addEventListener("change", onChange);
  document.addEventListener("submit", onSubmit);
  document.addEventListener("keydown", onKey);
  document.addEventListener("pointerdown", (event) => {
    if (event.target.matches && event.target.matches("[data-action=seek]")) scrubbing = true;
  });
  window.addEventListener("pointerup", endScrub);
  window.addEventListener("pointercancel", endScrub);
  window.addEventListener("resize", () => {
    sizeCards();
    if (player.mode === "feed" && player.dramaId) alignFeed(player.dramaId);
  });
  renderFeed();
  showTab("watch");
  window.requestAnimationFrame(() => {
    sizeCards();
    if (player.dramaId) alignFeed(player.dramaId);
  });
}

init();
