// Campaign data. Edit this file after each game; the site recalculates everything else.
//
// Per game, per warband:
//   glory   = Glory earned that game (deeds, Glory Hound, etc.)
//   xp      = total Experience Points gained by the warband's models that game
//   ducats  = ducats earned that game (exploration loot, 30 Pieces of Silver, sales...)
//   (warband xpNow: current roster XP, shown when the per-game XP isn't known)
//   cvpBonus (optional) = extra Campaign VP (Treasure of the Holies, Patron's Visit)
// Per warband (optional): disbanded: true keeps its games in the log but drops it from the player count;
//   regroupings: n = 1.1 Regrouping steps taken (each +7 CVP and counts as a game slot, not a W-L-D result).
// Use null when a number is not known yet. winner: warband id, or "draw".
// A warband with name: null is shown by its player's name until it has one.
// Campaign VP: win +15, loss +7, draw +10 (Digital Rulebook, Winning the Campaign).

window.CAMPAIGN = {
  name: "Trench Crusade Campaign",
  started: "2026-11-24",
  gamesPerPlayer: 12,
  thresholdNote: "Threshold: game N = 800 + 100 x (N - 1)",
  thresholdBase: 800,       // Threshold for game 1 (book is 700; agreed +100)
  thresholdStep: 100,

  warbands: [
    {
      id: "fim",
      name: "Friendship is Magic",
      player: "CMDR Nervous Energy",
      faction: "The Court of the Seven-Headed Serpent",
      variant: "Silk Bed of Sloth",
      patron: "Infernal Noble",
      color: "#9b2d6f",
      disbanded: true,       // disbanded 2026-12-01 after game 7; the CMDR now plays Glorious Bastards
      strongbox: 15,      // 47 + 230 exploration after game 6 - 90 ransom (Erwin) - 105 second Pit Locust + Crown + 23 sold (Gatling, Ophidian) - 90 two Serpent Assault Guns
      glory: 1               // 3 + 3 deeds + 1 Knighthood in game 6 - 6 Sin Eater
    },
    {
      id: "eire",
      name: "75th Eire Regiment",
      player: "Espiovv",
      faction: "New Antioch",
      variant: "Red Brigade",   // switched from Eire Rangers before game 6
      patron: "Learned Saint",
      xpNow: 9,              // XP on his roster after game 2 (per-game split unknown)
      color: "#2e7d32",
      strongbox: null,       // +90 ransom from fim after game 6; own exploration not known
      glory: 10              // 8 start - 4 Mamluk Faris - 4 Knighthood (bought after game 1), + games (deeds + Knighthood); +1 game 5; +3 deeds game 6 (Lieutenant died, no Knighthood)
    },
    {
      id: "akuu20",
      name: "Children of Gro-goroth",
      player: "Akuu20",
      faction: "The Cult of the Black Grail",
      variant: null,
      patron: "Anti-Pope of Avignon",
      color: "#d08a00",
      regroupings: 3,        // 3 Regroupings (1.1) to catch up
      strongbox: null,
      glory: 1               // 14 start (8 + 6 latecomer catch-up), all spent on the list; +1 game 4
    },
    {
      id: "infernus",
      name: null,
      player: "Infernus",
      faction: "Heretic Legion",
      variant: "Naval Raiders",
      patron: null,
      color: "#5161b8",
      strongbox: null,
      glory: null            // 14 start (8 + 6 latecomer catch-up, like Akuu20) + 4 game 5; spending on the list not known
    },
    {
      id: "bastards",
      name: "Glorious Bastards",
      player: "CMDR Nervous Energy",
      faction: "New Antioch",
      variant: "Papal States Intervention Force",
      patron: "Temporal Lord",
      color: "#b8862b",
      regroupings: 4,        // joined 2026-12-02 at 600 ducats, then 4 Regroupings (1.1) up to Threshold 1000
      strongbox: 0,          // Reinforcing zeroes it
      glory: 4               // 35 earned (8 + 11 + 4 x 4 Reinforcements), 4 left after the list and 2 Field Shrines
    }
  ],

  games: [
    {
      n: 1,
      date: "2026-11-24",
      scenario: "Retake No Man's Land",
      players: ["fim", "eire"],
      winner: "fim",
      vp: { fim: 18, eire: 3 },
      glory: { fim: 2, eire: 1 },   // eire: Hold Your Ground (no Knighthood yet)
      xp: { fim: 7, eire: null },
      ducats: { fim: 180, eire: 110 },   // fim: old 30 Pieces of Silver (20) removed
    },
    {
      n: 2,
      date: "2026-11-25",
      scenario: "Hunt for Heroes",
      players: ["fim", "eire"],
      winner: "fim",
      vp: { fim: 29, eire: 17 },
      glory: { fim: 2, eire: 2 },   // eire: High Risk, High Reward + Knighthood (Lieutenant survived)
      xp: { fim: 8, eire: null },
      ducats: { fim: 160, eire: 0 },   // fim: old 30 Pieces of Silver (16) removed; eire skipped Exploration (Reinforcements)
    },
    {
      n: 3,
      date: "2026-11-26",
      scenario: "Supply Raid",
      players: ["fim", "eire"],
      winner: "fim",
      vp: { fim: 19, eire: 6 },
      glory: { fim: 3, eire: 3 },   // eire: 3 deeds; no Knighthood Glory (Lieutenant taken Out of Action)
      xp: { fim: 7, eire: null },
      ducats: { fim: 160, eire: 0 },   // fim: Exploration 16 (Black Market); eire skipped Exploration (Reinforcements)
    },
    {
      n: 4,
      date: "2026-11-27",
      scenario: "Armoured Train",
      players: ["fim", "akuu20"],
      winner: "draw",   // agreed after the game: 6-8 on the table, but Undead Fortitude had been applied against FIRE
      vp: { fim: 6, akuu20: 8 },
      glory: { fim: 5, akuu20: 1 },   // fim: Knighthood 1 + High-Ranking Captive executed 4
      xp: { fim: 4, akuu20: null },
      ducats: { fim: 290, akuu20: null },   // fim: Exploration 29 -> 25 High-Ranking Captive
    },
    {
      n: 5,
      date: "2026-11-28",
      scenario: null,
      players: ["infernus", "eire"],
      winner: "infernus",
      vp: { infernus: 9, eire: 6 },
      glory: { infernus: 4, eire: 1 },
      xp: { infernus: null, eire: null },
      ducats: { infernus: null, eire: null },
    },
    {
      n: 6,
      date: "2026-11-30",
      scenario: "Fields of Glory",
      players: ["fim", "eire"],
      winner: "eire",
      vp: { fim: 5, eire: 6 },
      glory: { fim: 4, eire: 3 },   // fim: Reaper, Elite Hunter, Risk It All (all Billy) + Knighthood; eire: No Escape, Personal Revenge, Trench Raider
      xp: { fim: 6, eire: null },
      ducats: { fim: 230, eire: null },   // fim: Exploration 23 Saint's Reliquary; eire also got a 90 ransom for Erwin
    },
    {
      n: 7,
      date: null,       // between 2026-11-30 and the disbanding on 2026-12-01
      scenario: null,
      players: ["fim", "infernus"],
      winner: "infernus",   // FiM's last game
      vp: { fim: null, infernus: null },
      glory: { fim: null, infernus: null },
      xp: { fim: null, infernus: null },
      ducats: { fim: null, infernus: null },
    },
    {
      n: 8,
      date: null,       // reported 2026-12-02
      scenario: null,
      players: ["eire", "akuu20"],
      winner: "draw",
      vp: { eire: null, akuu20: null },
      glory: { eire: null, akuu20: null },
      xp: { eire: null, akuu20: null },
      ducats: { eire: null, akuu20: null },
    }
  ]
};
