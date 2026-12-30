/**
 * 6-Day 20-Minute Knee-Spared Workout Protocol
 * Specially engineered for Zero Knee Strain & Patellofemoral Protection
 * Optimized for Calorie Burn, Fat Loss & Toning without squats, lunges, or knee impact
 */

export const WORKOUT_PROGRESSIONS = [
  { week: 1, workSec: 30, restSec: 30, label: 'Week 1 (30s Work / 30s Rest)', badge: 'Beginner Base' },
  { week: 2, workSec: 35, restSec: 25, label: 'Week 2 (35s Work / 25s Rest)', badge: 'Building Stamina' },
  { week: 3, workSec: 40, restSec: 20, label: 'Week 3 (40s Work / 20s Rest)', badge: 'Recommended Standard' },
  { week: 4, workSec: 45, restSec: 15, label: 'Week 4 (45s Work / 15s Rest)', badge: 'Peak Burn' },
];

export const WORKOUT_DAYS = {
  monday: {
    id: 'monday',
    dayIndex: 1,
    name: 'Monday',
    title: 'Glutes & Hips (Zero Knee Shear)',
    icon: '🍑',
    accentColor: '#ec4899',
    badge: 'Knee-Safe Tone',
    goal: 'Activate large calorie-burning glute & hip muscles with zero patellar compression',
    targetMuscles: ['Gluteus Maximus', 'Gluteus Medius', 'Hamstrings', 'Calves', 'Core'],
    warmup: '3 min: Gentle torso breathing, arm reach circles, and ankle rotations',
    cooldown: '3 min: Hamstring reach on back, gentle figure-4 stretch, and deep diaphragmatic breathing',
    exercises: [
      {
        id: 'glute_bridge',
        name: 'Glute Bridge (Standard Drive)',
        durationSec: 40,
        target: 'Glutes, Hamstrings & Core',
        animationType: 'bridge',
        instructions: 'Lie on your back with knees bent and feet flat. Push through your heels to lift your hips toward the ceiling. Squeeze your glutes firmly at the top, then slowly lower.',
        coachTip: 'Do not arch your lower back—form a straight diagonal line from knees to shoulders. The glutes are your body\'s largest fat-burning muscle group.',
        lowImpactCue: 'Zero shear pressure on kneecaps; 100% floor-supported and knee-safe.',
      },
      {
        id: 'side_lying_leg_raise_r',
        name: 'Side-Lying Leg Raise (Right Hip)',
        durationSec: 40,
        target: 'Gluteus Medius & Outer Hip',
        animationType: 'side_lying_raise',
        instructions: 'Lie comfortably on your left side with hips stacked. Keeping your right leg straight, raise it upward 45 degrees with control, pause, and slowly lower.',
        coachTip: 'Keep your top toe pointed forward or slightly downward to isolate the side glute.',
        lowImpactCue: 'Zero weight-bearing on the knee. Strengthens the key hip muscles that stabilize the kneecap.',
      },
      {
        id: 'side_lying_leg_raise_l',
        name: 'Side-Lying Leg Raise (Left Hip)',
        durationSec: 40,
        target: 'Gluteus Medius & Outer Hip',
        animationType: 'side_lying_raise',
        instructions: 'Switch to lie on your right side. Raise your left leg upward with steady control, hold for a moment at the top, and descend smoothly.',
        coachTip: 'Do not let your hips roll backward—maintain a straight aligned body line.',
        lowImpactCue: 'Zero knee bending or joint compression.',
      },
      {
        id: 'glute_bridge_hold_pulse',
        name: 'Glute Bridge Hold & Pulse',
        durationSec: 40,
        target: 'Glute Endurance & Calorie Burn',
        animationType: 'bridge',
        instructions: 'Lift hips into a bridge position. Hold at the top and perform gentle 1-inch rhythmic pulses to keep continuous muscle tension.',
        coachTip: 'Keep your core braced and breathe rhythmically throughout the pulses.',
        lowImpactCue: 'Sustained muscular contraction without any joint friction.',
      },
      {
        id: 'calf_raises',
        name: 'Straight-Leg Calf Raises',
        durationSec: 40,
        target: 'Calves, Feet & Venous Return',
        animationType: 'calf_raise',
        instructions: 'Stand tall with knees straight (soft, not hyperextended). Rise up onto your toes as high as comfortable, hold 1 second, then lower heels slowly.',
        coachTip: 'Hold a wall or chair for light balance. Perform smoothly without bouncing.',
        lowImpactCue: 'Zero knee flexion. Stimulates calf pump circulation to flush joint inflammation.',
      },
      {
        id: 'dead_bug_mon',
        name: 'Dead Bug Core Stabilization',
        durationSec: 40,
        target: 'Deep Core & Spinal Alignment',
        animationType: 'dead_bug',
        instructions: 'Lie flat on your back. Slowly extend opposite arm and leg while pressing your lower back firmly into the mat. Alternate with steady rhythm.',
        coachTip: 'Quality over speed—move with deliberate core control to maximize abdominal activation.',
        lowImpactCue: '100% floor-based; zero strain on knees or lower back.',
      }
    ]
  },
  tuesday: {
    id: 'tuesday',
    dayIndex: 2,
    name: 'Tuesday',
    title: 'Upper Body + Core Stamina',
    icon: '💪',
    accentColor: '#3b82f6',
    badge: 'Upper Calorie Burn',
    goal: 'Strengthen chest, back, shoulders, and core to burn calories while offloading the knees',
    targetMuscles: ['Chest', 'Upper Back', 'Shoulders', 'Deep Core', 'Triceps'],
    warmup: '3 min: Seated arm circles, gentle shoulder shrugs, and torso breathing',
    cooldown: '3 min: Overhead triceps stretch, chest opener against wall, and deep breathing',
    exercises: [
      {
        id: 'wall_incline_pushups',
        name: 'Wall / Incline Push-Ups',
        durationSec: 40,
        target: 'Chest, Shoulders & Triceps',
        animationType: 'pushup',
        instructions: 'Place your hands shoulder-width apart on a sturdy wall or elevated counter. Lower your chest toward the surface in a rigid plank, then press firmly away.',
        coachTip: 'Keep elbows tucked at a 45-degree angle. Stand closer to make it easier, step further back for more resistance.',
        lowImpactCue: 'Zero knee bending or floor struggle; completely protects lower body joints.',
      },
      {
        id: 'shoulder_press',
        name: 'Seated Shoulder Press (Weights / Bottles)',
        durationSec: 40,
        target: 'Deltoids & Upper Arms',
        animationType: 'overhead_press',
        instructions: 'Sit tall on a sturdy chair. Hold water bottles or dumbbells at ear level with palms forward. Press smoothly overhead, then lower under control.',
        coachTip: 'Seated posture completely removes weight from your knees and protects your lower spine.',
        lowImpactCue: '100% seated; isolates upper body and elevates heart rate safely.',
      },
      {
        id: 'bent_over_row',
        name: 'Water-Bottle Row (Chest-Supported or Seated)',
        durationSec: 40,
        target: 'Upper Back, Lats & Posture',
        animationType: 'row',
        instructions: 'Hinge slightly at hips (or lean forward while seated on a chair). Pull your weights upward toward your waist, firmly pinching shoulder blades together.',
        coachTip: 'Drive your elbows back toward the ceiling to engage large calorie-burning back muscles.',
        lowImpactCue: 'Can be done fully seated to avoid any knee tension.',
      },
      {
        id: 'dead_bug',
        name: 'Dead Bug Deep Core Burn',
        durationSec: 40,
        target: 'Transverse Abdominis & Deep Core',
        animationType: 'dead_bug',
        instructions: 'Lie on back with arms reaching up and knees bent at 90 degrees. Slowly extend opposite arm and leg toward the floor, keeping your lower back glued to the mat.',
        coachTip: 'Exhale as you extend, inhale as you return. Keep ribs pulled down.',
        lowImpactCue: 'Flattens the stomach and burns core calories without any knee or neck pressure.',
      },
      {
        id: 'incline_forearm_plank',
        name: 'Elevated Forearm Plank (Counter or Table)',
        durationSec: 40,
        target: 'Total Core & Shoulder Endurance',
        animationType: 'plank',
        instructions: 'Place forearms on a sturdy table, desk, or kitchen counter. Keep your body in one straight line from head to heels. Squeeze core and glutes firmly.',
        coachTip: 'Keep your legs straight without bending knees. Breathe continuously without holding breath.',
        lowImpactCue: 'Elevated angle removes wrist strain and floor kneeling entirely.',
      },
      {
        id: 'upper_body_row_pulse',
        name: 'Water-Bottle High Row Pulses',
        durationSec: 40,
        target: 'Upper Back Stamina & Calorie Burn',
        animationType: 'row',
        instructions: 'Hinge forward or sit tall. Pull weights to ribs and hold, then perform controlled 1-inch pulses backward, squeezing shoulder blades.',
        coachTip: 'Continuous isometric tension burns extra calories and counters desk-slump posture.',
        lowImpactCue: 'Zero knee stress; pure upper-body calorie burn.',
      }
    ]
  },
  wednesday: {
    id: 'wednesday',
    dayIndex: 3,
    name: 'Wednesday',
    title: 'Knee-Free Cardio & Fat Burn',
    icon: '🔥',
    accentColor: '#f59e0b',
    badge: 'Max Calorie Burn',
    goal: 'Elevate cardiovascular heart rate and accelerate fat burning without a single jump, squat, or knee bend',
    targetMuscles: ['Cardiovascular System', 'Upper Body', 'Glutes', 'Core'],
    warmup: '3 min: Seated rhythmic arm pumping, deep torso breathing, and shoulder rolls',
    cooldown: '3 min: Supine full-body stretch on floor, relaxed breathing, and gentle hamstring reach',
    exercises: [
      {
        id: 'rhythmic_incline_pushup',
        name: 'Paced Incline Push-Up',
        durationSec: 40,
        target: 'Chest, Arms & Heart Rate Acceleration',
        animationType: 'pushup',
        instructions: 'Perform steady, rhythmic push-ups against a kitchen counter or wall. Move at a continuous, upbeat pace to elevate heart rate.',
        coachTip: 'Continuous upper body push mechanics drive significant cardiovascular output.',
        lowImpactCue: '100% knee-safe cardio; zero foot pounding or jumping.',
      },
      {
        id: 'speed_overhead_press',
        name: 'Paced Overhead Press (Cardio Pumping)',
        durationSec: 40,
        target: 'Shoulders, Core & Aerobic Stamina',
        animationType: 'overhead_press',
        instructions: 'Seated or standing tall. Press water bottles or light weights overhead in a crisp, continuous rhythm for the full 40 seconds.',
        coachTip: 'Pumping your arms overhead forces the heart to work harder, burning high calories while legs rest.',
        lowImpactCue: 'Can be done seated on a chair with zero weight on knees.',
      },
      {
        id: 'rapid_glute_bridge',
        name: 'Rapid Glute Bridge Drive',
        durationSec: 40,
        target: 'Glutes, Hamstrings & Metabolic Rate',
        animationType: 'bridge',
        instructions: 'Lie on your back and drive hips upward at a steady, rhythmic cadence. Lower and immediately drive back up without resting on the floor.',
        coachTip: 'Engages the body\'s largest muscle group to burn maximum calories without knee shear.',
        lowImpactCue: 'Floor-based; zero knee joint impact.',
      },
      {
        id: 'speed_water_bottle_row',
        name: 'Continuous Rhythm Rows',
        durationSec: 40,
        target: 'Back, Posture & Calorie Expenditure',
        animationType: 'row',
        instructions: 'Hold weights. Hinge forward slightly with straight legs (or seated). Pull weights smoothly in a continuous rowing cadence.',
        coachTip: 'Keep core braced and squeeze your back with every stroke.',
        lowImpactCue: 'No knee movement; drives endurance and heart rate.',
      },
      {
        id: 'side_lying_leg_intervals',
        name: 'Side-Lying Leg Raise Burner',
        durationSec: 40,
        splitTime: '20s each side',
        target: 'Gluteus Medius & Pelvic Stability',
        animationType: 'side_lying_raise',
        instructions: 'Lie on your side. Perform continuous 1-second leg raises for 20 seconds, then roll over and immediately complete 20 seconds on the other side.',
        coachTip: 'Tones the outer hips and stabilizes the pelvis to prevent knee pain long-term.',
        lowImpactCue: 'Completely removes bodyweight from knee joints.',
      },
      {
        id: 'dead_bug_tempo',
        name: 'Tempo Dead Bug (Core Cardio)',
        durationSec: 40,
        target: 'Core Stamina & Abdominal Fat Burn',
        animationType: 'dead_bug',
        instructions: 'Lie flat on your back and alternate extending opposite limbs with smooth, unbroken tempo.',
        coachTip: 'Keep your stomach vacuumed in and lower back glued down.',
        lowImpactCue: 'High calorie core endurance with 0% impact on knees or spine.',
      }
    ]
  },
  thursday: {
    id: 'thursday',
    dayIndex: 4,
    name: 'Thursday',
    title: 'Glutes + Core Sculpt',
    icon: '🍑',
    accentColor: '#8b5cf6',
    badge: 'Zero Knee Shear',
    goal: 'Isolate glutes and sculpt the core on the mat with zero patellar compression or kneeling',
    targetMuscles: ['Gluteus Maximus', 'Gluteus Medius', 'Core', 'Pelvic Floor'],
    warmup: '3 min: Gentle pelvic tilts on back, ankle circles, and torso breathing',
    cooldown: '3 min: Figure-4 stretch on back, supine spinal twist, and relaxed breathing',
    exercises: [
      {
        id: 'glute_bridge_hold',
        name: 'Glute Bridge with 2s Squeeze',
        durationSec: 40,
        target: 'Gluteus Maximus & Hamstrings',
        animationType: 'bridge',
        instructions: 'Lie on back, feet flat. Drive hips upward, pause and squeeze glutes hard for a full 2-count at the top before lowering.',
        coachTip: 'Focus the mind-muscle connection directly into the buttocks for maximum toning.',
        lowImpactCue: '100% floor-based; zero knee or ankle friction.',
      },
      {
        id: 'side_lying_sculpt_r',
        name: 'Side-Lying Hip Sculpt (Right)',
        durationSec: 40,
        target: 'Gluteus Medius (Side Glute)',
        animationType: 'side_lying_raise',
        instructions: 'Lie on your left side. Raise your straight right leg upward, hold for 1 second at top, lower slowly without touching down completely.',
        coachTip: 'Keep your top toe pointed slightly down to hit the side glute directly.',
        lowImpactCue: 'Completely offloads knee joints while strengthening hip stabilizers.',
      },
      {
        id: 'side_lying_sculpt_l',
        name: 'Side-Lying Hip Sculpt (Left)',
        durationSec: 40,
        target: 'Gluteus Medius (Side Glute)',
        animationType: 'side_lying_raise',
        instructions: 'Lie on your right side. Raise your straight left leg upward with control, hold, and lower smoothly.',
        coachTip: 'Keep your hips stacked vertically without rolling backward.',
        lowImpactCue: 'Zero pressure on knees; strengthens hip abductors.',
      },
      {
        id: 'glute_bridge_iso_march',
        name: 'Glute Bridge Isometric Squeeze',
        durationSec: 40,
        target: 'Glute Isolation & Core Bracing',
        animationType: 'bridge',
        instructions: 'Lift hips into a bridge and hold at the top for the entire duration, squeezing glutes and engaging your core firmly.',
        coachTip: 'If fatigue kicks in, lower for 2 seconds and resume the hold.',
        lowImpactCue: 'Static isometric hold builds strength with zero joint movement.',
      },
      {
        id: 'dead_bug_precision',
        name: 'Dead Bug Precision Core Hold',
        durationSec: 40,
        target: 'Deep Core & Spinal Stabilizers',
        animationType: 'dead_bug',
        instructions: 'Lie flat on back. Alternate extending opposite limbs slowly, holding the extension for 2 seconds before returning.',
        coachTip: 'Reach long through your fingers and heel without letting your lower back arch.',
        lowImpactCue: 'Protects the spine and knees completely.',
      },
      {
        id: 'elevated_forearm_plank_thu',
        name: 'Elevated Forearm Plank Hold',
        durationSec: 40,
        target: 'Total Core Endurance',
        animationType: 'plank',
        instructions: 'Place forearms on a sturdy table or kitchen counter in a straight diagonal plank. Squeeze core and glutes firmly.',
        coachTip: 'Keep shoulders relaxed away from your ears and breathe steadily.',
        lowImpactCue: 'Elevated incline takes all strain off knees and lower back.',
      }
    ]
  },
  friday: {
    id: 'friday',
    dayIndex: 5,
    name: 'Friday',
    title: 'Full Body Strength (Knee-Safe Protocol)',
    icon: '💪',
    accentColor: '#10b981',
    badge: 'Replaced Squats & Lunges',
    goal: 'Compound upper body, glute & core strength—squats & lunges fully replaced with zero-knee-shear alternatives',
    targetMuscles: ['Chest', 'Upper Back', 'Glutes', 'Core', 'Shoulders'],
    warmup: '3 min: Gentle seated torso twists, arm openers, and ankle circles',
    cooldown: '3 min: Supine hamstring stretch, overhead side stretch, and shoulder release',
    exercises: [
      {
        id: 'glute_bridge_power_fri',
        name: 'Glute Bridge Power Drive',
        durationSec: 40,
        target: 'Glutes, Hamstrings & Posterior Chain',
        animationType: 'bridge',
        instructions: 'Lie on your back with knees bent and feet flat. Drive hips upward powerfully, squeeze glutes at the top for 1 second, then slowly lower.',
        coachTip: 'Replaces squats! Glute bridges train the lower body and burn calories with zero knee compression.',
        lowImpactCue: 'Zero patellar compression; completely safe for acute or sensitive knees.',
      },
      {
        id: 'incline_pushup_fri',
        name: 'Incline Push-Up (Counter / Wall)',
        durationSec: 40,
        target: 'Chest & Arms',
        animationType: 'pushup',
        instructions: 'Hands on counter or sturdy table. Lower chest toward surface with elbows at 45 degrees, press back smoothly.',
        coachTip: 'Maintain a rigid straight core plank throughout.',
        lowImpactCue: 'Zero floor struggle; easy on wrists and completely spares knees.',
      },
      {
        id: 'water_bottle_row_fri',
        name: 'Water-Bottle Row (Chest-Supported / Seated)',
        durationSec: 40,
        target: 'Upper Back & Posture',
        animationType: 'row',
        instructions: 'Hinge slightly at hips or sit on a chair. Pull water bottles upward along your thighs to your waist, squeezing shoulder blades.',
        coachTip: 'Keeps shoulders from rounding forward and burns upper body calories.',
        lowImpactCue: 'Can be done seated on a chair with zero knee tension.',
      },
      {
        id: 'side_lying_hip_sculpt_fri',
        name: 'Side-Lying Hip Sculpt',
        durationSec: 40,
        splitTime: '20s each side',
        target: 'Gluteus Medius & Lateral Hip',
        animationType: 'side_lying_raise',
        instructions: 'Lie on side with body straight. Raise top leg 45 degrees under control, lower slowly without touching down. Switch sides after 20 seconds.',
        coachTip: 'Replaces lunges! Strengthens outer glutes and aligns the knee joint with zero shear stress.',
        lowImpactCue: 'Zero knee bending; completely eliminates single-leg knee loading.',
      },
      {
        id: 'shoulder_press_fri',
        name: 'Seated Overhead Shoulder Press',
        durationSec: 40,
        target: 'Deltoids & Posture',
        animationType: 'overhead_press',
        instructions: 'Sit tall on a chair. Press water bottles from ear level to overhead, then lower slowly under control.',
        coachTip: 'Keep your ribcage down and core braced.',
        lowImpactCue: 'Seated position removes all weight and stress from knees.',
      },
      {
        id: 'dead_bug_fri',
        name: 'Dead Bug Core Alignment',
        durationSec: 40,
        target: 'Deep Core & Stability',
        animationType: 'dead_bug',
        instructions: 'Lie on back, extend opposite arm and leg slowly, keeping lower back glued to the floor.',
        coachTip: 'Quality over speed—move with deliberate abdominal tension.',
        lowImpactCue: 'Protects the lower spine and knees completely.',
      }
    ]
  },
  saturday: {
    id: 'saturday',
    dayIndex: 6,
    name: 'Saturday',
    title: 'Restorative Mobility & Flow',
    icon: '🌿',
    accentColor: '#0ea5e9',
    badge: 'Gentle Recovery',
    goal: 'Restorative full-body circulation, gentle joint mobility, and guided stretching with zero knee strain',
    targetMuscles: ['Shoulders', 'Upper Spine', 'Glutes', 'Core', 'Circulation'],
    warmup: '3 min: Gentle seated breathing and relaxed arm swings',
    cooldown: '5 min: Dedicated deep stretching (Chest, Hamstrings, Shoulders & Hips on floor)',
    exercises: [
      {
        id: 'gentle_overhead_openers_sat',
        name: 'Seated Posture & Arm Openers',
        durationSec: 60,
        target: 'Circulation & Chest Mobility',
        animationType: 'overhead_press',
        instructions: 'Sit comfortably tall on a chair. Reach both arms smoothly overhead on inhale, open wide on exhale to release chest and shoulders.',
        coachTip: 'Promotes blood circulation to speed up muscle recovery without any joint impact.',
        lowImpactCue: 'Zero weight or impact on knee joints.',
      },
      {
        id: 'gentle_glute_bridge_sat',
        name: 'Relaxed Glute Bridges',
        durationSec: 40,
        target: 'Pelvic Alignment & Lower Back Release',
        animationType: 'bridge',
        instructions: 'Lie on back and perform gentle, controlled bridges, focusing on deep breathing and pelvic alignment.',
        coachTip: 'Replaces chair squats! Inhale on the way down, exhale as you gently lift.',
        lowImpactCue: 'Relieves lower back stiffness with zero patellar stress.',
      },
      {
        id: 'wall_pushups_sat',
        name: 'Gentle Wall Push-Ups',
        durationSec: 40,
        target: 'Shoulder & Chest Mobility',
        animationType: 'pushup',
        instructions: 'Hands flat against wall at shoulder height. Bend elbows to bring nose close to wall, then push away gently.',
        coachTip: 'Great for relieving stiff shoulders and neck.',
        lowImpactCue: 'Zero wrist or knee pressure.',
      },
      {
        id: 'side_lying_hip_mobility_sat',
        name: 'Side-Lying Hip Mobility Arc',
        durationSec: 40,
        splitTime: '20s each side',
        target: 'Hip Joint Mobility & Decompression',
        animationType: 'side_lying_raise',
        instructions: 'Lie on your side. Lift top leg smoothly in a gentle controlled arc to mobilize the hip capsule, then switch sides.',
        coachTip: 'Keep the movement smooth and relaxed without straining.',
        lowImpactCue: 'Releases tight hips with zero weight bearing on knees.',
      },
      {
        id: 'dead_bug_mobility_sat',
        name: 'Dead Bug Spine Alignment',
        durationSec: 40,
        target: 'Spinal Decompression & Core Balance',
        animationType: 'dead_bug',
        instructions: 'Lie on back, gently alternating limb reaches with full relaxed breathing.',
        coachTip: 'Keep your head and neck resting comfortably on the mat.',
        lowImpactCue: 'Replaces standing knee raises; zero shear on knee joints.',
      },
      {
        id: 'glute_bridge_breathing_sat',
        name: 'Supported Glute Bridge Hold',
        durationSec: 40,
        target: 'Pelvic Floor & Glute Relaxation',
        animationType: 'bridge',
        instructions: 'Hold a gentle low bridge while taking slow, deep diaphragmatic breaths into your lower belly.',
        coachTip: 'Focus on calming your nervous system and relaxing tight muscles.',
        lowImpactCue: 'Completely safe, restorative floor movement.',
      }
    ]
  },
  sunday: {
    id: 'sunday',
    dayIndex: 0,
    name: 'Sunday',
    title: 'Active Rest & Recovery',
    icon: '😴',
    accentColor: '#64748b',
    badge: 'Rest & Restore',
    goal: 'Rest day! Allow joints and muscles to repair, rebuild, and recharge for the new week.',
    targetMuscles: ['Recovery', 'Mental Well-being'],
    warmup: 'Optional: Gentle seated arm stretches or relaxed deep breathing',
    cooldown: 'Adequate hydration & nourishing meals',
    exercises: [
      {
        id: 'rest_day_tip',
        name: 'Rest, Rehydrate & Recover',
        durationSec: 0,
        target: 'Muscle Repair & Glycogen Replenishment',
        animationType: 'rest',
        instructions: 'Take today completely off from structured workouts. Drink 2.5–3 Liters of water, eat protein-rich foods, and enjoy relaxing activities.',
        coachTip: 'Muscle growth, tissue healing, and fat burning happen during recovery, not during the workout itself!',
        lowImpactCue: 'Listen to your body.',
      }
    ]
  }
};

/**
 * Weekly Schedule Metadata Table
 */
export const WEEKLY_SCHEDULE_OVERVIEW = [
  { day: 'Monday', title: 'Glutes & Hips (Zero Knee Shear)', icon: '🍑', goal: 'Knee-Safe Tone', duration: '20 min', kcal: '~120-140 kcal' },
  { day: 'Tuesday', title: 'Upper Body + Core Stamina', icon: '💪', goal: 'Upper Calorie Burn', duration: '20 min', kcal: '~110-130 kcal' },
  { day: 'Wednesday', title: 'Knee-Free Cardio & Fat Burn', icon: '🔥', goal: 'Max Calorie Burn', duration: '20 min', kcal: '~130-150 kcal' },
  { day: 'Thursday', title: 'Glutes + Core Sculpt', icon: '🍑', goal: 'Zero Knee Shear', duration: '20 min', kcal: '~120-140 kcal' },
  { day: 'Friday', title: 'Full Body Strength (Knee-Safe)', icon: '💪', goal: 'Squats/Lunges Spared', duration: '20 min', kcal: '~120-140 kcal' },
  { day: 'Saturday', title: 'Restorative Mobility & Flow', icon: '🌿', goal: 'Gentle Recovery', duration: '20 min', kcal: '~90-110 kcal' },
  { day: 'Sunday', title: 'Active Rest', icon: '😴', goal: 'Recovery & Growth', duration: 'Rest Day', kcal: '—' },
];

/**
 * Web Audio Sound Generator for Workout Timer
 * Synthesizes clear audio chimes without external mp3 dependencies.
 */
class SoundService {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  beep(freq = 600, duration = 0.1, type = 'sine') {
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {}
  }

  countdownBeep() {
    this.beep(880, 0.08, 'sine');
  }

  startWorkChime() {
    this.beep(587.33, 0.1, 'sine');
    setTimeout(() => this.beep(880, 0.25, 'triangle'), 100);
  }

  restChime() {
    this.beep(440, 0.2, 'sine');
  }

  victoryFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      setTimeout(() => this.beep(freq, 0.25, 'triangle'), idx * 120);
    });
  }
}

export const soundEffects = new SoundService();
