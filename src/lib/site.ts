/**
 * One place for the site's address and links.
 * Moving to mintcabgames.com means changing `url` here (and adding public/CNAME); every link below is relative.
 */
export const site = {
  name: "Mintcab Games",
  url: "https://mintcab-games.github.io",
  email: "mintcabgames@gmail.com",
  routes: {
    home: "/",
    honkaroo: "/honkaroo/",
    privacy: "/honkaroo/privacy/",
    support: "/honkaroo/support/",
    press: "/press/",
  },
  publisher: { name: "Mintcab Games" },
  /** The privacy policy's effective date: the day it was first published. Change it whenever the policy changes. */
  privacyEffective: { iso: "2026-12-26", text: "December 26, 2026" },
  game: {
    name: "Honkaroo",
    storeTitle: "Honkaroo: Traffic Jam Puzzle",
  },
} as const;
