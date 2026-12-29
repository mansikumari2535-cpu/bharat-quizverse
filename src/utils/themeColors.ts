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
    gradientBg: 'from-[#1E1B4B] via-[#7E22CE] to-[#EA580C]',
    softBg: 'bg-gradient-to-br from-[#FFF7ED] via-[#FEF3C7]/45 to-[#FCE7F3]/50',
    border: 'border-amber-300',
    hoverBorder: 'hover:border-[#EA580C]',
    accentText: 'text-[#C2410C]',
    iconBg: 'bg-gradient-to-br from-[#F97316] to-[#E11D48] text-white',
    buttonClass: 'btn-3d-saffron text-white',
    barGradient: 'from-[#F97316] via-[#EC4899] to-[#2563EB]',
  },
  'india-gk': {
    gradientBg: 'from-[#1D4ED8] via-[#0284C7] to-[#0D9488]',
    softBg: 'bg-gradient-to-br from-[#EFF6FF] via-[#E0F2FE]/55 to-[#CCFBF1]/45',
    border: 'border-sky-300',
    hoverBorder: 'hover:border-[#2563EB]',
    accentText: 'text-[#1D4ED8]',
    iconBg: 'bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] text-white',
    buttonClass: 'btn-3d-navy text-white',
    barGradient: 'from-[#2563EB] via-[#06B6D4] to-[#10B981]',
  },
  'guess-state': {
    gradientBg: 'from-[#047857] via-[#0D9488] to-[#0284C7]',
    softBg: 'bg-gradient-to-br from-[#ECFDF5] via-[#CCFBF1]/55 to-[#E0F2FE]/50',
    border: 'border-teal-300',
    hoverBorder: 'hover:border-[#0D9488]',
    accentText: 'text-[#0F766E]',
    iconBg: 'bg-gradient-to-br from-[#10B981] to-[#0D9488] text-white',
    buttonClass: 'btn-3d-teal text-white',
    barGradient: 'from-[#10B981] via-[#14B8A6] to-[#3B82F6]',
  },
  'guess-monument': {
    gradientBg: 'from-[#BE185D] via-[#E11D48] to-[#EA580C]',
    softBg: 'bg-gradient-to-br from-[#FDF2F8] via-[#FFE4E6]/50 to-[#FFEDD5]/55',
    border: 'border-pink-300',
    hoverBorder: 'hover:border-[#BE185D]',
    accentText: 'text-[#BE185D]',
    iconBg: 'bg-gradient-to-br from-[#EC4899] to-[#E11D48] text-white',
    buttonClass: 'btn-3d-magenta text-white',
    barGradient: 'from-[#EC4899] via-[#F43F5E] to-[#F59E0B]',
  },
  'indian-food': {
    gradientBg: 'from-[#D97706] via-[#EA580C] to-[#DC2626]',
    softBg: 'bg-gradient-to-br from-[#FEF3C7]/65 via-[#FFF7ED] to-[#FFE4E6]/50',
    border: 'border-orange-300',
    hoverBorder: 'hover:border-[#D97706]',
    accentText: 'text-[#B45309]',
    iconBg: 'bg-gradient-to-br from-[#F59E0B] to-[#EA580C] text-white',
    buttonClass: 'btn-3d-saffron text-white',
    barGradient: 'from-[#F59E0B] via-[#F97316] to-[#E11D48]',
  },
  'indian-culture': {
    gradientBg: 'from-[#6D28D9] via-[#A21CAF] to-[#DB2777]',
    softBg: 'bg-gradient-to-br from-[#F5F3FF] via-[#FAE8FF]/55 to-[#FDF2F8]/60',
    border: 'border-violet-300',
    hoverBorder: 'hover:border-[#7C3AED]',
    accentText: 'text-[#6D28D9]',
    iconBg: 'bg-gradient-to-br from-[#8B5CF6] to-[#DB2777] text-white',
    buttonClass: 'btn-3d-royal text-white',
    barGradient: 'from-[#8B5CF6] via-[#D946EF] to-[#F97316]',
  },
};

export const LEVEL_ACCENTS = {
  beginner: {
    text: 'text-emerald-800',
    activeBg: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-emerald-700',
    surface: 'border-emerald-300 bg-gradient-to-br from-[#ECFDF5] via-white to-[#CCFBF1]/50 text-emerald-950',
    bar: 'from-emerald-500 via-teal-500 to-cyan-500',
  },
  intermediate: {
    text: 'text-[#B45309]',
    activeBg: 'bg-gradient-to-r from-[#F97316] to-[#D96B12] text-white border-[#D96B12]',
    surface: 'border-amber-300 bg-gradient-to-br from-[#FFFBEB] via-white to-[#FFEDD5]/60 text-amber-950',
    bar: 'from-amber-500 via-orange-500 to-rose-500',
  },
  advanced: {
    text: 'text-violet-800',
    activeBg: 'bg-gradient-to-r from-[#7C3AED] to-[#C026D3] text-white border-violet-700',
    surface: 'border-violet-300 bg-gradient-to-br from-[#F5F3FF] via-white to-[#FAE8FF]/55 text-violet-950',
    bar: 'from-violet-600 via-fuchsia-500 to-pink-500',
  },
} as const;

export const CATEGORY_ACCENTS: Record<
  ArticleCategory,
  { surface: string; bar: string; text: string; ring: string }
> = {
  states: {
    surface: 'bg-gradient-to-br from-[#ECFDF5] via-[#F0FDFA] to-[#E0F2FE]/55 border-emerald-300 hover:border-emerald-500',
    bar: 'from-emerald-500 via-teal-500 to-cyan-500',
    text: 'text-emerald-800',
    ring: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white',
  },
  monuments: {
    surface: 'bg-gradient-to-br from-[#FDF2F8] via-[#FFE4E6]/50 to-[#FFF7ED] border-pink-300 hover:border-pink-500',
    bar: 'from-pink-500 via-rose-500 to-amber-500',
    text: 'text-pink-800',
    ring: 'bg-gradient-to-r from-pink-600 to-rose-600 text-white',
  },
  festivals: {
    surface: 'bg-gradient-to-br from-[#FFF7ED] via-[#FEF3C7]/60 to-[#FCE7F3]/50 border-orange-300 hover:border-orange-500',
    bar: 'from-orange-500 via-amber-500 to-pink-500',
    text: 'text-orange-800',
    ring: 'bg-gradient-to-r from-orange-600 to-amber-600 text-white',
  },
  culture: {
    surface: 'bg-gradient-to-br from-[#F5F3FF] via-[#FAE8FF]/55 to-[#FDF2F8] border-violet-300 hover:border-violet-500',
    bar: 'from-violet-600 via-fuchsia-500 to-pink-500',
    text: 'text-violet-800',
    ring: 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white',
  },
  geography: {
    surface: 'bg-gradient-to-br from-[#ECFEFF] via-[#E0F2FE] to-[#EEF2FF] border-cyan-300 hover:border-cyan-500',
    bar: 'from-cyan-500 via-sky-500 to-indigo-500',
    text: 'text-cyan-800',
    ring: 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white',
  },
  history: {
    surface: 'bg-gradient-to-br from-[#EFF6FF] via-[#EEF2FF] to-[#F5F3FF] border-indigo-300 hover:border-blue-500',
    bar: 'from-blue-600 via-indigo-600 to-violet-600',
    text: 'text-blue-800',
    ring: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white',
  },
  food: {
    surface: 'bg-gradient-to-br from-[#FFFBEB] via-[#FFEDD5]/60 to-[#FFE4E6]/45 border-amber-300 hover:border-amber-500',
    bar: 'from-amber-500 via-orange-500 to-rose-500',
    text: 'text-amber-800',
    ring: 'bg-gradient-to-r from-amber-600 to-orange-600 text-white',
  },
};
