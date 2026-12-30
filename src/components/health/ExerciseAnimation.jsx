import React, { useState } from 'react';
import { 
  Info, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Flame, 
  Play, 
  Pause, 
  RotateCcw, 
  Zap,
  Eye
} from 'lucide-react';

/**
 * Exercise Form Breakdown Database
 * Clean, crystal-clear instructions for every exercise
 */
export const EXERCISE_FORM_GUIDES = {
  bridge: {
    title: 'Glute Bridge (Zero Knee Strain)',
    target: 'Glutes, Hamstrings & Lower Back',
    cadence: '⬆️ Drive Hips 2s (Exhale) • ⏸️ Squeeze 1s • ⬇️ Lower 2s (Inhale)',
    setup: 'Lie flat on your back on the mat. Bend knees comfortably, feet flat on the floor hip-width apart. Rest arms flat by your sides.',
    execution: 'Press through your heels and squeeze your buttocks firmly to lift hips until your body forms a straight line from shoulders to knees. Hold 1s at top, then lower gently.',
    mistake: 'Do not arch your lower back. The lifting power must come entirely from squeezing your glutes, not your spine.',
    muscles: 'Gluteus Maximus (Largest Calorie Burner)',
    kneeBenefit: '100% floor supported. Zero compression on kneecaps; completely replaces squats safely.'
  },
  side_lying_raise: {
    title: 'Side-Lying Leg Raise (Mat Based)',
    target: 'Outer Hips (Gluteus Medius) & Pelvic Balance',
    cadence: '⬆️ Lift Leg 1.5s (Exhale) • ⏸️ Hold 1s • ⬇️ Lower 2s (Inhale)',
    setup: 'Lie comfortably on your side with hips stacked vertically. Keep bottom leg relaxed and top leg completely straight.',
    execution: 'Slowly raise your top straight leg upward at a 45° angle. Keep your toes pointing forward (not up). Pause for a moment, then lower slowly without resting on the mat.',
    mistake: 'Do not roll your hips backward toward the floor. Keep your torso still.',
    muscles: 'Gluteus Medius & Lateral Hip',
    kneeBenefit: 'Strengthens the exact hip muscles that keep your kneecap aligned, with zero weight on the knee.'
  },
  pushup: {
    title: 'Incline / Wall Push-Up',
    target: 'Chest (Pectorals), Front Shoulders & Triceps',
    cadence: '⬇️ Lower Chest 2s (Inhale) • ⏸️ Pause 1s • ⬆️ Press Back 1s (Exhale)',
    setup: 'Stand facing a sturdy kitchen counter, table, or wall. Place hands slightly wider than shoulders. Step feet back into a straight diagonal plank.',
    execution: 'Lower your chest toward the surface by bending elbows back at a 45° angle (arrow shape, not flared out). Press firmly through palms to return to full extension.',
    mistake: 'Do not let your hips sag down or butt stick out. Keep your core tight in one straight line.',
    muscles: 'Chest, Arms & Core',
    kneeBenefit: 'Zero knee bending or floor struggle; elevates heart rate and burns upper body calories.'
  },
  overhead_press: {
    title: 'Seated Overhead Shoulder Press',
    target: 'Deltoids, Shoulders & Upper Back',
    cadence: '⬆️ Press Up 1.5s (Exhale) • ⏸️ Pause 1s • ⬇️ Lower 2s (Inhale)',
    setup: 'Sit tall on a sturdy chair with feet flat on the floor. Hold water bottles or dumbbells at ear level with palms facing forward.',
    execution: 'Press both weights smoothly overhead until arms are extended straight up (do not lock elbows). Lower slowly with control back to ear level.',
    mistake: 'Do not arch your lower back or lean backward. Keep ribs pulled down and stomach braced.',
    muscles: 'Shoulders & Upper Arms',
    kneeBenefit: 'Seated position completely takes your bodyweight off your knees while pumping cardio burn.'
  },
  row: {
    title: 'Seated / Hinged Dumbbell Row',
    target: 'Upper Back, Lats & Posture',
    cadence: '⬆️ Pull Weights 1.5s (Exhale) • ⏸️ Pinch Blades 1s • ⬇️ Lower 2s (Inhale)',
    setup: 'Sit on a chair and lean your torso slightly forward with a flat back, holding weights with arms hanging down.',
    execution: 'Pull the weights upward toward your ribs, driving your elbows back toward the ceiling and pinching your shoulder blades together. Lower smoothly.',
    mistake: 'Do not round your shoulders or hunch forward. Keep chest open and back flat.',
    muscles: 'Lats & Upper Back',
    kneeBenefit: 'Burns significant calories through large back muscles without any pressure on knee joints.'
  },
  dead_bug: {
    title: 'Dead Bug Deep Core Burn',
    target: 'Transverse Abdominis & Deep Core',
    cadence: '⬇️ Extend Opposite Limbs (Exhale) • ⏸️ Pause • ⬆️ Return (Inhale)',
    setup: 'Lie on your back with arms pointing toward ceiling and knees bent at 90° (tabletop position).',
    execution: 'Press your lower back flat into the mat. Slowly extend your right arm overhead and left leg straight out. Return smoothly and repeat on opposite limbs.',
    mistake: 'Do not allow your lower back to arch off the floor as your leg extends.',
    muscles: 'Deep Abdominals & Core',
    kneeBenefit: '100% floor-based core exercise. Tightens the abdominal wall with zero knee load.'
  },
  plank: {
    title: 'Elevated Forearm Plank (Counter / Table)',
    target: 'Total Core Endurance & Shoulder Stability',
    cadence: '⏱️ Continuous isometric hold • Steady rhythmic breathing',
    setup: 'Rest forearms on a sturdy kitchen counter, table, or wall. Step feet back so your body forms a straight diagonal plank line.',
    execution: 'Squeeze your stomach, glutes, and thighs firmly. Keep your neck in neutral alignment with your spine. Hold firmly while breathing steadily.',
    mistake: 'Do not hold your breath. Do not let your lower back sag down.',
    muscles: 'Total Core & Stabilizers',
    kneeBenefit: 'Straight legs with elevated angle eliminate kneeling pressure and protect kneecaps.'
  },
  calf_raise: {
    title: 'Straight-Leg Calf Raise',
    target: 'Calves (Gastrocnemius & Soleus) & Ankle Strength',
    cadence: '⬆️ Rise Onto Toes 1s (Exhale) • ⏸️ Hold Peak 1s • ⬇️ Lower Slowly 2s (Inhale)',
    setup: 'Stand tall with knees straight (soft, not locked). Lightly place fingertips on a wall or chair for balance.',
    execution: 'Push through the balls of both feet to lift your heels 2–3 inches off the floor. Pause at the top for maximum calf contraction, then lower slowly.',
    mistake: 'Do not bounce quickly. Move with slow, deliberate control to build tendon resilience.',
    muscles: 'Calves & Ankle Stabilizers',
    kneeBenefit: 'Zero knee flexion. Stimulates lower-leg blood circulation to help flush joint inflammation.'
  },
  rest: {
    title: 'Rest & Diaphragmatic Recovery',
    target: 'Heart Rate Recovery & Tissue Repair',
    cadence: '🌬️ Inhale 4s through nose • ⏸️ Hold 2s • 🌬️ Exhale 4s through mouth',
    setup: 'Sit comfortably tall or lie on back with hands resting on lower belly. Relax neck and shoulders.',
    execution: 'Take deep, expansive breaths into your belly. Allow heart rate to return to resting baseline. Sip water.',
    mistake: 'Do not sit slumped. Keep chest open to allow full oxygenation.',
    muscles: 'Diaphragm & Nervous System',
    kneeBenefit: 'Allows joints and tendons to recover.'
  },
  squat: {
    title: 'Controlled Bodyweight Squat',
    target: 'Quads & Glutes',
    cadence: '⬇️ Lower 2s • ⏸️ Hold 1s • ⬆️ Drive 1s',
    setup: 'Feet shoulder-width apart, toes turned slightly out.',
    execution: 'Hinge hips back and bend knees into chair depth, then press through heels.',
    mistake: 'Never let knees cave inward.',
    muscles: 'Quads & Glutes',
    kneeBenefit: 'Traditional squat (caution advised if knees are sensitive).'
  },
  lunge: {
    title: 'Controlled Reverse Lunge',
    target: 'Quads & Glutes',
    cadence: '⬇️ Step Back & Lower • ⬆️ Step Together',
    setup: 'Stand tall, feet hip-width apart.',
    execution: 'Step one foot backward, lower hips, then return.',
    mistake: 'Do not slam knee into floor.',
    muscles: 'Legs & Balance',
    kneeBenefit: 'Single-leg loading (pause if knees are painful).'
  }
};

/**
 * Ultra-Clear Exercise Demonstration Component
 * Features:
 * - Fluid, looping CSS-driven motion (GIF-like)
 * - Clear, high-contrast anatomical human figures
 * - Interactive Mode Switcher: "🎬 Live Motion" vs "📸 Step 1: Start" vs "📸 Step 2: Peak"
 * - Clear movement phase banner (Drive Up ⬆️ / Hold ⏸️ / Lower ⬇️)
 * - Knee-safety badge & form breakdown cues
 */
export const ExerciseAnimation = ({ 
  animationType = 'bridge', 
  isPlaying = true, 
  size = 180,
  showGuide = true,
  showFormBreakdown = true
}) => {
  const [viewMode, setViewMode] = useState('loop'); // 'loop' | 'start' | 'peak'
  const [isSlowMo, setIsSlowMo] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const guide = EXERCISE_FORM_GUIDES[animationType] || EXERCISE_FORM_GUIDES.bridge;

  // Determine effective play state based on user control
  const activePlayState = isPlaying && viewMode === 'loop';

  return (
    <div className={`exercise-anim-wrapper ${activePlayState ? 'is-playing' : 'is-paused'}`}>
      {/* Embedded High-Definition Keyframe Styles */}
      <style>{`
        /* Dynamic Exercise Animation Keyframes */
        @keyframes animGluteBridge {
          0%, 100% {
            transform: translateY(18px);
          }
          35%, 65% {
            transform: translateY(0px);
          }
        }
        @keyframes animGluteBridgeGlow {
          0%, 15%, 85%, 100% { opacity: 0.2; transform: scale(0.9); }
          40%, 60% { opacity: 1; transform: scale(1.15); }
        }
        @keyframes animSideLegRaise {
          0%, 100% {
            transform: rotate(0deg);
          }
          40%, 60% {
            transform: rotate(-38deg);
          }
        }
        @keyframes animInclinePushup {
          0%, 100% {
            transform: translate(0px, 0px) rotate(0deg);
          }
          40%, 60% {
            transform: translate(18px, 12px) rotate(4deg);
          }
        }
        @keyframes animOverheadPress {
          0%, 100% {
            transform: translateY(0px);
          }
          40%, 60% {
            transform: translateY(-34px);
          }
        }
        @keyframes animDumbbellRow {
          0%, 100% {
            transform: translateY(0px);
          }
          40%, 60% {
            transform: translateY(-24px);
          }
        }
        @keyframes animDeadBugArm {
          0%, 100% {
            transform: rotate(0deg);
          }
          40%, 60% {
            transform: rotate(-65deg);
          }
        }
        @keyframes animDeadBugLeg {
          0%, 100% {
            transform: rotate(0deg);
          }
          40%, 60% {
            transform: rotate(45deg);
          }
        }
        @keyframes animCalfRaise {
          0%, 100% {
            transform: translateY(0px);
          }
          35%, 65% {
            transform: translateY(-16px);
          }
        }
        @keyframes animPlankPulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.9; }
        }
        @keyframes animBreathing {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        @keyframes phaseBannerPulse {
          0%, 100% { border-color: rgba(56, 189, 248, 0.4); }
          50% { border-color: rgba(56, 189, 248, 0.9); }
        }

        .anim-dynamic-bridge {
          transform-origin: 65px 158px;
          animation: animGluteBridge ${isSlowMo ? '5.5s' : '3.2s'} ease-in-out infinite;
        }
        .anim-dynamic-bridge-glow {
          transform-origin: 125px 128px;
          animation: animGluteBridgeGlow ${isSlowMo ? '5.5s' : '3.2s'} ease-in-out infinite;
        }
        .anim-dynamic-sideraise {
          transform-origin: 105px 145px;
          animation: animSideLegRaise ${isSlowMo ? '5.5s' : '3.2s'} ease-in-out infinite;
        }
        .anim-dynamic-pushup {
          transform-origin: 60px 165px;
          animation: animInclinePushup ${isSlowMo ? '5s' : '3s'} ease-in-out infinite;
        }
        .anim-dynamic-press {
          animation: animOverheadPress ${isSlowMo ? '5s' : '3s'} ease-in-out infinite;
        }
        .anim-dynamic-row {
          animation: animDumbbellRow ${isSlowMo ? '4.8s' : '2.8s'} ease-in-out infinite;
        }
        .anim-dynamic-deadbug-arm {
          transform-origin: 110px 135px;
          animation: animDeadBugArm ${isSlowMo ? '5.5s' : '3.2s'} ease-in-out infinite;
        }
        .anim-dynamic-deadbug-leg {
          transform-origin: 145px 135px;
          animation: animDeadBugLeg ${isSlowMo ? '5.5s' : '3.2s'} ease-in-out infinite;
        }
        .anim-dynamic-calf {
          animation: animCalfRaise ${isSlowMo ? '4.5s' : '2.6s'} ease-in-out infinite;
        }
        .anim-dynamic-plank {
          animation: animPlankPulse 2s ease-in-out infinite;
        }
        .anim-dynamic-breath {
          transform-origin: 120px 105px;
          animation: animBreathing 4s ease-in-out infinite;
        }

        /* Frozen Pose Overrides for Step Inspection */
        .is-frozen-start .anim-dynamic-bridge { transform: translateY(18px) !important; animation: none !important; }
        .is-frozen-start .anim-dynamic-sideraise { transform: rotate(0deg) !important; animation: none !important; }
        .is-frozen-start .anim-dynamic-pushup { transform: translate(0px, 0px) rotate(0deg) !important; animation: none !important; }
        .is-frozen-start .anim-dynamic-press { transform: translateY(0px) !important; animation: none !important; }
        .is-frozen-start .anim-dynamic-row { transform: translateY(0px) !important; animation: none !important; }
        .is-frozen-start .anim-dynamic-deadbug-arm { transform: rotate(0deg) !important; animation: none !important; }
        .is-frozen-start .anim-dynamic-deadbug-leg { transform: rotate(0deg) !important; animation: none !important; }
        .is-frozen-start .anim-dynamic-calf { transform: translateY(0px) !important; animation: none !important; }

        .is-frozen-peak .anim-dynamic-bridge { transform: translateY(0px) !important; animation: none !important; }
        .is-frozen-peak .anim-dynamic-bridge-glow { opacity: 1 !important; transform: scale(1.15) !important; animation: none !important; }
        .is-frozen-peak .anim-dynamic-sideraise { transform: rotate(-38deg) !important; animation: none !important; }
        .is-frozen-peak .anim-dynamic-pushup { transform: translate(18px, 12px) rotate(4deg) !important; animation: none !important; }
        .is-frozen-peak .anim-dynamic-press { transform: translateY(-34px) !important; animation: none !important; }
        .is-frozen-peak .anim-dynamic-row { transform: translateY(-24px) !important; animation: none !important; }
        .is-frozen-peak .anim-dynamic-deadbug-arm { transform: rotate(-65deg) !important; animation: none !important; }
        .is-frozen-peak .anim-dynamic-deadbug-leg { transform: rotate(45deg) !important; animation: none !important; }
        .is-frozen-peak .anim-dynamic-calf { transform: translateY(-16px) !important; animation: none !important; }

        .is-paused .anim-dynamic-bridge,
        .is-paused .anim-dynamic-sideraise,
        .is-paused .anim-dynamic-pushup,
        .is-paused .anim-dynamic-press,
        .is-paused .anim-dynamic-row,
        .is-paused .anim-dynamic-deadbug-arm,
        .is-paused .anim-dynamic-deadbug-leg,
        .is-paused .anim-dynamic-calf {
          animation-play-state: paused !important;
        }

        /* Clarity Toolbar Controls */
        .anim-clarity-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
        }
        .anim-view-mode-group {
          display: flex;
          align-items: center;
          background: rgba(15, 23, 42, 0.9);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 6px;
          padding: 2px;
          gap: 2px;
        }
        .btn-clarity-pill {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          font-size: 0.65rem;
          font-weight: 600;
          color: #94a3b8;
          background: transparent;
          border: none;
          border-radius: 4px;
          padding: 2px 6px;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .btn-clarity-pill:hover {
          color: #f8fafc;
        }
        .btn-clarity-pill.active {
          background: #0284c7;
          color: #ffffff;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        }
        .btn-slow-mo {
          font-size: 0.62rem;
          font-weight: 600;
          color: #38bdf8;
          background: rgba(56, 189, 248, 0.12);
          border: 1px solid rgba(56, 189, 248, 0.28);
          border-radius: 5px;
          padding: 2px 6px;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .btn-slow-mo:hover,
        .btn-slow-mo.active {
          background: rgba(56, 189, 248, 0.25);
          border-color: rgba(56, 189, 248, 0.5);
          color: #ffffff;
        }
        .anim-knee-benefit-pill {
          display: flex;
          align-items: flex-start;
          gap: 4px;
          font-size: 0.67rem;
          line-height: 1.3;
          color: #34d399;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 6px;
          padding: 4px 6px;
          margin-top: 4px;
        }
      `}</style>

      {/* Main Vector Animation Stage */}
      <div 
        className={`exercise-anim-stage ${
          viewMode === 'start' ? 'is-frozen-start' : viewMode === 'peak' ? 'is-frozen-peak' : ''
        }`}
        style={{ width: size, height: size }}
        aria-label={`Demonstration of ${guide.title}`}
      >
        <svg 
          viewBox="0 0 240 200" 
          className="anim-svg" 
          width="100%" 
          height="100%"
        >
          <defs>
            {/* Athletic Silhouette Vibrant Gradient */}
            <linearGradient id="bodyBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="60%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>

            {/* Dark Athletic Shorts / Tights */}
            <linearGradient id="tightsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>

            {/* Warm Skin Tone */}
            <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fed7aa" />
              <stop offset="100%" stopColor="#fba362" />
            </linearGradient>

            {/* Golden Weights / Dumbbells */}
            <linearGradient id="weightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>

            {/* Muscle Glow Filter */}
            <filter id="activeGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            {/* Arrow Marker */}
            <marker id="cyanArrow" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#38bdf8" />
            </marker>
          </defs>

          {/* Studio Stage Background & Gym Floor Mat */}
          <rect x="0" y="0" width="240" height="200" fill="#0b1329" rx="12" />
          <radialGradient id="stageSpotlight" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#1e293b" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0b1329" stopOpacity="0.95" />
          </radialGradient>
          <rect x="0" y="0" width="240" height="200" fill="url(#stageSpotlight)" rx="12" />

          {/* Standard Floor Gym Mat (pinned at y=168) */}
          <rect x="18" y="166" width="204" height="7" rx="3.5" fill="#1e3a5f" stroke="#0284c7" strokeWidth="1" />
          <line x1="22" y1="166" x2="218" y2="166" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.8" />

          {/* =========================================================================
              EXERCISE 1: GLUTE BRIDGE (Clean, clear side view with uplifting pelvis)
              ========================================================================= */}
          {animationType === 'bridge' && (
            <g className="anim-render-bridge">
              {/* Upward Motion Arc & Guidance Path */}
              <path 
                d="M 125,160 L 125,116" 
                fill="none" 
                stroke="#38bdf8" 
                strokeWidth="2.5" 
                strokeDasharray="4 3" 
                opacity="0.85"
                markerEnd="url(#cyanArrow)"
              />
              <text x="132" y="122" fill="#38bdf8" fontSize="10" fontWeight="bold">UP & SQUEEZE</text>

              {/* Pinned Head on Gym Pillow/Mat */}
              <circle cx="50" cy="154" r="11" fill="url(#skinGrad)" />
              <path d="M 44,146 Q 52,143 58,148 L 52,156 Z" fill="#334155" />
              {/* Shoulders & Upper Back on floor */}
              <line x1="58" y1="158" x2="74" y2="158" stroke="url(#bodyBlueGrad)" strokeWidth="11" strokeLinecap="round" />
              {/* Grounded Arm & Palm */}
              <line x1="62" y1="164" x2="104" y2="164" stroke="url(#skinGrad)" strokeWidth="5.5" strokeLinecap="round" />

              {/* Planted Feet on floor */}
              <rect x="168" y="163" width="18" height="5" rx="2.5" fill="#f8fafc" />
              <rect x="170" y="161" width="14" height="4" rx="2" fill="#38bdf8" />

              {/* Shin (Fixed Ground Anchor to Knee) */}
              <line x1="174" y1="164" x2="170" y2="134" stroke="url(#tightsGrad)" strokeWidth="9" strokeLinecap="round" />

              {/* DYNAMIC LIFTING GROUP: Pelvis & Torso moving smoothly up/down */}
              <g className="anim-dynamic-bridge">
                {/* Torso from Shoulder to Hip */}
                <line x1="72" y1="158" x2="124" y2="128" stroke="url(#bodyBlueGrad)" strokeWidth="12" strokeLinecap="round" />
                {/* Thigh from Hip to Knee */}
                <line x1="124" y1="128" x2="170" y2="134" stroke="url(#tightsGrad)" strokeWidth="10" strokeLinecap="round" />

                {/* Knee Joint Alignment Ring */}
                <circle cx="170" cy="134" r="4.5" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />

                {/* Active Glute Muscle Contraction Glow at Peak */}
                <circle cx="124" cy="128" r="10" fill="#f43f5e" className="anim-dynamic-bridge-glow" filter="url(#activeGlow)" />
                <circle cx="124" cy="128" r="5" fill="#fef08a" />
              </g>

              {/* Clarity Floor Labels */}
              <text x="35" y="184" fill="#94a3b8" fontSize="9">Shoulders Pinned Flat</text>
              <text x="150" y="184" fill="#94a3b8" fontSize="9">Heels Flat</text>
            </g>
          )}

          {/* =========================================================================
              EXERCISE 2: SIDE-LYING LEG RAISE (Clear side-lying mat view, 0 knee load)
              ========================================================================= */}
          {animationType === 'side_lying_raise' && (
            <g className="anim-render-sideraise">
              {/* Upward Movement Arc */}
              <path 
                d="M 185,150 A 55 55 0 0 0 162,106" 
                fill="none" 
                stroke="#38bdf8" 
                strokeWidth="2.5" 
                strokeDasharray="4 3" 
                opacity="0.85"
                markerEnd="url(#cyanArrow)"
              />
              <text x="170" y="118" fill="#38bdf8" fontSize="10" fontWeight="bold">LIFT 45°</text>

              {/* Head resting on arm */}
              <circle cx="48" cy="148" r="10.5" fill="url(#skinGrad)" />
              <path d="M 42,140 Q 50,137 56,142 L 50,150 Z" fill="#334155" />
              <line x1="42" y1="158" x2="72" y2="158" stroke="url(#skinGrad)" strokeWidth="5.5" strokeLinecap="round" />

              {/* Resting Torso on Mat */}
              <line x1="56" y1="152" x2="104" y2="152" stroke="url(#bodyBlueGrad)" strokeWidth="12" strokeLinecap="round" />

              {/* Bottom Support Leg (Resting flat on mat) */}
              <line x1="104" y1="153" x2="175" y2="153" stroke="url(#tightsGrad)" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
              <rect x="175" y="151" width="12" height="4" rx="2" fill="#64748b" opacity="0.6" />

              {/* DYNAMIC TOP LEG: Rotating straight up 45 degrees */}
              <g className="anim-dynamic-sideraise">
                {/* Hip Pivot Joint */}
                <circle cx="105" cy="145" r="7" fill="#f43f5e" filter="url(#activeGlow)" />
                {/* Straight Top Leg (Thigh + Shin) */}
                <line x1="105" y1="145" x2="185" y2="145" stroke="url(#bodyBlueGrad)" strokeWidth="9" strokeLinecap="round" />
                {/* White Athletic Shoe at End of Straight Leg */}
                <rect x="185" y="142" width="14" height="6" rx="3" fill="#f8fafc" />
                <rect x="187" y="143" width="10" height="4" rx="2" fill="#38bdf8" />
              </g>

              {/* Knee-Safe Cue Label */}
              <text x="40" y="184" fill="#38bdf8" fontSize="9" fontWeight="bold">✓ 100% Straight Leg • Zero Knee Bend</text>
            </g>
          )}

          {/* =========================================================================
              EXERCISE 3: INCLINE / WALL PUSH-UP (Side view against elevated counter)
              ========================================================================= */}
          {animationType === 'pushup' && (
            <g className="anim-render-pushup">
              {/* Elevated Surface Bar (Counter / Wall at right) */}
              <rect x="190" y="55" width="14" height="115" rx="3" fill="#334155" stroke="#475569" strokeWidth="1.5" />
              <text x="160" y="50" fill="#94a3b8" fontSize="9" fontWeight="bold">Counter / Wall</text>

              {/* Motion Push-Arrow */}
              <path 
                d="M 135,70 L 165,85" 
                fill="none" 
                stroke="#38bdf8" 
                strokeWidth="2.5" 
                strokeDasharray="4 3" 
                opacity="0.8"
                markerEnd="url(#cyanArrow)"
              />

              {/* Ground Contact Feet (Pinned pivot) */}
              <circle cx="60" cy="165" r="5" fill="#f8fafc" />

              {/* DYNAMIC PUSHUP BODY: Bending elbows and dipping chest toward wall */}
              <g className="anim-dynamic-pushup">
                {/* Head */}
                <circle cx="152" cy="78" r="10.5" fill="url(#skinGrad)" />
                <circle cx="157" cy="77" r="2.5" fill="#0284c7" />

                {/* Rigid Straight Plank Body Line */}
                <line x1="60" y1="165" x2="105" y2="130" stroke="url(#tightsGrad)" strokeWidth="10" strokeLinecap="round" />
                <line x1="105" y1="130" x2="146" y2="92" stroke="url(#bodyBlueGrad)" strokeWidth="12" strokeLinecap="round" />

                {/* Arms Pressing against Counter */}
                <polyline 
                  points="142,94 168,98 190,95" 
                  stroke="url(#skinGrad)" 
                  strokeWidth="6" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />

                {/* Active Chest & Tricep Activation */}
                <circle cx="140" cy="98" r="6" fill="#f43f5e" filter="url(#activeGlow)" />
              </g>

              <text x="35" y="184" fill="#38bdf8" fontSize="9" fontWeight="bold">✓ Straight Plank • Hands on Counter</text>
            </g>
          )}

          {/* =========================================================================
              EXERCISE 4: SEATED OVERHEAD PRESS (Frontal view with chair & weights)
              ========================================================================= */}
          {animationType === 'overhead_press' && (
            <g className="anim-render-press">
              {/* Chair Frame */}
              <rect x="92" y="126" width="56" height="6" rx="3" fill="#334155" />
              <line x1="96" y1="132" x2="96" y2="167" stroke="#475569" strokeWidth="4" />
              <line x1="144" y1="132" x2="144" y2="167" stroke="#475569" strokeWidth="4" />

              {/* Vertical Drive Arrows */}
              <path d="M 62,90 L 62,48" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="3 3" markerEnd="url(#cyanArrow)" />
              <path d="M 178,90 L 178,48" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="3 3" markerEnd="url(#cyanArrow)" />
              <text x="100" y="38" fill="#38bdf8" fontSize="10" fontWeight="bold">PRESS UP</text>

              {/* Seated Legs and Torso (Stable posture) */}
              <line x1="120" y1="126" x2="120" y2="76" stroke="url(#bodyBlueGrad)" strokeWidth="14" strokeLinecap="round" />
              <circle cx="120" cy="58" r="11" fill="url(#skinGrad)" />
              {/* Grounded Feet */}
              <line x1="104" y1="126" x2="98" y2="166" stroke="url(#tightsGrad)" strokeWidth="8" strokeLinecap="round" />
              <line x1="136" y1="126" x2="142" y2="166" stroke="url(#tightsGrad)" strokeWidth="8" strokeLinecap="round" />
              <rect x="90" y="163" width="14" height="5" rx="2.5" fill="#f8fafc" />
              <rect x="136" y="163" width="14" height="5" rx="2.5" fill="#f8fafc" />

              {/* DYNAMIC OVERHEAD ARMS & WEIGHTS */}
              <g className="anim-dynamic-press">
                {/* Left Arm & Dumbbell */}
                <polyline points="112,78 72,92 72,76" stroke="url(#skinGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="62" y="72" width="20" height="8" rx="3" fill="url(#weightGrad)" stroke="#b45309" strokeWidth="1" />
                <circle cx="72" cy="76" r="3" fill="#fff" />

                {/* Right Arm & Dumbbell */}
                <polyline points="128,78 168,92 168,76" stroke="url(#skinGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="158" y="72" width="20" height="8" rx="3" fill="url(#weightGrad)" stroke="#b45309" strokeWidth="1" />
                <circle cx="168" cy="76" r="3" fill="#fff" />

                {/* Active Deltoid Muscle Glow */}
                <circle cx="110" cy="78" r="5" fill="#f43f5e" filter="url(#activeGlow)" />
                <circle cx="130" cy="78" r="5" fill="#f43f5e" filter="url(#activeGlow)" />
              </g>

              <text x="45" y="184" fill="#38bdf8" fontSize="9" fontWeight="bold">✓ Seated on Chair • Zero Knee Weight</text>
            </g>
          )}

          {/* =========================================================================
              EXERCISE 5: ROW (Hinged side-view pulling weights to ribs)
              ========================================================================= */}
          {animationType === 'row' && (
            <g className="anim-render-row">
              {/* Pull Path Arrow */}
              <path d="M 148,136 L 148,98" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="3 3" markerEnd="url(#cyanArrow)" />
              <text x="158" y="106" fill="#38bdf8" fontSize="10" fontWeight="bold">DRIVE ELBOWS</text>

              {/* Legs (Soft straight legs with zero knee strain) */}
              <line x1="88" y1="166" x2="102" y2="128" stroke="url(#tightsGrad)" strokeWidth="9" strokeLinecap="round" />
              <rect x="80" y="163" width="16" height="5" rx="2.5" fill="#f8fafc" />

              {/* Flat Back Torso Hinge (45 degrees) */}
              <line x1="102" y1="128" x2="145" y2="92" stroke="url(#bodyBlueGrad)" strokeWidth="13" strokeLinecap="round" />
              <circle cx="156" cy="80" r="10.5" fill="url(#skinGrad)" />

              {/* DYNAMIC ROWING ARMS & WEIGHTS */}
              <g className="anim-dynamic-row">
                {/* Arm pulling back */}
                <polyline points="140,96 142,122 148,122" stroke="url(#skinGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                {/* Dumbbell / Water Bottle */}
                <rect x="138" y="118" width="20" height="8" rx="3" fill="url(#weightGrad)" stroke="#b45309" strokeWidth="1" />
                {/* Back Muscle Contraction Glow */}
                <circle cx="132" cy="100" r="7" fill="#f43f5e" filter="url(#activeGlow)" />
              </g>

              <text x="45" y="184" fill="#38bdf8" fontSize="9" fontWeight="bold">✓ Flat Back • Squeeze Shoulder Blades</text>
            </g>
          )}

          {/* =========================================================================
              EXERCISE 6: DEAD BUG (Supine floor view, zero knee compression)
              ========================================================================= */}
          {animationType === 'dead_bug' && (
            <g className="anim-render-deadbug">
              {/* Flat Spine on Mat */}
              <line x1="85" y1="152" x2="145" y2="152" stroke="url(#bodyBlueGrad)" strokeWidth="12" strokeLinecap="round" />
              <circle cx="72" cy="150" r="10.5" fill="url(#skinGrad)" />

              {/* Core Activation Center */}
              <circle cx="115" cy="148" r="8" fill="#f43f5e" filter="url(#activeGlow)" />
              <circle cx="115" cy="148" r="4" fill="#fef08a" />
              <text x="96" y="132" fill="#38bdf8" fontSize="9" fontWeight="bold">TIGHT CORE</text>

              {/* Stationary Support Limbs (Left arm + Right knee in tabletop) */}
              <line x1="102" y1="148" x2="102" y2="98" stroke="url(#skinGrad)" strokeWidth="5.5" strokeLinecap="round" opacity="0.6" />
              <polyline points="135,148 135,115 156,115" stroke="url(#tightsGrad)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />

              {/* DYNAMIC EXTENDING OPPOSITE ARM */}
              <g className="anim-dynamic-deadbug-arm">
                <line x1="110" y1="148" x2="110" y2="95" stroke="url(#skinGrad)" strokeWidth="6" strokeLinecap="round" />
                <circle cx="110" cy="92" r="3.5" fill="#f8fafc" />
              </g>

              {/* DYNAMIC EXTENDING OPPOSITE LEG */}
              <g className="anim-dynamic-deadbug-leg">
                <polyline points="140,148 140,115 168,115" stroke="url(#bodyBlueGrad)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="168" y="112" width="10" height="5" rx="2" fill="#f8fafc" />
              </g>

              <text x="45" y="184" fill="#38bdf8" fontSize="9" fontWeight="bold">✓ Back Glued to Floor • Zero Knee Shear</text>
            </g>
          )}

          {/* =========================================================================
              EXERCISE 7: ELEVATED FOREARM PLANK
              ========================================================================= */}
          {animationType === 'plank' && (
            <g className="anim-render-plank">
              {/* Elevated Counter */}
              <rect x="180" y="105" width="22" height="65" rx="3" fill="#334155" stroke="#475569" strokeWidth="1.5" />
              <text x="165" y="98" fill="#94a3b8" fontSize="9">Counter / Desk</text>

              {/* Feet Pinned */}
              <circle cx="55" cy="165" r="5" fill="#f8fafc" />

              {/* Rigid Straight Diagonal Plank */}
              <line x1="55" y1="165" x2="110" y2="140" stroke="url(#tightsGrad)" strokeWidth="10" strokeLinecap="round" />
              <line x1="110" y1="140" x2="165" y2="118" stroke="url(#bodyBlueGrad)" strokeWidth="12" strokeLinecap="round" />
              <circle cx="174" cy="112" r="10.5" fill="url(#skinGrad)" />

              {/* Forearms resting flat on elevated surface */}
              <line x1="165" y1="122" x2="182" y2="122" stroke="url(#skinGrad)" strokeWidth="6" strokeLinecap="round" />

              {/* Core Pulse Activation */}
              <circle cx="118" cy="136" r="9" fill="#f43f5e" className="anim-dynamic-plank" filter="url(#activeGlow)" />
              <circle cx="118" cy="136" r="4" fill="#fef08a" />

              <text x="50" y="184" fill="#38bdf8" fontSize="9" fontWeight="bold">✓ Straight Line • Squeeze Glutes & Abs</text>
            </g>
          )}

          {/* =========================================================================
              EXERCISE 8: STRAIGHT-LEG CALF RAISE
              ========================================================================= */}
          {animationType === 'calf_raise' && (
            <g className="anim-render-calf">
              {/* Support Wall on Left */}
              <line x1="65" y1="50" x2="65" y2="167" stroke="#475569" strokeWidth="3" />
              <text x="45" y="44" fill="#94a3b8" fontSize="9">Wall Guide</text>

              {/* Vertical Lift Arrow */}
              <path d="M 152,145 L 152,118" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="3 3" markerEnd="url(#cyanArrow)" />
              <text x="160" y="128" fill="#38bdf8" fontSize="10" fontWeight="bold">RISE ON TOES</text>

              {/* DYNAMIC LIFTING BODY: Raising high on balls of feet */}
              <g className="anim-dynamic-calf">
                {/* Head */}
                <circle cx="120" cy="55" r="11" fill="url(#skinGrad)" />
                {/* Torso */}
                <line x1="120" y1="66" x2="120" y2="115" stroke="url(#bodyBlueGrad)" strokeWidth="13" strokeLinecap="round" />
                {/* Arm resting on wall for balance */}
                <polyline points="120,78 95,84 66,84" stroke="url(#skinGrad)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />

                {/* Straight Legs (Zero knee bending) */}
                <line x1="120" y1="115" x2="120" y2="154" stroke="url(#tightsGrad)" strokeWidth="9" strokeLinecap="round" />

                {/* Active Calf Muscle Contraction Glow */}
                <circle cx="123" cy="138" r="7" fill="#f43f5e" filter="url(#activeGlow)" />

                {/* Athletic Shoe Rising */}
                <rect x="114" y="152" width="16" height="6" rx="3" fill="#f8fafc" />
                <rect x="116" y="153" width="12" height="4" rx="2" fill="#38bdf8" />
              </g>

              {/* Ground Pivot Reference */}
              <ellipse cx="122" cy="166" rx="8" ry="2" fill="#38bdf8" opacity="0.4" />
              <text x="45" y="184" fill="#38bdf8" fontSize="9" fontWeight="bold">✓ Straight Knees • Slow Calf Squeeze</text>
            </g>
          )}

          {/* =========================================================================
              EXERCISE 9: REST & BREATHING RECOVERY
              ========================================================================= */}
          {animationType === 'rest' && (
            <g className="anim-render-rest">
              <circle cx="120" cy="62" r="12" fill="url(#skinGrad)" />
              <line x1="120" y1="74" x2="120" y2="125" stroke="url(#bodyBlueGrad)" strokeWidth="14" strokeLinecap="round" />
              
              {/* Hands resting peacefully on lower belly */}
              <polyline points="120,85 102,105 116,112" stroke="url(#skinGrad)" strokeWidth="5" strokeLinecap="round" />
              <polyline points="120,85 138,105 124,112" stroke="url(#skinGrad)" strokeWidth="5" strokeLinecap="round" />

              {/* Calming expanding aura */}
              <circle cx="120" cy="105" r="16" fill="#38bdf8" opacity="0.3" className="anim-dynamic-breath" filter="url(#activeGlow)" />

              <text x="65" y="152" fill="#38bdf8" fontSize="11" fontWeight="bold">DEEP BELLY BREATHING</text>
              <text x="60" y="184" fill="#94a3b8" fontSize="9">Inhale 4s • Hold 2s • Exhale 4s</text>
            </g>
          )}

          {/* Fallback / Other Moves */}
          {!['bridge', 'side_lying_raise', 'pushup', 'overhead_press', 'row', 'dead_bug', 'plank', 'calf_raise', 'rest'].includes(animationType) && (
            <g className="anim-render-generic">
              <circle cx="120" cy="55" r="11" fill="url(#skinGrad)" />
              <line x1="120" y1="66" x2="120" y2="115" stroke="url(#bodyBlueGrad)" strokeWidth="12" strokeLinecap="round" />
              <polyline points="120,80 95,70 85,95" stroke="url(#skinGrad)" strokeWidth="5" strokeLinecap="round" />
              <polyline points="120,80 145,70 155,95" stroke="url(#skinGrad)" strokeWidth="5" strokeLinecap="round" />
              <polyline points="120,115 105,140 100,166" stroke="url(#tightsGrad)" strokeWidth="8" strokeLinecap="round" />
              <polyline points="120,115 135,140 140,166" stroke="url(#tightsGrad)" strokeWidth="8" strokeLinecap="round" />
              <text x="80" y="184" fill="#38bdf8" fontSize="9">Knee-Safe Motion Form</text>
            </g>
          )}
        </svg>

        {/* Live Cadence / Phase Subtitle Pill */}
        {showGuide && (
          <div className="anim-phase-badge">
            <span className="phase-text">
              {viewMode === 'start' 
                ? '📸 Step 1: Starting Position' 
                : viewMode === 'peak' 
                ? '📸 Step 2: Peak Contraction' 
                : guide.cadence
              }
            </span>
          </div>
        )}
      </div>

      {/* Clarity Controls Bar: Allows User to Switch between Live Loop vs Step 1 vs Step 2 */}
      <div className="anim-clarity-toolbar" style={{ width: size, maxWidth: '100%', marginTop: '6px' }}>
        <div className="anim-view-mode-group">
          <button
            type="button"
            className={`btn-clarity-pill ${viewMode === 'loop' ? 'active' : ''}`}
            onClick={() => setViewMode('loop')}
            title="Watch continuous exercise motion"
          >
            <Play size={10} />
            <span>Motion</span>
          </button>

          <button
            type="button"
            className={`btn-clarity-pill ${viewMode === 'start' ? 'active' : ''}`}
            onClick={() => setViewMode('start')}
            title="Inspect starting body setup"
          >
            <Eye size={10} />
            <span>1. Start</span>
          </button>

          <button
            type="button"
            className={`btn-clarity-pill ${viewMode === 'peak' ? 'active' : ''}`}
            onClick={() => setViewMode('peak')}
            title="Inspect top / target position"
          >
            <Zap size={10} />
            <span>2. Peak</span>
          </button>
        </div>

        {viewMode === 'loop' && (
          <button
            type="button"
            className={`btn-slow-mo ${isSlowMo ? 'active' : ''}`}
            onClick={() => setIsSlowMo(!isSlowMo)}
            title="Toggle 0.5x slow-motion view"
          >
            {isSlowMo ? '1.0x Normal' : '0.5x Slow'}
          </button>
        )}
      </div>

      {/* Target Muscle & Knee Safety Tag */}
      <div className="anim-target-row" style={{ width: size, maxWidth: '100%' }}>
        <span className="anim-target-pill">
          <Flame size={12} className="text-amber-400" />
          <span>{guide.muscles.split('(')[0].trim()}</span>
        </span>

        {showFormBreakdown && (
          <button 
            type="button" 
            className="btn-toggle-guide"
            onClick={() => setIsGuideOpen(!isGuideOpen)}
            title="View clear 1-2-3 step instructions"
          >
            <Info size={12} />
            <span>{isGuideOpen ? 'Hide' : '1-2-3 Form'}</span>
            {isGuideOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
        )}
      </div>

      {/* Knee Benefit Banner if applicable */}
      {guide.kneeBenefit && (
        <div className="anim-knee-benefit-pill" style={{ width: size, maxWidth: '100%' }}>
          <ShieldCheck size={12} className="text-emerald-400 flex-shrink-0" />
          <span>{guide.kneeBenefit}</span>
        </div>
      )}

      {/* Step-by-Step Clear Breakdown Drawer */}
      {showFormBreakdown && isGuideOpen && (
        <div className="exercise-form-drawer" style={{ width: '100%', maxWidth: '340px' }}>
          <div className="form-step-item">
            <div className="step-num-badge">1</div>
            <div className="step-content">
              <strong>Starting Setup:</strong>
              <span>{guide.setup}</span>
            </div>
          </div>

          <div className="form-step-item">
            <div className="step-num-badge">2</div>
            <div className="step-content">
              <strong>Movement Path:</strong>
              <span>{guide.execution}</span>
            </div>
          </div>

          <div className="form-step-item mistake-item">
            <div className="step-num-badge mistake-badge">⚠️</div>
            <div className="step-content">
              <strong>What to Avoid:</strong>
              <span>{guide.mistake}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
