/** The app's own numbers: gain in dB at 62.5 Hz, 125, 250 … 16 kHz for each mode (Tuning.kt in the app). */
export const modes = [
  {
    id: "motorbike",
    name: "Motorbike",
    noise: "Wind and engine",
    eq: [-15, -6, -3, 0, 1, 4, 5, 1, 0],
    text: "Takes out the deep bass that wind and engine bury anyway, and gives that room to voices and guitars.",
  },
  {
    id: "busyStreet",
    name: "Busy street run",
    noise: "Heavy traffic",
    eq: [-12, -3, -3, 0, 3, 5, 5, 2, 0],
    text: "Clear enough for a run beside traffic. Its volume boost is capped lower, because you still have to hear the cars.",
  },
  {
    id: "busTrain",
    name: "Bus / train",
    noise: "Low rumble",
    eq: [-9, -5, -2, 0, 1, 3, 3, 1, 0],
    text: "A lighter touch for a long rumble. It keeps more of the bass and takes longer to react, so it is easy on the ears.",
  },
  {
    id: "quietNight",
    name: "Quiet / night",
    noise: "Softens loud parts",
    eq: [-4, -2, 0, 0, 0, 1, 0, -2, -3],
    text: "The other way round. Loud choruses and adverts come down, so one volume works for the whole playlist.",
  },
] as const;

export type Mode = (typeof modes)[number];
