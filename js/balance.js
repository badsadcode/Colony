const BALANCE = {
  // Needs
  HUNGER_RATE: 1.0,      // Hunger gained per hour
  REST_DECAY_RATE: 1.5,  // Rest lost per hour awake
  REST_GAIN_RATE: 5.0,   // Rest gained per hour sleeping

  // Mood thresholds
  MOOD_HUNGER_THRESHOLD: 70,  // Hunger above this lowers mood
  MOOD_REST_THRESHOLD: 30,    // Rest below this lowers mood
  MOOD_HUNGER_PENALTY: 10,
  MOOD_REST_PENALTY: 10,

  // Health
  STARVATION_THRESHOLD: 95,   // Hunger above this causes starvation damage
  EXHAUSTION_THRESHOLD: 5,    // Rest below this causes exhaustion

  // Time
  TICKS_PER_HOUR: 60,         // Base simulation ticks per in-game hour

  // Other rates
  JOB_SPEED_BASE: 1.0,
  FIRE_SPREAD_CHANCE: 0.05
};

window.BALANCE = BALANCE;
