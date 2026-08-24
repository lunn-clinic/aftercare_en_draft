/**
 * 룬피부과 시술 후 주의사항 데이터 — EN 버전
 */

export type CategoryKey = "lifting" | "injection" | "laser" | "regeneration";

export const categoryNames: Record<CategoryKey, string> = {
  lifting: "Lifting & Tightening",
  injection: "Injection & Volume",
  laser: "Laser",
  regeneration: "Regeneration & Care",
};

export type Treatment = {
  slug: string;
  name: string;
  category: CategoryKey;
  notes: string[];
};

export const treatments: Treatment[] = [
  {
    slug: "botox",
    name: "Botox",
    category: "injection",
    notes: [
      "Temporary bruising or swelling may occur after treatment.",
      "You may cleanse your skin and apply makeup on the day of treatment, but please avoid applying pressure, acupressure, facial massage, and exfoliating scrubs to the treated area.",
      "Results usually begin to appear within 1–2 weeks for wrinkles and chin dimpling correction, and after 2–3 weeks for body areas such as the trapezius or calves. Individual results may vary.",
      "Muscles adjacent to the treated area may appear more prominent after Botox due to the relative reduction in muscle activity. This can often be adjusted with a simple follow-up treatment, so please contact the clinic if you have any concerns.",
      "After masseter Botox, chewing may feel temporarily weaker, and facial expressions may feel slightly stiff. This is usually temporary as the medication begins to take effect.",
      "After masseter Botox, please avoid hard or chewy foods for the time being.",
      "To support recovery, please avoid alcohol, smoking, saunas, steam rooms, swimming, and strenuous exercise for at least one week.",
    ],
  },
  {
    slug: "skin-booster",
    name: "Skin Boosters",
    category: "regeneration",
    notes: [
      "Temporary bruising or swelling may occur after treatment.",
      "You may cleanse your skin on the day of treatment, but we recommend waiting until the next day to apply makeup. Please avoid applying pressure, acupressure, facial massage, and exfoliating scrubs to the treated area for one week.",
      "Mild irritation or breakouts may occur depending on your skin condition. If symptoms persist, please contact the clinic. The doctor may prescribe an ointment or oral medication if needed.",
      "Your skin may feel dry after treatment. Apply moisturizer and a barrier-repair cream frequently, and use sunscreen whenever you go outdoors.",
      "To support recovery and healthy circulation, please avoid alcohol and smoking for at least one week.",
      "Please avoid saunas, steam rooms, swimming, and strenuous exercise for at least one week.",
    ],
  },
  {
    slug: "pigment-laser",
    name: "Pigmentation Laser (Pigmentation, Redness, Acne)",
    category: "laser",
    notes: [
      "Temporary redness and warmth may occur after treatment. If the warmth persists, cool compresses may help soothe the area.",
      "You may apply makeup on the day of treatment, but please avoid exfoliating scrubs and peels.",
      "Mild irritation or breakouts may occur depending on your skin condition. If symptoms persist, please contact the clinic. The doctor may prescribe an ointment or oral medication if needed.",
      "Your skin may feel dry after treatment. Apply moisturizer and a barrier-repair cream frequently, and use sunscreen whenever you go outdoors.",
      "Skin can be more sensitive immediately after laser treatment. UV exposure may increase the risk of post-inflammatory hyperpigmentation, so apply sunscreen before going outdoors and avoid prolonged sun exposure.",
      "To support recovery, please avoid alcohol and smoking for at least two weeks, as they can dilate blood vessels and interfere with circulation.",
      "Please avoid saunas, steam rooms, swimming, and strenuous exercise for at least one week.",
      "Pigmentation may temporarily appear darker depending on your skin condition, but it will gradually improve with repeated treatments.",
      "Pigment treatment cannot be completed in a single session, so continuous maintenance treatments and ongoing care are recommended.",
    ],
  },
  {
    slug: "co2-laser",
    name: "CO2 Laser (Moles, Milia, Warts, Skin Tags)",
    category: "laser",
    notes: [
      "Please keep the healing tape (e.g., Duoderm) applied at the clinic in place for one week. If the treated area is shallow or extensive, the tape may be replaced with healing ointment.",
      "Please wash your face with the healing tape on and dry the area thoroughly. When the tape turns white from absorbing wound fluid, please replace it with a new one.",
      "If you have contact dermatitis or a bandage allergy, please inform us before the procedure.",
      "For deep lesions that cannot be completely removed in a single session, retouching or additional treatment is recommended at 6–8 week intervals, once the skin has fully recovered.",
      "Redness or scabbing at the treated area is part of the normal skin regeneration process and will gradually improve over 1–4 weeks.",
      "Due to the nature of the procedure, scars or hyperpigmentation may remain depending on individual skin type. If any abnormal reactions occur, please contact the clinic.",
      "Skin may become dry after the procedure, so please apply moisturizer and barrier-repair cream frequently. When going outdoors, apply sunscreen and avoid prolonged sun exposure.",
      "For optimal recovery, please avoid alcohol, smoking, saunas, steam rooms, swimming, and strenuous exercise for at least one week.",
    ],
  },
  {
    slug: "collagen-volume",
    name: "Collagen Volume (Juvelook, Sculptra, AestheFill, Radiesse)",
    category: "injection",
    notes: [
      "★ 3-3-3 Massage Rule ★ To help prevent nodules (lumps) in the treated area, massage the treated area for 3 minutes, 3 times a day, for 3 days. To reduce friction on the skin, apply a generous amount of moisturizer before massaging.",
      "Please keep the healing tape applied at the clinic in place until the next morning.",
      "Temporary bruising or swelling may occur after the procedure.",
      "Cleansing and makeup are permitted on the day of treatment, but other than the 3-3-3 massage described above, please avoid aggressive facial massage or exfoliating scrubs for one week.",
      "Temporary skin irritation may occur depending on your skin condition. After consultation with the doctor, this can usually be resolved quickly with prescribed ointments or oral medication, so please contact the clinic if needed.",
      "Skin may become dry after the procedure, so please apply moisturizer and barrier-repair cream frequently, and always use sunscreen when going outdoors.",
      "For optimal recovery, please avoid alcohol and smoking for at least two weeks, as they may dilate blood vessels and impair circulation.",
      "Please avoid saunas, steam rooms, swimming, and strenuous exercise for at least one week.",
    ],
  },
  {
    slug: "filler",
    name: "Filler",
    category: "injection",
    notes: [
      "Temporary bruising, swelling, or redness may appear after the procedure.",
      "Cleansing and makeup on the day of treatment are permitted starting three hours after the procedure, but please avoid acupressure, facial massage, or exfoliating scrubs on the treated area.",
      "Temporary skin irritation may occur depending on your skin condition. Please take any prescribed medication as directed. If discomfort persists, please contact the clinic.",
      "Excessive rubbing or strong pressure on the treated area may distort its shape, so please avoid this. Any asymmetry or unevenness will gradually settle into a more natural and symmetric appearance within 1–2 weeks as the swelling subsides.",
      "Please avoid applying pressure to the treated area, including wearing tight hats or restrictive clothing.",
      "After lip filler treatment, please avoid using straws and consuming hot or spicy foods for one week.",
      "Skin may become dry after the procedure, so please apply moisturizer and barrier-repair cream frequently, and always use sunscreen when going outdoors.",
      "Additional fees may apply for retouching procedures to add volume or for filler dissolution procedures, so please contact the clinic for further information.",
      "The duration of results may vary depending on the injected product, treated area, individual skin type, and lifestyle habits.",
      "For optimal recovery, please avoid alcohol, smoking, saunas, steam rooms, swimming, and strenuous exercise for at least one week.",
    ],
  },
  {
    slug: "lifting-laser",
    name: "Lifting Laser",
    category: "lifting",
    notes: [
      "Depending on your skin type, bruising, swelling, or redness may persist for 3–4 weeks. If you experience severe pain or significant discomfort, please contact the clinic for further evaluation.",
      "Makeup is permitted on the day of treatment, but please avoid exfoliating scrubs and peels.",
      "Temporary skin irritation may occur depending on your skin condition. After consultation with the doctor, this can usually be resolved quickly with prescribed ointments or oral medication, so please contact the clinic if needed.",
      "Skin may become dry after the procedure, so please apply moisturizer and barrier-repair cream frequently, and always use sunscreen when going outdoors.",
      "For optimal recovery, please avoid alcohol and smoking for at least two weeks, as they may dilate blood vessels and impair circulation.",
      "Please avoid saunas, steam rooms, swimming, and strenuous exercise for at least one week.",
    ],
  },
  {
    slug: "thread-lifting",
    name: "Thread Lifting",
    category: "lifting",
    notes: [
      "Bruising, swelling, or erythema (redness) may occur after the procedure. Most cases resolve within 1–2 weeks, but symptoms may last up to 4 weeks depending on individual variation.",
      "Light rinsing with water is permitted from the day of treatment, but for skin stability, we recommend starting full cleansing and makeup the following day.",
      "For optimal recovery, please avoid alcohol, smoking, saunas, steam rooms, swimming, and strenuous exercise for at least one week.",
      "Please avoid opening your mouth too widely for 1–2 weeks after the procedure. When sleeping, avoid lying face down and sleep on your back whenever possible.",
      "Foreign body sensation, pain, or tightness felt during facial expressions, cleansing, or eating is a normal part of the healing process and will gradually improve within 4–8 weeks.",
      "If the inserted threads become exposed or discomfort persists abnormally, please contact the clinic immediately.",
    ],
  },
  {
    slug: "skincare",
    name: "Skin Care (Peeling, Extraction, Anti-inflammatory Injection)",
    category: "regeneration",
    notes: [
      "Depending on your skin type, temporary itching, burning sensation, or redness may occur, but these symptoms typically subside within 1–2 days.",
      "Light cleansing and makeup are permitted on the day of treatment.",
      "Temporary skin irritation, flaking, or scabbing may occur depending on your skin condition. After consultation with the doctor, this can usually be resolved quickly with prescribed ointments or oral medication, so please contact the clinic if needed.",
      "Do not forcibly peel off flaking skin that develops after the procedure. Apply moisturizer generously so the flakes can shed naturally.",
      "[Anti-inflammatory Injection] Temporary redness may appear at the injection site, and severe inflammation may not subside after a single session. If additional treatment is needed in the same area, please allow at least one week between visits.",
      "For optimal recovery, please avoid alcohol, smoking, saunas, steam rooms, swimming, and strenuous exercise for at least one week.",
      "Apply moisturizer and barrier-repair cream frequently to protect your skin barrier, and always use sunscreen when going outdoors.",
    ],
  },
];

export function getTreatment(slug: string): Treatment | undefined {
  return treatments.find((t) => t.slug === slug);
}

export function splitName(name: string): { main: string; sub: string | null } {
  const m = name.match(/^([^(]+?)\s*(\(.+\))\s*$/);
  if (!m) return { main: name, sub: null };
  return { main: m[1].trim(), sub: m[2] };
}
