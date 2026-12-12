import type { ArticleCategory, QuizMode } from '../types/bharat';

export interface PaletteAccent {
  gradientBg: string;
  softBg: string;
  border: string;
  hoverBorder: string;
  accentText: string;
  iconBg: string;
  buttonClass: string;
  barGradient: string;
}

export const MODE_PALETTES: Record<QuizMode, PaletteAccent> = {
  daily: {
    gradientBg: 'from-[#0F2347] via-[#1E3A8A] to-[#7C2D12]',
    softBg: 'bg-gradient-to-br from-[#FFF7ED] via-white to-[#EEF2FF]',
    border: 'border-amber-200',
    hoverBorder: 'hover:border-[#EA580C]',
    accentText: 'text-[#C2410C]',
    iconBg: 'bg-gradient-to-br from-[#F97316] to-[#D96B12] text-white',
    buttonClass: 'btn-3d-saffron text-white',
    barGradient: 'from-[#F97316] via-[#EC4899] to-[#2563EB]',
  },
  'india-gk': {
    gradientBg: 'from-[#1E3A8A] via-[#2563EB] to-[#0D9488]',
    softBg: 'bg-gradient-to-br from-[#EFF6FF] via-white to-[#F0FDFA]',
    border: 'border-blue-200',
    hoverBorder: 'hover:border-[#2563EB]',
    accentText: 'text-[#1D4ED8]',
    iconBg: 'bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white',
    buttonClass: 'btn-3d-navy text-white',
    barGradient: 'from-[#2563EB] via-[#0EA5E9] to-[#14B8A6]',
  },
  'guess-state': {
    gradientBg: 'from-[#0F766E] via-[#0D9488] to-[#059669]',
    softBg: 'bg-gradient-to-br from-[#ECFDF5] via-white to-[#F0FDFA]',
    border: 'border-teal-200',
    hoverBorder: 'hover:border-[#0D9488]',
    accentText: 'text-[#0F766E]',
    iconBg: 'bg-gradient-to-br from-[#14B8A6] to-[#0F766E] text-white',
    buttonClass: 'btn-3d-teal text-white',
    barGradient: 'from-[#14B8A6] via-[#10B981] to-[#2563EB]',
  },
  'guess-monument': {
    gradientBg: 'from-[#9D174D] via-[#BE185D] to-[#D96B12]',
    softBg: 'bg-gradient-to-br from-[#FDF2F8] via-white to-[#FFF7ED]',
    border: 'border-pink-200',
    hoverBorder: 'hover:border-[#BE185D]',
    accentText: 'text-[#BE185D]',
    iconBg: 'bg-gradient-to-br from-[#EC4899] to-[#BE185D] text-white',
    buttonClass: 'btn-3d-saffron text-white',
    barGradient: 'from-[#EC4899] via-[#F97316] to-[#F59E0B]',
  },
  'indian-food': {
    gradientBg: 'from-[#B45309] via-[#D97706] to-[#DC2626]',
    softBg: 'bg-gradient-to-br from-[#FFFBEB] via-white to-[#FFF1F2]',
    border: 'border-amber-200',
    hoverBorder: 'hover:border-[#D97706]',
    accentText: 'text-[#B45309]',
    iconBg: 'bg-gradient-to-br from-[#F59E0B] to-[#EA580C] text-white',
    buttonClass: 'btn-3d-saffron text-white',
    barGradient: 'from-[#F59E0B] via-[#EA580C] to-[#E11D48]',
  },
  'indian-culture': {
    gradientBg: 'from-[#6D28D9] via-[#9333EA] to-[#DB2777]',
    softBg: 'bg-gradient-to-br from-[#F5F3FF] via-white to-[#FDF2F8]',
    border: 'border-violet-200',
    hoverBorder: 'hover:border-[#7C3AED]',
    accentText: 'text-[#6D28D9]',
    iconBg: 'bg-gradient-to-br from-[#8B5CF6] to-[#DB2777] text-white',
    buttonClass: 'btn-3d-navy text-white',
    barGradient: 'from-[#8B5CF6] via-[#D946EF] to-[#F97316]',
  },
};

export const LEVEL_ACCENTS = {
  beginner: {
    text: 'text-emerald-700',
    activeBg: 'bg-emerald-700 text-white border-emerald-700',
    surface: 'border-emerald-200 bg-emerald-50/70 text-emerald-900',
    bar: 'from-emerald-500 to-teal-500',
  },
  intermediate: {
    text: 'text-amber-700',
    activeBg: 'bg-[#D96B12] text-white border-[#D96B12]',
    surface: 'border-amber-200 bg-amber-50/70 text-amber-950',
    bar: 'from-amber-500 to-orange-500',
  },
  advanced: {
    text: 'text-violet-700',
    activeBg: 'bg-violet-700 text-white border-violet-700',
    surface: 'border-violet-200 bg-violet-50/70 text-violet-950',
    bar: 'from-violet-600 to-fuchsia-600',
  },
} as const;

export const CATEGORY_ACCENTS: Record<
  ArticleCategory,
  { surface: string; bar: string; text: string; ring: string }
> = {
  states: {
    surface: 'bg-gradient-to-br from-[#ECFDF5] to-white border-emerald-200 hover:border-emerald-500',
    bar: 'from-emerald-500 to-teal-500',
    text: 'text-emerald-700',
    ring: 'bg-emerald-600 text-white',
  },
  monuments: {
    surface: 'bg-gradient-to-br from-[#FDF2F8] to-white border-pink-200 hover:border-pink-500',
    bar: 'from-pink-500 to-rose-500',
    text: 'text-pink-700',
    ring: 'bg-pink-600 text-white',
  },
  festivals: {
    surface: 'bg-gradient-to-br from-[#FFF7ED] to-white border-orange-200 hover:border-orange-500',
    bar: 'from-orange-500 to-amber-500',
    text: 'text-orange-700',
    ring: 'bg-orange-600 text-white',
  },
  culture: {
    surface: 'bg-gradient-to-br from-[#F5F3FF] to-white border-violet-200 hover:border-violet-500',
    bar: 'from-violet-500 to-fuchsia-500',
    text: 'text-violet-700',
    ring: 'bg-violet-600 text-white',
  },
  geography: {
    surface: 'bg-gradient-to-br from-[#ECFEFF] to-white border-cyan-200 hover:border-cyan-500',
    bar: 'from-cyan-500 to-sky-500',
    text: 'text-cyan-700',
    ring: 'bg-cyan-600 text-white',
  },
  history: {
    surface: 'bg-gradient-to-br from-[#EFF6FF] to-white border-blue-200 hover:border-blue-500',
    bar: 'from-blue-600 to-indigo-600',
    text: 'text-blue-700',
    ring: 'bg-blue-600 text-white',
  },
  food: {
    surface: 'bg-gradient-to-br from-[#FFFBEB] to-white border-amber-200 hover:border-amber-500',
    bar: 'from-amber-500 to-red-500',
    text: 'text-amber-700',
    ring: 'bg-amber-600 text-white',
  },
};
