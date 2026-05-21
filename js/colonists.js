function initColonists() {
  const state = window.getGameState();
  if (!state) return;

  state.colonists = [
    {
      id: "col_1",
      name: "Mara Vale",
      x: 30, y: 20,
      health: 100,
      hunger: 20,
      rest: 80,
      mood: 50,
      currentJob: "Idle",
      skills: { construction: 5, medicine: 1, plants: 2, combat: 2 },
      traits: ["Practical", "Impatient"]
    },
    {
      id: "col_2",
      name: "Eli Marr",
      x: 31, y: 20,
      health: 100,
      hunger: 30,
      rest: 70,
      mood: 55,
      currentJob: "Idle",
      skills: { construction: 1, medicine: 6, plants: 1, combat: 1 },
      traits: ["Sickly", "Kind"]
    },
    {
      id: "col_3",
      name: "Rook Danton",
      x: 30, y: 21,
      health: 100,
      hunger: 10,
      rest: 90,
      mood: 45,
      currentJob: "Idle",
      skills: { construction: 2, medicine: 1, plants: 5, combat: 5 },
      traits: ["Reckless", "Loner"]
    }
  ];
}

function updateColonistsHour() {
  const state = window.getGameState();
  if (!state) return;
  const balance = window.BALANCE;

  state.colonists.forEach(col => {
    col.hunger = Math.min(100, col.hunger + balance.HUNGER_RATE);
    col.rest = Math.max(0, col.rest - balance.REST_DECAY_RATE);

    let moodBase = 50;

    if (col.hunger > balance.MOOD_HUNGER_THRESHOLD) {
      moodBase -= balance.MOOD_HUNGER_PENALTY;
    }
    if (col.rest < balance.MOOD_REST_THRESHOLD) {
      moodBase -= balance.MOOD_REST_PENALTY;
    }

    col.mood = Math.max(0, Math.min(100, moodBase));
  });
}

window.initColonists = initColonists;
window.updateColonistsHour = updateColonistsHour;
