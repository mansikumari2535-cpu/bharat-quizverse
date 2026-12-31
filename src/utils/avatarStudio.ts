import type { Lang, LocalizedText } from '../types/bharat.ts';
import { USER_AVATARS } from './achievementBadges.ts';

export interface CustomAvatarConfig {
  bg: number; // 0..15
  frame: number; // 0..7
  skin: number; // 0..11
  hair: number; // 0..19
  hairColor: number; // 0..11
  eyes: number; // 0..11
  mouth: number; // 0..11
  outfit: number; // 0..11
  outfitColor: number; // 0..11
  accessory: number; // 0..15
}

export interface AvatarBgOption {
  id: string;
  label: LocalizedText;
  from: string;
  to: string;
  accent: string;
}

export interface AvatarColorOption {
  id: string;
  label: LocalizedText;
  hex: string;
  shade: string;
}

export interface AvatarNamedOption {
  id: string;
  label: LocalizedText;
}

export const AVATAR_BACKGROUNDS: AvatarBgOption[] = [
  { id: 'saffron', label: { en: 'Saffron Sunrise', hi: 'केसरिया सूर्योदय' }, from: '#FFEDD5', to: '#FDBA74', accent: '#C2410C' },
  { id: 'indigo', label: { en: 'Royal Indigo', hi: 'शाही नील' }, from: '#E0E7FF', to: '#818CF8', accent: '#312E81' },
  { id: 'peacock', label: { en: 'Peacock Teal', hi: 'मयूर हरित-नील' }, from: '#CCFBF1', to: '#2DD4BF', accent: '#115E59' },
  { id: 'lotus', label: { en: 'Sacred Lotus', hi: 'कमल गुलाबी' }, from: '#FCE7F3', to: '#F472B6', accent: '#9D174D' },
  { id: 'marigold', label: { en: 'Marigold Gold', hi: 'गेंदा स्वर्ण' }, from: '#FEF3C7', to: '#FBBF24', accent: '#B45309' },
  { id: 'emerald', label: { en: 'Emerald Grove', hi: 'पन्ना उपवन' }, from: '#D1FAE5', to: '#34D399', accent: '#065F46' },
  { id: 'navy', label: { en: 'Ashoka Navy', hi: 'अशोक नेवी' }, from: '#1E3A8A', to: '#0F172A', accent: '#FBBF24' },
  { id: 'holi', label: { en: 'Holi Violet', hi: 'होली बैंगनी' }, from: '#EDE9FE', to: '#A78BFA', accent: '#5B21B6' },
  { id: 'ganga', label: { en: 'Ganga Aqua', hi: 'गंगा नीर' }, from: '#E0F2FE', to: '#38BDF8', accent: '#0369A1' },
  { id: 'sandstone', label: { en: 'Jaipur Sandstone', hi: 'जयपुर बलुआ' }, from: '#FFE4E6', to: '#FB7185', accent: '#9F1239' },
  { id: 'terracotta', label: { en: 'Terracotta Dawn', hi: 'टेराकोटा भोर' }, from: '#FED7AA', to: '#EA580C', accent: '#7C2D12' },
  { id: 'ivory', label: { en: 'Temple Ivory', hi: 'मंदिर हाथीदांत' }, from: '#FFFBEB', to: '#FDE68A', accent: '#92400E' },
  { id: 'himalaya', label: { en: 'Himalayan Mist', hi: 'हिमालयी धुंध' }, from: '#F1F5F9', to: '#94A3B8', accent: '#1E293B' },
  { id: 'cosmic', label: { en: 'Cosmic Night', hi: 'नक्षत्र रात्रि' }, from: '#312E81', to: '#701A75', accent: '#FDE047' },
  { id: 'crimson', label: { en: 'Festive Vermilion', hi: 'सिंदूरी उत्सव' }, from: '#FEE2E2', to: '#F87171', accent: '#991B1B' },
  { id: 'mint', label: { en: 'Neem Breeze', hi: 'नीम बयार' }, from: '#ECFDF5', to: '#6EE7B7', accent: '#047857' },
];

export const AVATAR_FRAMES: AvatarNamedOption[] = [
  { id: 'clean', label: { en: 'Clean Border', hi: 'सरल बॉर्डर' } },
  { id: 'gold-ring', label: { en: 'Golden Halo', hi: 'स्वर्ण वलय' } },
  { id: 'rangoli', label: { en: 'Rangoli Dots', hi: 'रंगोली बिंदु' } },
  { id: 'mandala', label: { en: 'Mandala Arcs', hi: 'मंडला चक्र' } },
  { id: 'chakra', label: { en: 'Chakra Rays', hi: 'अशोक किरणें' } },
  { id: 'lotus-rim', label: { en: 'Lotus Petals', hi: 'कमल दल' } },
  { id: 'double', label: { en: 'Double Heritage', hi: 'दोहरी विरासत' } },
  { id: 'starlight', label: { en: 'Starlight Gem', hi: 'तारक रत्न' } },
];

export const AVATAR_SKINS: AvatarColorOption[] = [
  { id: 'porcelain', label: { en: 'Warm Porcelain', hi: 'उजला पोर्सिलेन' }, hex: '#FDE2D2', shade: '#F0BEA4' },
  { id: 'ivory', label: { en: 'Soft Ivory', hi: 'मृदु हाथीदांत' }, hex: '#F7D2B8', shade: '#E3AF8C' },
  { id: 'wheat', label: { en: 'Honey Wheat', hi: 'गेहुँआ सुनहरा' }, hex: '#EAB996', shade: '#D2956C' },
  { id: 'sand', label: { en: 'Golden Sand', hi: 'स्वर्ण रेत' }, hex: '#DFA477', shade: '#C18051' },
  { id: 'caramel', label: { en: 'Warm Caramel', hi: 'कारमेल ताम्र' }, hex: '#CC8B5E', shade: '#AB683B' },
  { id: 'bronze', label: { en: 'Surya Bronze', hi: 'सूर्य कांस्य' }, hex: '#B47145', shade: '#92542D' },
  { id: 'chestnut', label: { en: 'Deep Chestnut', hi: 'गहरा शाहबलूत' }, hex: '#965A38', shade: '#744023' },
  { id: 'espresso', label: { en: 'Rich Mahogany', hi: 'मोगनी आभा' }, hex: '#75442A', shade: '#542E1B' },
  { id: 'amber', label: { en: 'Sunlit Amber', hi: 'धूप अंबर' }, hex: '#F4C58D', shade: '#D8A262' },
  { id: 'peacock-spirit', label: { en: 'Peacock Spirit', hi: 'मयूर दिव्य' }, hex: '#99F6E4', shade: '#5EEAD4' },
  { id: 'krishna-blue', label: { en: 'Azure Spirit', hi: 'नील गगन' }, hex: '#93C5FD', shade: '#60A5FA' },
  { id: 'terracotta-art', label: { en: 'Terracotta Art', hi: 'मृत्तिका शिल्प' }, hex: '#FDBA74', shade: '#EA580C' },
];

export const AVATAR_HAIRS: AvatarNamedOption[] = [
  { id: 'short-classic', label: { en: 'Classic Crop', hi: 'क्लासिक छोटे बाल' } },
  { id: 'long-waves', label: { en: 'Flowing Waves', hi: 'लहराते लंबे बाल' } },
  { id: 'curly-crown', label: { en: 'Curly Crown', hi: 'घुंघराले बाल' } },
  { id: 'braid-bun', label: { en: 'Classical Bun', hi: 'शास्त्रीय जूड़ा' } },
  { id: 'royal-pagdi', label: { en: 'Royal Pagdi', hi: 'शाही पगड़ी' } },
  { id: 'festive-safa', label: { en: 'Jaipur Safa', hi: 'जयपुरी साफा' } },
  { id: 'dupatta-drape', label: { en: 'Graceful Drape', hi: 'दुपट्टा आवरण' } },
  { id: 'side-part', label: { en: 'Scholar Part', hi: 'सजीली मांग' } },
  { id: 'spiky-modern', label: { en: 'Modern Crest', hi: 'मॉडर्न स्पाइक' } },
  { id: 'twin-braids', label: { en: 'Twin Braids', hi: 'दो चोटियाँ' } },
  { id: 'sage-jata', label: { en: 'Sage Topknot', hi: 'ऋषि जटाजूट' } },
  { id: 'wavy-bob', label: { en: 'Wavy Bob', hi: 'वेवी बॉब' } },
  { id: 'gandhi-cap', label: { en: 'Heritage Cap', hi: 'खादी टोपी' } },
  { id: 'royal-mukut', label: { en: 'Golden Mukut', hi: 'स्वर्ण मुकुट' } },
  { id: 'peacock-plume', label: { en: 'Mayur Plume', hi: 'मयूरपंख मुकुट' } },
  { id: 'mountain-beanie', label: { en: 'Himalayan Cap', hi: 'पहाड़ी टोपी' } },
  { id: 'grad-cap', label: { en: 'Scholar Mortar', hi: 'स्नातक टोपी' } },
  { id: 'explorer-band', label: { en: 'Explorer Bandana', hi: 'अन्वेषक पट्टी' } },
  { id: 'lotus-tiara', label: { en: 'Lotus Tiara', hi: 'कमल मुकुट' } },
  { id: 'clean-bald', label: { en: 'Minimal Clean', hi: 'क्लीन मिनिमल' } },
];

export const AVATAR_HAIR_COLORS: AvatarColorOption[] = [
  { id: 'jet', label: { en: 'Obsidian Black', hi: 'गहरा काला' }, hex: '#1E293B', shade: '#0F172A' },
  { id: 'espresso', label: { en: 'Dark Espresso', hi: 'गहरा भूरा' }, hex: '#451A03', shade: '#290F02' },
  { id: 'chestnut', label: { en: 'Warm Chestnut', hi: 'बादामी भूरा' }, hex: '#78350F', shade: '#522408' },
  { id: 'saffron', label: { en: 'Festive Saffron', hi: 'उत्सव केसरिया' }, hex: '#EA580C', shade: '#C2410C' },
  { id: 'silver', label: { en: 'Wise Silver', hi: 'चांदी श्वेत' }, hex: '#CBD5E1', shade: '#94A3B8' },
  { id: 'royal-navy', label: { en: 'Royal Indigo', hi: 'शाही नील' }, hex: '#1D4ED8', shade: '#1E3A8A' },
  { id: 'emerald', label: { en: 'Peacock Emerald', hi: 'मयूर पन्ना' }, hex: '#059669', shade: '#065F46' },
  { id: 'crimson', label: { en: 'Sindoor Crimson', hi: 'सिंदूरी लाल' }, hex: '#DC2626', shade: '#991B1B' },
  { id: 'marigold', label: { en: 'Marigold Gold', hi: 'गेंदा पीला' }, hex: '#D97706', shade: '#B45309' },
  { id: 'violet', label: { en: 'Lotus Violet', hi: 'कमल बैंगनी' }, hex: '#7C3AED', shade: '#5B21B6' },
  { id: 'ivory-white', label: { en: 'Snow White', hi: 'हिम श्वेत' }, hex: '#F8FAFC', shade: '#CBD5E1' },
  { id: 'copper', label: { en: 'Auburn Copper', hi: 'ताम्र सुनहरा' }, hex: '#B45309', shade: '#78350F' },
];

export const AVATAR_EYES: AvatarNamedOption[] = [
  { id: 'warm', label: { en: 'Warm Friendly', hi: 'सौम्य मुस्कान' } },
  { id: 'wink', label: { en: 'Playful Wink', hi: 'चंचल आँख' } },
  { id: 'sparkle', label: { en: 'Starry Sparkle', hi: 'चमकते तारे' } },
  { id: 'calm', label: { en: 'Serene Focus', hi: 'शांत एकाग्र' } },
  { id: 'hero', label: { en: 'Determined Hero', hi: 'संकल्पित नायक' } },
  { id: 'joy', label: { en: 'Joyful Crescent', hi: 'प्रसन्न अर्धचंद्र' } },
  { id: 'lashes', label: { en: 'Graceful Lashes', hi: 'सुंदर पलकें' } },
  { id: 'curious', label: { en: 'Wide Curious', hi: 'जिज्ञासु नेत्र' } },
  { id: 'wise', label: { en: 'Wise Almond', hi: 'गंभीर प्रज्ञा' } },
  { id: 'cheery', label: { en: 'Cheerful Gleam', hi: 'हंसमुख चमक' } },
  { id: 'shades', label: { en: 'Cool Sunglasses', hi: 'कूल चश्मा' } },
  { id: 'visor', label: { en: 'Future Explorer', hi: 'फ्यूचर वाइज़र' } },
];

export const AVATAR_MOUTHS: AvatarNamedOption[] = [
  { id: 'smile', label: { en: 'Bright Smile', hi: 'उज्ज्वल मुस्कान' } },
  { id: 'grin', label: { en: 'Cheerful Grin', hi: 'खिलखिलाती हंसी' } },
  { id: 'calm', label: { en: 'Gentle Calm', hi: 'सौम्य भाव' } },
  { id: 'laugh', label: { en: 'Joyful Laugh', hi: 'प्रसन्न हास्य' } },
  { id: 'smirk', label: { en: 'Confident Smirk', hi: 'आत्मविश्वासी' } },
  { id: 'curious', label: { en: 'Curious Oh', hi: 'विस्मय भाव' } },
  { id: 'whisker', label: { en: 'Playful Cute', hi: 'प्यारी मुस्कान' } },
  { id: 'mustache', label: { en: 'Royal Mustache', hi: 'शाही मूंछें' } },
  { id: 'sage-beard', label: { en: 'Scholarly Beard', hi: 'विद्वान दाढ़ी' } },
  { id: 'blush', label: { en: 'Warm Rosy', hi: 'स्नेहिल मुस्कान' } },
  { id: 'focused', label: { en: 'Steady Focus', hi: 'स्थिर संकल्प' } },
  { id: 'singing', label: { en: 'Singing Joy', hi: 'संगीत आनंद' } },
];

export const AVATAR_OUTFITS: AvatarNamedOption[] = [
  { id: 'kurta', label: { en: 'Classic Kurta', hi: 'क्लासिक कुर्ता' } },
  { id: 'saree', label: { en: 'Silk Saree Pallu', hi: 'रेशमी साड़ी' } },
  { id: 'sherwani', label: { en: 'Royal Sherwani', hi: 'शाही शेरवानी' } },
  { id: 'hoodie', label: { en: 'Modern Hoodie', hi: 'मॉडर्न हुडी' } },
  { id: 'blazer', label: { en: 'Scholar Blazer', hi: 'विद्वान ब्लेज़र' } },
  { id: 'jacket', label: { en: 'Explorer Jacket', hi: 'अन्वेषक जैकेट' } },
  { id: 'dance-silk', label: { en: 'Classical Silk', hi: 'शास्त्रीय नृत्य वस्त्र' } },
  { id: 'jersey', label: { en: 'Quiz Champion', hi: 'चैंपियन जर्सी' } },
  { id: 'robe', label: { en: 'Academic Stole', hi: 'अकादमिक उत्तरीय' } },
  { id: 'bandhgala', label: { en: 'Nehru Bandhgala', hi: 'बंदगला कोट' } },
  { id: 'angavastram', label: { en: 'Festive Angavastram', hi: 'मंगल अंगवस्त्रम' } },
  { id: 'sweater', label: { en: 'Cozy Knit', hi: 'गर्म स्वेटर' } },
];

export const AVATAR_OUTFIT_COLORS: AvatarColorOption[] = [
  { id: 'saffron', label: { en: 'Saffron', hi: 'केसरिया' }, hex: '#EA580C', shade: '#9A3412' },
  { id: 'navy', label: { en: 'Ashoka Navy', hi: 'अशोक नीला' }, hex: '#1E3A8A', shade: '#0F172A' },
  { id: 'teal', label: { en: 'Peacock Teal', hi: 'मयूर टील' }, hex: '#0F766E', shade: '#134E4A' },
  { id: 'crimson', label: { en: 'Banarasi Crimson', hi: 'बनारसी लाल' }, hex: '#BE123C', shade: '#881337' },
  { id: 'marigold', label: { en: 'Marigold', hi: 'गेंदा' }, hex: '#D97706', shade: '#92400E' },
  { id: 'emerald', label: { en: 'Emerald', hi: 'पन्ना हरा' }, hex: '#047857', shade: '#064E3B' },
  { id: 'ivory', label: { en: 'Khadi Ivory', hi: 'खादी श्वेत' }, hex: '#F1F5F9', shade: '#CBD5E1' },
  { id: 'plum', label: { en: 'Royal Plum', hi: 'शाही जामुनी' }, hex: '#6D28D9', shade: '#4C1D95' },
  { id: 'cobalt', label: { en: 'Jaipur Blue', hi: 'जयपुरी नीला' }, hex: '#2563EB', shade: '#1E40AF' },
  { id: 'rose', label: { en: 'Lotus Pink', hi: 'कमल गुलाबी' }, hex: '#DB2777', shade: '#9D174D' },
  { id: 'charcoal', label: { en: 'Slate Charcoal', hi: 'गहरा स्लेट' }, hex: '#334155', shade: '#1E293B' },
  { id: 'coral', label: { en: 'Konark Coral', hi: 'कोणार्क प्रवाल' }, hex: '#F97316', shade: '#C2410C' },
];

export const AVATAR_ACCESSORIES: AvatarNamedOption[] = [
  { id: 'none', label: { en: 'None', hi: 'कोई नहीं' } },
  { id: 'tilak', label: { en: 'Sacred Tilak / Bindi', hi: 'तिलक / बिंदी' } },
  { id: 'specs', label: { en: 'Round Spectacles', hi: 'गोल चश्मा' } },
  { id: 'peacock-pin', label: { en: 'Mayur Feather Pin', hi: 'मयूरपंख पिन' } },
  { id: 'lotus', label: { en: 'Lotus Bloom', hi: 'कमल पुष्प' } },
  { id: 'diya', label: { en: 'Festive Diya', hi: 'मंगल दीप' } },
  { id: 'book', label: { en: 'Knowledge Scroll', hi: 'ज्ञान ग्रंथ' } },
  { id: 'trophy', label: { en: 'Champion Star', hi: 'विजेता तारा' } },
  { id: 'headset', label: { en: 'Quiz Headset', hi: 'क्विज़ हेडसेट' } },
  { id: 'garland', label: { en: 'Marigold Garland', hi: 'गेंदा माला' } },
  { id: 'earrings', label: { en: 'Jhumka / Studs', hi: 'झुमका / कुंडल' } },
  { id: 'flute', label: { en: 'Bansuri Note', hi: 'बांसुरी सुर' } },
  { id: 'sparkle', label: { en: 'Cosmic Sparkles', hi: 'दिव्य चमक' } },
  { id: 'gem', label: { en: 'Bindu Jewel', hi: 'रत्न बिंदी' } },
  { id: 'monocle', label: { en: 'Golden Monocle', hi: 'स्वर्ण मोनोकल' } },
  { id: 'tricolor', label: { en: 'Tiranga Pin', hi: 'तिरंगा बैज' } },
];

export const DEFAULT_CUSTOM_AVATAR: CustomAvatarConfig = {
  bg: 0,
  frame: 1,
  skin: 3,
  hair: 4,
  hairColor: 0,
  eyes: 0,
  mouth: 0,
  outfit: 0,
  outfitColor: 1,
  accessory: 1,
};

const AVATAR_TOKEN_PREFIX = 'av1:';

function clampTrait(val: number, maxExclusive: number): number {
  if (!Number.isFinite(val)) return 0;
  return Math.max(0, Math.min(maxExclusive - 1, Math.round(val)));
}

export function normalizeAvatarConfig(raw: Partial<CustomAvatarConfig>): CustomAvatarConfig {
  return {
    bg: clampTrait(raw.bg ?? DEFAULT_CUSTOM_AVATAR.bg, AVATAR_BACKGROUNDS.length),
    frame: clampTrait(raw.frame ?? DEFAULT_CUSTOM_AVATAR.frame, AVATAR_FRAMES.length),
    skin: clampTrait(raw.skin ?? DEFAULT_CUSTOM_AVATAR.skin, AVATAR_SKINS.length),
    hair: clampTrait(raw.hair ?? DEFAULT_CUSTOM_AVATAR.hair, AVATAR_HAIRS.length),
    hairColor: clampTrait(raw.hairColor ?? DEFAULT_CUSTOM_AVATAR.hairColor, AVATAR_HAIR_COLORS.length),
    eyes: clampTrait(raw.eyes ?? DEFAULT_CUSTOM_AVATAR.eyes, AVATAR_EYES.length),
    mouth: clampTrait(raw.mouth ?? DEFAULT_CUSTOM_AVATAR.mouth, AVATAR_MOUTHS.length),
    outfit: clampTrait(raw.outfit ?? DEFAULT_CUSTOM_AVATAR.outfit, AVATAR_OUTFITS.length),
    outfitColor: clampTrait(
      raw.outfitColor ?? DEFAULT_CUSTOM_AVATAR.outfitColor,
      AVATAR_OUTFIT_COLORS.length,
    ),
    accessory: clampTrait(
      raw.accessory ?? DEFAULT_CUSTOM_AVATAR.accessory,
      AVATAR_ACCESSORIES.length,
    ),
  };
}

/**
 * Encodes all 10 traits into a compact 14-character ASCII token (`av1:xxxxxxxxxx`).
 * Guaranteed <= 16 chars so it passes Firestore leaderboard schema validation untouched.
 */
export function encodeAvatarCode(config: Partial<CustomAvatarConfig>): string {
  const c = normalizeAvatarConfig(config);
  const digits = [
    c.bg,
    c.frame,
    c.skin,
    c.hair,
    c.hairColor,
    c.eyes,
    c.mouth,
    c.outfit,
    c.outfitColor,
    c.accessory,
  ]
    .map((n) => n.toString(36))
    .join('');
  return `${AVATAR_TOKEN_PREFIX}${digits}`;
}

export function isCustomAvatarCode(value: string | null | undefined): boolean {
  if (typeof value !== 'string') return false;
  return /^av1:[0-9a-z]{10}$/.test(value.trim());
}

export function decodeAvatarCode(value: string | null | undefined): CustomAvatarConfig | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!/^av1:[0-9a-z]{10}$/.test(trimmed)) return null;
  const body = trimmed.slice(4);
  const parsed = body.split('').map((ch) => Number.parseInt(ch, 36));
  if (parsed.some((n) => Number.isNaN(n))) return null;
  return normalizeAvatarConfig({
    bg: parsed[0],
    frame: parsed[1],
    skin: parsed[2],
    hair: parsed[3],
    hairColor: parsed[4],
    eyes: parsed[5],
    mouth: parsed[6],
    outfit: parsed[7],
    outfitColor: parsed[8],
    accessory: parsed[9],
  });
}

export function randomizeAvatarConfig(seed?: number): CustomAvatarConfig {
  const rng =
    typeof seed === 'number'
      ? (() => {
          let state = (seed ^ 0x9e3779b9) >>> 0;
          return () => {
            state = (Math.imul(state ^ (state >>> 15), 0x85ebca6b) + 0xc2b2ae35) >>> 0;
            return (state % 100000) / 100000;
          };
        })()
      : () => Math.random();

  return normalizeAvatarConfig({
    bg: Math.floor(rng() * AVATAR_BACKGROUNDS.length),
    frame: Math.floor(rng() * AVATAR_FRAMES.length),
    skin: Math.floor(rng() * AVATAR_SKINS.length),
    hair: Math.floor(rng() * AVATAR_HAIRS.length),
    hairColor: Math.floor(rng() * AVATAR_HAIR_COLORS.length),
    eyes: Math.floor(rng() * AVATAR_EYES.length),
    mouth: Math.floor(rng() * AVATAR_MOUTHS.length),
    outfit: Math.floor(rng() * AVATAR_OUTFITS.length),
    outfitColor: Math.floor(rng() * AVATAR_OUTFIT_COLORS.length),
    accessory: Math.floor(rng() * AVATAR_ACCESSORIES.length),
  });
}

// ---------------------------------------------------------------------------
// 2,400+ Curated Unique Preset Avatar Catalog (10 Themes x 240 Avatars)
// ---------------------------------------------------------------------------

export interface AvatarCollectionTheme {
  id: string;
  label: LocalizedText;
  titlePrefixesEn: string[];
  titlePrefixesHi: string[];
  bgPool: number[];
  framePool: number[];
  skinPool: number[];
  hairPool: number[];
  hairColorPool: number[];
  eyesPool: number[];
  mouthPool: number[];
  outfitPool: number[];
  outfitColorPool: number[];
  accessoryPool: number[];
}

export const AVATAR_COLLECTIONS: AvatarCollectionTheme[] = [
  {
    id: 'royal-heritage',
    label: { en: 'Royal Heritage', hi: 'शाही विरासत' },
    titlePrefixesEn: ['Maharaja', 'Rajkumari', 'Amber Guardian', 'Vijayanagar', 'Suryavanshi', 'Deccan Crown'],
    titlePrefixesHi: ['महाराजा', 'राजकुमारी', 'आमेर रक्षक', 'विजयनगर', 'सूर्यवंशी', 'दक्कन मुकुट'],
    bgPool: [0, 4, 6, 9, 10, 11],
    framePool: [1, 3, 4, 6, 7],
    skinPool: [1, 2, 3, 4, 5, 6, 8],
    hairPool: [4, 5, 13, 14, 18, 3],
    hairColorPool: [0, 1, 2, 3, 8, 11],
    eyesPool: [0, 3, 4, 6, 8, 9],
    mouthPool: [0, 1, 2, 7, 9, 10],
    outfitPool: [2, 9, 1, 10, 0],
    outfitColorPool: [0, 1, 3, 4, 7, 11],
    accessoryPool: [1, 3, 4, 10, 13, 14],
  },
  {
    id: 'scholars-sages',
    label: { en: 'Scholars & Sages', hi: 'विद्वान व ऋषि' },
    titlePrefixesEn: ['Nalanda Scholar', 'Takshashila', 'Aryabhata Mind', 'Vedic Sage', 'Quiz Pandit', 'Upanishad'],
    titlePrefixesHi: ['नालंदा विद्वान', 'तक्षशिला', 'आर्यभट्ट प्रज्ञा', 'वैदिक ऋषि', 'क्विज़ पंडित', 'उपनिषद'],
    bgPool: [1, 6, 11, 12, 13, 15],
    framePool: [0, 1, 3, 4, 6],
    skinPool: [0, 1, 2, 3, 4, 5, 6, 7],
    hairPool: [7, 10, 12, 16, 0, 19],
    hairColorPool: [0, 1, 4, 10, 2],
    eyesPool: [2, 3, 4, 8, 9],
    mouthPool: [0, 2, 8, 10, 4],
    outfitPool: [4, 8, 0, 10, 11],
    outfitColorPool: [1, 6, 10, 0, 2, 7],
    accessoryPool: [2, 6, 14, 1, 12, 0],
  },
  {
    id: 'festive-culture',
    label: { en: 'Festive Dancers', hi: 'उत्सव व नृत्य' },
    titlePrefixesEn: ['Diwali Glow', 'Holi Rang', 'Kathak Grace', 'Bharatanatyam', 'Garba Star', 'Navratri'],
    titlePrefixesHi: ['दीपावली ज्योति', 'होली रंग', 'कथक लय', 'भरतनाट्यम', 'गरबा नर्तक', 'नवरात्रि'],
    bgPool: [0, 3, 4, 7, 10, 14],
    framePool: [2, 3, 5, 6, 7],
    skinPool: [1, 2, 3, 4, 5, 6, 8],
    hairPool: [1, 3, 6, 9, 11, 18],
    hairColorPool: [0, 1, 2, 3, 7, 9],
    eyesPool: [0, 1, 2, 5, 6, 9],
    mouthPool: [0, 1, 3, 9, 11],
    outfitPool: [1, 6, 10, 0, 2],
    outfitColorPool: [0, 3, 4, 9, 7, 11],
    accessoryPool: [1, 4, 5, 9, 10, 13],
  },
  {
    id: 'modern-explorers',
    label: { en: 'Space & Explorers', hi: 'अंतरिक्ष व अन्वेषक' },
    titlePrefixesEn: ['ISRO Voyager', 'Chandrayaan', 'Metro Rider', 'Cyber Genius', 'Star Navigator', 'Vikram'],
    titlePrefixesHi: ['इसरो यात्री', 'चंद्रयान', 'मेट्रो पथिक', 'साइबर मेधा', 'नक्षत्र नाविक', 'विक्रम'],
    bgPool: [1, 6, 8, 12, 13],
    framePool: [0, 4, 6, 7],
    skinPool: [0, 1, 2, 3, 4, 5, 6, 7, 10],
    hairPool: [0, 2, 7, 8, 11, 17, 19],
    hairColorPool: [0, 1, 5, 6, 9, 10],
    eyesPool: [2, 4, 7, 10, 11],
    mouthPool: [0, 1, 4, 5, 10],
    outfitPool: [3, 5, 7, 4, 11],
    outfitColorPool: [1, 2, 8, 10, 11, 6],
    accessoryPool: [8, 12, 7, 15, 0, 2],
  },
  {
    id: 'nature-spirits',
    label: { en: 'Nature & Wildlife', hi: 'प्रकृति व वन्यजीव' },
    titlePrefixesEn: ['Mayur Guardian', 'Sundarbans', 'Kaziranga', 'Nilgiri Mist', 'Ganga Spirit', 'Vana'],
    titlePrefixesHi: ['मयूर रक्षक', 'सुंदरबन', 'काजीरंगा', 'नीलगिरी', 'गंगा आत्मा', 'वन देवता'],
    bgPool: [2, 5, 8, 15, 11],
    framePool: [2, 3, 5, 7],
    skinPool: [2, 3, 4, 5, 9, 10, 11],
    hairPool: [1, 2, 10, 14, 18, 17],
    hairColorPool: [0, 2, 6, 5, 4, 8],
    eyesPool: [0, 2, 3, 7, 8, 9],
    mouthPool: [0, 2, 6, 9, 11],
    outfitPool: [0, 5, 6, 10, 11],
    outfitColorPool: [2, 5, 4, 8, 6],
    accessoryPool: [3, 4, 11, 9, 12],
  },
  {
    id: 'artisans-chefs',
    label: { en: 'Culinary & Artisans', hi: 'पाक व शिल्प' },
    titlePrefixesEn: ['Spice Maestro', 'Banarasi Weaver', 'Kumbhar Potter', 'Madhubani', 'Chai Connoisseur', 'Masala Chef'],
    titlePrefixesHi: ['मसाला उस्ताद', 'बनारसी बुनकर', 'कुम्हार शिल्पी', 'मधुबनी', 'चाय प्रेमी', 'व्यंजन गुरु'],
    bgPool: [0, 4, 9, 10, 11, 14],
    framePool: [0, 1, 2, 6],
    skinPool: [1, 2, 3, 4, 5, 6, 8, 11],
    hairPool: [0, 3, 5, 6, 9, 12, 15],
    hairColorPool: [0, 1, 2, 3, 11],
    eyesPool: [0, 1, 5, 6, 9],
    mouthPool: [0, 1, 3, 7, 9, 11],
    outfitPool: [0, 1, 3, 9, 11],
    outfitColorPool: [0, 3, 4, 6, 9, 11],
    accessoryPool: [5, 9, 10, 11, 1, 0],
  },
  {
    id: 'quiz-champions',
    label: { en: 'Quiz Champions', hi: 'क्विज़ चैंपियन' },
    titlePrefixesEn: ['Trivia Titan', 'Streak Legend', '100% Ace', 'Buzzer King', 'Bharat Trophy', 'Top Ranker'],
    titlePrefixesHi: ['ट्रिविया टाइटन', 'स्ट्रीक दिग्गज', 'शत-प्रतिशत', 'बज़र सम्राट', 'भारत ट्रॉफी', 'शीर्ष रैंकर'],
    bgPool: [0, 1, 4, 6, 13, 14],
    framePool: [1, 4, 6, 7],
    skinPool: [0, 1, 2, 3, 4, 5, 6, 7],
    hairPool: [0, 4, 7, 8, 13, 16, 17],
    hairColorPool: [0, 1, 3, 5, 8, 11],
    eyesPool: [1, 2, 4, 5, 10, 11],
    mouthPool: [1, 3, 4, 7, 10],
    outfitPool: [7, 4, 2, 5, 3],
    outfitColorPool: [0, 1, 3, 4, 8],
    accessoryPool: [7, 8, 12, 15, 2, 14],
  },
  {
    id: 'himalayan-travelers',
    label: { en: 'Mountain Travelers', hi: 'हिमालय यात्री' },
    titlePrefixesEn: ['Ladakh Nomad', 'Shimla Hiker', 'Sikkim Peak', 'Kedarnath', 'Spiti Pathfinder', 'Snow Trekker'],
    titlePrefixesHi: ['लद्दाख यात्री', 'शिमला पथिक', 'सिक्किम शिखर', 'केदारनाथ', 'स्पीति अन्वेषक', 'हिम आरोही'],
    bgPool: [8, 12, 13, 1, 15],
    framePool: [0, 4, 6, 7],
    skinPool: [0, 1, 2, 3, 4, 5, 8],
    hairPool: [15, 17, 0, 2, 10, 11],
    hairColorPool: [0, 1, 2, 4, 10, 11],
    eyesPool: [0, 3, 4, 7, 10],
    mouthPool: [0, 2, 4, 8, 10],
    outfitPool: [5, 11, 3, 4],
    outfitColorPool: [1, 2, 5, 6, 10, 8],
    accessoryPool: [8, 12, 6, 14, 0],
  },
  {
    id: 'coastal-icons',
    label: { en: 'Coastal & Southern', hi: 'तटीय व दक्षिण' },
    titlePrefixesEn: ['Konkan Breeze', 'Malabar Tide', 'Chola Bronze', 'Kanyakumari', 'Goa Sun', 'Cauvery'],
    titlePrefixesHi: ['कोंकण पवन', 'मालाबार तरंग', 'चोल कांस्य', 'कन्याकुमारी', 'गोवा सूर्य', 'कावेरी'],
    bgPool: [2, 8, 15, 0, 4, 11],
    framePool: [2, 3, 5, 6],
    skinPool: [3, 4, 5, 6, 7, 8],
    hairPool: [1, 2, 3, 7, 9, 13, 19],
    hairColorPool: [0, 1, 2, 4, 6],
    eyesPool: [0, 1, 3, 6, 8, 9],
    mouthPool: [0, 1, 2, 7, 9, 11],
    outfitPool: [1, 0, 6, 10, 7],
    outfitColorPool: [4, 5, 6, 2, 0, 8],
    accessoryPool: [1, 4, 9, 10, 11, 5],
  },
  {
    id: 'pop-rangoli',
    label: { en: 'Pop & Rangoli', hi: 'रंगोत्सव पॉप' },
    titlePrefixesEn: ['Neon Lotus', 'Rangoli Remix', 'Bollywood Vibe', 'Indigo Pop', 'Desi Pixel', 'Gulaal'],
    titlePrefixesHi: ['रंग कमल', 'रंगोली रीमिक्स', 'बॉलीवुड वाइब', 'नील पॉप', 'देसी कला', 'गुलाल'],
    bgPool: [3, 7, 9, 13, 14, 2],
    framePool: [2, 5, 7, 3, 4],
    skinPool: [0, 2, 3, 5, 6, 9, 10, 11],
    hairPool: [2, 8, 9, 11, 14, 17, 18],
    hairColorPool: [3, 5, 6, 7, 8, 9, 10],
    eyesPool: [1, 2, 5, 7, 10, 11],
    mouthPool: [1, 3, 4, 6, 9, 11],
    outfitPool: [3, 6, 7, 5, 11],
    outfitColorPool: [0, 3, 7, 8, 9, 11],
    accessoryPool: [3, 8, 12, 13, 15, 7],
  },
];

export const AVATARS_PER_COLLECTION = 240;
export const PRESET_AVATAR_COUNT = AVATAR_COLLECTIONS.length * AVATARS_PER_COLLECTION; // 2,400

export interface PresetAvatarItem {
  index: number; // 1..2400
  code: string; // av1:xxxxxxxxxx
  collectionId: string;
  collectionLabel: LocalizedText;
  name: LocalizedText;
  searchText: string;
}

let cachedCatalog: PresetAvatarItem[] | null = null;

function hashInt(seed: number): number {
  let x = (seed + 0x9e3779b9) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x85ebca6b) >>> 0;
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0;
  return (x ^ (x >>> 16)) >>> 0;
}

/**
 * Deterministically builds 2,400 unique preset avatars (10 curated themes x 240 each)
 * with guaranteed zero duplicate encoded tokens.
 */
export function getPresetAvatarCatalog(): PresetAvatarItem[] {
  if (cachedCatalog) return cachedCatalog;

  const catalog: PresetAvatarItem[] = [];
  const usedCodes = new Set<string>();
  let globalIndex = 1;

  for (let tIdx = 0; tIdx < AVATAR_COLLECTIONS.length; tIdx += 1) {
    const theme = AVATAR_COLLECTIONS[tIdx];
    for (let localIdx = 0; localIdx < AVATARS_PER_COLLECTION; localIdx += 1) {
      let attempt = 0;
      let code = '';
      let config: CustomAvatarConfig = DEFAULT_CUSTOM_AVATAR;

      while (attempt < 50) {
        const seed = hashInt(globalIndex * 7919 + tIdx * 104729 + attempt * 3571);
        const pick = (pool: number[], shift: number): number =>
          pool[(hashInt(seed + shift * 997) + localIdx + attempt) % pool.length];

        config = normalizeAvatarConfig({
          bg: pick(theme.bgPool, 1),
          frame: pick(theme.framePool, 2),
          skin: pick(theme.skinPool, 3),
          hair: pick(theme.hairPool, 4),
          hairColor: pick(theme.hairColorPool, 5),
          eyes: pick(theme.eyesPool, 6),
          mouth: pick(theme.mouthPool, 7),
          outfit: pick(theme.outfitPool, 8),
          outfitColor: pick(theme.outfitColorPool, 9),
          accessory: pick(theme.accessoryPool, 10),
        });
        code = encodeAvatarCode(config);
        if (!usedCodes.has(code)) {
          usedCodes.add(code);
          break;
        }
        attempt += 1;
      }

      // Deterministic fallback sweep across full parameter space if collision ever persisted
      if (!code || usedCodes.size < globalIndex) {
        let fallbackSeed = globalIndex * 2654435761;
        while (true) {
          config = randomizeAvatarConfig(fallbackSeed);
          code = encodeAvatarCode(config);
          if (!usedCodes.has(code)) {
            usedCodes.add(code);
            break;
          }
          fallbackSeed += 1;
        }
      }

      const prefixIdx = localIdx % theme.titlePrefixesEn.length;
      const paddedNum = String(globalIndex).padStart(4, '0');
      const enName = `${theme.titlePrefixesEn[prefixIdx]} #${paddedNum}`;
      const hiName = `${theme.titlePrefixesHi[prefixIdx]} #${paddedNum}`;

      const hairLabel = AVATAR_HAIRS[config.hair]?.label;
      const outfitLabel = AVATAR_OUTFITS[config.outfit]?.label;
      const accLabel = AVATAR_ACCESSORIES[config.accessory]?.label;
      const bgLabel = AVATAR_BACKGROUNDS[config.bg]?.label;

      const searchText = [
        enName,
        hiName,
        code,
        theme.id,
        theme.label.en,
        theme.label.hi,
        hairLabel?.en,
        hairLabel?.hi,
        outfitLabel?.en,
        outfitLabel?.hi,
        accLabel?.en,
        accLabel?.hi,
        bgLabel?.en,
        bgLabel?.hi,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      catalog.push({
        index: globalIndex,
        code,
        collectionId: theme.id,
        collectionLabel: theme.label,
        name: { en: enName, hi: hiName },
        searchText,
      });

      globalIndex += 1;
    }
  }

  cachedCatalog = catalog;
  return catalog;
}

export function searchPresetAvatars(options: {
  collectionId?: string;
  query?: string;
}): PresetAvatarItem[] {
  const catalog = getPresetAvatarCatalog();
  const q = (options.query ?? '').trim().toLowerCase();
  const col = options.collectionId && options.collectionId !== 'all' ? options.collectionId : null;

  if (!col && !q) return catalog;
  return catalog.filter((item) => {
    if (col && item.collectionId !== col) return false;
    if (q && !item.searchText.includes(q)) return false;
    return true;
  });
}

export function describeAvatarValue(value: string, lang: Lang): string {
  const preset = getPresetAvatarCatalog().find((p) => p.code === value);
  if (preset) return preset.name[lang];

  const custom = decodeAvatarCode(value);
  if (custom) {
    const hair = AVATAR_HAIRS[custom.hair]?.label[lang] ?? '';
    const outfit = AVATAR_OUTFITS[custom.outfit]?.label[lang] ?? '';
    return lang === 'hi' ? `कस्टम अवतार (${hair}, ${outfit})` : `Custom Avatar (${hair}, ${outfit})`;
  }

  const legacy = USER_AVATARS.find((a) => a.id === value || a.emoji === value);
  if (legacy) return legacy.label[lang];

  return lang === 'hi' ? 'खिलाड़ी अवतार' : 'Player Avatar';
}

/** Resolves either legacy avatarId ('peacock') or av1:... code to displayable avatarEmoji/token. */
export function resolveStoredAvatarValue(avatarIdOrEmoji: string | undefined): string {
  if (!avatarIdOrEmoji) return '🦚';
  if (isCustomAvatarCode(avatarIdOrEmoji)) return avatarIdOrEmoji.trim();
  const legacy = USER_AVATARS.find(
    (a) => a.id === avatarIdOrEmoji || a.emoji === avatarIdOrEmoji,
  );
  if (legacy) return legacy.emoji;
  return avatarIdOrEmoji;
}

// ---------------------------------------------------------------------------
// Crisp Standalone Vector SVG Renderer (for UI, Export PNG/SVG & Sharing)
// ---------------------------------------------------------------------------

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function renderFrameLayer(frameIdx: number, accent: string): string {
  switch (frameIdx) {
    case 1:
      return `<circle cx="128" cy="128" r="118" fill="none" stroke="#FBBF24" stroke-width="5" opacity="0.9"/>`;
    case 2: {
      const dots: string[] = [];
      for (let i = 0; i < 16; i += 1) {
        const angle = (i * Math.PI * 2) / 16;
        const x = (128 + Math.cos(angle) * 116).toFixed(1);
        const y = (128 + Math.sin(angle) * 116).toFixed(1);
        const fill = i % 2 === 0 ? '#FFFFFF' : '#FBBF24';
        dots.push(`<circle cx="${x}" cy="${y}" r="4.2" fill="${fill}" opacity="0.88"/>`);
      }
      return dots.join('');
    }
    case 3:
      return `
        <circle cx="128" cy="128" r="118" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="10 6" opacity="0.55"/>
        <circle cx="128" cy="128" r="106" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="4 8" opacity="0.35"/>`;
    case 4: {
      const rays: string[] = [];
      for (let i = 0; i < 12; i += 1) {
        const angle = (i * Math.PI * 2) / 12;
        const x1 = (128 + Math.cos(angle) * 96).toFixed(1);
        const y1 = (128 + Math.sin(angle) * 96).toFixed(1);
        const x2 = (128 + Math.cos(angle) * 120).toFixed(1);
        const y2 = (128 + Math.sin(angle) * 120).toFixed(1);
        rays.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.45"/>`);
      }
      return rays.join('');
    }
    case 5: {
      const petals: string[] = [];
      for (let i = 0; i < 12; i += 1) {
        const deg = i * 30;
        petals.push(`<ellipse cx="128" cy="14" rx="8" ry="12" fill="#FFFFFF" opacity="0.32" transform="rotate(${deg} 128 128)"/>`);
      }
      return petals.join('');
    }
    case 6:
      return `
        <circle cx="128" cy="128" r="120" fill="none" stroke="${accent}" stroke-width="4" opacity="0.7"/>
        <circle cx="128" cy="128" r="112" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.8"/>`;
    case 7:
      return `
        <polygon points="128,8 133,20 145,20 135,28 139,40 128,33 117,40 121,28 111,20 123,20" fill="#FDE047" opacity="0.88"/>
        <circle cx="34" cy="48" r="3" fill="#FFFFFF" opacity="0.8"/>
        <circle cx="222" cy="52" r="3.5" fill="#FFFFFF" opacity="0.8"/>
        <circle cx="28" cy="190" r="2.5" fill="#FDE047" opacity="0.8"/>
        <circle cx="228" cy="186" r="3" fill="#FDE047" opacity="0.8"/>`;
    case 0:
    default:
      return `<circle cx="128" cy="128" r="122" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.35"/>`;
  }
}

function renderHairBack(hairIdx: number, color: AvatarColorOption): string {
  switch (hairIdx) {
    case 1: // Flowing Waves
      return `<path d="M64 114 C56 155, 62 204, 78 214 L178 214 C194 204, 200 155, 192 114 Z" fill="${color.shade}"/>`;
    case 2: // Curly Crown
      return `
        <circle cx="72" cy="96" r="24" fill="${color.hex}"/>
        <circle cx="184" cy="96" r="24" fill="${color.hex}"/>
        <circle cx="88" cy="68" r="26" fill="${color.hex}"/>
        <circle cx="168" cy="68" r="26" fill="${color.hex}"/>
        <circle cx="128" cy="56" r="28" fill="${color.hex}"/>`;
    case 3: // Classical Bun
      return `<circle cx="128" cy="46" r="22" fill="${color.shade}"/><circle cx="128" cy="46" r="16" fill="${color.hex}"/>`;
    case 6: // Dupatta / Hijab Drape
      return `<path d="M60 116 C56 172, 62 232, 74 256 L182 256 C194 232, 200 172, 196 116 C192 68, 166 48, 128 48 C90 48, 64 68, 60 116 Z" fill="${color.shade}"/>`;
    case 9: // Twin Braids
      return `
        <circle cx="72" cy="148" r="12" fill="${color.shade}"/><circle cx="70" cy="170" r="11" fill="${color.hex}"/><circle cx="72" cy="190" r="9" fill="${color.shade}"/>
        <circle cx="184" cy="148" r="12" fill="${color.shade}"/><circle cx="186" cy="170" r="11" fill="${color.hex}"/><circle cx="184" cy="190" r="9" fill="${color.shade}"/>`;
    case 10: // Sage Topknot
      return `<ellipse cx="128" cy="44" rx="18" ry="20" fill="${color.hex}"/>`;
    case 11: // Wavy Bob
      return `<path d="M66 114 C60 156, 68 182, 84 188 L172 188 C188 182, 196 156, 190 114 Z" fill="${color.shade}"/>`;
    default:
      return '';
  }
}

function renderHairFront(hairIdx: number, color: AvatarColorOption): string {
  switch (hairIdx) {
    case 0: // Classic Crop
      return `<path d="M74 114 C74 72, 100 54, 128 54 C156 54, 182 72, 182 114 C172 90, 152 84, 128 86 C104 84, 84 90, 74 114 Z" fill="${color.hex}"/>`;
    case 1: // Flowing Waves front
      return `<path d="M72 116 C74 68, 102 52, 128 52 C154 52, 182 68, 184 116 C170 88, 146 78, 128 88 C110 78, 86 88, 72 116 Z" fill="${color.hex}"/>`;
    case 2: // Curly Crown front fringe
      return `<path d="M76 106 C86 78, 112 72, 128 82 C144 72, 170 78, 180 106 C174 66, 152 54, 128 54 C104 54, 82 66, 76 106 Z" fill="${color.shade}"/>`;
    case 3: // Classical Bun front + Gajra flowers
      return `
        <path d="M74 114 C76 70, 102 54, 128 54 C154 54, 180 70, 182 114 C166 86, 142 82, 128 84 C114 82, 90 86, 74 114 Z" fill="${color.hex}"/>
        <circle cx="112" cy="54" r="5" fill="#FEF3C7"/><circle cx="128" cy="50" r="5.5" fill="#FFFFFF"/><circle cx="144" cy="54" r="5" fill="#FEF3C7"/>`;
    case 4: // Royal Pagdi (Turban)
      return `
        <path d="M68 106 C64 68, 94 40, 128 40 C162 40, 192 68, 188 106 C168 92, 148 88, 128 88 C108 88, 88 92, 68 106 Z" fill="${color.hex}"/>
        <path d="M74 90 Q128 62 184 96" fill="none" stroke="${color.shade}" stroke-width="7" stroke-linecap="round"/>
        <path d="M80 72 Q128 96 176 72" fill="none" stroke="#FBBF24" stroke-width="4" stroke-linecap="round"/>
        <circle cx="128" cy="64" r="7" fill="#FDE047" stroke="#B45309" stroke-width="2"/>`;
    case 5: // Festive Safa with feather kalgi
      return `
        <path d="M128 24 C136 32, 142 46, 134 56 L122 56 C116 44, 120 32, 128 24 Z" fill="#FBBF24"/>
        <path d="M68 106 C66 64, 96 42, 128 42 C160 42, 190 64, 188 106 C168 90, 146 86, 128 86 C110 86, 88 90, 68 106 Z" fill="${color.hex}"/>
        <path d="M74 84 L182 84" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="10 6" opacity="0.85"/>
        <circle cx="128" cy="58" r="6" fill="#EF4444" stroke="#FDE047" stroke-width="2.5"/>`;
    case 6: // Dupatta Drape front
      return `<path d="M68 118 C68 68, 96 52, 128 52 C160 52, 188 68, 188 118 C178 86, 154 74, 128 74 C102 74, 78 86, 68 118 Z" fill="${color.hex}"/>`;
    case 7: // Scholar Side Part
      return `<path d="M74 114 C72 70, 100 52, 130 52 C160 52, 184 72, 182 114 C168 88, 138 78, 104 86 C88 90, 78 102, 74 114 Z" fill="${color.hex}"/>`;
    case 8: // Modern Crest Spikes
      return `<path d="M74 110 L82 68 L104 76 L124 46 L146 74 L172 62 L182 110 C166 88, 148 84, 128 84 C108 84, 90 88, 74 110 Z" fill="${color.hex}"/>`;
    case 9: // Twin Braids front
      return `<path d="M74 114 C74 70, 100 54, 128 54 C156 54, 182 70, 182 114 C168 86, 146 76, 128 88 C110 76, 88 86, 74 114 Z" fill="${color.hex}"/>`;
    case 10: // Sage Topknot front
      return `
        <path d="M76 112 C76 74, 100 58, 128 58 C156 58, 180 74, 180 112 C164 88, 146 84, 128 84 C110 84, 92 88, 76 112 Z" fill="${color.hex}"/>
        <rect x="112" y="54" width="32" height="7" rx="3.5" fill="#F59E0B"/>`;
    case 11: // Wavy Bob front
      return `<path d="M72 114 C74 68, 102 52, 128 52 C154 52, 182 68, 184 114 C168 86, 144 82, 128 86 C112 82, 88 86, 72 114 Z" fill="${color.hex}"/>`;
    case 12: // Heritage Khadi Cap
      return `
        <path d="M76 92 C82 56, 104 46, 128 46 C152 46, 174 56, 180 92 Z" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
        <path d="M76 92 Q128 76 180 92" fill="none" stroke="#94A3B8" stroke-width="3"/>`;
    case 13: // Golden Mukut (Crown)
      return `
        <path d="M76 106 C78 74, 102 60, 128 60 C154 60, 178 74, 180 106 C164 88, 146 84, 128 84 C110 84, 92 88, 76 106 Z" fill="${color.hex}"/>
        <path d="M84 74 L92 42 L112 60 L128 32 L144 60 L164 42 L172 74 Z" fill="#FBBF24" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="128" cy="56" r="5" fill="#EF4444"/>`;
    case 14: // Mayur Plume Crown
      return `
        <path d="M76 108 C78 74, 102 58, 128 58 C154 58, 178 74, 180 108 C164 88, 146 84, 128 84 C110 84, 92 88, 76 108 Z" fill="${color.hex}"/>
        <ellipse cx="144" cy="40" rx="14" ry="20" fill="#10B981" transform="rotate(18 144 40)"/>
        <ellipse cx="144" cy="39" rx="8" ry="11" fill="#1D4ED8" transform="rotate(18 144 39)"/>
        <circle cx="144" cy="39" r="4" fill="#FDE047"/>`;
    case 15: // Himalayan Beanie
      return `
        <path d="M74 96 C74 56, 98 40, 128 40 C158 40, 182 56, 182 96 Z" fill="${color.hex}"/>
        <circle cx="128" cy="34" r="10" fill="#FFFFFF"/>
        <rect x="70" y="84" width="116" height="18" rx="9" fill="${color.shade}"/>`;
    case 16: // Scholar Mortarboard
      return `
        <path d="M76 108 C78 74, 102 58, 128 58 C154 58, 178 74, 180 108 C164 88, 146 84, 128 84 C110 84, 92 88, 76 108 Z" fill="${color.hex}"/>
        <polygon points="128,28 190,52 128,74 66,52" fill="#1E293B" stroke="#FBBF24" stroke-width="2"/>
        <line x1="178" y1="56" x2="178" y2="86" stroke="#FBBF24" stroke-width="3"/>
        <circle cx="178" cy="88" r="4" fill="#FBBF24"/>`;
    case 17: // Explorer Bandana
      return `
        <path d="M74 112 C74 70, 100 54, 128 54 C156 54, 182 70, 182 112 C164 86, 146 84, 128 84 C110 84, 92 86, 74 112 Z" fill="${color.hex}"/>
        <path d="M74 86 Q128 74 182 86 L180 98 Q128 86 76 98 Z" fill="#F97316"/>`;
    case 18: // Lotus Tiara
      return `
        <path d="M74 112 C76 70, 102 54, 128 54 C154 54, 180 70, 182 112 C164 86, 146 82, 128 82 C110 82, 92 86, 74 112 Z" fill="${color.hex}"/>
        <path d="M128 36 C136 48, 138 60, 128 66 C118 60, 120 48, 128 36 Z" fill="#F472B6"/>
        <path d="M110 44 C120 52, 124 62, 118 68 C108 64, 104 54, 110 44 Z" fill="#FBCFE8"/>
        <path d="M146 44 C136 52, 132 62, 138 68 C148 64, 152 54, 146 44 Z" fill="#FBCFE8"/>`;
    case 19: // Clean Minimal
    default:
      return `<path d="M108 72 Q128 64 148 72" fill="none" stroke="${color.shade}" stroke-width="2" opacity="0.25" stroke-linecap="round"/>`;
  }
}

function renderEyes(eyesIdx: number): string {
  switch (eyesIdx) {
    case 1: // Wink
      return `
        <circle cx="104" cy="126" r="6.5" fill="#0F172A"/>
        <circle cx="106" cy="123.5" r="2.2" fill="#FFFFFF"/>
        <path d="M143 127 Q152 118 161 127" fill="none" stroke="#0F172A" stroke-width="3.6" stroke-linecap="round"/>`;
    case 2: // Starry Sparkle
      return `
        <circle cx="104" cy="126" r="7.5" fill="#0F172A"/>
        <circle cx="106.5" cy="123" r="2.8" fill="#FDE047"/>
        <circle cx="101.5" cy="128" r="1.4" fill="#FFFFFF"/>
        <circle cx="152" cy="126" r="7.5" fill="#0F172A"/>
        <circle cx="154.5" cy="123" r="2.8" fill="#FDE047"/>
        <circle cx="149.5" cy="128" r="1.4" fill="#FFFFFF"/>`;
    case 3: // Calm Focus
      return `
        <ellipse cx="104" cy="126" rx="6.5" ry="5" fill="#0F172A"/>
        <circle cx="106" cy="124.5" r="1.8" fill="#FFFFFF"/>
        <ellipse cx="152" cy="126" rx="6.5" ry="5" fill="#0F172A"/>
        <circle cx="154" cy="124.5" r="1.8" fill="#FFFFFF"/>`;
    case 4: // Heroic Brow
      return `
        <path d="M92 113 L116 117" stroke="#0F172A" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M164 113 L140 117" stroke="#0F172A" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="104" cy="126" r="6" fill="#0F172A"/><circle cx="106" cy="124" r="2" fill="#FFFFFF"/>
        <circle cx="152" cy="126" r="6" fill="#0F172A"/><circle cx="154" cy="124" r="2" fill="#FFFFFF"/>`;
    case 5: // Joyful Crescent ^^
      return `
        <path d="M95 128 Q104 116 113 128" fill="none" stroke="#0F172A" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M143 128 Q152 116 161 128" fill="none" stroke="#0F172A" stroke-width="3.6" stroke-linecap="round"/>`;
    case 6: // Graceful Lashes
      return `
        <circle cx="104" cy="126" r="6.5" fill="#0F172A"/><circle cx="106" cy="123.5" r="2.2" fill="#FFFFFF"/>
        <path d="M95 121 L91 116 M100 118 L98 113" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/>
        <circle cx="152" cy="126" r="6.5" fill="#0F172A"/><circle cx="154" cy="123.5" r="2.2" fill="#FFFFFF"/>
        <path d="M161 121 L165 116 M156 118 L158 113" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/>`;
    case 7: // Wide Curious
      return `
        <circle cx="104" cy="126" r="9" fill="#FFFFFF"/><circle cx="104" cy="126" r="5" fill="#0F172A"/><circle cx="106" cy="124" r="2" fill="#FFFFFF"/>
        <circle cx="152" cy="126" r="9" fill="#FFFFFF"/><circle cx="152" cy="126" r="5" fill="#0F172A"/><circle cx="154" cy="124" r="2" fill="#FFFFFF"/>`;
    case 8: // Wise Almond
      return `
        <path d="M95 126 Q104 118 113 126 Q104 134 95 126 Z" fill="#FFFFFF"/>
        <circle cx="104" cy="126" r="4.2" fill="#0F172A"/>
        <path d="M143 126 Q152 118 161 126 Q152 134 143 126 Z" fill="#FFFFFF"/>
        <circle cx="152" cy="126" r="4.2" fill="#0F172A"/>`;
    case 9: // Cheerful Gleam
      return `
        <circle cx="104" cy="125" r="7" fill="#1E293B"/>
        <circle cx="106.5" cy="122" r="2.5" fill="#FFFFFF"/>
        <circle cx="101.5" cy="128" r="1.2" fill="#FFFFFF"/>
        <circle cx="152" cy="125" r="7" fill="#1E293B"/>
        <circle cx="154.5" cy="122" r="2.5" fill="#FFFFFF"/>
        <circle cx="149.5" cy="128" r="1.2" fill="#FFFFFF"/>`;
    case 10: // Cool Sunglasses
      return `
        <rect x="84" y="116" width="38" height="20" rx="6" fill="#0F172A"/>
        <rect x="134" y="116" width="38" height="20" rx="6" fill="#0F172A"/>
        <line x1="122" y1="123" x2="134" y2="123" stroke="#0F172A" stroke-width="3.5"/>
        <line x1="90" y1="121" x2="100" y2="121" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
        <line x1="140" y1="121" x2="150" y2="121" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.65"/>`;
    case 11: // Future Visor
      return `
        <rect x="82" y="115" width="92" height="22" rx="10" fill="#0284C7" stroke="#0F172A" stroke-width="2.5"/>
        <path d="M90 121 L148 121" stroke="#BAE6FD" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`;
    case 0: // Warm Friendly
    default:
      return `
        <circle cx="104" cy="126" r="6.5" fill="#0F172A"/><circle cx="106" cy="123.5" r="2.2" fill="#FFFFFF"/>
        <circle cx="152" cy="126" r="6.5" fill="#0F172A"/><circle cx="154" cy="123.5" r="2.2" fill="#FFFFFF"/>`;
  }
}

function renderMouth(mouthIdx: number, hairColor: AvatarColorOption): string {
  switch (mouthIdx) {
    case 1: // Cheerful Grin
      return `<path d="M108 152 Q128 172 148 152 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>`;
    case 2: // Gentle Calm
      return `<path d="M116 154 Q128 161 140 154" fill="none" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>`;
    case 3: // Joyful Laugh
      return `
        <path d="M108 150 Q128 174 148 150 Z" fill="#991B1B" stroke="#0F172A" stroke-width="2.5"/>
        <path d="M112 151 L144 151 L141 156 L115 156 Z" fill="#FFFFFF"/>
        <path d="M118 162 Q128 158 138 162" fill="#FB7185"/>`;
    case 4: // Confident Smirk
      return `<path d="M115 156 Q131 159 144 149" fill="none" stroke="#0F172A" stroke-width="3.2" stroke-linecap="round"/>`;
    case 5: // Curious Oh
      return `<ellipse cx="128" cy="156" rx="7" ry="8" fill="#7F1D1D" stroke="#0F172A" stroke-width="2.4"/>`;
    case 6: // Playful Cute
      return `
        <path d="M114 152 Q121 160 128 153 Q135 160 142 152" fill="none" stroke="#0F172A" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="94" cy="145" r="6" fill="#FB7185" opacity="0.45"/>
        <circle cx="162" cy="145" r="6" fill="#FB7185" opacity="0.45"/>`;
    case 7: // Royal Mustache + Smile
      return `
        <path d="M128 147 C118 140, 104 144, 100 152 C110 154, 120 151, 128 149 C136 151, 146 154, 156 152 C152 144, 138 140, 128 147 Z" fill="${hairColor.hex}"/>
        <path d="M116 159 Q128 167 140 159" fill="none" stroke="#0F172A" stroke-width="2.8" stroke-linecap="round"/>`;
    case 8: // Scholarly Beard + Smile
      return `
        <path d="M84 146 C86 178, 104 192, 128 192 C152 192, 170 178, 172 146 C164 156, 150 162, 128 162 C106 162, 92 156, 84 146 Z" fill="${hairColor.hex}" opacity="0.92"/>
        <path d="M116 154 Q128 164 140 154" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>`;
    case 9: // Warm Rosy
      return `
        <circle cx="94" cy="146" r="7" fill="#F43F5E" opacity="0.35"/>
        <circle cx="162" cy="146" r="7" fill="#F43F5E" opacity="0.35"/>
        <path d="M113 153 Q128 166 143 153" fill="none" stroke="#0F172A" stroke-width="3.2" stroke-linecap="round"/>`;
    case 10: // Steady Focus
      return `<path d="M116 156 L140 155" fill="none" stroke="#0F172A" stroke-width="3.2" stroke-linecap="round"/>`;
    case 11: // Singing Joy
      return `
        <ellipse cx="128" cy="155" rx="10" ry="8" fill="#881337" stroke="#0F172A" stroke-width="2.5"/>
        <path d="M174 140 L174 124 L184 121 L184 134" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="171" cy="140" r="3" fill="#FFFFFF"/><circle cx="181" cy="135" r="3" fill="#FFFFFF"/>`;
    case 0: // Bright Smile
    default:
      return `<path d="M112 152 Q128 167 144 152" fill="none" stroke="#0F172A" stroke-width="3.4" stroke-linecap="round"/>`;
  }
}

function renderOutfit(outfitIdx: number, color: AvatarColorOption): string {
  const baseBody = `<path d="M52 256 C56 206, 86 184, 128 184 C170 184, 200 206, 204 256 Z" fill="${color.hex}"/>`;
  switch (outfitIdx) {
    case 1: // Silk Saree Pallu
      return `
        ${baseBody}
        <path d="M76 256 L154 188 L178 196 L112 256 Z" fill="#FBBF24" opacity="0.92"/>
        <path d="M84 256 L158 190" stroke="#FFFFFF" stroke-width="2.5" opacity="0.65"/>`;
    case 2: // Royal Sherwani Gold
      return `
        ${baseBody}
        <path d="M128 184 L128 256" stroke="#FBBF24" stroke-width="4"/>
        <circle cx="128" cy="204" r="3.2" fill="#FDE047"/>
        <circle cx="128" cy="222" r="3.2" fill="#FDE047"/>
        <circle cx="128" cy="240" r="3.2" fill="#FDE047"/>`;
    case 3: // Modern Hoodie
      return `
        ${baseBody}
        <path d="M98 186 Q128 206 158 186" fill="none" stroke="${color.shade}" stroke-width="8" stroke-linecap="round"/>
        <line x1="116" y1="202" x2="116" y2="232" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
        <line x1="140" y1="202" x2="140" y2="232" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>`;
    case 4: // Scholar Blazer + Tie
      return `
        ${baseBody}
        <polygon points="108,184 128,228 148,184" fill="#FFFFFF"/>
        <polygon points="124,192 132,192 134,224 128,232 122,224" fill="#D97706"/>`;
    case 5: // Explorer Jacket
      return `
        ${baseBody}
        <path d="M96 188 L112 222 L128 204 L144 222 L160 188" fill="${color.shade}"/>
        <line x1="128" y1="204" x2="128" y2="256" stroke="#E2E8F0" stroke-width="3"/>`;
    case 6: // Classical Dance Silk
      return `
        ${baseBody}
        <path d="M94 188 Q128 224 162 188" fill="none" stroke="#FDE047" stroke-width="5"/>
        <circle cx="128" cy="208" r="5" fill="#FDE047"/>`;
    case 7: // Quiz Champion Jersey
      return `
        ${baseBody}
        <path d="M106 186 Q128 204 150 186" fill="none" stroke="#FFFFFF" stroke-width="5"/>
        <line x1="88" y1="200" x2="88" y2="256" stroke="#FBBF24" stroke-width="6"/>
        <line x1="168" y1="200" x2="168" y2="256" stroke="#FBBF24" stroke-width="6"/>`;
    case 8: // Academic Stole
      return `
        ${baseBody}
        <path d="M102 186 L112 256 L92 256 L84 196 Z" fill="#FBBF24"/>
        <path d="M154 186 L144 256 L164 256 L172 196 Z" fill="#FBBF24"/>`;
    case 9: // Nehru Bandhgala
      return `
        ${baseBody}
        <rect x="110" y="180" width="36" height="14" rx="4" fill="${color.shade}"/>
        <circle cx="128" cy="206" r="3" fill="#FFFFFF"/><circle cx="128" cy="224" r="3" fill="#FFFFFF"/>`;
    case 10: // Festive Angavastram
      return `
        ${baseBody}
        <path d="M92 188 Q128 232 164 188 L178 198 Q128 250 78 198 Z" fill="#F97316" stroke="#FDE047" stroke-width="2"/>`;
    case 11: // Cozy Knit
      return `
        ${baseBody}
        <rect x="104" y="180" width="48" height="18" rx="8" fill="${color.shade}"/>
        <path d="M76 226 L180 226" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="8 8" opacity="0.5"/>`;
    case 0: // Classic Kurta
    default:
      return `
        ${baseBody}
        <path d="M114 184 L128 214 L142 184" fill="#FFFFFF" opacity="0.92"/>
        <line x1="128" y1="212" x2="128" y2="236" stroke="${color.shade}" stroke-width="3" stroke-linecap="round"/>`;
  }
}

function renderAccessory(accIdx: number): string {
  switch (accIdx) {
    case 1: // Sacred Tilak / Bindi
      return `<ellipse cx="128" cy="107" rx="3.2" ry="5.5" fill="#DC2626"/><circle cx="128" cy="103" r="1.4" fill="#FDE047"/>`;
    case 2: // Round Spectacles
      return `
        <circle cx="104" cy="126" r="15" fill="none" stroke="#1E293B" stroke-width="3"/>
        <circle cx="152" cy="126" r="15" fill="none" stroke="#1E293B" stroke-width="3"/>
        <path d="M119 125 Q128 121 137 125" fill="none" stroke="#1E293B" stroke-width="3"/>`;
    case 3: // Peacock Feather Pin
      return `
        <ellipse cx="182" cy="212" rx="10" ry="15" fill="#059669" transform="rotate(24 182 212)"/>
        <ellipse cx="182" cy="212" rx="5.5" ry="8" fill="#1D4ED8" transform="rotate(24 182 212)"/>
        <circle cx="182" cy="212" r="2.8" fill="#FDE047"/>`;
    case 4: // Lotus Bloom
      return `
        <g transform="translate(178 196)">
          <path d="M0 -14 C6 -6, 6 4, 0 8 C-6 4, -6 -6, 0 -14 Z" fill="#F472B6"/>
          <path d="M-10 -8 C-2 -6, 2 2, 0 8 C-8 6, -12 -2, -10 -8 Z" fill="#FBCFE8"/>
          <path d="M10 -8 C2 -6, -2 2, 0 8 C8 6, 12 -2, 10 -8 Z" fill="#FBCFE8"/>
        </g>`;
    case 5: // Festive Diya
      return `
        <g transform="translate(184 214)">
          <path d="M-14 0 Q0 14 14 0 Z" fill="#B45309"/>
          <path d="M0 -14 C5 -6, 5 0, 0 2 C-5 0, -5 -6, 0 -14 Z" fill="#FDE047"/>
        </g>`;
    case 6: // Knowledge Scroll
      return `
        <g transform="translate(66 214) rotate(-12)">
          <rect x="-12" y="-16" width="24" height="30" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
          <line x1="-6" y1="-6" x2="6" y2="-6" stroke="#92400E" stroke-width="2"/>
          <line x1="-6" y1="2" x2="6" y2="2" stroke="#92400E" stroke-width="2"/>
        </g>`;
    case 7: // Champion Star
      return `<polygon points="184,196 188,205 198,205 190,211 193,220 184,215 175,220 178,211 170,205 180,205" fill="#FDE047" stroke="#B45309" stroke-width="1.5"/>`;
    case 8: // Quiz Headset
      return `
        <path d="M68 128 C68 78, 94 56, 128 56 C162 56, 188 78, 188 128" fill="none" stroke="#1E293B" stroke-width="5"/>
        <rect x="62" y="114" width="12" height="28" rx="6" fill="#EA580C"/>
        <rect x="182" y="114" width="12" height="28" rx="6" fill="#EA580C"/>
        <path d="M68 140 Q86 156 108 158" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>`;
    case 9: // Marigold Garland
      return `
        <circle cx="96" cy="196" r="6" fill="#F59E0B"/><circle cx="108" cy="208" r="6.5" fill="#EA580C"/>
        <circle cx="122" cy="214" r="7" fill="#FBBF24"/><circle cx="136" cy="214" r="7" fill="#EA580C"/>
        <circle cx="149" cy="208" r="6.5" fill="#F59E0B"/><circle cx="160" cy="196" r="6" fill="#FBBF24"/>`;
    case 10: // Traditional Jhumka Earrings
      return `
        <circle cx="74" cy="140" r="4" fill="#FBBF24"/>
        <path d="M68 150 L80 150 L74 142 Z" fill="#F59E0B"/>
        <circle cx="182" cy="140" r="4" fill="#FBBF24"/>
        <path d="M176 150 L188 150 L182 142 Z" fill="#F59E0B"/>`;
    case 11: // Bansuri Note
      return `<rect x="74" y="206" width="108" height="7" rx="3.5" fill="#D97706" transform="rotate(-8 128 210)"/>`;
    case 12: // Cosmic Sparkles
      return `
        <path d="M52 72 L55 80 L63 83 L55 86 L52 94 L49 86 L41 83 L49 80 Z" fill="#FFFFFF" opacity="0.9"/>
        <path d="M204 76 L207 84 L215 87 L207 90 L204 98 L201 90 L193 87 L201 84 Z" fill="#FDE047" opacity="0.95"/>`;
    case 13: // Bindu Jewel
      return `<circle cx="128" cy="107" r="4" fill="#EC4899" stroke="#FDE047" stroke-width="1.5"/>`;
    case 14: // Golden Monocle
      return `
        <circle cx="152" cy="126" r="15" fill="rgba(255,255,255,0.12)" stroke="#F59E0B" stroke-width="3"/>
        <line x1="166" y1="132" x2="174" y2="178" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3 3"/>`;
    case 15: // Tiranga Pin
      return `
        <g transform="translate(168 206)">
          <rect x="0" y="0" width="22" height="5" fill="#FF9933"/>
          <rect x="0" y="5" width="22" height="5" fill="#FFFFFF"/>
          <rect x="0" y="10" width="22" height="5" fill="#138808"/>
          <circle cx="11" cy="7.5" r="2" fill="#000080"/>
        </g>`;
    case 0:
    default:
      return '';
  }
}

/**
 * Generates a completely self-contained, crisp 256x256 SVG string for any `av1:...` token
 * or legacy emoji string. Safe for UI display, SVG export, and offline 512px PNG canvas export.
 */
export function buildAvatarSvgString(value: string, size = 256): string {
  const config = decodeAvatarCode(value);
  if (!config) {
    const safeEmoji = escapeXml(value?.trim() || '🦚');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 256 256">
  <defs>
    <linearGradient id="legacyBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF7ED"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
  </defs>
  <rect width="256" height="256" rx="128" fill="url(#legacyBg)"/>
  <circle cx="128" cy="128" r="118" fill="none" stroke="#F59E0B" stroke-width="4" opacity="0.5"/>
  <text x="128" y="148" text-anchor="middle" font-size="112" font-family="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif">${safeEmoji}</text>
</svg>`;
  }

  const bg = AVATAR_BACKGROUNDS[config.bg] ?? AVATAR_BACKGROUNDS[0];
  const skin = AVATAR_SKINS[config.skin] ?? AVATAR_SKINS[3];
  const hairColor = AVATAR_HAIR_COLORS[config.hairColor] ?? AVATAR_HAIR_COLORS[0];
  const outfitColor = AVATAR_OUTFIT_COLORS[config.outfitColor] ?? AVATAR_OUTFIT_COLORS[1];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 256 256" role="img">
  <defs>
    <linearGradient id="avBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bg.from}"/>
      <stop offset="100%" stop-color="${bg.to}"/>
    </linearGradient>
    <clipPath id="avCircle">
      <circle cx="128" cy="128" r="126"/>
    </clipPath>
  </defs>
  <g clip-path="url(#avCircle)">
    <rect width="256" height="256" fill="url(#avBg)"/>
    ${renderFrameLayer(config.frame, bg.accent)}
    ${renderHairBack(config.hair, hairColor)}
    ${renderOutfit(config.outfit, outfitColor)}
    <rect x="112" y="164" width="32" height="28" rx="12" fill="${skin.shade}"/>
    <circle cx="78" cy="132" r="11" fill="${skin.shade}"/>
    <circle cx="178" cy="132" r="11" fill="${skin.shade}"/>
    <ellipse cx="128" cy="128" rx="50" ry="56" fill="${skin.hex}"/>
    ${renderEyes(config.eyes)}
    <path d="M126 130 Q124 140 130 142" fill="none" stroke="${skin.shade}" stroke-width="2.6" stroke-linecap="round"/>
    ${renderMouth(config.mouth, hairColor)}
    ${renderHairFront(config.hair, hairColor)}
    ${renderAccessory(config.accessory)}
  </g>
</svg>`;
}

export function buildAvatarDataUrl(value: string, size = 256): string {
  const svg = buildAvatarSvgString(value, size);
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
