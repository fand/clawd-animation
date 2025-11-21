#!/usr/bin/env node

const helpText = `
clawd - Robot in your terminal

USAGE:
  clawd [MODE] [OPTIONS]

MODES:
  random    Random animation (default)
  blink     Robots don't need to blink, but anyway
  look      Looking for bugs probably
  arms      Clawd wants to fly...?

OPTIONS:
  --ultrathink    Think hardest
  --help, -h      Show this help message

EXAMPLES:
  clawd
  clawd look
  clawd arms --ultrathink
`;

const clawdNormal = `
 ▐▛███▜▌
▝▜█████▛▘
  ▘▘ ▝▝
`;

const clawdBlink = `
 ▐█████▌
▝▜▇███▇▛▘
  ▘▘ ▝▝
`;

const clawdToRight = `
 ▐█████▌
▝▜█▟██▙▛▘
  ▘▘ ▝▝
`;

const clawdToLeft = `
 ▐█████▌
▝▜▟██▙█▛▘
  ▘▘ ▝▝
`;

const clawdToTopRight = `
 ▐█▜██▛▌
▝▜█████▛▘
  ▘▘ ▝▝
`;

const clawdToTopLeft = `
 ▐▜██▛█▌
▝▜█████▛▘
  ▘▘ ▝▝
`;

const clawdArmsUp = `
▗▐▛███▜▌▖
 ▜█████▛
  ▘▘ ▝▝
`;
const clawdArmsDown = `
 ▐▛███▜▌
▗▜█████▛▖
  ▘▘ ▝▝
`;

const clawdPics = [
  clawdNormal,
  clawdBlink,
  clawdToRight,
  clawdToLeft,
  clawdToTopRight,
  clawdToTopLeft,
  clawdArmsUp,
  clawdArmsDown,
];

const sequences = {
  blink: [clawdNormal, clawdNormal, clawdNormal, clawdBlink],
  look: [clawdToTopLeft, clawdToTopRight, clawdToRight, clawdToLeft],
  arms: [clawdArmsUp, clawdArmsDown],
  random: [...Array(100)].map(
    () => clawdPics[Math.floor(Math.random() * clawdPics.length)],
  ),
};

const rainbowColors = [
  "\x1b[38;5;196m", // red
  "\x1b[38;5;202m", // orange-red
  "\x1b[38;5;208m", // orange
  "\x1b[38;5;214m", // orange-yellow
  "\x1b[38;5;220m", // yellow-orange
  "\x1b[38;5;226m", // yellow
  "\x1b[38;5;190m", // yellow-green
  "\x1b[38;5;154m", // lime
  "\x1b[38;5;118m", // green-yellow
  "\x1b[38;5;082m", // green
  "\x1b[38;5;046m", // bright green
  "\x1b[38;5;047m", // spring green
  "\x1b[38;5;048m", // cyan-green
  "\x1b[38;5;051m", // cyan
  "\x1b[38;5;045m", // sky blue
  "\x1b[38;5;039m", // light blue
  "\x1b[38;5;033m", // blue
  "\x1b[38;5;027m", // deep blue
  "\x1b[38;5;021m", // blue-purple
  "\x1b[38;5;057m", // purple
  "\x1b[38;5;093m", // purple-magenta
  "\x1b[38;5;129m", // magenta-purple
  "\x1b[38;5;165m", // magenta
  "\x1b[38;5;201m", // pink-magenta
];

function rainbow(text, offset) {
  const lines = text.split("\n");
  return lines
    .map((line, lineIndex) => {
      return Array.from(line)
        .map((char, i) => {
          const colorIndex = (i + lineIndex + offset) % rainbowColors.length;
          return `${rainbowColors[colorIndex]}${char}\x1b[0m`;
        })
        .join("");
    })
    .join("\n");
}

function animate(seq, interval) {
  let text = seq[0];

  let i = 1;
  const timer = setInterval(() => {
    text = seq[i];
    i = (i + 1) % seq.length;
  }, interval);

  return {
    text: () => text,
    timer,
    interval,
  };
}

////////////////////////////////////////////////////////////////
// Main
////////////////////////////////////////////////////////////////

const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  console.log(helpText);
  process.exit(0);
}

const ultrathink = args.includes("--ultrathink");
const mode = args.find((arg) => !arg.startsWith("--")) || "random";

const seq = sequences[mode] ?? sequences["random"];
const textAnim = animate(seq, 500);

const drawTimer = ultrathink
  ? (() => {
      let i = 0;
      return setInterval(() => {
        let text = rainbow(textAnim.text(), i++);
        console.clear();
        console.log(text);
      }, 50);
    })()
  : (() => {
      return setInterval(() => {
        console.clear();
        console.log(textAnim.text());
      }, textAnim.interval);
    })();

process.on("SIGINT", () => {
  clearInterval(textAnim.timer);
  clearInterval(drawTimer);

  process.exit(0);
});
