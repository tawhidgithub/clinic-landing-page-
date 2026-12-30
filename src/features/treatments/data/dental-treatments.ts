import type { Treatment } from "../types";

export const dentalTreatments: Treatment[] = [
  {
    slug: "scaling-and-polishing",
    name: "Scaling and polishing",
    department: "dental",
    summary:
      "A professional cleaning that removes plaque, tartar and surface stains.",
    helpsWith: [
      "Bleeding gums",
      "Tartar build-up",
      "A regular six-month cleaning",
    ],
    whatHappens:
      "The dentist cleans above and along the gum line, then polishes the teeth smooth.",
  },
  {
    slug: "root-canal",
    name: "Root canal treatment",
    department: "dental",
    summary:
      "Treats an infected tooth so you can keep it.",
    helpsWith: [
      "Deep or constant toothache",
      "Pain with hot or cold",
      "A badly decayed tooth",
    ],
    whatHappens:
      "The area is numbed first. The dentist removes the infection inside the tooth, then seals it.",
  },
  {
    slug: "childrens-dentistry",
    name: "Children's dentistry",
    department: "dental",
    summary:
      "Gentle, patient dental care for children.",
    helpsWith: [
      "A child's first check-up",
      "Cavities in milk teeth",
      "Children who feel nervous",
    ],
    whatHappens:
      "We take time to explain each step to your child before starting. You can stay with them throughout.",
  },
  {
    slug: "dental-implant",
    name: "Dental implant",
    department: "dental",
    summary:
      "A fixed, long-term replacement for a missing tooth.",
    helpsWith: [
      "One missing tooth",
      "Several missing teeth",
      "Loose dentures",
    ],
    whatHappens:
      "An X-ray shows whether the bone can hold an implant. Treatment then takes place over several visits.",
  },
  {
    slug: "crown",
    name: "Crown or cap",
    department: "dental",
    summary:
      "A cover that protects a weak or broken tooth.",
    helpsWith: [
      "A cracked tooth",
      "A tooth after root canal",
      "A heavily filled tooth",
    ],
    whatHappens:
      "The tooth is shaped and measured on one visit, and the finished crown is fitted on another.",
  },
  {
    slug: "bridge",
    name: "Dental bridge",
    department: "dental",
    summary:
      "Fixed teeth that close a gap, held by the teeth beside it.",
    helpsWith: [
      "One or more missing teeth",
      "Trouble chewing",
      "A visible gap in your smile",
    ],
    whatHappens:
      "The dentist prepares the teeth on each side of the gap, then fixes the bridge in place.",
  },
  {
    slug: "dentures",
    name: "Dentures",
    department: "dental",
    summary:
      "Custom-made partial or complete sets of teeth.",
    helpsWith: [
      "Many missing teeth",
      "No remaining teeth",
      "Old dentures that no longer fit",
    ],
    whatHappens:
      "We take impressions, let you try the fit and adjust it until eating and speaking feel comfortable.",
  },
  {
    slug: "tooth-extraction",
    name: "Tooth extraction",
    department: "dental",
    summary:
      "Safe removal of a tooth that cannot be saved.",
    helpsWith: [
      "Severe decay",
      "Painful wisdom teeth",
      "A badly broken tooth",
    ],
    whatHappens:
      "The area is numbed before the tooth is removed. You leave with clear aftercare instructions.",
  },
  {
    slug: "teeth-whitening",
    name: "Teeth whitening",
    department: "dental",
    summary:
      "Lightens stained or yellowed teeth.",
    helpsWith: [
      "Tea, coffee or paan stains",
      "Teeth that have dulled with age",
      "Getting ready for an event",
    ],
    whatHappens:
      "The dentist checks your teeth and gums first, then explains how much lighter you can expect them to get.",
  },
  {
    slug: "smile-design",
    name: "Smile design",
    department: "dental",
    summary:
      "Cosmetic treatment planned around your whole smile.",
    helpsWith: [
      "Uneven or chipped teeth",
      "Gaps between teeth",
      "Teeth you prefer to hide",
    ],
    whatHappens:
      "You talk through what you want to change. The dentist then suggests which treatments would get you there.",
  },
  {
    slug: "tooth-jewellery",
    name: "Tooth jewellery",
    department: "dental",
    summary:
      "A small decorative gem fixed to the tooth without drilling.",
    helpsWith: [
      "Weddings and events",
      "A small style change",
    ],
    whatHappens:
      "The gem is bonded to the surface of the tooth and can be taken off by a dentist later.",
  },
  {
    slug: "dental-x-ray",
    name: "Dental X-ray (RVG)",
    department: "dental",
    summary:
      "A quick digital image that shows what the eye cannot see.",
    helpsWith: [
      "Finding the cause of a toothache",
      "Planning a root canal or implant",
      "Checking wisdom teeth",
    ],
    whatHappens:
      "A small sensor is placed in your mouth for a moment, and the image appears on screen.",
  },
];
