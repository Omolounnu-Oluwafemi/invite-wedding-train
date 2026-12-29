// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change names, wording and music.
//  Everything the guest reads lives here.
// ─────────────────────────────────────────────────────────────

export const COUPLE = {
  bride: 'Oluwatoyosi',
  groom: 'Oluwafemi',
  tagline: 'Eternal Love',
};

// The song in /public. Swap the file (keep the name) or change this path.
export const MUSIC_SRC = '/music.mp3';
export const MUSIC_VOLUME = 0.50;

export const ENVELOPE_TEXT = {
  top: "I've got something for you",
  card: 'A special request',
};

export const WELCOME_TEXT = {
  eyebrow: 'BEFORE I REVEAL IT…',
  hello: 'Who is this?',
  lede: 'This message is for someone special. Tell me your name.',
  nameLabel: 'Your first name',
  namePlaceholder: 'e.g. Tunde',
  next: 'See Message',
  noName: 'Oops, you forgot to tell me your name!',
  notFound: `Hmm, I don't recognise that name. Enter the name ${COUPLE.groom} or ${COUPLE.bride} calls you.`,
};

// Who is in the train. The name a guest types decides which letter they get.
// Matching ignores capitals, spaces and punctuation ("ayo oluwa" = "AyoOluwa").
//   aka:  other names they might type (nicknames, short forms)
//   role: a special title; it replaces "Team Bride/Groom" on the badge and
//         becomes the question, e.g. "Will you be my Best Man?"
export const GUESTS = {
  bride: [
    { name: 'Oluwanikinyo', role: 'Chief Bridesmaid', aka: ['Nikinyo', 'Kinyo', 'Ninyo'] },
    { name: 'Ajibola', aka: ['Bola', 'Jibola'] },
    { name: 'Bukola', aka: ['Buky', 'Bukky', 'Buki', 'Bukki'] },
    { name: 'Titilope', aka: ['Titi', 'Lope'] },
    { name: 'Deborah', aka: ['Debby', 'Debbie', 'Debs', 'Deb'] },
    { name: 'Esther', aka: ['Essy', 'Ester'] },
    { name: 'Olajumoke', aka: ['Jumoke'] },
    { name: 'Blessing', aka: ['Bless'] },
    { name: 'Oluwatoyin', aka: ['Toyin'] },
    { name: 'Adefolarin', aka: ['Folarin', 'Fola'] },
    { name: 'Olamide', aka: ['Mide', 'Lamide'] },
    { name: 'Adenike', aka: ['Nike'] },
    { name: 'Olanike', aka: ['Nike'] },
    { name: 'Beulah', aka: ['Beula'] },
    { name: 'Simbiat', aka: ['Simbi'] },
    { name: 'Oluwamayowa', aka: ['Mayowa'] },
  ],
  groom: [
    { name: 'Oluwagbogo', role: 'Best Man', aka: ['Gbogo'] },
    { name: 'Taiwo', aka: ['Tai', 'Taiye'] },
    { name: 'Emmanuel', aka: ['Emma'] },
    { name: 'Solomon', aka: ['Solaj'] },
    { name: 'Semiu', aka: ['Samuel'] },
    { name: 'Oyedele', aka: ['Dele'] },
    { name: 'AyoOluwa', aka: ['Ayo'] },
    { name: 'Timileyin', aka: ['Timi', 'Timmy', 'Timilehin'] },
    { name: 'Marvelous', aka: ['Marvellous'] },
    { name: 'Victor', aka: ['Vic'] },
    // { name: 'Daniel', aka: ['Dann'] },
    // { name: 'Oluwaseyi', aka: ['Seyi'] },
    { name: 'Johnson', aka: ['John'] },
    // { name: 'Stephen', aka: ['Steve'] },
    { name: 'Isaac', aka: ['Shoelace'] },
    { name: 'Olaitan', aka: ['Ola'] },
  ],
};

// {name} functions receive the guest's first name, already capitalised.
// The opening sequence shown before the letter.
export const REVEAL_TEXT = {
  eyebrow: 'A PERSONAL NOTE FOR YOU,',
  button: 'Open my letter',
};

// WhatsApp group links. The button appears after the guest says yes.
// Leave a link empty ('') and no button is shown for that side.
export const GROUPS = {
  bride: {
    link: 'https://chat.whatsapp.com/D1GdKp3DLuuGGCI5ENPcBp',
    button: 'Join the ladies on WhatsApp',
  },
  groom: {
    link: 'https://chat.whatsapp.com/BxUmDi6N6OCIeCvAH6PHNR?mode=gi_t',
    button: 'Join the guys on WhatsApp',
  },
};

export const MESSAGES = {
  bride: {
    team: 'Team Bride',
    teamLine: `I'm with ${COUPLE.bride}`,
    salute: (name) => `My beautiful ${name},`,
    body: [
      'You are a very sweet girl who adds colour everywhere you go, and I love you so much. Imagine what the magic of your presence will do on my big day!',
      "I am hand picking the ladies whose presence makes me smile, the ones whose energy lights up a room, and of course you're one of them.",
      "As I walk down the aisle, come and stand with me, praise God with me, dance with me and support me. Let's paint that day with joy, stunning pictures, fun videos and plenty laughter. My day would be more beautiful with you in it.",
      "So I'd love to ask you:",
    ],
    // phrases that glow gold as they are read (must match the text above exactly)
    highlights: ["you're one of them", 'My day would be more beautiful with you in it'],
    askSmall: 'Will you be on my',
    askBig: 'Bridal Train (Aso Ebi)?',
    signOff: `With all my love, ${COUPLE.bride}`,
    yes: 'Yes, I will!',
    thanks: (name) => `Yay, ${name}! You just made my day. More details will be shared on the group.`,
  },
  groom: {
    team: 'Team Groom',
    teamLine: `I'm with ${COUPLE.groom}`,
    salute: (name) => `My Brother,`,
    body: [
      "No long talk, you know how we do it. You've been there for me through the good days and the hard ones, including the ones nobody else saw. I haven't forgotten.",
      "Now I'm about to marry the love of my life, and there's no way I'm doing it without my guys beside me.",
      "I need you standing with me at the altar, praying with me, keeping me calm when the nerves kick in, and making sure we show up properly at the reception. Nice agbada, clean pictures and plenty of laughter.",
      "So I'm asking you, man to man:",
    ],
    highlights: ["I haven't forgotten", "there's no way I'm doing it without my guys beside me"],
    askSmall: 'Will you be part of my',
    askBig: "Groom's Train?",
    signOff: `Your Guy, ${COUPLE.groom}`,
    yes: "I'm in!",
    thanks: (name) => `That's my guy, ${name}! ${GROUPS.groom.link ? 'More details will be shared on the group.' : "I'll be in touch with all the details."}`,
  },
};
