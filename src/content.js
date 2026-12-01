// ============================================================
//  EDIT THIS FILE for the site's general text.
//  Private things (poems, photos, letter) live in the private/ folder,
//  which is encrypted with the PIN and never uploaded. See README.
// ============================================================

export const content = {
  partnerName: "Tsuki",
  yourName: "Marco",

  // ---- 1. PIN lock ----------------------------------------------------
  // The PIN is never stored in the site. The poems, photos and letter are
  // encrypted with a key made from it, so the right PIN is the only way in.
  // To change the PIN: edit private/pin.txt and run `npm run encrypt`.
  pin: {
    length: 12,
    title: "This is only for you",
    hint: "Hint: the date and time we became us (MMDDYYYYhhmm)",
    wrong: "Not quite, my love. Try again 💭",
  },

  // ---- 2. Do you love me? ---------------------------------------------
  loveMe: {
    question: "Do you love me?",
    yes: "Yes, of course!",
    no: "No",
    noReactions: [
      "Hmm, that button seems shy.",
      "Are you sure? Think of all our memories!",
      "Nice try.",
      "The No button has left the chat.",
    ],
    afterYes: "I knew it. I love you more!",
  },

  // ---- 3. Box of memories ---------------------------------------------
  box: {
    title: "A box of our memories",
    hint: "Tap the box to open it",
    opened: "Open each one in order. The last one is a letter.",
    // The box stays locked until this moment: midnight at the start of Dec 6 (our first anniversary).
    // Written with the +08:00 Philippine offset so it's the same instant in any time zone.
    opensAt: "2026-12-06T00:00:00+08:00",
    countdownNote: "Our box opens on our anniversary, Dec 6 at 12:00 AM (midnight)",
    notYet: "Not yet, love. Wait for it 💛",
  },

  // ---- 4. Poems (text lives in poems.js) -------------------------------
  poemsIntro: {
    title: "Mga tula para sa 'yo",
    subtitle: "Every poem I wrote for you this year.",
  },

  // ---- 5. Photos: edit private/photos.js (encrypted, see README) ----

  // ---- 6. Rate me as your partner (1 to 5 stars each) ------------------
  rate: {
    title: "Rate me as your partner",
    subtitle: "Be honest... but not too honest 😌",
    questions: [
      "How good am I at making you laugh?",
      "How good are my hugs?",
      "How well do I remember the little things you love?",
      "How patient am I when you're in tampo mode?",
      "How good am I at surprising you?",
      "How safe and at peace do you feel with me?",
      "How well do I listen when you need to talk?",
      "Rate my effort on the long trips to see you in Bulacan",
      "How good is my cravings delivery service (ice cream, siomai, donuts)?",
      "How supportive am I of your dreams and your review?",
      "How good am I at saying sorry first?",
      "Overall, how happy are you being my partner?",
    ],
    // Shown after the last answer, picked by the average score
    results: [
      { min: 4.5, text: "Perfect score! You're stuck with me forever 💍" },
      { min: 3.5, text: "Almost perfect. I'll keep working on the rest, promise." },
      { min: 0, text: "Noted, love. Give me another year to earn all the stars ⭐" },
    ],
  },

  // ---- 7. Claw machine that ends with the couple ring ------------------
  // The claw swings left and right; tap DROP to grab. Plushies are cute
  // but not the prize. Grabbing the ring box opens it with the message below.
  game: {
    title: "One last game",
    subtitle: "Win the prize from the claw machine. Tap DROP when the claw is above it.",
    prizes: ["🧸", "🐥", "🌻", "🐱"], // plushies around the ring box
    plushyLines: [
      "Aww, cute! But that's not the real prize 😉",
      "Another plushy for your collection! Keep going…",
      "So cute, but there's something shinier in there ✨",
    ],
    missLines: ["So close! Try again", "Almost! Aim for the box 🎯", "Whoops, the claw slipped!"],
    ringTitle: "You won the grand prize 💍",
    ringMessage: "This one is real. Look up, my love. I have something for you.",
  },

  // ---- 8. Envelope letter: edit private/letter.js (encrypted) ----

  finale: "Happy anniversary. Here's to forever with you.",

  // Optional background music: e.g. "media/our-song.mp3"
  music: "",
};
