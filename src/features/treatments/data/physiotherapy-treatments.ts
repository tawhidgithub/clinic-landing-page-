import type { Treatment } from "../types";

export const physiotherapyTreatments: Treatment[] = [
  {
    slug: "spinal-decompression",
    name: "Spinal decompression",
    department: "physiotherapy",
    summary:
      "Gentle, non-surgical traction that takes pressure off the spine.",
    helpsWith: [
      "Lower back pain",
      "Pain that travels down the leg",
      "Neck pain with arm symptoms",
    ],
    whatHappens:
      "You lie on a treatment table while a controlled pull eases the load on your spine. Your physiotherapist checks first whether it suits you.",
  },
  {
    slug: "back-and-neck-pain",
    name: "Back and neck pain",
    department: "physiotherapy",
    summary:
      "Hands-on treatment and exercises for a stiff or painful back and neck.",
    helpsWith: [
      "Stiffness after desk work",
      "Pain when bending or turning",
      "Pain that keeps coming back",
    ],
    whatHappens:
      "The first visit looks at how you sit, move and work. Treatment then combines manual therapy with exercises you can repeat at home.",
  },
  {
    slug: "disc-problems",
    name: "Disc problems",
    department: "physiotherapy",
    summary:
      "A guided plan for pain that comes from a spinal disc.",
    helpsWith: [
      "Diagnosed disc bulge or prolapse",
      "Degenerative disc changes",
      "Back pain with numbness or tingling",
    ],
    whatHappens:
      "Bring your MRI or X-ray if you have one. Your physiotherapist uses it, with a movement check, to choose safe exercises and positions.",
  },
  {
    slug: "sports-injury",
    name: "Sports injury",
    department: "physiotherapy",
    summary:
      "Treatment and strengthening to get you back to your sport.",
    helpsWith: [
      "Sprains and strains",
      "Knee and ankle injuries",
      "Shoulder pain from sport",
    ],
    whatHappens:
      "Early sessions settle pain and swelling. Later ones rebuild strength in the exercise area until you can train again.",
  },
  {
    slug: "post-surgery-rehab",
    name: "Rehab after surgery",
    department: "physiotherapy",
    summary:
      "A step-by-step programme to regain strength and movement after an operation.",
    helpsWith: [
      "Joint or ligament surgery",
      "Fracture repair",
      "Spine surgery",
    ],
    whatHappens:
      "Bring your discharge papers so the plan follows your surgeon's advice. Exercises progress as your body heals.",
  },
  {
    slug: "stroke-and-paralysis",
    name: "Stroke and paralysis care",
    department: "physiotherapy",
    summary:
      "Therapy that works on movement, balance and daily independence.",
    helpsWith: [
      "Weakness after a stroke",
      "Facial or limb paralysis",
      "Balance and walking problems",
    ],
    whatHappens:
      "Family members are welcome in the session, so they can learn how to help safely at home.",
  },
  {
    slug: "pain-and-arthritis",
    name: "Joint pain and arthritis",
    department: "physiotherapy",
    summary:
      "Treatment to ease sore joints and keep them moving.",
    helpsWith: [
      "Knee and hip arthritis",
      "Frozen shoulder",
      "Long-term joint pain",
    ],
    whatHappens:
      "Sessions use pain-relieving treatment and gentle strengthening, at a pace your joints can manage.",
  },
  {
    slug: "elderly-care",
    name: "Physiotherapy for older people",
    department: "physiotherapy",
    summary:
      "Exercises for strength, balance and confidence on your feet.",
    helpsWith: [
      "Unsteady walking",
      "Fear of falling",
      "Loss of strength with age",
    ],
    whatHappens:
      "The plan is built around everyday goals, such as climbing stairs or walking to the mosque or market.",
  },
  {
    slug: "disability-management",
    name: "Disability management",
    department: "physiotherapy",
    summary:
      "A personal plan to improve mobility and independence.",
    helpsWith: [
      "Long-term mobility limits",
      "Support for daily activities",
      "Help for carers",
    ],
    whatHappens:
      "We set goals together with you and your family, then review them as you progress.",
  },
  {
    slug: "posture-and-workplace",
    name: "Posture and workplace correction",
    department: "physiotherapy",
    summary:
      "Advice and exercises for people who sit or stand all day.",
    helpsWith: [
      "Desk-related pain",
      "Poor sitting posture",
      "Office wellness programmes",
    ],
    whatHappens:
      "We look at how you work and suggest changes to your chair, screen and habits. Companies can ask about sessions for staff.",
  },
];
