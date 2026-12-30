import type { BodyPoint } from "./lib/pose";

export type PainArea = {
  id: BodyPoint;
  label: string;
  treatmentSlugs: string[];
  answer: string;
};

export const painAreas: PainArea[] = [
  {
    id: "jaw",
    label: "Tooth or gums",
    treatmentSlugs: ["root-canal", "scaling-and-polishing", "dental-x-ray"],
    answer: "Start with a dental check-up. An X-ray often shows the cause.",
  },
  {
    id: "neck",
    label: "Neck",
    treatmentSlugs: ["back-and-neck-pain", "posture-and-workplace"],
    answer: "Start with a physiotherapy visit to check your neck and posture.",
  },
  {
    id: "shoulder",
    label: "Shoulder",
    treatmentSlugs: ["pain-and-arthritis", "sports-injury"],
    answer: "Start with a physiotherapy visit to test how the joint moves.",
  },
  {
    id: "back",
    label: "Back",
    treatmentSlugs: [
      "back-and-neck-pain",
      "disc-problems",
      "spinal-decompression",
    ],
    answer: "Start with a physiotherapy visit. Bring an MRI or X-ray if you have one.",
  },
  {
    id: "knee",
    label: "Knee or hip",
    treatmentSlugs: ["pain-and-arthritis", "sports-injury", "post-surgery-rehab"],
    answer: "Start with a physiotherapy visit to check strength and movement.",
  },
  {
    id: "ankle",
    label: "Ankle or foot",
    treatmentSlugs: ["sports-injury", "post-surgery-rehab"],
    answer: "Start with a physiotherapy visit to check the joint and how you walk.",
  },
];
