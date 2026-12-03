/* AUTO-GÉNÉRÉ par scripts/extract-hero-palettes.js — NE PAS ÉDITER À LA MAIN.
 * Relancer avec: npm run hero:palettes
 */
export type HeroAmbianceTokens = {
  bg: string;
  bg2: string;
  surface: string;
  surfaceAlt: string;
  chipBg: string;
  chipText: string;
  tabActiveBg: string;
  heroFrom: string;
  heroTo: string;
  cardPinkFrom: string;
  cardPinkTo: string;
  cardTealFrom: string;
  cardTealTo: string;
};

export type HeroTheme = {
  key: string;
  label: string;
  image: number;
  blur: string;
  primary: string;
  accent: string;
  onPrimary: string;
  /** 'noel' : image réservée à décembre. */
  season?: 'noel';
  /** Date ISO (YYYY-MM-DD) : l'image ne sert que ce jour-là. */
  onlyOn?: string;
  light: HeroAmbianceTokens;
  dark: HeroAmbianceTokens;
};

export const HERO_THEMES: Record<string, HeroTheme> = {
  'blue-butterfly-on-wet-leaves-nature-wallpaper': {
    key: 'blue-butterfly-on-wet-leaves-nature-wallpaper',
    label: "Blue Butterfly on Wet Leaves N",
    image: require('../../assets/hero/blue-butterfly-on-wet-leaves-nature-wallpaper.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA0AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AJYdV8mJVBeRHU7HA6kVzupU0supzx00ZHcXn2qLcjqDyNpPbPWt3OKdmwsYNzC7kkuoPoeM1psCZ0w0KK4iSQSsm0HAA46ZrJ00rJDjHqZWowiwYRRnPy5JPfNW4RbvYRjzXDFSDjnPTA/z0qhpH//Z",
    primary: '#2B7888',
    accent: '#A7D671',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F5F6', bg2: '#E2EEF1', surface: '#FEFEFE', surfaceAlt: '#EEF1F2', chipBg: '#D7E6EA', chipText: '#266673', tabActiveBg: '#D0E3E7', heroFrom: '#E7F4D7', heroTo: '#E1F1F4', cardPinkFrom: '#E7F4D7', cardPinkTo: '#E1F1F4', cardTealFrom: '#EBF3F4', cardTealTo: '#F7F9FA' },
    dark: { bg: '#132225', bg2: '#183339', surface: '#273B3F', surfaceAlt: '#1E3033', chipBg: '#2C5159', chipText: '#B0DEE8', tabActiveBg: '#2C5159', heroFrom: '#3F512A', heroTo: '#233E43', cardPinkFrom: '#3F512A', cardPinkTo: '#233E43', cardTealFrom: '#21363B', cardTealTo: '#2B454A' },
  },
  'manzara': {
    key: 'manzara',
    label: "MANZARA",
    image: require('../../assets/hero/manzara.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIABIAGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AMuO+kAIeRZADjDrnj64zSjKUdmQ7PdF6MI8fmC1Zep4PB+ma64VpdTGVOJSlvJiQsaqny9Qp/Os6lea2KjTiEMRKjyXVHwflSMs35//AF6hOEehdmydLZvMQtPvkB+dHfBU8YyD78d6JV3shezXUQXciyBdqoDnA3L82DggHGBzXNLmerZolYivmK6NbspIZ2YMQeT9aFuPoUtMdhdSfMfuMOvtVCKpHyD/AHf6UAf/2Q==",
    primary: '#2F5E93',
    accent: '#B2D671',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F3F6', bg2: '#E2E9F1', surface: '#FEFEFE', surfaceAlt: '#EEF0F2', chipBg: '#D7E0EA', chipText: '#264A73', tabActiveBg: '#D0DBE7', heroFrom: '#EAF4D7', heroTo: '#E1EAF4', cardPinkFrom: '#EAF4D7', cardPinkTo: '#E1EAF4', cardTealFrom: '#EBEFF4', cardTealTo: '#F7F9FA' },
    dark: { bg: '#131B25', bg2: '#182839', surface: '#27323F', surfaceAlt: '#1E2833', chipBg: '#2C4159', chipText: '#B0CAE8', tabActiveBg: '#2C4159', heroFrom: '#43512A', heroTo: '#233243', cardPinkFrom: '#43512A', cardPinkTo: '#233243', cardTealFrom: '#212D3B', cardTealTo: '#2B3A4A' },
  },
  'pink-cherry-blossoms-and-petals-scattered-on-a-wet-car-hood-at-night': {
    key: 'pink-cherry-blossoms-and-petals-scattered-on-a-wet-car-hood-at-night',
    label: "Pink cherry blossoms and petal",
    image: require('../../assets/hero/pink-cherry-blossoms-and-petals-scattered-on-a-wet-car-hood-at-night.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA0AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AMfS7hyuJIGf8BjH511Rba1OKcEnox98iMplhtzEo4ccbT+tTPsjWnGSXM1oZSIBLO0kUbAoxVd5AU9sd65JqStZnZTs73RBb3U8J/dysoHbPFbRk0YtIuQ38k0w835sDGM/KfwrRPmepnK8IcqehXuiBO25Q2Rx1GKmaVyqcm1qf//Z",
    primary: '#2F7193',
    accent: '#D69171',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F4F6', bg2: '#E2ECF1', surface: '#FEFEFE', surfaceAlt: '#EEF0F2', chipBg: '#D7E3EA', chipText: '#265973', tabActiveBg: '#D0DFE7', heroFrom: '#F4E0D7', heroTo: '#E1EEF4', cardPinkFrom: '#F4E0D7', cardPinkTo: '#E1EEF4', cardTealFrom: '#EBF1F4', cardTealTo: '#F7F9FA' },
    dark: { bg: '#131F25', bg2: '#182E39', surface: '#27373F', surfaceAlt: '#1E2C33', chipBg: '#2C4A59', chipText: '#B0D5E8', tabActiveBg: '#2C4A59', heroFrom: '#51362A', heroTo: '#233843', cardPinkFrom: '#51362A', cardPinkTo: '#233843', cardTealFrom: '#21323B', cardTealTo: '#2B404A' },
  },
  'view-of-rice-field-in-rural-area-of-thailand-outdoor-nature-of-mountain-cottage-photo-and-picture-for-free-download-pngtree': {
    key: 'view-of-rice-field-in-rural-area-of-thailand-outdoor-nature-of-mountain-cottage-photo-and-picture-for-free-download-pngtree',
    label: "View Of Rice Field In Rural Ar",
    image: require('../../assets/hero/view-of-rice-field-in-rural-area-of-thailand-outdoor-nature-of-mountain-cottage-photo-and-picture-for-free-download-pngtree.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA0AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/ANG11WCeDfOUOR3IDCtnNW0Zgl3RQvLtJWMkLBIvRe31o9pZbhy3KytI2DDIXDdecilGoldg1cr/AGeFRgxg/UmvK9tPuO45PIQH/Rwd3B+Y0nOb6j5ie2kgiYiO327hzhzUynUa+IfPc//Z",
    primary: '#316091',
    accent: '#A8D671',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F3F6', bg2: '#E2E9F1', surface: '#FEFEFE', surfaceAlt: '#EEF0F2', chipBg: '#D7E0EA', chipText: '#264C73', tabActiveBg: '#D0DBE7', heroFrom: '#E7F4D7', heroTo: '#E1EAF4', cardPinkFrom: '#E7F4D7', cardPinkTo: '#E1EAF4', cardTealFrom: '#EBF0F4', cardTealTo: '#F7F9FA' },
    dark: { bg: '#131C25', bg2: '#182839', surface: '#27333F', surfaceAlt: '#1E2933', chipBg: '#2C4259', chipText: '#B0CBE8', tabActiveBg: '#2C4259', heroFrom: '#3F512A', heroTo: '#233343', cardPinkFrom: '#3F512A', cardPinkTo: '#233343', cardTealFrom: '#212E3B', cardTealTo: '#2B3A4A' },
  },
  'youtube-1': {
    key: 'youtube-1',
    label: "YouTube (1)",
    image: require('../../assets/hero/youtube-1.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA0AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AMrTLiOO4SW4QPG2cIOcV51anKScYGV7asrXLxzXrFgVjyeehx6VvTg4w3Mm7lW6iVpWSH6gAk/hWybSuyou2rJRcGFfuI3fkVm4X6hy+YrXjSR/dCAgjC8VPJZ7k8tmQm7VmCGEHHAJOSKvkdr3KcXa9z//2Q==",
    primary: '#329F63',
    accent: '#A3D671',
    onPrimary: '#232020',
    light: { bg: '#F1F6F3', bg2: '#E2F1E9', surface: '#FEFEFE', surfaceAlt: '#EEF2EF', chipBg: '#D7EADF', chipText: '#267349', tabActiveBg: '#D0E7DA', heroFrom: '#E6F4D7', heroTo: '#E1F4EA', cardPinkFrom: '#E6F4D7', cardPinkTo: '#E1F4EA', cardTealFrom: '#EBF4EF', cardTealTo: '#F7FAF9' },
    dark: { bg: '#13251B', bg2: '#183927', surface: '#273F32', surfaceAlt: '#1E3328', chipBg: '#2C5940', chipText: '#B0E8C9', tabActiveBg: '#2C5940', heroFrom: '#3D512A', heroTo: '#234331', cardPinkFrom: '#3D512A', cardPinkTo: '#234331', cardTealFrom: '#213B2D', cardTealTo: '#2B4A39' },
  },
  'youtube': {
    key: 'youtube',
    label: "YouTube",
    image: require('../../assets/hero/youtube.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA0AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AH2Zdoz5Yj89hjBHzD6VnGo3LlR5qhZXRopbw+VGJf3sqLt56D6e1KWqu1ex0xgno9zI12e2ASFvMV4wQMLwKJQV/eZnJJ/D0IdNuZI3ymAQO4zSSUJW7mUZtNsr6jqc7yYQhCMKSO+aFPtoaqXNqyjJqM0OU4ZG7NnirGocy3P/2Q==",
    primary: '#339F32',
    accent: '#71D6BA',
    onPrimary: '#232020',
    light: { bg: '#F1F6F1', bg2: '#E2F1E2', surface: '#FEFEFE', surfaceAlt: '#EEF2EE', chipBg: '#D7EAD7', chipText: '#277326', tabActiveBg: '#D0E7D0', heroFrom: '#D7F4EC', heroTo: '#E1F4E1', cardPinkFrom: '#D7F4EC', cardPinkTo: '#E1F4E1', cardTealFrom: '#EBF4EB', cardTealTo: '#F7FAF7' },
    dark: { bg: '#132513', bg2: '#193918', surface: '#273F27', surfaceAlt: '#1E331E', chipBg: '#2C592C', chipText: '#B0E8B0', tabActiveBg: '#2C592C', heroFrom: '#2A5146', heroTo: '#234323', cardPinkFrom: '#2A5146', cardPinkTo: '#234323', cardTealFrom: '#213B21', cardTealTo: '#2C4A2B' },
  },
  'nature-wallpaper-sticker-stunning-high-resolution-nature-and-landscape-backgrounds-breathtak': {
    key: 'nature-wallpaper-sticker-stunning-high-resolution-nature-and-landscape-backgrounds-breathtak',
    label: "Nature wallpaper sticker Stunn",
    image: require('../../assets/hero/nature-wallpaper-sticker-stunning-high-resolution-nature-and-landscape-backgrounds-breathtak.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA0AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AM+CzTarSSJnfn3rJ36I57mpdXtvDAu87ueQSMdK5Zc17Jaglcz5rqOVQFlCps3Y6nOelCulsLlM+MKHGAcbmGCfQV6VkUXmCyWkbsvLEg5weM1hKG0hX1KrlIFwidMjk9smp5FbUe5//9k=",
    primary: '#437F5B',
    accent: '#ACD671',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F6F3', bg2: '#E2F1E8', surface: '#FEFEFE', surfaceAlt: '#EEF2EF', chipBg: '#D7EADF', chipText: '#267346', tabActiveBg: '#D0E7D9', heroFrom: '#E8F4D7', heroTo: '#E1F4E9', cardPinkFrom: '#E8F4D7', cardPinkTo: '#E1F4E9', cardTealFrom: '#EBF4EF', cardTealTo: '#F7FAF8' },
    dark: { bg: '#13251A', bg2: '#183926', surface: '#273F31', surfaceAlt: '#1E3327', chipBg: '#2C593E', chipText: '#B0E8C7', tabActiveBg: '#2C593E', heroFrom: '#41512A', heroTo: '#234330', cardPinkFrom: '#41512A', cardPinkTo: '#234330', cardTealFrom: '#213B2C', cardTealTo: '#2B4A38' },
  },
  'telecharger-1': {
    key: 'telecharger-1',
    label: "Télécharger (1)",
    image: require('../../assets/hero/telecharger-1.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA0AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AI7S6MI+a3Y+4Oazc79RpW0saK6lEiZeGU+2wGpcr9Skkug1tZRQRHZvkjglcfpiobfctWOfaV1CqpwM4oRlckEzBeSTuBPXp1/wosmVewx53wcE8dMn6U+VBc//2Q==",
    primary: '#7C7237',
    accent: '#C79C80',
    onPrimary: '#FFFDF0',
    light: { bg: '#F6F5F1', bg2: '#F1EFE2', surface: '#FEFEFE', surfaceAlt: '#F2F1EE', chipBg: '#EAE7D7', chipText: '#736826', tabActiveBg: '#E7E3D0', heroFrom: '#F4E2D7', heroTo: '#F4F1E1', cardPinkFrom: '#F4E2D7', cardPinkTo: '#F4F1E1', cardTealFrom: '#F4F3EB', cardTealTo: '#FAF9F7' },
    dark: { bg: '#252213', bg2: '#393518', surface: '#3F3C27', surfaceAlt: '#33301E', chipBg: '#59522C', chipText: '#E8E0B0', tabActiveBg: '#59522C', heroFrom: '#51392A', heroTo: '#433F23', cardPinkFrom: '#51392A', cardPinkTo: '#433F23', cardTealFrom: '#3B3721', cardTealTo: '#4A462B' },
  },
  'telecharger-10': {
    key: 'telecharger-10',
    label: "Télécharger (10)",
    image: require('../../assets/hero/telecharger-10.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA4AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AI7VVihxbbyX544FPTYi1lc1BIrwrLdNllGCCeBUSfKrs3pxU2Z9zH5Llo1wsnO0+lWjKouUzoJH2Mpc/KNuQACc5p2V7mXNpYiTUJoIxFGFZB3cfNSZpGTGNeS3c7AuUCqGUL2o5bidRrU//9k=",
    primary: '#44737E',
    accent: '#C87E8A',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F5F6', bg2: '#E2EEF1', surface: '#FEFEFE', surfaceAlt: '#EEF1F2', chipBg: '#D7E6EA', chipText: '#266573', tabActiveBg: '#D0E2E7', heroFrom: '#F4D7DC', heroTo: '#E1F0F4', cardPinkFrom: '#F4D7DC', cardPinkTo: '#E1F0F4', cardTealFrom: '#EBF3F4', cardTealTo: '#F7F9FA' },
    dark: { bg: '#132225', bg2: '#183339', surface: '#273B3F', surfaceAlt: '#1E2F33', chipBg: '#2C5059', chipText: '#B0DEE8', tabActiveBg: '#2C5059', heroFrom: '#512A30', heroTo: '#233D43', cardPinkFrom: '#512A30', cardPinkTo: '#233D43', cardTealFrom: '#21363B', cardTealTo: '#2B444A' },
  },
  'telecharger-11': {
    key: 'telecharger-11',
    label: "Télécharger (11)",
    image: require('../../assets/hero/telecharger-11.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA4AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AOdF4I1BG1ieu4ZyDWlzIlLiVYUSLcZMnCc5we2OnSpaFd9CpOkQx2yfpg1EdSolcKCM81YieE+VOjxuwK8qfSgXNYs6pZSW9pBNLO0nngsAe3NDVhqV2f/Z",
    primary: '#2B7988',
    accent: '#71D672',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F5F6', bg2: '#E2EEF1', surface: '#FEFEFE', surfaceAlt: '#EEF1F2', chipBg: '#D7E7EA', chipText: '#266773', tabActiveBg: '#D0E3E7', heroFrom: '#D7F4D8', heroTo: '#E1F1F4', cardPinkFrom: '#D7F4D8', cardPinkTo: '#E1F1F4', cardTealFrom: '#EBF3F4', cardTealTo: '#F7F9FA' },
    dark: { bg: '#132225', bg2: '#183439', surface: '#273B3F', surfaceAlt: '#1E3033', chipBg: '#2C5259', chipText: '#B0DFE8', tabActiveBg: '#2C5259', heroFrom: '#2A512A', heroTo: '#233E43', cardPinkFrom: '#2A512A', cardPinkTo: '#233E43', cardTealFrom: '#21373B', cardTealTo: '#2B454A' },
  },
  'telecharger-12': {
    key: 'telecharger-12',
    label: "Télécharger (12)",
    image: require('../../assets/hero/telecharger-12.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA8AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AOegjbqE2oOQD2qWXzO+i0NGGKGZ4xtXocsvf8KzZuoR0I7iFN20qNo5IB9KSTRErvRLQzLLDl9xOCnAz0rV7GcVfQvWTxosWzO3B3A1D6m8ZqNl0I7ohVYxDYSCcenApozb7H//2Q==",
    primary: '#7E5944',
    accent: '#77CF98',
    onPrimary: '#FFFDF0',
    light: { bg: '#F6F3F1', bg2: '#F1E7E2', surface: '#FEFEFE', surfaceAlt: '#F2EFEE', chipBg: '#EADED7', chipText: '#734226', tabActiveBg: '#E7D8D0', heroFrom: '#D7F4E2', heroTo: '#F4E8E1', cardPinkFrom: '#D7F4E2', cardPinkTo: '#F4E8E1', cardTealFrom: '#F4EEEB', cardTealTo: '#FAF8F7' },
    dark: { bg: '#251A13', bg2: '#392418', surface: '#3F3027', surfaceAlt: '#33261E', chipBg: '#593C2C', chipText: '#E8C4B0', tabActiveBg: '#593C2C', heroFrom: '#2A5138', heroTo: '#432E23', cardPinkFrom: '#2A5138', cardPinkTo: '#432E23', cardTealFrom: '#3B2A21', cardTealTo: '#4A362B' },
  },
  'telecharger-13': {
    key: 'telecharger-13',
    label: "Télécharger (13)",
    image: require('../../assets/hero/telecharger-13.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA4AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/ANOz1JJAC0wI+gNeZKEonpNRkvdRLNqtspILk46HFVGDlsZtcu5jya1E8YkmTLox4U/KRz/n8K29hfZke15TnYr1kGAK6XFMxjNocb12G0j8+aFFIHNvcgllLHJAJp2J5l2P/9k=",
    primary: '#93662F',
    accent: '#C18686',
    onPrimary: '#FFFDF0',
    light: { bg: '#F6F4F1', bg2: '#F1EAE2', surface: '#FEFEFE', surfaceAlt: '#F2F0EE', chipBg: '#EAE1D7', chipText: '#735126', tabActiveBg: '#E7DCD0', heroFrom: '#F4D8D7', heroTo: '#F4ECE1', cardPinkFrom: '#F4D8D7', cardPinkTo: '#F4ECE1', cardTealFrom: '#F4F0EB', cardTealTo: '#FAF9F7' },
    dark: { bg: '#251D13', bg2: '#392B18', surface: '#3F3427', surfaceAlt: '#332A1E', chipBg: '#59452C', chipText: '#E8CFB0', tabActiveBg: '#59452C', heroFrom: '#512A2A', heroTo: '#433523', cardPinkFrom: '#512A2A', cardPinkTo: '#433523', cardTealFrom: '#3B2F21', cardTealTo: '#4A3C2B' },
  },
  'telecharger-14': {
    key: 'telecharger-14',
    label: "Télécharger (14)",
    image: require('../../assets/hero/telecharger-14.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA4AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/ANK0jbcARj68Vz2O1yRppJ5fHAz70bGTaYsV4HTcv3Typ9aFK4cpjglpPLLMRjcCauxdiyAxIy2cHj1FPlQtCaEsnfOT+lJRS2E2j//Z",
    primary: '#93572F',
    accent: '#C5828C',
    onPrimary: '#FFFDF0',
    light: { bg: '#F6F3F1', bg2: '#F1E8E2', surface: '#FEFEFE', surfaceAlt: '#F2EFEE', chipBg: '#EADFD7', chipText: '#734526', tabActiveBg: '#E7D9D0', heroFrom: '#F4D7DC', heroTo: '#F4E9E1', cardPinkFrom: '#F4D7DC', cardPinkTo: '#F4E9E1', cardTealFrom: '#F4EFEB', cardTealTo: '#FAF8F7' },
    dark: { bg: '#251A13', bg2: '#392618', surface: '#3F3127', surfaceAlt: '#33271E', chipBg: '#593E2C', chipText: '#E8C7B0', tabActiveBg: '#593E2C', heroFrom: '#512A2F', heroTo: '#433023', cardPinkFrom: '#512A2F', cardPinkTo: '#433023', cardTealFrom: '#3B2B21', cardTealTo: '#4A382B' },
  },
  'telecharger-15': {
    key: 'telecharger-15',
    label: "Télécharger (15)",
    image: require('../../assets/hero/telecharger-15.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIABAAGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/ANL7XaP1mz+FczdTsdKUO5Ygu7eFC6yFse1ZXqX1KcU0Nn12ILgN+Q5rZRk9zN8q2MBcNhi4IHY4Gf5112Oe5Ibl3ZYCBGpB255/Kp5Nbj53sRtKiS+XImzI4cdD/wDXquVMXM0f/9k=",
    primary: '#936B2F',
    accent: '#86A1C1',
    onPrimary: '#FFFDF0',
    light: { bg: '#F6F4F1', bg2: '#F1EBE2', surface: '#FEFEFE', surfaceAlt: '#F2F0EE', chipBg: '#EAE2D7', chipText: '#735426', tabActiveBg: '#E7DED0', heroFrom: '#D7E4F4', heroTo: '#F4ECE1', cardPinkFrom: '#D7E4F4', cardPinkTo: '#F4ECE1', cardTealFrom: '#F4F1EB', cardTealTo: '#FAF9F7' },
    dark: { bg: '#251E13', bg2: '#392C18', surface: '#3F3627', surfaceAlt: '#332B1E', chipBg: '#59472C', chipText: '#E8D2B0', tabActiveBg: '#59472C', heroFrom: '#2A3C51', heroTo: '#433623', cardPinkFrom: '#2A3C51', cardPinkTo: '#433623', cardTealFrom: '#3B3121', cardTealTo: '#4A3E2B' },
  },
  'telecharger-16': {
    key: 'telecharger-16',
    label: "Télécharger (16)",
    image: require('../../assets/hero/telecharger-16.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA4AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/ALcd5YgczD8jXnc8+x38qRC+oW7jgN+QraL5epEk2VJ7mEj5cn8q2VQycDAW/cyAZIUDJ79Kn2SsL2ruTreAhdxkJfpz7/8A6qj2ZfPchmvnCbl3fNngntVqmjN1Gf/Z",
    primary: '#88593A',
    accent: '#C1BB86',
    onPrimary: '#FFFDF0',
    light: { bg: '#F6F3F1', bg2: '#F1E8E2', surface: '#FEFEFE', surfaceAlt: '#F2EFEE', chipBg: '#EADED7', chipText: '#734426', tabActiveBg: '#E7D9D0', heroFrom: '#F4F1D7', heroTo: '#F4E9E1', cardPinkFrom: '#F4F1D7', cardPinkTo: '#F4E9E1', cardTealFrom: '#F4EFEB', cardTealTo: '#FAF8F7' },
    dark: { bg: '#251A13', bg2: '#392518', surface: '#3F3027', surfaceAlt: '#33271E', chipBg: '#593D2C', chipText: '#E8C6B0', tabActiveBg: '#593D2C', heroFrom: '#514D2A', heroTo: '#432F23', cardPinkFrom: '#514D2A', cardPinkTo: '#432F23', cardTealFrom: '#3B2B21', cardTealTo: '#4A372B' },
  },
  'telecharger-17': {
    key: 'telecharger-17',
    label: "Télécharger (17)",
    image: require('../../assets/hero/telecharger-17.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAAwAGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AMmBoiwURq5PACryTXI4zeiZvzRWtjSlgeTCNG3AzyV6UlRqJjdWLKE6RZZGhAdSSQeB+Y+tO007Ni9x62KkUrRoXHLcrk9elWtXYl6K4QyyukgaVzg8fMeOaub2Ih1IFkbDZYkscZJ7c0pDjqf/2Q==",
    primary: '#93632F',
    accent: '#86C1A2',
    onPrimary: '#FFFDF0',
    light: { bg: '#F6F4F1', bg2: '#F1EAE2', surface: '#FEFEFE', surfaceAlt: '#F2F0EE', chipBg: '#EAE1D7', chipText: '#734E26', tabActiveBg: '#E7DCD0', heroFrom: '#D7F4E5', heroTo: '#F4EBE1', cardPinkFrom: '#D7F4E5', cardPinkTo: '#F4EBE1', cardTealFrom: '#F4F0EB', cardTealTo: '#FAF9F7' },
    dark: { bg: '#251C13', bg2: '#392A18', surface: '#3F3427', surfaceAlt: '#33291E', chipBg: '#59432C', chipText: '#E8CDB0', tabActiveBg: '#59432C', heroFrom: '#2A513C', heroTo: '#433423', cardPinkFrom: '#2A513C', cardPinkTo: '#433423', cardTealFrom: '#3B2F21', cardTealTo: '#4A3B2B' },
  },
  'telecharger-18': {
    key: 'telecharger-18',
    label: "Télécharger (18)",
    image: require('../../assets/hero/telecharger-18.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAAwAGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AMmBoiwURq5PACryTXI4zeiZvzRWtjSlgeTCNG3AzyV6UlRqJjdWLKE6RZZGhAdSSQeB+Y+tO007Ni9x62KkUrRoXHLcrk9elWtXYl6K4QyyukgaVzg8fMeOaub2Ih1IFkbDZYkscZJ7c0pDjqf/2Q==",
    primary: '#93632F',
    accent: '#86C1A2',
    onPrimary: '#FFFDF0',
    light: { bg: '#F6F4F1', bg2: '#F1EAE2', surface: '#FEFEFE', surfaceAlt: '#F2F0EE', chipBg: '#EAE1D7', chipText: '#734E26', tabActiveBg: '#E7DCD0', heroFrom: '#D7F4E5', heroTo: '#F4EBE1', cardPinkFrom: '#D7F4E5', cardPinkTo: '#F4EBE1', cardTealFrom: '#F4F0EB', cardTealTo: '#FAF9F7' },
    dark: { bg: '#251C13', bg2: '#392A18', surface: '#3F3427', surfaceAlt: '#33291E', chipBg: '#59432C', chipText: '#E8CDB0', tabActiveBg: '#59432C', heroFrom: '#2A513C', heroTo: '#433423', cardPinkFrom: '#2A513C', cardPinkTo: '#433423', cardTealFrom: '#3B2F21', cardTealTo: '#4A3B2B' },
  },
  'telecharger-19': {
    key: 'telecharger-19',
    label: "Télécharger (19)",
    image: require('../../assets/hero/telecharger-19.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA4AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AKVprrRYMkMRXvyc1zyhfZm6n3QXGuRSEsbRCB3Bpxi11HpN2sZz3hunYXKZtydyomBj05rRebCUktIopRysMEHj0oaJ5mkrseJeBjvS5Q9qweQFeRn2zTSM27n/2Q==",
    primary: '#6E743E',
    accent: '#D67181',
    onPrimary: '#FFFDF0',
    light: { bg: '#F5F6F1', bg2: '#EFF1E2', surface: '#FEFEFE', surfaceAlt: '#F1F2EE', chipBg: '#E8EAD7', chipText: '#5D6321', tabActiveBg: '#E4E7D0', heroFrom: '#F4D7DC', heroTo: '#F2F4E1', cardPinkFrom: '#F4D7DC', cardPinkTo: '#F2F4E1', cardTealFrom: '#F3F4EB', cardTealTo: '#FAFAF7' },
    dark: { bg: '#232513', bg2: '#363918', surface: '#3D3F27', surfaceAlt: '#31331E', chipBg: '#54592C', chipText: '#E2E8B0', tabActiveBg: '#54592C', heroFrom: '#512A30', heroTo: '#404323', cardPinkFrom: '#512A30', cardPinkTo: '#404323', cardTealFrom: '#383B21', cardTealTo: '#474A2B' },
  },
  'telecharger-2': {
    key: 'telecharger-2',
    label: "Télécharger (2)",
    image: require('../../assets/hero/telecharger-2.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIABAAGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AKFpdTQEB/KkPUMr4YU44l7MxdFdDRhvwyl3gLtzn5gQa6PaJrS/3GXLrqUbq9kmJSNEgz/EzA1hPEtaJGipLdj4cMuUAB/vZz/KvOk3F7naveQ8ymILiVWGM8Agf41anNrdkuKW5G5WdOYzuzyrgjPpim5SUveeg42a91H/2Q==",
    primary: '#2F6893',
    accent: '#A6D671',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F4F6', bg2: '#E2EAF1', surface: '#FEFEFE', surfaceAlt: '#EEF0F2', chipBg: '#D7E2EA', chipText: '#265273', tabActiveBg: '#D0DDE7', heroFrom: '#E6F4D7', heroTo: '#E1ECF4', cardPinkFrom: '#E6F4D7', cardPinkTo: '#E1ECF4', cardTealFrom: '#EBF0F4', cardTealTo: '#F7F9FA' },
    dark: { bg: '#131D25', bg2: '#182B39', surface: '#27353F', surfaceAlt: '#1E2A33', chipBg: '#2C4659', chipText: '#B0D0E8', tabActiveBg: '#2C4659', heroFrom: '#3E512A', heroTo: '#233543', cardPinkFrom: '#3E512A', cardPinkTo: '#233543', cardTealFrom: '#21303B', cardTealTo: '#2B3D4A' },
  },
  'telecharger-20': {
    key: 'telecharger-20',
    label: "Télécharger (20)",
    image: require('../../assets/hero/telecharger-20.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA4AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AHJ4itxx5b/p/jQ6U1szpVWk+gN4kts8xv8ApVKlPuJ1afYa2v2zDmGX8h/jWipS7kOrDsczCvmYLE7RnI6U4vmlZ7HNsP8ANVTwgGRWq5eflsF9LjDIxXnoefes4uUouXmD3sf/2Q==",
    primary: '#7E446E',
    accent: '#CE7886',
    onPrimary: '#FFFDF0',
    light: { bg: '#F6F1F5', bg2: '#F1E2ED', surface: '#FEFEFE', surfaceAlt: '#F2EEF1', chipBg: '#EAD7E5', chipText: '#73265E', tabActiveBg: '#E7D0E0', heroFrom: '#F4D7DC', heroTo: '#F4E1EF', cardPinkFrom: '#F4D7DC', cardPinkTo: '#F4E1EF', cardTealFrom: '#F4EBF2', cardTealTo: '#FAF7F9' },
    dark: { bg: '#251320', bg2: '#391830', surface: '#3F2738', surfaceAlt: '#331E2E', chipBg: '#592C4C', chipText: '#E8B0D9', tabActiveBg: '#592C4C', heroFrom: '#512A30', heroTo: '#43233A', cardPinkFrom: '#512A30', cardPinkTo: '#43233A', cardTealFrom: '#3B2134', cardTealTo: '#4A2B41' },
  },
  'telecharger-21': {
    key: 'telecharger-21',
    label: "Télécharger (21)",
    image: require('../../assets/hero/telecharger-21.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIABAAGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AMtYDnkVsmmS00Tx2+6hsajczdfjEawjPzc8e3FZyZbVjYhIIBODWXMb8iJbK6t7rcInzs4OeKHJocYwexneKIsxQ4wW3ccc0RlcirGyP//Z",
    primary: '#44527E',
    accent: '#C1869B',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F2F6', bg2: '#E2E6F1', surface: '#FEFEFE', surfaceAlt: '#EEEFF2', chipBg: '#D7DCEA', chipText: '#263973', tabActiveBg: '#D0D6E7', heroFrom: '#F4D7E2', heroTo: '#E1E6F4', cardPinkFrom: '#F4D7E2', cardPinkTo: '#E1E6F4', cardTealFrom: '#EBEDF4', cardTealTo: '#F7F8FA' },
    dark: { bg: '#131825', bg2: '#182139', surface: '#272D3F', surfaceAlt: '#1E2333', chipBg: '#2C3759', chipText: '#B0BEE8', tabActiveBg: '#2C3759', heroFrom: '#512A38', heroTo: '#232B43', cardPinkFrom: '#512A38', cardPinkTo: '#232B43', cardTealFrom: '#21273B', cardTealTo: '#2B334A' },
  },
  'telecharger-22': {
    key: 'telecharger-22',
    label: "Télécharger (22)",
    image: require('../../assets/hero/telecharger-22.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA8AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AKB03jpWvOY8oxtNxnNDqIpU2ytLZ7eo4pc1x2sB192+VXYe5Qf41z2kdN4Eaay7Mqku4GSeMZA5Pf0oaYLlIJNV3gfeBPXgCqsyHyn/2Q==",
    primary: '#2F6493',
    accent: '#D67271',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F4F6', bg2: '#E2EAF1', surface: '#FEFEFE', surfaceAlt: '#EEF0F2', chipBg: '#D7E1EA', chipText: '#264F73', tabActiveBg: '#D0DCE7', heroFrom: '#F4D8D7', heroTo: '#E1EBF4', cardPinkFrom: '#F4D8D7', cardPinkTo: '#E1EBF4', cardTealFrom: '#EBF0F4', cardTealTo: '#F7F9FA' },
    dark: { bg: '#131D25', bg2: '#182A39', surface: '#27343F', surfaceAlt: '#1E2933', chipBg: '#2C4459', chipText: '#B0CEE8', tabActiveBg: '#2C4459', heroFrom: '#512A2A', heroTo: '#233443', cardPinkFrom: '#512A2A', cardPinkTo: '#233443', cardTealFrom: '#212F3B', cardTealTo: '#2B3C4A' },
  },
  'telecharger-23': {
    key: 'telecharger-23',
    label: "Télécharger (23)",
    image: require('../../assets/hero/telecharger-23.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIABAAGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AOYFvEIPkmRxnPUgj8KXUroX9MtEltlllnVY1wHUvtOM+p4FQ2m7MpqSV4oSe2+zCWNGVt6DkntkHg9KzdnP0LSfIYSOUOVOOMV0GJq6NI0s8duZgse4MwKjBGfesppblqTZHqN/NM+Gyo7DJ6Uo01e43JqPKf/Z",
    primary: '#93522F',
    accent: '#71D3D6',
    onPrimary: '#FFFDF0',
    light: { bg: '#F6F3F1', bg2: '#F1E7E2', surface: '#FEFEFE', surfaceAlt: '#F2EFEE', chipBg: '#EADED7', chipText: '#734126', tabActiveBg: '#E7D8D0', heroFrom: '#D7F3F4', heroTo: '#F4E8E1', cardPinkFrom: '#D7F3F4', cardPinkTo: '#F4E8E1', cardTealFrom: '#F4EEEB', cardTealTo: '#FAF8F7' },
    dark: { bg: '#251913', bg2: '#392418', surface: '#3F2F27', surfaceAlt: '#33261E', chipBg: '#593B2C', chipText: '#E8C3B0', tabActiveBg: '#593B2C', heroFrom: '#2A5051', heroTo: '#432E23', cardPinkFrom: '#2A5051', cardPinkTo: '#432E23', cardTealFrom: '#3B2A21', cardTealTo: '#4A362B' },
  },
  'telecharger-3': {
    key: 'telecharger-3',
    label: "Télécharger (3)",
    image: require('../../assets/hero/telecharger-3.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA0AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AMKysJDIiSTLAD/Gw/Ss2k2Z3TL6WhjcGGVbhADzGM81EoXJYy9LIoJDRr0wUxUKkxuzZlxahcQBQjjaMcFR6V1JJD5UzSs55LlnZ2xtUHbk4zn61SimQ1YfrcaxLE20HI7ZFKcbWCB//9k=",
    primary: '#458033',
    accent: '#86C1A7',
    onPrimary: '#FFFDF0',
    light: { bg: '#F2F6F1', bg2: '#E5F1E2', surface: '#FEFEFE', surfaceAlt: '#EFF2EE', chipBg: '#DCEAD7', chipText: '#397326', tabActiveBg: '#D5E7D0', heroFrom: '#D7F4E7', heroTo: '#E6F4E1', cardPinkFrom: '#D7F4E7', cardPinkTo: '#E6F4E1', cardTealFrom: '#EDF4EB', cardTealTo: '#F8FAF7' },
    dark: { bg: '#172513', bg2: '#203918', surface: '#2D3F27', surfaceAlt: '#23331E', chipBg: '#37592C', chipText: '#BDE8B0', tabActiveBg: '#37592C', heroFrom: '#2A5140', heroTo: '#2A4323', cardPinkFrom: '#2A5140', cardPinkTo: '#2A4323', cardTealFrom: '#273B21', cardTealTo: '#334A2B' },
  },
  'telecharger-4': {
    key: 'telecharger-4',
    label: "Télécharger (4)",
    image: require('../../assets/hero/telecharger-4.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIABAAGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AOfKqZVLugJGDhs1EZ2Rmop7itE3BjO9Ocle1VzpuxLjZXEaRVwqjjqaLXGiWbyV8swRmMk8kuGz+Has1NvZDiu5pQQWGcm3KNjnEw/xolO3QVn3I57fTAcbWH/Awf601OT6BY//2Q==",
    primary: '#2B7688',
    accent: '#82C4AB',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F5F6', bg2: '#E2EEF1', surface: '#FEFEFE', surfaceAlt: '#EEF1F2', chipBg: '#D7E6EA', chipText: '#266473', tabActiveBg: '#D0E2E7', heroFrom: '#D7F4E9', heroTo: '#E1F0F4', cardPinkFrom: '#D7F4E9', cardPinkTo: '#E1F0F4', cardTealFrom: '#EBF3F4', cardTealTo: '#F7F9FA' },
    dark: { bg: '#132225', bg2: '#183339', surface: '#273B3F', surfaceAlt: '#1E2F33', chipBg: '#2C5059', chipText: '#B0DDE8', tabActiveBg: '#2C5059', heroFrom: '#2A5142', heroTo: '#233D43', cardPinkFrom: '#2A5142', cardPinkTo: '#233D43', cardTealFrom: '#21363B', cardTealTo: '#2B444A' },
  },
  'telecharger-5': {
    key: 'telecharger-5',
    label: "Télécharger (5)",
    image: require('../../assets/hero/telecharger-5.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA4AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AObkijuIHnX92pzgfjirsTcXSYYJgyyqC2eMnAI+vrQgZJPaw29nL5pIcSEJnqRRpYNbkEFuTCwdsqmG2djRYLl95/Lt2YFtoGCo4piJbZI7rS0MwLckfTn/AAFNbCejP//Z",
    primary: '#445D7E',
    accent: '#CB937C',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F3F6', bg2: '#E2E8F1', surface: '#FEFEFE', surfaceAlt: '#EEEFF2', chipBg: '#D7DFEA', chipText: '#264773', tabActiveBg: '#D0DAE7', heroFrom: '#F4E0D7', heroTo: '#E1E9F4', cardPinkFrom: '#F4E0D7', cardPinkTo: '#E1E9F4', cardTealFrom: '#EBEFF4', cardTealTo: '#F7F8FA' },
    dark: { bg: '#131B25', bg2: '#182739', surface: '#27313F', surfaceAlt: '#1E2733', chipBg: '#2C3F59', chipText: '#B0C8E8', tabActiveBg: '#2C3F59', heroFrom: '#51352A', heroTo: '#233143', cardPinkFrom: '#51352A', cardPinkTo: '#233143', cardTealFrom: '#212C3B', cardTealTo: '#2B394A' },
  },
  'telecharger-6': {
    key: 'telecharger-6',
    label: "Télécharger (6)",
    image: require('../../assets/hero/telecharger-6.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA0AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AMa3umSAIS5A6Yboe1YWdyi4tz5bKY5WAUAlWYE59qid2ProbUOshbfEiK0m3qwxXPq9DZNHI+ayMFU9e/eu+MEmczZPFO0QGAM5IyKmUVJ2KW1yweY8ksRuAxmko2KR/9k=",
    primary: '#7E6944',
    accent: '#C1D671',
    onPrimary: '#FFFDF0',
    light: { bg: '#F6F4F1', bg2: '#F1ECE2', surface: '#FEFEFE', surfaceAlt: '#F2F0EE', chipBg: '#EAE3D7', chipText: '#735826', tabActiveBg: '#E7DFD0', heroFrom: '#EEF4D7', heroTo: '#F4EDE1', cardPinkFrom: '#EEF4D7', cardPinkTo: '#F4EDE1', cardTealFrom: '#F4F1EB', cardTealTo: '#FAF9F7' },
    dark: { bg: '#251F13', bg2: '#392E18', surface: '#3F3727', surfaceAlt: '#332C1E', chipBg: '#59492C', chipText: '#E8D4B0', tabActiveBg: '#59492C', heroFrom: '#49512A', heroTo: '#433823', cardPinkFrom: '#49512A', cardPinkTo: '#433823', cardTealFrom: '#3B3221', cardTealTo: '#4A3F2B' },
  },
  'telecharger-7': {
    key: 'telecharger-7',
    label: "Télécharger (7)",
    image: require('../../assets/hero/telecharger-7.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA4AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AOYXa4LBQOCBj1pwjYJyu9C1p8MLRiOVBI4cP93kD0NYVXJM3oqMkTalCoCPGAVJ5wwwPoKKNR/DIK9JfFEyoZyIizjcQQOmOK6UzlaH/bXjDmFmAfHXqCDkc1E4qWrNIScdETXGqGWI4TDtwx46+tYxpWZtKtdWR//Z",
    primary: '#416480',
    accent: '#D68E71',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F4F6', bg2: '#E2EAF1', surface: '#FEFEFE', surfaceAlt: '#EEF0F2', chipBg: '#D7E1EA', chipText: '#265073', tabActiveBg: '#D0DCE7', heroFrom: '#F4E0D7', heroTo: '#E1EBF4', cardPinkFrom: '#F4E0D7', cardPinkTo: '#E1EBF4', cardTealFrom: '#EBF0F4', cardTealTo: '#F7F9FA' },
    dark: { bg: '#131D25', bg2: '#182A39', surface: '#27343F', surfaceAlt: '#1E2A33', chipBg: '#2C4459', chipText: '#B0CEE8', tabActiveBg: '#2C4459', heroFrom: '#51352A', heroTo: '#233443', cardPinkFrom: '#51352A', cardPinkTo: '#233443', cardTealFrom: '#212F3B', cardTealTo: '#2B3C4A' },
  },
  'telecharger-8': {
    key: 'telecharger-8',
    label: "Télécharger (8)",
    image: require('../../assets/hero/telecharger-8.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA4AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AKNpb2X2yE7FaNicljlRx61zxlK9mdUoq2hcubOI3MlxbLhyMA8AD6VpHERpys0Zzw7nG6ZUfymtlFz+7JUEkc5/Gjm5nc64QUYJbFGAqbKZCCVQE7c8V1xpwtzW1PJlUnflvoW9NnFpD5JXfkbgf5g1wVIczuetCNlYpWxa7vjCpaNdzEc5Iq5e5G5hGTcuW5//2Q==",
    primary: '#932F43',
    accent: '#D6A271',
    onPrimary: '#FFFDF0',
    light: { bg: '#F6F1F2', bg2: '#F1E2E5', surface: '#FEFEFE', surfaceAlt: '#F2EEEE', chipBg: '#EAD7DB', chipText: '#732636', tabActiveBg: '#E7D0D4', heroFrom: '#F4E5D7', heroTo: '#F4E1E5', cardPinkFrom: '#F4E5D7', cardPinkTo: '#F4E1E5', cardTealFrom: '#F4EBED', cardTealTo: '#FAF7F8' },
    dark: { bg: '#251317', bg2: '#39181F', surface: '#3F272C', surfaceAlt: '#331E22', chipBg: '#592C35', chipText: '#E8B0BB', tabActiveBg: '#592C35', heroFrom: '#513D2A', heroTo: '#432329', cardPinkFrom: '#513D2A', cardPinkTo: '#432329', cardTealFrom: '#3B2126', cardTealTo: '#4A2B32' },
  },
  'telecharger-9': {
    key: 'telecharger-9',
    label: "Télécharger (9)",
    image: require('../../assets/hero/telecharger-9.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA0AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AOdtZcN5Z2xMCPvGoae6L5o21Nu2vC+I1eNmBwHzw3scVEbrV/cKq05WiU9TeRVaJ/LXzMEIGB5Heqjy3uglzyS5jEgZWO113e+ea1sQacLBYMsCckAYOCPyp6sWxXuY41UttJ+bHXmlZofNzM//2Q==",
    primary: '#3C6A86',
    accent: '#C18694',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F4F6', bg2: '#E2EBF1', surface: '#FEFEFE', surfaceAlt: '#EEF0F2', chipBg: '#D7E3EA', chipText: '#265673', tabActiveBg: '#D0DEE7', heroFrom: '#F4D7DE', heroTo: '#E1EDF4', cardPinkFrom: '#F4D7DE', cardPinkTo: '#E1EDF4', cardTealFrom: '#EBF1F4', cardTealTo: '#F7F9FA' },
    dark: { bg: '#131E25', bg2: '#182D39', surface: '#27363F', surfaceAlt: '#1E2B33', chipBg: '#2C4859', chipText: '#B0D3E8', tabActiveBg: '#2C4859', heroFrom: '#512A33', heroTo: '#233743', cardPinkFrom: '#512A33', cardPinkTo: '#233743', cardTealFrom: '#21313B', cardTealTo: '#2B3E4A' },
  },
  'hero-31': {
    key: 'hero-31',
    label: "⛰️🌿🌱🌸",
    image: require('../../assets/hero/hero-31.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIAA4AGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/ALc8tssYcSKsnTG/b+FY0m7+RvNpIgfW7fIXABU8OOR7967YtdWckqi6Cf2np06jzbjJ7Ad63U1DWDOaa53aZV8uIt9zJ6/Ma+a5p9y/aN7B5cbdIk96OaS6ikpLqN/0cHattHuHfFO89+ZhG7P/2Q==",
    primary: '#2F6393',
    accent: '#94D671',
    onPrimary: '#FFFDF0',
    light: { bg: '#F1F4F6', bg2: '#E2EAF1', surface: '#FEFEFE', surfaceAlt: '#EEF0F2', chipBg: '#D7E1EA', chipText: '#264E73', tabActiveBg: '#D0DCE7', heroFrom: '#E1F4D7', heroTo: '#E1EBF4', cardPinkFrom: '#E1F4D7', cardPinkTo: '#E1EBF4', cardTealFrom: '#EBF0F4', cardTealTo: '#F7F9FA' },
    dark: { bg: '#131C25', bg2: '#182939', surface: '#27333F', surfaceAlt: '#1E2933', chipBg: '#2C4359', chipText: '#B0CDE8', tabActiveBg: '#2C4359', heroFrom: '#37512A', heroTo: '#233443', cardPinkFrom: '#37512A', cardPinkTo: '#233443', cardTealFrom: '#212E3B', cardTealTo: '#2B3B4A' },
  },
  'bloom-with-every-sunrise': {
    key: 'bloom-with-every-sunrise',
    label: "🌸 Bloom with Every Sunrise 🌅",
    image: require('../../assets/hero/bloom-with-every-sunrise.jpg'),
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm4BExQUGxcbNB0dNG5JPklubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubv/AABEIABAAGAMBEQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AMewU3dwYSH4Ykn0ArCTsj0/acyt1NuPRn8vzArlsk4JHX3z2qOdCdVN2ZpafoQVM3UY4A2lSf5HoelJt7mU6/8AKclph8qSSSVVG45GXxj8qc+iQ4xfc10vWwQpLDHOJWORWZag31LMurSG3VAr5HfzT/hUcjfUtUnukj//2Q==",
    primary: '#9F9332',
    accent: '#D67471',
    onPrimary: '#232020',
    light: { bg: '#F6F5F1', bg2: '#F1EFE2', surface: '#FEFEFE', surfaceAlt: '#F2F1EE', chipBg: '#EAE8D7', chipText: '#635C21', tabActiveBg: '#E7E4D0', heroFrom: '#F4D9D7', heroTo: '#F4F2E1', cardPinkFrom: '#F4D9D7', cardPinkTo: '#F4F2E1', cardTealFrom: '#F4F3EB', cardTealTo: '#FAFAF7' },
    dark: { bg: '#252313', bg2: '#393518', surface: '#3F3D27', surfaceAlt: '#33311E', chipBg: '#59542C', chipText: '#E8E2B0', tabActiveBg: '#59542C', heroFrom: '#512B2A', heroTo: '#434023', cardPinkFrom: '#512B2A', cardPinkTo: '#434023', cardTealFrom: '#3B3821', cardTealTo: '#4A472B' },
  },
};

/** Images habituelles (rotation toute l'année hors décembre). */
export const HERO_KEYS: string[] = Object.keys(HERO_THEMES).filter((k) => !HERO_THEMES[k].season);
/** Images de Noël en rotation pendant décembre (hors images datées). */
export const NOEL_HERO_KEYS: string[] = Object.keys(HERO_THEMES).filter(
  (k) => HERO_THEMES[k].season === 'noel' && !HERO_THEMES[k].onlyOn,
);
/** Images réservées à une date précise : date ISO → clé. */
export const DATED_HERO_KEYS: Record<string, string> = Object.fromEntries(
  Object.keys(HERO_THEMES)
    .filter((k) => HERO_THEMES[k].onlyOn)
    .map((k) => [HERO_THEMES[k].onlyOn as string, k]),
);
export const DEFAULT_HERO_KEY: string | null = HERO_KEYS[0] ?? null;
