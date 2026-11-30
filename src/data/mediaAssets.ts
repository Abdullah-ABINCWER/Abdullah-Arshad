export const MEDIA_ASSETS = {
  robloxLogo: '/assets/aistudio/image_f6c5c10e.png',
  cyclotronPhoto: '/assets/aistudio/image_be74868a.png',
  gameHostingPlaceholder: '/images/image-3.png',
  robloxAvatar: '/assets/aistudio/Screenshot_2026-11-27_230655_0ec7bed1.png',
  vscodeLogo: '/assets/aistudio/image_a2532cc6.png',
  robloxSectionLogo: '/assets/aistudio/image_a86bbe8b.png',
  vfxLogo: '/assets/aistudio/image_0723e977.png',
  aaLogoArtwork: '/assets/aistudio/file_000000000a3c8211a8fd2263a55a1a23_36717b06.webp',
  coastalPortrait: '/assets/aistudio/IMG_20261012_062817_695_ee003a33.jpg',
} as const;

export type ImageAssetKind = 'logo' | 'screenshot' | 'diagram' | 'artwork' | 'photo';
export type ImageFitMode = 'contain' | 'cover';

export interface ImagePresentationSpec {
  kind: ImageAssetKind;
  fit: ImageFitMode;
  positionClassName: string;
  aspectClassName: string;
  backdropClassName: string;
  paddingClassName?: string;
}

const IMAGE_SPEC_BY_KEY: Array<{ match: string; spec: ImagePresentationSpec }> = [
  {
    match: 'image_f6c5c10e',
    spec: {
      kind: 'logo',
      fit: 'contain',
      positionClassName: 'object-center',
      aspectClassName: 'aspect-square',
      backdropClassName: 'bg-mat-recessed',
    },
  },
  {
    match: 'image_a86bbe8b',
    spec: {
      kind: 'logo',
      fit: 'contain',
      positionClassName: 'object-center',
      aspectClassName: 'aspect-square',
      backdropClassName: 'bg-mat-recessed',
    },
  },
  {
    match: 'image_a2532cc6',
    spec: {
      kind: 'logo',
      fit: 'contain',
      positionClassName: 'object-center',
      aspectClassName: 'aspect-square',
      backdropClassName: 'bg-mat-recessed',
      paddingClassName: 'p-3.5 sm:p-4',
    },
  },
  {
    match: 'image_0723e977',
    spec: {
      kind: 'logo',
      fit: 'contain',
      positionClassName: 'object-center',
      aspectClassName: 'aspect-[4/3]',
      backdropClassName: 'bg-black',
      paddingClassName: 'p-4 sm:p-6',
    },
  },
  {
    match: 'file_000000000a3c8211a8fd2263a55a1a23_36717b06',
    spec: {
      kind: 'artwork',
      fit: 'contain',
      positionClassName: 'object-center',
      aspectClassName: 'aspect-[1672/941]',
      backdropClassName: 'bg-[#06090F]',
    },
  },
  {
    match: 'image_be74868a',
    spec: {
      kind: 'photo',
      fit: 'cover',
      positionClassName: 'object-[50%_36%] sm:object-[50%_35%] lg:object-[50%_34%]',
      aspectClassName: 'aspect-[5/4]',
      backdropClassName: 'bg-[#0B1118]',
    },
  },
  {
    match: 'IMG_20261012_062817_695_ee003a33',
    spec: {
      kind: 'photo',
      fit: 'cover',
      positionClassName: 'object-[50%_68%] sm:object-[50%_66%] lg:object-[50%_68%]',
      aspectClassName: 'aspect-[3/4]',
      backdropClassName: 'bg-[#0B1118]',
    },
  },
  {
    match: 'v4_tactical_arena',
    spec: {
      kind: 'screenshot',
      fit: 'contain',
      positionClassName: 'object-center',
      aspectClassName: 'aspect-[16/9]',
      backdropClassName: 'bg-[#0B1118]',
    },
  },
  {
    match: 'interest_game_world',
    spec: {
      kind: 'artwork',
      fit: 'contain',
      positionClassName: 'object-center',
      aspectClassName: 'aspect-[4/3]',
      backdropClassName: 'bg-[#0B1118]',
    },
  },
  {
    match: 'vault_stage_preview',
    spec: {
      kind: 'artwork',
      fit: 'cover',
      positionClassName: 'object-[50%_55%]',
      aspectClassName: 'aspect-[16/9]',
      backdropClassName: 'bg-[#0B1118]',
    },
  },
];

const DEFAULT_IMAGE_SPEC: ImagePresentationSpec = {
  kind: 'photo',
  fit: 'cover',
  positionClassName: 'object-center',
  aspectClassName: 'aspect-[16/10]',
  backdropClassName: 'bg-[#0B1118]',
};

export function resolveImagePresentation(src: string): ImagePresentationSpec {
  if (!src) return DEFAULT_IMAGE_SPEC;
  const matched = IMAGE_SPEC_BY_KEY.find((entry) => src.includes(entry.match));
  return matched ? matched.spec : DEFAULT_IMAGE_SPEC;
}

