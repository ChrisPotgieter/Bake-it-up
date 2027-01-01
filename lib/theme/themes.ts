export const THEME_STORAGE_KEY = "bake-it-up-theme";

export const themes = {
  bakery: {
    id: "bakery",
    label: "Bakery",
    description:"Bake it Original",
    description1: "Delicious treats baked to perfection,",
    description12:"because you deserve the best.",
    landingTitle1:"Baked",
    landingTitle2:"with",
    landingTitle3:"love",
    landingTitle4:"just for you !",
    images: {
      logo: "/Logo.png",
      leftLeaf:"/leftLeaf.png",
      rightLeaf:"/rightLeaf.png",
      landingLeaf:"/leaf.png",
      landingImage:"/cookies.png",
      cookie1:"/chocCookie.png",
      cookie2:"/chockChipCookkieInPlate.png",
      cookie3:"/redVelvetCookies.png",
      longLeaf:"/longLeaf.png",
      banner:"/contactBanner.png"
    },

  },
  christmas: {
    id: "christmas",
    label: "Christmas",
    landingTitle1:"Christmas",
    landingTitle2:"is better",
    landingTitle3:"with",
    landingTitle4:"a little sweetness.",
    description:"Christmas",
    description1: "Celebrate the magic of Christmas with freshly baked cookies,",
     description12:"festive treats and handmade delights.",
    images: {
      logo: "/christmas/christmasLogo.png", 
      leftLeaf:"/christmas/leftChristmasLeaf.png",
      rightLeaf:"/christmas/rightChristmasLeaf.png",
      landingLeaf:"/christmas/rightChristmasLeaf.png",
      landingImage:"/christmas/christmasLanding.png",
      cookie1:"/christmas/christmasCookieLight.png",
       cookie2:"/christmas/christmasCenterCookie.png",
      cookie3:"/christmas/christmasCookieRed.png",
      longLeaf:"/christmas/christmasLongleaf.png",
      banner:"/christmas/ChristmasChalkBanner.png"
    },
  },
} as const;

export type ThemeId = keyof typeof themes;

export const themeList = Object.values(themes);

export const ACTIVE_THEME: ThemeId = "bakery";

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return value === "bakery" || value === "christmas";
}
