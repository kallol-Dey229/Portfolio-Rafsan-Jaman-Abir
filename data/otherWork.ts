export type OtherVideo = {
  title: string;
  client: string;
  category: "Furniture" | "Brand promo" | "Fashion";
  playbackId: string;
  ratio: "16/9" | "9/16";
  brief?: string; // one line on what the film was made to do
  year?: string;
  tags?: string[];
};

export const otherServices = [
  "Furniture & interior films",
  "Brand promotion",
  "Fashion & apparel campaigns",
  "Product close-ups",
  "Launch teasers",
  "Social ads & reels",
  "Colour grading",
  "Sound design",
];

// Entries whose playbackId starts with "REPLACE" are hidden automatically.
// Paste your real Mux playback IDs and the section appears.
export const otherVideos: OtherVideo[] = [
  {
    title: "Collection Showcase",
    client: "Jr. Furniture ",
    category: "Furniture",
    playbackId: "sq7Mn8TaG4S0102ydz9q5ptrrNA00RebKnmitvFT01YgPCs",
    ratio: "16/9",
    brief: "Slow, textured product and room shots that show materials, scale and finish.",
    year: "2026",
    tags: ["Product film", "Interior", "Colour grade"],
  },
  {
    title: "Brand Story Film",
    client: "Brand name",
    category: "Brand promo",
    playbackId: "REPLACE_WITH_MUX_PLAYBACK_ID_2",
    ratio: "16/9",
    brief: "A short promo built around the brand's story, tone and audience.",
    year: "2026",
    tags: ["Promo", "Aerial", "Sound design"],
  },
  {
    title: "Seasonal Lookbook Reel",
    client: "Clothing label",
    category: "Fashion",
    playbackId: "REPLACE_WITH_MUX_PLAYBACK_ID_3",
    ratio: "9/16",
    brief: "Vertical lookbook cut for Instagram and TikTok, paced to the music.",
    year: "2026",
    tags: ["Lookbook", "Social", "Vertical"],
  },
];