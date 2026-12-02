export const CLUB_INFO = {
  name: "TRENDING FITNESS",
  tagline: "PRIVATE MEMBERS' ATHLETIC CLUB & RECOVERY SUITE",
  subtitle: "An architectural sanctuary dedicated to high-performance human conditioning, bespoke strength mastery, and clinical longevity.",
  address: "2nd Floor, Rajput Haveli, X’ Roads, Chevella Road, Opp. Lotus Temple/Kamaldham Mandir, Himayatnagar, Moinabad, Telangana – 500075, India",
  phone: "+91 7032939819",
  whatsapp: "+91 7032939819",
  whatsappRaw: "917032939819",
  email: "angallaakshay@gmail.com",
  instagram: "https://www.instagram.com/akshay_trending_fitness?knvt=ZTQzd2tnaXRqdWM1",
  instagramHandle: "@akshay_trending_fitness",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Trending+Fitness+Rajput+Haveli+Chevella+Road+Moinabad+Telangana+500075",
  hours: {
    weekdays: "05:00 — 22:30",
    weekends: "06:30 — 21:00",
    memberAccess: "24/7 Keycard biometric access for Founders"
  }
};

export const PHILOSOPHY_PILLARS = [
  {
    number: "01",
    title: "Precision Biomechanical Profiling",
    description: "Every member starts with high-resolution movement screening and physiological baseline testing. We eliminate guesswork by calibrating force curves, joint angles, and metabolic thresholds.",
    detail: "Zero generic routines. Every rep, tempo, and rest period is mathematically prescribed."
  },
  {
    number: "02",
    title: "Elite Strength & Neuromuscular Mastery",
    description: "Our lifting bays feature custom Eleiko Olympic barbells, calibrated competition plates, and bespoke heavy-gauge steel rigs designed for structural durability and clean kinetic power.",
    detail: "Heavy compound mastery taught with uncompromising spotting and coach supervision."
  },
  {
    number: "03",
    title: "Clinical Recovery & Thermal Longevity",
    description: "True physical adaptation happens between sessions. Our recovery suite integrates medical-grade infrared saunas, sub-zero cold plunges, and pneumatic contrast compression.",
    detail: "Accelerate parasympathetic reboot and flush systemic muscular fatigue."
  }
];

export const FACILITIES = [
  {
    id: "strength",
    title: "High-Performance Strength Floor",
    subtitle: "Plate-loaded iron & compound rigs",
    description: "Heavy 45° plate-loaded leg presses, Olympic barbells, selectorized lower-body stations, and acoustic shock-absorbent flooring built for progressive overload.",
    specs: ["45° Plate-Loaded Leg Press", "Olympic Plates & Barbell Racks", "Selectorized Leg & Strength Stations"],
    image: "/images/facilities/zone-1-strength-floor.webp",
    imageWidth: 1000,
    imageHeight: 625,
    imagePosition: "object-[58%_55%]",
    colSpan: "col-span-12 lg:col-span-8",
    badge: "Zone 01"
  },
  {
    id: "recovery",
    title: "Thermal Recovery & Longevity Lab",
    subtitle: "Contrast therapy & cryo chambers",
    description: "Sub-zero cold plunge baths at 4°C paired with dry Finnish cedar infrared saunas and hyperbaric oxygen recovery loungers.",
    specs: ["4°C Filtered Cold Plunges", "Far-Infrared Cedar Saunas", "Normatec Compression Pods"],
    image: "/images/facilities/facility-recovery.webp",
    colSpan: "col-span-12 lg:col-span-4",
    badge: "Zone 02"
  },
  {
    id: "cardio",
    title: "Bespoke Conditioning Deck",
    subtitle: "Green turf lane, racks & panoramic floor",
    description: "Full-length green conditioning turf lane, dual Smith & power racks, cable stations, and treadmill deck framed by panoramic views of Chevella Road.",
    specs: ["Green Sprint & Conditioning Turf", "Dual Smith & Functional Cable Racks", "Panoramic Chevella Road Windows"],
    image: "/images/facilities/zone-3-turf-deck.webp",
    imageWidth: 1024,
    imageHeight: 640,
    imagePosition: "object-[42%_50%]",
    colSpan: "col-span-12 lg:col-span-5",
    badge: "Zone 03"
  },
  {
    id: "private",
    title: "Private VIP Assessment Suites",
    subtitle: "Dedicated 1-on-1 coaching pods",
    description: "Discrete sound-dampened private suites equipped with multi-cable stacks, mobility turf, and digital movement analysis screens for confidential coaching.",
    specs: ["Acoustic Privacy Treatment", "3D Motion Capture Cameras", "Dedicated Bath & Grooming"],
    image: "/images/facilities/facility-private.webp",
    colSpan: "col-span-12 lg:col-span-7",
    badge: "Zone 04"
  }
];

export const TRAINERS = [
  {
    id: "akshay",
    name: "Coach Akshay",
    role: "Head Coach & Founder",
    experience: "10+ Years Elite Coaching",
    specialties: ["Powerlifting & Biomechanics", "Hypertrophy Architecture", "Neuromuscular Conditioning"],
    bio: "Pioneering the movement standard at Trending Fitness. Coach Akshay blends competitive powerlifting fundamentals with surgical biomechanical refinement to help executives and athletes safely surpass physical plateaus.",
    certifications: ["CSCS (NSCA)", "Master Biomechanics Specialist", "FMS Level 2 Certified"],
    image: "/images/coaches/coach-akshay.webp",
    featured: true
  }
];

export const SCHEDULE = [
  { id: 1, day: "Mon", time: "06:30 — 07:30", name: "Barbell Kinetic Foundation", type: "Strength", instructor: "Coach Akshay", room: "Strength Floor", capacity: "6 of 8 spots left", intensity: "High" },
  { id: 2, day: "Mon", time: "08:00 — 09:00", name: "Metabolic VO2 Capacity", type: "Conditioning", instructor: "Coach Akshay", room: "Conditioning Deck", capacity: "3 of 8 spots left", intensity: "Maximum" },
  { id: 3, day: "Mon", time: "18:00 — 19:00", name: "Thermal Contrast & Downregulation", type: "Recovery", instructor: "Coach Akshay", room: "Recovery Suite", capacity: "4 of 6 spots left", intensity: "Low" },

  { id: 4, day: "Tue", time: "06:30 — 07:30", name: "Full-Chain Structural Hypertrophy", type: "Strength", instructor: "Coach Akshay", room: "Strength Floor", capacity: "2 of 8 spots left", intensity: "High" },
  { id: 5, day: "Tue", time: "09:00 — 10:00", name: "Hormonal Rhythm & Core Flow", type: "Mobility", instructor: "Coach Akshay", room: "Studio A", capacity: "5 of 8 spots left", intensity: "Moderate" },
  { id: 6, day: "Tue", time: "17:30 — 18:30", name: "Engine Hybrid Intervals", type: "Conditioning", instructor: "Coach Akshay", room: "Conditioning Deck", capacity: "1 of 8 spots left", intensity: "Maximum" },

  { id: 7, day: "Wed", time: "07:00 — 08:00", name: "Posterior Chain & Deadlift Mastery", type: "Strength", instructor: "Coach Akshay", room: "Strength Floor", capacity: "4 of 8 spots left", intensity: "High" },
  { id: 8, day: "Wed", time: "12:00 — 13:00", name: "Executive Mobility Reset", type: "Mobility", instructor: "Coach Akshay", room: "Private Pod 1", capacity: "Fully Booked", intensity: "Low" },
  { id: 9, day: "Wed", time: "18:30 — 19:30", name: "Cryo Breathwork & Deep Fascia", type: "Recovery", instructor: "Coach Akshay", room: "Recovery Suite", capacity: "3 of 6 spots left", intensity: "Low" },

  { id: 10, day: "Thu", time: "06:30 — 07:30", name: "Olympic Pulls & Explosive Power", type: "Strength", instructor: "Coach Akshay", room: "Strength Floor", capacity: "5 of 8 spots left", intensity: "Maximum" },
  { id: 11, day: "Thu", time: "08:30 — 09:30", name: "Zone 2 Longevity Cadence", type: "Conditioning", instructor: "Coach Akshay", room: "Conditioning Deck", capacity: "6 of 8 spots left", intensity: "Moderate" },
  { id: 12, day: "Thu", time: "18:00 — 19:00", name: "Thoracic & Hip Mobility Clinic", type: "Mobility", instructor: "Coach Akshay", room: "Studio A", capacity: "4 of 8 spots left", intensity: "Low" },

  { id: 13, day: "Fri", time: "06:30 — 07:30", name: "Full-Body Strength Overload", type: "Strength", instructor: "Coach Akshay", room: "Strength Floor", capacity: "3 of 8 spots left", intensity: "High" },
  { id: 14, day: "Fri", time: "17:00 — 18:00", name: "Sprint Capacity & Wattbike Attack", type: "Conditioning", instructor: "Coach Akshay", room: "Conditioning Deck", capacity: "2 of 8 spots left", intensity: "Maximum" },
  { id: 15, day: "Fri", time: "18:30 — 19:30", name: "Pre-Weekend Thermal Contrast", type: "Recovery", instructor: "Coach Akshay", room: "Recovery Suite", capacity: "2 of 6 spots left", intensity: "Low" },

  { id: 16, day: "Sat", time: "07:30 — 09:00", name: "The Saturday Crucible (Club Classic)", type: "Conditioning", instructor: "Coach Akshay", room: "Open Facility", capacity: "8 of 14 spots left", intensity: "Maximum" },
  { id: 17, day: "Sat", time: "10:00 — 11:30", name: "Spinal Articulation & Deep Recovery", type: "Recovery", instructor: "Coach Akshay", room: "Recovery Suite", capacity: "4 of 8 spots left", intensity: "Low" },

  { id: 18, day: "Sun", time: "08:00 — 09:30", name: "Gentle Active Recovery & Cold Immersion", type: "Recovery", instructor: "Coach Akshay", room: "Recovery Suite", capacity: "6 of 8 spots left", intensity: "Low" }
];

export const OFFICIAL_PRICING_POSTER = "/images/pricing/trending-fitness-plans-poster.webp";

export const MEMBERSHIP_TIERS = [
  {
    id: "monthly",
    name: "1 MONTH PLAN",
    tagline: "Build The Habit",
    priceMonthly: 2000,
    priceAnnualMonthly: 2000,
    popular: false,
    description: "Build the habit and start your fitness journey with full access to gym equipment and supportive floor trainers.",
    features: [
      "Well Equipped Gym Floor Access",
      "Full Strength & Free Weights Zone",
      "Cardio & Functional Training Deck",
      "Clean & Safe Workout Environment",
      "Supportive Floor Trainer Guidance"
    ],
    buttonText: "Join for ₹2,000",
    badge: null
  },
  {
    id: "quarterly",
    name: "3 MONTHS PLAN",
    tagline: "Stay Consistent",
    priceMonthly: 1500,
    priceTotal: 4500,
    popular: false,
    description: "Stay consistent and see the change. A dedicated 90-day phase to establish lifelong physical habits.",
    features: [
      "Full Gym & Conditioning Floor Access",
      "Progress & Form Check-ins",
      "Clean & Safe Environment",
      "Supportive Certified Trainers",
      "₹1,500/mo effective rate (₹4,500 total)"
    ],
    buttonText: "Join for ₹4,500",
    badge: "Great Start"
  },
  {
    id: "half-yearly",
    name: "6 MONTHS PLAN",
    tagline: "More Progress, More Results",
    priceMonthly: 1200,
    priceTotal: 7200,
    popular: true,
    description: "More progress, more results. 180 days of structured momentum for noticeable body transformation.",
    features: [
      "Full Facility & Strength Floor Access",
      "Regular Workout Routine Calibration",
      "Clean, Safe & Motivating Sanctuary",
      "Priority Floor Coach Support",
      "Only ₹1,200/mo effective rate (₹7,200 total)"
    ],
    buttonText: "Join for ₹7,200",
    badge: "Most Popular"
  },
  {
    id: "annual",
    name: "12 MONTHS PLAN",
    tagline: "Longer Commitment, Greater Transformation",
    priceMonthly: 1166,
    priceTotal: 14000,
    popular: false,
    description: "Longer commitment, greater transformation. 365 days of elite health and physical transformation at the best rate.",
    features: [
      "Full Year Unlimited Facility Access",
      "Best Long-Term Value (Only ₹1,166/month)",
      "Comprehensive Form & Body Assessments",
      "Clean, Safe & Sanitized Environment",
      "Complete Gym Community & Support"
    ],
    buttonText: "Join for ₹14,000",
    badge: "Best Value"
  }
];

export const PERSONAL_TRAINING_INFO = {
  price: "₹7,000 / month",
  tagline: "With Nutrition & Diet",
  subtitle: "Your Goals. Our Guidance.",
  features: [
    "Customised workout plan tailored to your body",
    "Nutrition & diet guidance for sustainable results",
    "Workout and training designed based on your lifestyle & personal health",
    "Weekly counselling & tracking targets to ensure steady progress",
    "1-on-1 supervised biomechanics under Coach Akshay & team"
  ],
  posterImage: "/images/pricing/trending-fitness-plans-poster.webp"
};

export const TESTIMONIALS = [
  {
    quote: "Trending Fitness changed my perspective on fitness completely. Under Coach Akshay's guidance, I lost stubborn weight, rebuilt my daily stamina, and developed workout habits that have lasted for years.",
    author: "Trending Fitness Member",
    title: "1-on-1 Personal Training Client",
    result: "Verified Weight Loss & Pull-Up Bar Transformation",
    membership: "Personal Training (₹7,000/mo)",
    image: "/images/transformations/client-01-pullup-weightloss.webp"
  },
  {
    quote: "From June 2022 to May 2023, the coaching team kept me consistent and encouraged through every phase. The workout plans and diet guidance were totally customized to my routine.",
    author: "Dedicated Member",
    title: "Annual Transformation Journey",
    result: "June 2022 to May 2023 Full-Year Transformation",
    membership: "12-Month Plan Member",
    image: "/images/transformations/client-02-june2022-may2023.webp"
  },
  {
    quote: "The environment at Rajput Haveli is motivating and completely free of intimidation. Look at my transformation against the gym wall—the results speak for themselves!",
    author: "Consistent Athlete",
    title: "Strength & Posture Rebuild",
    result: "Verified Posture & Athletic Body Recomposition",
    membership: "6-Month Plan + PT",
    image: "/images/transformations/client-03-gym-wall-posture.webp"
  }
];

export const CLIENT_TRANSFORMATIONS = [
  {
    id: "trans-1",
    name: "Member Case #1",
    displayLabel: "Waist Reduction & Pull-Up Conditioning",
    category: "Weight Loss & Toning",
    timeframe: "Personal Training",
    goal: "Waist Reduction & Conditioning",
    story: "Rebuilt daily energy, stamina, and upper-body strength through structured resistance workouts and nutrition coaching under Coach Akshay.",
    verifiedProgress: "Noticeable waist trimming paired with stronger upper-body conditioning and daily stamina.",
    image: "/images/transformations/client-01-pullup-weightloss.webp",
    alt: "Before and after transformation of Trending Fitness member on gym pull-up bar."
  },
  {
    id: "trans-2",
    name: "Member Case #2",
    displayLabel: "June 2022 – May 2023 Body Recomposition",
    category: "Weight Loss & Toning",
    timeframe: "11 Months",
    goal: "Sustainable Body Recomposition & Endurance",
    story: "Achieved steady physical transformation across 11 months of coaching, consistent weekly training, and customized workout splits.",
    verifiedProgress: "Consistent fat loss, stronger cardio endurance, and lean toning over 11 months of coaching.",
    image: "/images/transformations/client-02-june2022-may2023.webp",
    alt: "June 2022 to May 2023 transformation progress photograph of female client at Trending Fitness."
  },
  {
    id: "trans-3",
    name: "Member Case #3",
    displayLabel: "Core Stability & Posture Alignment",
    category: "Strength & Posture",
    timeframe: "Structured Strength",
    goal: "Core Stabilization & Lean Physique",
    story: "Improved spinal posture, built core strength, and reshaped body composition through progressive resistance training on the club floor.",
    verifiedProgress: "Improved posture alignment, midsection trimming, and steadier functional endurance on the gym floor.",
    image: "/images/transformations/client-03-gym-wall-posture.webp",
    alt: "Before and after transformation photograph of client at the Trending Fitness club wall."
  },
  {
    id: "trans-4",
    name: "Member Case #4",
    displayLabel: "Full-Body Shaping & Clothing Fit",
    category: "Body Recomposition",
    timeframe: "Comprehensive Coaching",
    goal: "Body Toning & Habit Formation",
    story: "Reshaped physical conditioning and daily routine through progressive strength training, balanced nutrition, and direct accountability.",
    verifiedProgress: "Reduced clothing sizes with clearer muscular tone and consistent daily energy.",
    image: "/images/transformations/client-04-dress-silhouette.webp",
    alt: "Before and after lifestyle transformation photograph of female member."
  },
  {
    id: "trans-5",
    name: "Member Case #5",
    displayLabel: "Men's Weight Loss & Cardio Stamina",
    category: "Weight Loss & Toning",
    timeframe: "Nutrition & Training",
    goal: "Total-Body Fat Loss & Stamina",
    story: "Achieved full-body fat reduction and metabolic conditioning through consistent progressive resistance and structured cardio intervals.",
    verifiedProgress: "Noticeable full-body weight reduction alongside stronger cardiovascular capacity and joint comfort.",
    image: "/images/transformations/client-05-male-athletic-rebuild.webp",
    alt: "Before and after fitness transformation of male client."
  },
  {
    id: "trans-6",
    name: "Member Case #6",
    displayLabel: "Posture Rebuild & Floor Conditioning",
    category: "Strength & Posture",
    timeframe: "Resistance & Mobility",
    goal: "Joint Mobility & Core Strength",
    story: "Reconditioned full-body posture and core stability through supervised movement mechanics and resistance training.",
    verifiedProgress: "Upright posture improvement, core trimming, and higher conditioning capacity.",
    image: "/images/transformations/client-06-activewear-tone.webp",
    alt: "Before and after fitness journey photograph of client in workout attire."
  },
  {
    id: "trans-7",
    name: "Member Case #7",
    displayLabel: "Active Conditioning & Balanced Tone",
    category: "Body Recomposition",
    timeframe: "Holistic Coaching",
    goal: "Habit Formation & Conditioning",
    story: "Transitioned from an inactive routine to consistent gym sessions, building balanced strength and everyday conditioning.",
    verifiedProgress: "Visible body fat reduction with improved lean tone and daily stamina.",
    image: "/images/transformations/client-07-traditional-to-gym.webp",
    alt: "Before and after transformation photograph of female client on gym floor."
  },
  {
    id: "trans-8",
    name: "Member Case #8",
    displayLabel: "Structured Habits & Silhouette Balance",
    category: "Body Recomposition",
    timeframe: "Guided Movement",
    goal: "Technique Confidence & Full-Body Tone",
    story: "Overcame gym hesitation through patient, technique-first coaching focused on safe progression and practical daily nutrition.",
    verifiedProgress: "Streamlined physique proportions paired with consistent weekly workout discipline.",
    image: "/images/transformations/client-08-casual-lifestyle.webp",
    alt: "Before and after lifestyle transformation of client."
  },
  {
    id: "trans-9",
    name: "Member Case #9",
    displayLabel: "Upper-Body Definition & Core Control",
    category: "Strength & Posture",
    timeframe: "Progressive Overload",
    goal: "Shoulder Definition & Core Stability",
    story: "Developed upper-body definition and core stabilization through supervised dumbbell, barbell, and cable progressions.",
    verifiedProgress: "Clearer shoulder and arm definition with stronger posture and core stability.",
    image: "/images/transformations/client-09-studio-mirror-bicep.webp",
    alt: "Before and after mirror selfie transformation showing arm definition."
  },
  {
    id: "trans-10",
    name: "Member Case #10",
    displayLabel: "Balanced Recomposition & Mobility",
    category: "Body Recomposition",
    timeframe: "Progressive Coaching",
    goal: "Lifestyle Strength & Mobility",
    story: "Built foundational strength and joint mobility while achieving steady body recomposition in a supportive environment.",
    verifiedProgress: "Noticeable body trim, smoother joint mobility, and higher daily vitality.",
    image: "/images/transformations/client-10-traditional-lehenga.webp",
    alt: "Client transformation before and after in traditional attire."
  },
  {
    id: "trans-11",
    name: "Member Case #11",
    displayLabel: "Executive Conditioning & Waistline Trim",
    category: "Weight Loss & Toning",
    timeframe: "Personalized Training",
    goal: "Weight Reduction & Cardio Endurance",
    story: "Dropped stubborn weight and rebuilt aerobic endurance with focused sessions structured around an executive work calendar.",
    verifiedProgress: "Clearer waistline reduction alongside restored cardiovascular endurance around a work schedule.",
    image: "/images/transformations/client-11-executive-waist-trim.webp",
    alt: "Male client transformation progress photograph."
  },
  {
    id: "trans-12",
    name: "Member Case #12",
    displayLabel: "Full-Body Tone & Metabolic Conditioning",
    category: "Weight Loss & Toning",
    timeframe: "Nutrition & Cardio",
    goal: "Fat Loss & Muscular Tone",
    story: "Built a leaner physique through personalized meal structure and supervised strength and conditioning sessions.",
    verifiedProgress: "Leaner overall silhouette built through structured nutrition and resistance coaching.",
    image: "/images/transformations/client-12-red-dress-recomposition.webp",
    alt: "Client transformation before and after in red dress."
  },
  {
    id: "trans-13",
    name: "Member Case #13",
    displayLabel: "Bench Strength & Lean Recomposition",
    category: "Strength & Posture",
    timeframe: "Barbell Coaching",
    goal: "Upper Body Strength & Joint Health",
    story: "Replaced excess weight with lean muscular structure and upright posture through supervised compound lifts.",
    verifiedProgress: "Improved upper-body muscularity, athletic posture, and compound lifting strength.",
    image: "/images/transformations/client-13-gym-bench-hypertrophy.webp",
    alt: "Client transformation photograph on gym bench."
  },
  {
    id: "trans-14",
    name: "Member Case #14",
    displayLabel: "Core Definition & Physique Density",
    category: "Body Recomposition",
    timeframe: "Hypertrophy Track",
    goal: "Core Conditioning & Symmetry",
    story: "Dedicated hypertrophy blocks paired with macro tracking to build abdominal definition and upper-torso density.",
    verifiedProgress: "Stronger abdominal definition, upper-torso development, and balanced muscular density.",
    image: "/images/transformations/client-14-physique-core.webp",
    alt: "Physique transformation mirror progress photograph."
  }
];

export const COACH_AKSHAY_PROFILE = {
  name: "Coach Akshay",
  title: "Founder & Head of Human Performance",
  location: "Rajput Haveli, Moinabad, Telangana",
  experienceYears: "10+ Years",
  specialties: [
    "Precision Biomechanics & Movement Screen",
    "Competitive Powerlifting & Barbell Kinetic Mastery",
    "Hypertrophy Architecture & Progressive Overload",
    "Autonomic Recovery & Longevity Protocols"
  ],
  bioParagraph1: "Coach Akshay’s coaching career was founded on a simple realization: mainstream fitness culture often celebrates exhaustion over execution. With a background rooted in competitive athletic conditioning and rigorous human movement analysis, Akshay approaches physical transformation as an exact science and a personal partnership.",
  bioParagraph2: "Over 10+ years of active floor coaching at Trending Fitness, Akshay has guided busy professionals, beginners, and competitive trainees past plateaus and recurrent injuries. His mission is to eliminate gym intimidation, replace guesswork with measurable structure, and help clients build an athletic engine that supports their life outside the training facility.",
  credentials: [
    { title: "CSCS (Certified Strength & Conditioning Specialist)", issuer: "NSCA (National Strength & Conditioning Association)", type: "Primary International Credential" },
    { title: "Master Biomechanics & Kinetic Specialist", issuer: "Movement Performance Institute", type: "Advanced Technical Certification" },
    { title: "FMS Level 2 Certified (Functional Movement Systems)", issuer: "FMS Global", type: "Movement Screening & Injury Risk Mitigation" },
    { title: "Olympic Weightlifting Movement Coach", issuer: "National Weightlifting Federation", type: "Barbell Kinetic Technique" }
  ],
  philosophyPillars: [
    { title: "Movement Calibration First", desc: "Refining lifting technique, joint angles, and kinetic motor control before loading heavy resistance." },
    { title: "Personalized Training Volume", desc: "Workouts tailored to match your daily recovery bandwidth, career schedule, and sleep capacity." },
    { title: "Objective Milestone Tracking", desc: "Progress tracked through quantifiable strength milestones, mobility range, and energy metrics—never arbitrary scales." },
    { title: "Encouraging Accountability", desc: "Constructive, consistent guidance keeping you motivated and supported through every physical phase." }
  ],
  whoCanTrain: [
    { title: "Fitness Novices & Beginners", desc: "Learn fundamental barbell and dumbbell lifts safely in a discrete, supportive setting with zero gym intimidation." },
    { title: "Strength & Hypertrophy Trainees", desc: "Build structural muscle mass, explosive power, and metabolic resilience under watchful coaching eyes." },
    { title: "Post-Injury & Joint Mobility", desc: "Recondition movement patterns, stabilize delicate joints, and rebuild pain-free functional movement." },
    { title: "Executives & Busy Founders", desc: "High-yield, time-efficient 1:1 sessions engineered around intense professional commitments." }
  ],
  personalTouch: "When outside the training facility at Rajput Haveli, Akshay actively studies the latest clinical sports science literature, mentors aspiring coaches, and enjoys the serene heritage landscapes of Moinabad.",
  quote: "My ultimate satisfaction as a coach is watching a client realize they are capable of lifts, activities, and vitality they once thought impossible."
};

