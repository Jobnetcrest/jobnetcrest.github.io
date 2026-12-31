const leagueData = {
  "2027-01-03": {
    label: "Jan 3 (Week 1)",
    divisions: [
      {
        id: "1",
        name: "DIVISION 1",
        standings: [
          { rank: 1, team: "Gloucester Goats", move: "none", p: 3, w: 3, l: 0, pd: "+28", pts: 10 },
          { rank: 2, team: "Bombers Gladiators", move: "none", p: 3, w: 2, l: 1, pd: "+9", pts: 7 },
          { rank: 3, team: "Bristol Blues", move: "none", p: 3, w: 1, l: 2, pd: "-11", pts: 4 },
          { rank: 4, team: "Cotswolds Picklers A", move: "down", p: 3, w: 0, l: 3, pd: "-26", pts: 3 }
        ],
        results: [
          "Gloucester Goats 3 - 1 Bristol Blues",
          "Bombers Gladiators 3 - 1 Cotswolds Picklers A",
          "Gloucester Goats 3 - 1 Bombers Gladiators",
          "Bristol Blues 3 - 1 Cotswolds Picklers A",
          "Gloucester Goats 4 - 0 Cotswolds Picklers A",
          "Bombers Gladiators 3 - 1 Bristol Blues"
        ]
      },
      {
        id: "2",
        name: "DIVISION 2",
        standings: [
          { rank: 1, team: "Swindon Steam", move: "up", p: 3, w: 3, l: 0, pd: "+31", pts: 10 },
          { rank: 2, team: "Dink Panthers Wild", move: "none", p: 3, w: 1, l: 1, pd: "+6", pts: 6 },
          { rank: 3, team: "Shropshire Originals", move: "none", p: 3, w: 1, l: 1, pd: "-4", pts: 6 },
          { rank: 4, team: "Bombers Hurricanes", move: "down", p: 3, w: 0, l: 3, pd: "-33", pts: 2 }
        ],
        results: [
          "Swindon Steam 4 - 0 Bombers Hurricanes",
          "Dink Panthers Wild 2 - 2 Shropshire Originals",
          "Swindon Steam 3 - 1 Dink Panthers Wild",
          "Shropshire Originals 3 - 1 Bombers Hurricanes",
          "Swindon Steam 3 - 1 Shropshire Originals",
          "Dink Panthers Wild 3 - 1 Bombers Hurricanes"
        ]
      },
      {
        id: "3",
        name: "DIVISION 3",
        standings: [
          { rank: 1, team: "Salty Picklers", move: "up", p: 3, w: 3, l: 0, pd: "+24", pts: 9 },
          { rank: 2, team: "Pirates Red", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Manor Park", move: "none", p: 3, w: 1, l: 2, pd: "-9", pts: 5 },
          { rank: 4, team: "Swindon Pickleball", move: "down", p: 3, w: 0, l: 3, pd: "-23", pts: 3 }
        ],
        results: [
          "Salty Picklers 3 - 1 Swindon Pickleball",
          "Pirates Red 3 - 1 Manor Park",
          "Salty Picklers 3 - 1 Pirates Red",
          "Manor Park 3 - 1 Swindon Pickleball",
          "Salty Picklers 3 - 1 Manor Park",
          "Pirates Red 3 - 1 Swindon Pickleball"
        ]
      },
      {
        id: "4",
        name: "DIVISION 4",
        standings: [
          { rank: 1, team: "Bristol Dinkers", move: "up", p: 3, w: 2, l: 0, pd: "+26", pts: 9 },
          { rank: 2, team: "Beckford Bees", move: "none", p: 3, w: 1, l: 1, pd: "+5", pts: 6 },
          { rank: 3, team: "Gloster Bombers Typhoon", move: "none", p: 3, w: 1, l: 1, pd: "-3", pts: 6 },
          { rank: 4, team: "Pershore Pickleball", move: "down", p: 3, w: 0, l: 3, pd: "-28", pts: 3 }
        ],
        results: [
          "Bristol Dinkers 4 - 0 Pershore Pickleball",
          "Beckford Bees 2 - 2 Gloster Bombers Typhoon",
          "Bristol Dinkers 3 - 1 Beckford Bees",
          "Gloster Bombers Typhoon 3 - 1 Pershore Pickleball",
          "Bristol Dinkers 2 - 2 Gloster Bombers Typhoon",
          "Beckford Bees 3 - 1 Pershore Pickleball"
        ]
      },
      {
        id: "5",
        name: "DIVISION 5",
        standings: [
          { rank: 1, team: "Cotswolds Picklers B", move: "up", p: 3, w: 3, l: 0, pd: "+22", pts: 9 },
          { rank: 2, team: "Pirates Blue", move: "none", p: 3, w: 2, l: 1, pd: "+7", pts: 7 },
          { rank: 3, team: "Gloster Bombers Meteors", move: "none", p: 3, w: 1, l: 2, pd: "-10", pts: 5 },
          { rank: 4, team: "Cirencester Dinkers", move: "down", p: 3, w: 0, l: 3, pd: "-19", pts: 3 }
        ],
        results: [
          "Cotswolds Picklers B 3 - 1 Cirencester Dinkers",
          "Pirates Blue 3 - 1 Gloster Bombers Meteors",
          "Cotswolds Picklers B 3 - 1 Pirates Blue",
          "Gloster Bombers Meteors 3 - 1 Cirencester Dinkers",
          "Cotswolds Picklers B 3 - 1 Gloster Bombers Meteors",
          "Pirates Blue 3 - 1 Cirencester Dinkers"
        ]
      },
      {
        id: "6",
        name: "DIVISION 6",
        standings: [
          { rank: 1, team: "Cheltenham Spa Picklers", move: "up", p: 3, w: 3, l: 0, pd: "+30", pts: 10 },
          { rank: 2, team: "Swindon Rollers", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Shropshire Trailblazers", move: "none", p: 3, w: 1, l: 2, pd: "-12", pts: 4 },
          { rank: 4, team: "Dink Panthers Mild", move: "down", p: 3, w: 0, l: 3, pd: "-26", pts: 3 }
        ],
        results: [
          "Cheltenham Spa Picklers 4 - 0 Dink Panthers Mild",
          "Swindon Rollers 3 - 1 Shropshire Trailblazers",
          "Cheltenham Spa Picklers 3 - 1 Swindon Rollers",
          "Shropshire Trailblazers 3 - 1 Dink Panthers Mild",
          "Cheltenham Spa Picklers 3 - 1 Shropshire Trailblazers",
          "Swindon Rollers 3 - 1 Dink Panthers Mild"
        ]
      },
      {
        id: "7",
        name: "DIVISION 7",
        standings: [
          { rank: 1, team: "Pirates Green", move: "up", p: 3, w: 3, l: 0, pd: "+25", pts: 9 },
          { rank: 2, team: "Beckford Honey Bees", move: "none", p: 3, w: 2, l: 1, pd: "+6", pts: 7 },
          { rank: 3, team: "Bristol Flyers", move: "none", p: 3, w: 1, l: 2, pd: "-11", pts: 5 },
          { rank: 4, team: "Avon Ravens", move: "none", p: 3, w: 0, l: 3, pd: "-20", pts: 3 }
        ],
        results: [
          "Pirates Green 3 - 1 Avon Ravens",
          "Beckford Honey Bees 3 - 1 Bristol Flyers",
          "Pirates Green 3 - 1 Beckford Honey Bees",
          "Bristol Flyers 3 - 1 Avon Ravens",
          "Pirates Green 3 - 1 Bristol Flyers",
          "Beckford Honey Bees 3 - 1 Avon Ravens"
        ]
      }
    ]
  },

    "2027-01-17": {
    label: "Jan 17 (Week 2)",
    divisions: [
      {
        id: "1",
        name: "DIVISION 1",
        standings: [
          { rank: 1, team: "Gloucester Goats", move: "none", p: 3, w: 3, l: 0, pd: "+24", pts: 9 },
          { rank: 2, team: "Swindon Steam", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Bombers Gladiators", move: "none", p: 3, w: 1, l: 2, pd: "-10", pts: 5 },
          { rank: 4, team: "Bristol Blues", move: "down", p: 3, w: 0, l: 3, pd: "-22", pts: 3 }
        ],
        results: [
          "Gloucester Goats 3 - 1 Swindon Steam",
          "Bombers Gladiators 3 - 1 Bristol Blues",
          "Gloucester Goats 3 - 1 Bombers Gladiators",
          "Swindon Steam 3 - 1 Bristol Blues",
          "Gloucester Goats 3 - 1 Bristol Blues",
          "Swindon Steam 3 - 1 Bombers Gladiators"
        ]
      },
      {
        id: "2",
        name: "DIVISION 2",
        standings: [
          { rank: 1, team: "Cotswolds Picklers A", move: "up", p: 3, w: 3, l: 0, pd: "+26", pts: 10 },
          { rank: 2, team: "Salty Picklers", move: "none", p: 3, w: 1, l: 1, pd: "+5", pts: 6 },
          { rank: 3, team: "Dink Panthers Wild", move: "none", p: 3, w: 1, l: 1, pd: "-3", pts: 6 },
          { rank: 4, team: "Shropshire Originals", move: "down", p: 3, w: 0, l: 3, pd: "-28", pts: 2 }
        ],
        results: [
          "Cotswolds Picklers A 3 - 1 Salty Picklers",
          "Dink Panthers Wild 3 - 1 Shropshire Originals",
          "Cotswolds Picklers A 3 - 1 Dink Panthers Wild",
          "Salty Picklers 3 - 1 Shropshire Originals",
          "Cotswolds Picklers A 4 - 0 Shropshire Originals",
          "Salty Picklers 2 - 2 Dink Panthers Wild"
        ]
      },
      {
        id: "3",
        name: "DIVISION 3",
        standings: [
          { rank: 1, team: "Bombers Hurricanes", move: "up", p: 3, w: 3, l: 0, pd: "+21", pts: 9 },
          { rank: 2, team: "Pirates Red", move: "none", p: 3, w: 2, l: 1, pd: "+7", pts: 7 },
          { rank: 3, team: "Bristol Dinkers", move: "none", p: 3, w: 1, l: 2, pd: "-8", pts: 5 },
          { rank: 4, team: "Manor Park", move: "down", p: 3, w: 0, l: 3, pd: "-20", pts: 3 }
        ],
        results: [
          "Bombers Hurricanes 3 - 1 Bristol Dinkers",
          "Pirates Red 3 - 1 Manor Park",
          "Bombers Hurricanes 3 - 1 Pirates Red",
          "Bristol Dinkers 3 - 1 Manor Park",
          "Bombers Hurricanes 3 - 1 Manor Park",
          "Pirates Red 3 - 1 Bristol Dinkers"
        ]
      },
      {
        id: "4",
        name: "DIVISION 4",
        standings: [
          { rank: 1, team: "Beckford Bees", move: "up", p: 3, w: 3, l: 0, pd: "+25", pts: 9 },
          { rank: 2, team: "Cotswolds Picklers B", move: "none", p: 3, w: 2, l: 1, pd: "+6", pts: 7 },
          { rank: 3, team: "Swindon Pickleball", move: "none", p: 3, w: 1, l: 2, pd: "-11", pts: 5 },
          { rank: 4, team: "Gloster Bombers Typhoon", move: "down", p: 3, w: 0, l: 3, pd: "-20", pts: 3 }
        ],
        results: [
          "Swindon Pickleball 3 - 1 Gloster Bombers Typhoon",
          "Beckford Bees 3 - 1 Cotswolds Picklers B",
          "Swindon Pickleball 1 - 3 Beckford Bees",
          "Gloster Bombers Typhoon 1 - 3 Cotswolds Picklers B",
          "Swindon Pickleball 1 - 3 Cotswolds Picklers B",
          "Beckford Bees 3 - 1 Gloster Bombers Typhoon"
        ]
      },
      {
        id: "5",
        name: "DIVISION 5",
        standings: [
          { rank: 1, team: "Pirates Blue", move: "up", p: 3, w: 2, l: 0, pd: "+22", pts: 9 },
          { rank: 2, team: "Cheltenham Spa Picklers", move: "none", p: 3, w: 1, l: 1, pd: "+4", pts: 6 },
          { rank: 3, team: "Pershore Pickleball", move: "none", p: 3, w: 1, l: 1, pd: "-5", pts: 6 },
          { rank: 4, team: "Gloster Bombers Meteors", move: "down", p: 3, w: 0, l: 3, pd: "-21", pts: 3 }
        ],
        results: [
          "Pershore Pickleball 1 - 3 Cheltenham Spa Picklers",
          "Pirates Blue 3 - 1 Gloster Bombers Meteors",
          "Pershore Pickleball 1 - 3 Pirates Blue",
          "Gloster Bombers Meteors 1 - 3 Cheltenham Spa Picklers",
          "Pershore Pickleball 3 - 1 Gloster Bombers Meteors",
          "Pirates Blue 2 - 2 Cheltenham Spa Picklers"
        ]
      },
      {
        id: "6",
        name: "DIVISION 6",
        standings: [
          { rank: 1, team: "Cirencester Dinkers", move: "up", p: 3, w: 3, l: 0, pd: "+29", pts: 10 },
          { rank: 2, team: "Swindon Rollers", move: "none", p: 3, w: 2, l: 1, pd: "+9", pts: 7 },
          { rank: 3, team: "Pirates Green", move: "none", p: 3, w: 1, l: 2, pd: "-13", pts: 4 },
          { rank: 4, team: "Shropshire Trailblazers", move: "down", p: 3, w: 0, l: 3, pd: "-25", pts: 3 }
        ],
        results: [
          "Cirencester Dinkers 3 - 1 Pirates Green",
          "Swindon Rollers 3 - 1 Shropshire Trailblazers",
          "Cirencester Dinkers 3 - 1 Swindon Rollers",
          "Pirates Green 3 - 1 Shropshire Trailblazers",
          "Cirencester Dinkers 4 - 0 Shropshire Trailblazers",
          "Swindon Rollers 3 - 1 Pirates Green"
        ]
      },
      {
        id: "7",
        name: "DIVISION 7",
        standings: [
          { rank: 1, team: "Dink Panthers Mild", move: "up", p: 3, w: 3, l: 0, pd: "+23", pts: 9 },
          { rank: 2, team: "Beckford Honey Bees", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Bristol Flyers", move: "none", p: 3, w: 1, l: 2, pd: "-12", pts: 5 },
          { rank: 4, team: "Avon Ravens", move: "none", p: 3, w: 0, l: 3, pd: "-19", pts: 3 }
        ],
        results: [
          "Dink Panthers Mild 3 - 1 Avon Ravens",
          "Beckford Honey Bees 3 - 1 Bristol Flyers",
          "Dink Panthers Mild 3 - 1 Beckford Honey Bees",
          "Bristol Flyers 3 - 1 Avon Ravens",
          "Dink Panthers Mild 3 - 1 Bristol Flyers",
          "Beckford Honey Bees 3 - 1 Avon Ravens"
        ]
      }
    ]
  },

    "2027-01-31": {
    label: "Jan 31 (Week 3)",
    divisions: [
      {
        id: "1",
        name: "DIVISION 1",
        standings: [
          { rank: 1, team: "Swindon Steam", move: "none", p: 3, w: 3, l: 0, pd: "+25", pts: 9 },
          { rank: 2, team: "Gloucester Goats", move: "none", p: 3, w: 2, l: 1, pd: "+11", pts: 7 },
          { rank: 3, team: "Cotswolds Picklers A", move: "none", p: 3, w: 1, l: 2, pd: "-12", pts: 5 },
          { rank: 4, team: "Bombers Gladiators", move: "down", p: 3, w: 0, l: 3, pd: "-24", pts: 3 }
        ],
        results: [
          "Gloucester Goats 1 - 3 Swindon Steam",
          "Bombers Gladiators 1 - 3 Cotswolds Picklers A",
          "Gloucester Goats 3 - 1 Bombers Gladiators",
          "Swindon Steam 3 - 1 Cotswolds Picklers A",
          "Gloucester Goats 3 - 1 Cotswolds Picklers A",
          "Swindon Steam 3 - 1 Bombers Gladiators"
        ]
      },
      {
        id: "2",
        name: "DIVISION 2",
        standings: [
          { rank: 1, team: "Bristol Blues", move: "up", p: 3, w: 3, l: 0, pd: "+27", pts: 10 },
          { rank: 2, team: "Salty Picklers", move: "none", p: 3, w: 2, l: 1, pd: "+6", pts: 7 },
          { rank: 3, team: "Bombers Hurricanes", move: "none", p: 3, w: 1, l: 2, pd: "-9", pts: 4 },
          { rank: 4, team: "Dink Panthers Wild", move: "down", p: 3, w: 0, l: 3, pd: "-24", pts: 3 }
        ],
        results: [
          "Bristol Blues 3 - 1 Bombers Hurricanes",
          "Salty Picklers 3 - 1 Dink Panthers Wild",
          "Bristol Blues 3 - 1 Salty Picklers",
          "Dink Panthers Wild 1 - 3 Bombers Hurricanes",
          "Bristol Blues 4 - 0 Dink Panthers Wild",
          "Salty Picklers 3 - 1 Bombers Hurricanes"
        ]
      },
      {
        id: "3",
        name: "DIVISION 3",
        standings: [
          { rank: 1, team: "Pirates Red", move: "up", p: 3, w: 2, l: 0, pd: "+21", pts: 9 },
          { rank: 2, team: "Shropshire Originals", move: "none", p: 3, w: 1, l: 1, pd: "+4", pts: 6 },
          { rank: 3, team: "Beckford Bees", move: "none", p: 3, w: 1, l: 1, pd: "-5", pts: 6 },
          { rank: 4, team: "Bristol Dinkers", move: "down", p: 3, w: 0, l: 3, pd: "-20", pts: 3 }
        ],
        results: [
          "Shropshire Originals 2 - 2 Beckford Bees",
          "Pirates Red 3 - 1 Bristol Dinkers",
          "Shropshire Originals 1 - 3 Pirates Red",
          "Bristol Dinkers 1 - 3 Beckford Bees",
          "Shropshire Originals 3 - 1 Bristol Dinkers",
          "Pirates Red 3 - 1 Beckford Bees"
        ]
      },
      {
        id: "4",
        name: "DIVISION 4",
        standings: [
          { rank: 1, team: "Cotswolds Picklers B", move: "up", p: 3, w: 3, l: 0, pd: "+23", pts: 9 },
          { rank: 2, team: "Manor Park", move: "none", p: 3, w: 2, l: 1, pd: "+7", pts: 7 },
          { rank: 3, team: "Pirates Blue", move: "none", p: 3, w: 1, l: 2, pd: "-10", pts: 5 },
          { rank: 4, team: "Swindon Pickleball", move: "down", p: 3, w: 0, l: 3, pd: "-20", pts: 3 }
        ],
        results: [
          "Manor Park 3 - 1 Pirates Blue",
          "Cotswolds Picklers B 3 - 1 Swindon Pickleball",
          "Manor Park 1 - 3 Cotswolds Picklers B",
          "Swindon Pickleball 1 - 3 Pirates Blue",
          "Manor Park 3 - 1 Swindon Pickleball",
          "Cotswolds Picklers B 3 - 1 Pirates Blue"
        ]
      },
      {
        id: "5",
        name: "DIVISION 5",
        standings: [
          { rank: 1, team: "Cheltenham Spa Picklers", move: "up", p: 3, w: 3, l: 0, pd: "+28", pts: 10 },
          { rank: 2, team: "Gloster Bombers Typhoon", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Cirencester Dinkers", move: "none", p: 3, w: 1, l: 2, pd: "-11", pts: 4 },
          { rank: 4, team: "Pershore Pickleball", move: "down", p: 3, w: 0, l: 3, pd: "-25", pts: 3 }
        ],
        results: [
          "Gloster Bombers Typhoon 3 - 1 Cirencester Dinkers",
          "Cheltenham Spa Picklers 4 - 0 Pershore Pickleball",
          "Gloster Bombers Typhoon 1 - 3 Cheltenham Spa Picklers",
          "Pershore Pickleball 1 - 3 Cirencester Dinkers",
          "Gloster Bombers Typhoon 3 - 1 Pershore Pickleball",
          "Cheltenham Spa Picklers 3 - 1 Cirencester Dinkers"
        ]
      },
      {
        id: "6",
        name: "DIVISION 6",
        standings: [
          { rank: 1, team: "Swindon Rollers", move: "up", p: 3, w: 3, l: 0, pd: "+22", pts: 9 },
          { rank: 2, team: "Gloster Bombers Meteors", move: "none", p: 3, w: 2, l: 1, pd: "+6", pts: 7 },
          { rank: 3, team: "Dink Panthers Mild", move: "none", p: 3, w: 1, l: 2, pd: "-9", pts: 5 },
          { rank: 4, team: "Pirates Green", move: "down", p: 3, w: 0, l: 3, pd: "-19", pts: 3 }
        ],
        results: [
          "Gloster Bombers Meteors 3 - 1 Dink Panthers Mild",
          "Swindon Rollers 3 - 1 Pirates Green",
          "Gloster Bombers Meteors 1 - 3 Swindon Rollers",
          "Pirates Green 1 - 3 Dink Panthers Mild",
          "Gloster Bombers Meteors 3 - 1 Pirates Green",
          "Swindon Rollers 3 - 1 Dink Panthers Mild"
        ]
      },
      {
        id: "7",
        name: "DIVISION 7",
        standings: [
          { rank: 1, team: "Beckford Honey Bees", move: "up", p: 3, w: 3, l: 0, pd: "+24", pts: 9 },
          { rank: 2, team: "Shropshire Trailblazers", move: "none", p: 3, w: 2, l: 1, pd: "+7", pts: 7 },
          { rank: 3, team: "Bristol Flyers", move: "none", p: 3, w: 1, l: 2, pd: "-11", pts: 5 },
          { rank: 4, team: "Avon Ravens", move: "none", p: 3, w: 0, l: 3, pd: "-20", pts: 3 }
        ],
        results: [
          "Shropshire Trailblazers 3 - 1 Avon Ravens",
          "Beckford Honey Bees 3 - 1 Bristol Flyers",
          "Shropshire Trailblazers 1 - 3 Beckford Honey Bees",
          "Bristol Flyers 3 - 1 Avon Ravens",
          "Shropshire Trailblazers 3 - 1 Bristol Flyers",
          "Beckford Honey Bees 3 - 1 Avon Ravens"
        ]
      }
    ]
  },
   "2027-02-14": {
    label: "Feb 14 (Week 4)",
    divisions: [
      {
        id: "1",
        name: "DIVISION 1",
        standings: [
          { rank: 1, team: "Gloucester Goats", move: "none", p: 3, w: 3, l: 0, pd: "+26", pts: 10 },
          { rank: 2, team: "Swindon Steam", move: "none", p: 3, w: 2, l: 1, pd: "+9", pts: 7 },
          { rank: 3, team: "Bristol Blues", move: "none", p: 3, w: 1, l: 2, pd: "-10", pts: 4 },
          { rank: 4, team: "Cotswolds Picklers A", move: "down", p: 3, w: 0, l: 3, pd: "-25", pts: 3 }
        ],
        results: [
          "Swindon Steam 3 - 1 Bristol Blues",
          "Gloucester Goats 4 - 0 Cotswolds Picklers A",
          "Swindon Steam 1 - 3 Gloucester Goats",
          "Cotswolds Picklers A 1 - 3 Bristol Blues",
          "Swindon Steam 3 - 1 Cotswolds Picklers A",
          "Gloucester Goats 3 - 1 Bristol Blues"
        ]
      },
      {
        id: "2",
        name: "DIVISION 2",
        standings: [
          { rank: 1, team: "Bombers Gladiators", move: "up", p: 3, w: 3, l: 0, pd: "+23", pts: 9 },
          { rank: 2, team: "Pirates Red", move: "none", p: 3, w: 2, l: 1, pd: "+7", pts: 7 },
          { rank: 3, team: "Salty Picklers", move: "none", p: 3, w: 1, l: 2, pd: "-8", pts: 5 },
          { rank: 4, team: "Bombers Hurricanes", move: "down", p: 3, w: 0, l: 3, pd: "-22", pts: 3 }
        ],
        results: [
          "Bombers Gladiators 3 - 1 Pirates Red",
          "Salty Picklers 3 - 1 Bombers Hurricanes",
          "Bombers Gladiators 3 - 1 Salty Picklers",
          "Bombers Hurricanes 1 - 3 Pirates Red",
          "Bombers Gladiators 3 - 1 Bombers Hurricanes",
          "Salty Picklers 1 - 3 Pirates Red"
        ]
      },
      {
        id: "3",
        name: "DIVISION 3",
        standings: [
          { rank: 1, team: "Cotswolds Picklers B", move: "up", p: 3, w: 2, l: 0, pd: "+21", pts: 9 },
          { rank: 2, team: "Dink Panthers Wild", move: "none", p: 3, w: 1, l: 1, pd: "+5", pts: 6 },
          { rank: 3, team: "Shropshire Originals", move: "none", p: 3, w: 1, l: 1, pd: "-4", pts: 6 },
          { rank: 4, team: "Beckford Bees", move: "down", p: 3, w: 0, l: 3, pd: "-22", pts: 3 }
        ],
        results: [
          "Dink Panthers Wild 1 - 3 Cotswolds Picklers B",
          "Shropshire Originals 3 - 1 Beckford Bees",
          "Dink Panthers Wild 2 - 2 Shropshire Originals",
          "Beckford Bees 1 - 3 Cotswolds Picklers B",
          "Dink Panthers Wild 3 - 1 Beckford Bees",
          "Shropshire Originals 1 - 3 Cotswolds Picklers B"
        ]
      },
      {
        id: "4",
        name: "DIVISION 4",
        standings: [
          { rank: 1, team: "Bristol Dinkers", move: "up", p: 3, w: 3, l: 0, pd: "+25", pts: 9 },
          { rank: 2, team: "Cheltenham Spa Picklers", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Manor Park", move: "none", p: 3, w: 1, l: 2, pd: "-11", pts: 5 },
          { rank: 4, team: "Pirates Blue", move: "down", p: 3, w: 0, l: 3, pd: "-22", pts: 3 }
        ],
        results: [
          "Bristol Dinkers 3 - 1 Cheltenham Spa Picklers",
          "Manor Park 3 - 1 Pirates Blue",
          "Bristol Dinkers 3 - 1 Manor Park",
          "Pirates Blue 1 - 3 Cheltenham Spa Picklers",
          "Bristol Dinkers 3 - 1 Pirates Blue",
          "Manor Park 1 - 3 Cheltenham Spa Picklers"
        ]
      },
      {
        id: "5",
        name: "DIVISION 5",
        standings: [
          { rank: 1, team: "Swindon Rollers", move: "up", p: 3, w: 3, l: 0, pd: "+24", pts: 9 },
          { rank: 2, team: "Gloster Bombers Typhoon", move: "none", p: 3, w: 2, l: 1, pd: "+6", pts: 7 },
          { rank: 3, team: "Swindon Pickleball", move: "none", p: 3, w: 1, l: 2, pd: "-10", pts: 5 },
          { rank: 4, team: "Cirencester Dinkers", move: "down", p: 3, w: 0, l: 3, pd: "-20", pts: 3 }
        ],
        results: [
          "Swindon Pickleball 1 - 3 Swindon Rollers",
          "Gloster Bombers Typhoon 3 - 1 Cirencester Dinkers",
          "Swindon Pickleball 1 - 3 Gloster Bombers Typhoon",
          "Cirencester Dinkers 1 - 3 Swindon Rollers",
          "Swindon Pickleball 3 - 1 Cirencester Dinkers",
          "Gloster Bombers Typhoon 1 - 3 Swindon Rollers"
        ]
      },
      {
        id: "6",
        name: "DIVISION 6",
        standings: [
          { rank: 1, team: "Pershore Pickleball", move: "up", p: 3, w: 3, l: 0, pd: "+22", pts: 9 },
          { rank: 2, team: "Gloster Bombers Meteors", move: "none", p: 3, w: 2, l: 1, pd: "+7", pts: 7 },
          { rank: 3, team: "Beckford Honey Bees", move: "none", p: 3, w: 1, l: 2, pd: "-9", pts: 5 },
          { rank: 4, team: "Dink Panthers Mild", move: "down", p: 3, w: 0, l: 3, pd: "-20", pts: 3 }
        ],
        results: [
          "Pershore Pickleball 3 - 1 Beckford Honey Bees",
          "Gloster Bombers Meteors 3 - 1 Dink Panthers Mild",
          "Pershore Pickleball 3 - 1 Gloster Bombers Meteors",
          "Dink Panthers Mild 1 - 3 Beckford Honey Bees",
          "Pershore Pickleball 3 - 1 Dink Panthers Mild",
          "Gloster Bombers Meteors 3 - 1 Beckford Honey Bees"
        ]
      },
      {
        id: "7",
        name: "DIVISION 7",
        standings: [
          { rank: 1, team: "Pirates Green", move: "up", p: 3, w: 3, l: 0, pd: "+27", pts: 10 },
          { rank: 2, team: "Shropshire Trailblazers", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Bristol Flyers", move: "none", p: 3, w: 1, l: 2, pd: "-12", pts: 4 },
          { rank: 4, team: "Avon Ravens", move: "none", p: 3, w: 0, l: 3, pd: "-23", pts: 3 }
        ],
        results: [
          "Pirates Green 4 - 0 Avon Ravens",
          "Shropshire Trailblazers 3 - 1 Bristol Flyers",
          "Pirates Green 3 - 1 Shropshire Trailblazers",
          "Bristol Flyers 3 - 1 Avon Ravens",
          "Pirates Green 3 - 1 Bristol Flyers",
          "Shropshire Trailblazers 3 - 1 Avon Ravens"
        ]
      }
    ]
  },
    "2027-02-21": {
    label: "Feb 21 (Week 5)",
    divisions: [
      {
        id: "1",
        name: "DIVISION 1",
        standings: [
          { rank: 1, team: "Gloucester Goats", move: "none", p: 3, w: 3, l: 0, pd: "+24", pts: 9 },
          { rank: 2, team: "Bombers Gladiators", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Swindon Steam", move: "none", p: 3, w: 1, l: 2, pd: "-9", pts: 5 },
          { rank: 4, team: "Bristol Blues", move: "down", p: 3, w: 0, l: 3, pd: "-23", pts: 3 }
        ],
        results: [
          "Gloucester Goats 3 - 1 Bombers Gladiators",
          "Swindon Steam 3 - 1 Bristol Blues",
          "Gloucester Goats 3 - 1 Swindon Steam",
          "Bristol Blues 1 - 3 Bombers Gladiators",
          "Gloucester Goats 3 - 1 Bristol Blues",
          "Swindon Steam 1 - 3 Bombers Gladiators"
        ]
      },
      {
        id: "2",
        name: "DIVISION 2",
        standings: [
          { rank: 1, team: "Cotswolds Picklers A", move: "up", p: 3, w: 3, l: 0, pd: "+26", pts: 10 },
          { rank: 2, team: "Pirates Red", move: "none", p: 3, w: 2, l: 1, pd: "+7", pts: 7 },
          { rank: 3, team: "Cotswolds Picklers B", move: "none", p: 3, w: 1, l: 2, pd: "-11", pts: 4 },
          { rank: 4, team: "Salty Picklers", move: "down", p: 3, w: 0, l: 3, pd: "-22", pts: 3 }
        ],
        results: [
          "Cotswolds Picklers A 3 - 1 Cotswolds Picklers B",
          "Pirates Red 3 - 1 Salty Picklers",
          "Cotswolds Picklers A 3 - 1 Pirates Red",
          "Salty Picklers 1 - 3 Cotswolds Picklers B",
          "Cotswolds Picklers A 4 - 0 Salty Picklers",
          "Pirates Red 3 - 1 Cotswolds Picklers B"
        ]
      },
      {
        id: "3",
        name: "DIVISION 3",
        standings: [
          { rank: 1, team: "Bristol Dinkers", move: "up", p: 3, w: 3, l: 0, pd: "+23", pts: 9 },
          { rank: 2, team: "Dink Panthers Wild", move: "none", p: 3, w: 2, l: 1, pd: "+6", pts: 7 },
          { rank: 3, team: "Bombers Hurricanes", move: "none", p: 3, w: 1, l: 2, pd: "-9", pts: 5 },
          { rank: 4, team: "Shropshire Originals", move: "down", p: 3, w: 0, l: 3, pd: "-20", pts: 3 }
        ],
        results: [
          "Bombers Hurricanes 1 - 3 Bristol Dinkers",
          "Dink Panthers Wild 3 - 1 Shropshire Originals",
          "Bombers Hurricanes 1 - 3 Dink Panthers Wild",
          "Shropshire Originals 1 - 3 Bristol Dinkers",
          "Bombers Hurricanes 3 - 1 Shropshire Originals",
          "Dink Panthers Wild 1 - 3 Bristol Dinkers"
        ]
      },
      {
        id: "4",
        name: "DIVISION 4",
        standings: [
          { rank: 1, team: "Cheltenham Spa Picklers", move: "up", p: 3, w: 3, l: 0, pd: "+25", pts: 9 },
          { rank: 2, team: "Beckford Bees", move: "none", p: 3, w: 2, l: 1, pd: "+7", pts: 7 },
          { rank: 3, team: "Swindon Rollers", move: "none", p: 3, w: 1, l: 2, pd: "-10", pts: 5 },
          { rank: 4, team: "Manor Park", move: "down", p: 3, w: 0, l: 3, pd: "-22", pts: 3 }
        ],
        results: [
          "Beckford Bees 3 - 1 Swindon Rollers",
          "Cheltenham Spa Picklers 3 - 1 Manor Park",
          "Beckford Bees 1 - 3 Cheltenham Spa Picklers",
          "Manor Park 1 - 3 Swindon Rollers",
          "Beckford Bees 3 - 1 Manor Park",
          "Cheltenham Spa Picklers 3 - 1 Swindon Rollers"
        ]
      },
      {
        id: "5",
        name: "DIVISION 5",
        standings: [
          { rank: 1, team: "Pirates Blue", move: "up", p: 3, w: 2, l: 0, pd: "+22", pts: 9 },
          { rank: 2, team: "Gloster Bombers Typhoon", move: "none", p: 3, w: 1, l: 1, pd: "+5", pts: 6 },
          { rank: 3, team: "Pershore Pickleball", move: "none", p: 3, w: 1, l: 1, pd: "-4", pts: 6 },
          { rank: 4, team: "Swindon Pickleball", move: "down", p: 3, w: 0, l: 3, pd: "-23", pts: 3 }
        ],
        results: [
          "Pirates Blue 3 - 1 Pershore Pickleball",
          "Gloster Bombers Typhoon 3 - 1 Swindon Pickleball",
          "Pirates Blue 3 - 1 Gloster Bombers Typhoon",
          "Swindon Pickleball 1 - 3 Pershore Pickleball",
          "Pirates Blue 3 - 1 Swindon Pickleball",
          "Gloster Bombers Typhoon 2 - 2 Pershore Pickleball"
        ]
      },
      {
        id: "6",
        name: "DIVISION 6",
        standings: [
          { rank: 1, team: "Cirencester Dinkers", move: "up", p: 3, w: 3, l: 0, pd: "+24", pts: 9 },
          { rank: 2, team: "Gloster Bombers Meteors", move: "none", p: 3, w: 2, l: 1, pd: "+6", pts: 7 },
          { rank: 3, team: "Pirates Green", move: "none", p: 3, w: 1, l: 2, pd: "-10", pts: 5 },
          { rank: 4, team: "Beckford Honey Bees", move: "down", p: 3, w: 0, l: 3, pd: "-20", pts: 3 }
        ],
        results: [
          "Cirencester Dinkers 3 - 1 Pirates Green",
          "Gloster Bombers Meteors 3 - 1 Beckford Honey Bees",
          "Cirencester Dinkers 3 - 1 Gloster Bombers Meteors",
          "Beckford Honey Bees 1 - 3 Pirates Green",
          "Cirencester Dinkers 3 - 1 Beckford Honey Bees",
          "Gloster Bombers Meteors 3 - 1 Pirates Green"
        ]
      },
      {
        id: "7",
        name: "DIVISION 7",
        standings: [
          { rank: 1, team: "Dink Panthers Mild", move: "up", p: 3, w: 3, l: 0, pd: "+26", pts: 10 },
          { rank: 2, team: "Shropshire Trailblazers", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Bristol Flyers", move: "none", p: 3, w: 1, l: 2, pd: "-11", pts: 4 },
          { rank: 4, team: "Avon Ravens", move: "none", p: 3, w: 0, l: 3, pd: "-23", pts: 3 }
        ],
        results: [
          "Dink Panthers Mild 4 - 0 Avon Ravens",
          "Shropshire Trailblazers 3 - 1 Bristol Flyers",
          "Dink Panthers Mild 3 - 1 Shropshire Trailblazers",
          "Bristol Flyers 3 - 1 Avon Ravens",
          "Dink Panthers Mild 3 - 1 Bristol Flyers",
          "Shropshire Trailblazers 3 - 1 Avon Ravens"
        ]
      }
    ]
  },
    "2027-02-28": {
    label: "Feb 28 (Week 6)",
    divisions: [
      {
        id: "1",
        name: "DIVISION 1",
        standings: [
          { rank: 1, team: "Gloucester Goats", move: "none", p: 3, w: 3, l: 0, pd: "+25", pts: 9 },
          { rank: 2, team: "Swindon Steam", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Cotswolds Picklers A", move: "none", p: 3, w: 1, l: 2, pd: "-10", pts: 5 },
          { rank: 4, team: "Bombers Gladiators", move: "down", p: 3, w: 0, l: 3, pd: "-23", pts: 3 }
        ],
        results: [
          "Gloucester Goats 3 - 1 Cotswolds Picklers A",
          "Bombers Gladiators 1 - 3 Swindon Steam",
          "Gloucester Goats 3 - 1 Bombers Gladiators",
          "Swindon Steam 3 - 1 Cotswolds Picklers A",
          "Gloucester Goats 3 - 1 Swindon Steam",
          "Bombers Gladiators 1 - 3 Cotswolds Picklers A"
        ]
      },
      {
        id: "2",
        name: "DIVISION 2",
        standings: [
          { rank: 1, team: "Bristol Blues", move: "up", p: 3, w: 3, l: 0, pd: "+24", pts: 9 },
          { rank: 2, team: "Pirates Red", move: "none", p: 3, w: 2, l: 1, pd: "+7", pts: 7 },
          { rank: 3, team: "Bristol Dinkers", move: "none", p: 3, w: 1, l: 2, pd: "-9", pts: 5 },
          { rank: 4, team: "Cotswolds Picklers B", move: "down", p: 3, w: 0, l: 3, pd: "-22", pts: 3 }
        ],
        results: [
          "Bristol Blues 3 - 1 Bristol Dinkers",
          "Pirates Red 3 - 1 Cotswolds Picklers B",
          "Bristol Blues 3 - 1 Pirates Red",
          "Cotswolds Picklers B 1 - 3 Bristol Dinkers",
          "Bristol Blues 3 - 1 Cotswolds Picklers B",
          "Pirates Red 3 - 1 Bristol Dinkers"
        ]
      },
      {
        id: "3",
        name: "DIVISION 3",
        standings: [
          { rank: 1, team: "Salty Picklers", move: "up", p: 3, w: 3, l: 0, pd: "+27", pts: 10 },
          { rank: 2, team: "Cheltenham Spa Picklers", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Dink Panthers Wild", move: "none", p: 3, w: 1, l: 2, pd: "-11", pts: 4 },
          { rank: 4, team: "Bombers Hurricanes", move: "down", p: 3, w: 0, l: 3, pd: "-24", pts: 3 }
        ],
        results: [
          "Salty Picklers 3 - 1 Cheltenham Spa Picklers",
          "Dink Panthers Wild 3 - 1 Bombers Hurricanes",
          "Salty Picklers 3 - 1 Dink Panthers Wild",
          "Bombers Hurricanes 1 - 3 Cheltenham Spa Picklers",
          "Salty Picklers 4 - 0 Bombers Hurricanes",
          "Dink Panthers Wild 1 - 3 Cheltenham Spa Picklers"
        ]
      },
      {
        id: "4",
        name: "DIVISION 4",
        standings: [
          { rank: 1, team: "Beckford Bees", move: "up", p: 3, w: 2, l: 0, pd: "+21", pts: 9 },
          { rank: 2, team: "Pirates Blue", move: "none", p: 3, w: 1, l: 1, pd: "+5", pts: 6 },
          { rank: 3, team: "Shropshire Originals", move: "none", p: 3, w: 1, l: 1, pd: "-4", pts: 6 },
          { rank: 4, team: "Swindon Rollers", move: "down", p: 3, w: 0, l: 3, pd: "-22", pts: 3 }
        ],
        results: [
          "Shropshire Originals 1 - 3 Pirates Blue",
          "Beckford Bees 3 - 1 Swindon Rollers",
          "Shropshire Originals 1 - 3 Beckford Bees",
          "Swindon Rollers 1 - 3 Pirates Blue",
          "Shropshire Originals 3 - 1 Swindon Rollers",
          "Beckford Bees 2 - 2 Pirates Blue"
        ]
      },
      {
        id: "5",
        name: "DIVISION 5",
        standings: [
          { rank: 1, team: "Gloster Bombers Typhoon", move: "up", p: 3, w: 3, l: 0, pd: "+23", pts: 9 },
          { rank: 2, team: "Manor Park", move: "none", p: 3, w: 2, l: 1, pd: "+7", pts: 7 },
          { rank: 3, team: "Cirencester Dinkers", move: "none", p: 3, w: 1, l: 2, pd: "-10", pts: 5 },
          { rank: 4, team: "Pershore Pickleball", move: "down", p: 3, w: 0, l: 3, pd: "-20", pts: 3 }
        ],
        results: [
          "Manor Park 1 - 3 Gloster Bombers Typhoon",
          "Pershore Pickleball 1 - 3 Cirencester Dinkers",
          "Manor Park 3 - 1 Pershore Pickleball",
          "Cirencester Dinkers 1 - 3 Gloster Bombers Typhoon",
          "Manor Park 3 - 1 Cirencester Dinkers",
          "Pershore Pickleball 1 - 3 Gloster Bombers Typhoon"
        ]
      },
      {
        id: "6",
        name: "DIVISION 6",
        standings: [
          { rank: 1, team: "Swindon Pickleball", move: "up", p: 3, w: 3, l: 0, pd: "+24", pts: 9 },
          { rank: 2, team: "Gloster Bombers Meteors", move: "none", p: 3, w: 2, l: 1, pd: "+6", pts: 7 },
          { rank: 3, team: "Dink Panthers Mild", move: "none", p: 3, w: 1, l: 2, pd: "-9", pts: 5 },
          { rank: 4, team: "Pirates Green", move: "down", p: 3, w: 0, l: 3, pd: "-21", pts: 3 }
        ],
        results: [
          "Swindon Pickleball 3 - 1 Dink Panthers Mild",
          "Gloster Bombers Meteors 3 - 1 Pirates Green",
          "Swindon Pickleball 3 - 1 Gloster Bombers Meteors",
          "Pirates Green 1 - 3 Dink Panthers Mild",
          "Swindon Pickleball 3 - 1 Pirates Green",
          "Gloster Bombers Meteors 3 - 1 Dink Panthers Mild"
        ]
      },
      {
        id: "7",
        name: "DIVISION 7",
        standings: [
          { rank: 1, team: "Beckford Honey Bees", move: "up", p: 3, w: 3, l: 0, pd: "+26", pts: 10 },
          { rank: 2, team: "Shropshire Trailblazers", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Bristol Flyers", move: "none", p: 3, w: 1, l: 2, pd: "-11", pts: 4 },
          { rank: 4, team: "Avon Ravens", move: "none", p: 3, w: 0, l: 3, pd: "-23", pts: 3 }
        ],
        results: [
          "Beckford Honey Bees 4 - 0 Avon Ravens",
          "Shropshire Trailblazers 3 - 1 Bristol Flyers",
          "Beckford Honey Bees 3 - 1 Shropshire Trailblazers",
          "Bristol Flyers 3 - 1 Avon Ravens",
          "Beckford Honey Bees 3 - 1 Bristol Flyers",
          "Shropshire Trailblazers 3 - 1 Avon Ravens"
        ]
      }
    ]
  },
    "2027-03-07": {
    label: "Mar 7 (Finals)",
    divisions: [
      {
        id: "1",
        name: "DIVISION 1",
        standings: [
          { rank: 1, team: "Gloucester Goats", move: "none", p: 3, w: 3, l: 0, pd: "+28", pts: 10 },
          { rank: 2, team: "Swindon Steam", move: "none", p: 3, w: 2, l: 1, pd: "+9", pts: 7 },
          { rank: 3, team: "Bristol Blues", move: "none", p: 3, w: 1, l: 2, pd: "-11", pts: 4 },
          { rank: 4, team: "Cotswolds Picklers A", move: "down", p: 3, w: 0, l: 3, pd: "-26", pts: 3 }
        ],
        results: [
          "Gloucester Goats 3 - 1 Bristol Blues",
          "Swindon Steam 3 - 1 Cotswolds Picklers A",
          "Gloucester Goats 3 - 1 Swindon Steam",
          "Cotswolds Picklers A 1 - 3 Bristol Blues",
          "Gloucester Goats 4 - 0 Cotswolds Picklers A",
          "Swindon Steam 3 - 1 Bristol Blues"
        ]
      },
      {
        id: "2",
        name: "DIVISION 2",
        standings: [
          { rank: 1, team: "Bombers Gladiators", move: "up", p: 3, w: 3, l: 0, pd: "+24", pts: 9 },
          { rank: 2, team: "Pirates Red", move: "none", p: 3, w: 2, l: 1, pd: "+7", pts: 7 },
          { rank: 3, team: "Salty Picklers", move: "none", p: 3, w: 1, l: 2, pd: "-9", pts: 5 },
          { rank: 4, team: "Bristol Dinkers", move: "down", p: 3, w: 0, l: 3, pd: "-22", pts: 3 }
        ],
        results: [
          "Bombers Gladiators 3 - 1 Salty Picklers",
          "Pirates Red 3 - 1 Bristol Dinkers",
          "Bombers Gladiators 3 - 1 Pirates Red",
          "Bristol Dinkers 1 - 3 Salty Picklers",
          "Bombers Gladiators 3 - 1 Bristol Dinkers",
          "Pirates Red 3 - 1 Salty Picklers"
        ]
      },
      {
        id: "3",
        name: "DIVISION 3",
        standings: [
          { rank: 1, team: "Cotswolds Picklers B", move: "up", p: 3, w: 3, l: 0, pd: "+25", pts: 9 },
          { rank: 2, team: "Cheltenham Spa Picklers", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Beckford Bees", move: "none", p: 3, w: 1, l: 2, pd: "-10", pts: 5 },
          { rank: 4, team: "Dink Panthers Wild", move: "down", p: 3, w: 0, l: 3, pd: "-23", pts: 3 }
        ],
        results: [
          "Cotswolds Picklers B 3 - 1 Beckford Bees",
          "Cheltenham Spa Picklers 3 - 1 Dink Panthers Wild",
          "Cotswolds Picklers B 3 - 1 Cheltenham Spa Picklers",
          "Dink Panthers Wild 1 - 3 Beckford Bees",
          "Cotswolds Picklers B 3 - 1 Dink Panthers Wild",
          "Cheltenham Spa Picklers 3 - 1 Beckford Bees"
        ]
      },
      {
        id: "4",
        name: "DIVISION 4",
        standings: [
          { rank: 1, team: "Pirates Blue", move: "up", p: 3, w: 3, l: 0, pd: "+23", pts: 9 },
          { rank: 2, team: "Gloster Bombers Typhoon", move: "none", p: 3, w: 2, l: 1, pd: "+6", pts: 7 },
          { rank: 3, team: "Bombers Hurricanes", move: "none", p: 3, w: 1, l: 2, pd: "-9", pts: 5 },
          { rank: 4, team: "Shropshire Originals", move: "down", p: 3, w: 0, l: 3, pd: "-20", pts: 3 }
        ],
        results: [
          "Bombers Hurricanes 1 - 3 Gloster Bombers Typhoon",
          "Pirates Blue 3 - 1 Shropshire Originals",
          "Bombers Hurricanes 1 - 3 Pirates Blue",
          "Shropshire Originals 1 - 3 Gloster Bombers Typhoon",
          "Bombers Hurricanes 3 - 1 Shropshire Originals",
          "Pirates Blue 3 - 1 Gloster Bombers Typhoon"
        ]
      },
      {
        id: "5",
        name: "DIVISION 5",
        standings: [
          { rank: 1, team: "Swindon Rollers", move: "up", p: 3, w: 2, l: 0, pd: "+21", pts: 9 },
          { rank: 2, team: "Manor Park", move: "none", p: 3, w: 1, l: 1, pd: "+5", pts: 6 },
          { rank: 3, team: "Swindon Pickleball", move: "none", p: 3, w: 1, l: 1, pd: "-4", pts: 6 },
          { rank: 4, team: "Cirencester Dinkers", move: "down", p: 3, w: 0, l: 3, pd: "-22", pts: 3 }
        ],
        results: [
          "Swindon Rollers 3 - 1 Swindon Pickleball",
          "Manor Park 3 - 1 Cirencester Dinkers",
          "Swindon Rollers 3 - 1 Manor Park",
          "Cirencester Dinkers 1 - 3 Swindon Pickleball",
          "Swindon Rollers 3 - 1 Cirencester Dinkers",
          "Manor Park 2 - 2 Swindon Pickleball"
        ]
      },
      {
        id: "6",
        name: "DIVISION 6",
        standings: [
          { rank: 1, team: "Pershore Pickleball", move: "up", p: 3, w: 3, l: 0, pd: "+26", pts: 10 },
          { rank: 2, team: "Gloster Bombers Meteors", move: "none", p: 3, w: 2, l: 1, pd: "+8", pts: 7 },
          { rank: 3, team: "Beckford Honey Bees", move: "none", p: 3, w: 1, l: 2, pd: "-11", pts: 4 },
          { rank: 4, team: "Dink Panthers Mild", move: "down", p: 3, w: 0, l: 3, pd: "-23", pts: 3 }
        ],
        results: [
          "Pershore Pickleball 4 - 0 Dink Panthers Mild",
          "Gloster Bombers Meteors 3 - 1 Beckford Honey Bees",
          "Pershore Pickleball 3 - 1 Gloster Bombers Meteors",
          "Beckford Honey Bees 3 - 1 Dink Panthers Mild",
          "Pershore Pickleball 3 - 1 Beckford Honey Bees",
          "Gloster Bombers Meteors 3 - 1 Dink Panthers Mild"
        ]
      },
      {
        id: "7",
        name: "DIVISION 7",
        standings: [
          { rank: 1, team: "Pirates Green", move: "up", p: 3, w: 3, l: 0, pd: "+25", pts: 9 },
          { rank: 2, team: "Shropshire Trailblazers", move: "none", p: 3, w: 2, l: 1, pd: "+7", pts: 7 },
          { rank: 3, team: "Bristol Flyers", move: "none", p: 3, w: 1, l: 2, pd: "-10", pts: 5 },
          { rank: 4, team: "Avon Ravens", move: "none", p: 3, w: 0, l: 3, pd: "-22", pts: 3 }
        ],
        results: [
          "Pirates Green 3 - 1 Avon Ravens",
          "Shropshire Trailblazers 3 - 1 Bristol Flyers",
          "Pirates Green 3 - 1 Shropshire Trailblazers",
          "Bristol Flyers 3 - 1 Avon Ravens",
          "Pirates Green 3 - 1 Bristol Flyers",
          "Shropshire Trailblazers 3 - 1 Avon Ravens"
        ]
      }
    ]
  }
};
