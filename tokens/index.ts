// QXO Design System Tokens — TypeScript
// For programmatic use (pricing calculations, dynamic styles)
// CSS theme tokens are in app/globals.css

export const colors = {
  fg: {
    primary: "#181d27",
    secondary: "#414651",
    tertiary: "#535862",
    quaternary: "#a4a7ae",
    white: "#ffffff",
    disabled: "#a4a7ae",
    brandPrimary: "#004bea",
    brandSecondary: "#0035a8",
    successPrimary: "#079455",
    successSecondary: "#17b26a",
    errorPrimary: "#d92d20",
    errorSecondary: "#f04438",
    warningPrimary: "#dc6803",
  },
  bg: {
    primary: "#ffffff",
    secondary: "#fafafa",
    tertiary: "#f5f5f5",
    brandPrimary: "#004bea",
    brandSubtle: "#eff4ff",
    successSubtle: "#ecfdf3",
    errorSubtle: "#fef3f2",
    warningSubtle: "#fffaeb",
  },
  border: {
    primary: "#d5d7da",
    secondary: "#e9eaeb",
    brand: "#004bea",
    error: "#f04438",
    success: "#17b26a",
  },
  brand: {
    25: "#f5f8ff",
    50: "#eff4ff",
    100: "#d1e0ff",
    200: "#b2ccff",
    300: "#84adff",
    400: "#528bff",
    500: "#004bea",
    600: "#0040c9",
    700: "#0035a8",
    800: "#002987",
    900: "#001d66",
  },
  gray: {
    25: "#fdfdfd",
    50: "#fafafa",
    100: "#f5f5f5",
    200: "#e9eaeb",
    300: "#d5d7da",
    400: "#a4a7ae",
    500: "#717680",
    600: "#535862",
    700: "#414651",
    800: "#252b37",
    900: "#181d27",
  },
  success: {
    50: "#ecfdf3",
    500: "#17b26a",
    600: "#079455",
    700: "#067647",
  },
  error: {
    50: "#fef3f2",
    500: "#f04438",
    600: "#d92d20",
    700: "#b42318",
  },
  warning: {
    50: "#fffaeb",
    500: "#f79009",
    600: "#dc6803",
  },
} as const;

export const spacing = {
  xxs: "2px",
  xs: "4px",
  sm: "6px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  "2xl": "20px",
  "3xl": "24px",
  "4xl": "32px",
  "5xl": "40px",
  "6xl": "48px",
} as const;

export const radius = {
  xs: "4px",
  sm: "6px",
  md: "8px",
  lg: "10px",
  xl: "12px",
  "2xl": "16px",
  full: "9999px",
} as const;

export const typography = {
  displayXs: {
    fontSize: "24px",
    lineHeight: "32px",
    fontWeight: 600,
    fontFamily: "display",
  },
  displaySm: {
    fontSize: "30px",
    lineHeight: "38px",
    fontWeight: 600,
    fontFamily: "display",
  },
  displayMd: {
    fontSize: "36px",
    lineHeight: "44px",
    fontWeight: 600,
    fontFamily: "display",
  },
  textXl: {
    fontSize: "20px",
    lineHeight: "30px",
    fontWeight: 500,
    fontFamily: "display",
  },
  textLg: {
    fontSize: "18px",
    lineHeight: "28px",
    fontWeight: 600,
    fontFamily: "body",
  },
  textMd: {
    fontSize: "16px",
    lineHeight: "24px",
    fontWeight: 400,
    fontFamily: "body",
  },
  textSm: {
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 400,
    fontFamily: "body",
  },
  textXs: {
    fontSize: "12px",
    lineHeight: "18px",
    fontWeight: 400,
    fontFamily: "body",
  },
} as const;
