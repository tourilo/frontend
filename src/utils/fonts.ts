
import { Roboto_Condensed } from "next/font/google";
import localFont from "next/font/local";


export const robotoCondensed = Roboto_Condensed({
    subsets: ["latin"],
    variable: "--font-roboto-condensed",
    display: "swap",
});


export const iranYekanX = localFont({
    src: [
        // Thin 100
        { path: "../fonts/IRANYekanX/Woff2/IRANYekanXFaNum-Thin.woff2", weight: "100", style: "normal" },
        { path: "../fonts/IRANYekanX/Woff/IRANYekanXFaNum-Thin.woff", weight: "100", style: "normal" },

        // UltraLight 200
        { path: "../fonts/IRANYekanX/Woff2/IRANYekanXFaNum-UltraLight.woff2", weight: "200", style: "normal" },
        { path: "../fonts/IRANYekanX/Woff/IRANYekanXFaNum-UltraLight.woff", weight: "200", style: "normal" },

        // Light 300
        { path: "../fonts/IRANYekanX/Woff2/IRANYekanXFaNum-Light.woff2", weight: "300", style: "normal" },
        { path: "../fonts/IRANYekanX/Woff/IRANYekanXFaNum-Light.woff", weight: "300", style: "normal" },

        // Regular 400
        { path: "../fonts/IRANYekanX/Woff2/IRANYekanXFaNum-Regular.woff2", weight: "400", style: "normal" },
        { path: "../fonts/IRANYekanX/Woff/IRANYekanXFaNum-Regular.woff", weight: "400", style: "normal" },

        // Medium 500
        { path: "../fonts/IRANYekanX/Woff2/IRANYekanXFaNum-Medium.woff2", weight: "500", style: "normal" },
        { path: "../fonts/IRANYekanX/Woff/IRANYekanXFaNum-Medium.woff", weight: "500", style: "normal" },

        // DemiBold 600
        { path: "../fonts/IRANYekanX/Woff2/IRANYekanXFaNum-DemiBold.woff2", weight: "600", style: "normal" },
        { path: "../fonts/IRANYekanX/Woff/IRANYekanXFaNum-DemiBold.woff", weight: "600", style: "normal" },

        // Bold 700
        { path: "../fonts/IRANYekanX/Woff2/IRANYekanXFaNum-Bold.woff2", weight: "700", style: "normal" },
        { path: "../fonts/IRANYekanX/Woff/IRANYekanXFaNum-Bold.woff", weight: "700", style: "normal" },

        // ExtraBold 800
        { path: "../fonts/IRANYekanX/Woff2/IRANYekanXFaNum-ExtraBold.woff2", weight: "800", style: "normal" },
        { path: "../fonts/IRANYekanX/Woff/IRANYekanXFaNum-ExtraBold.woff", weight: "800", style: "normal" },

        // Black 900
        { path: "../fonts/IRANYekanX/Woff2/IRANYekanXFaNum-Black.woff2", weight: "900", style: "normal" },
        { path: "../fonts/IRANYekanX/Woff/IRANYekanXFaNum-Black.woff", weight: "900", style: "normal" },

        // ExtraBlack و Heavy (در صورت نیاز → 950)
        { path: "../fonts/IRANYekanX/Woff2/IRANYekanXFaNum-ExtraBlack.woff2", weight: "950", style: "normal" },
        { path: "../fonts/IRANYekanX/Woff/IRANYekanXFaNum-ExtraBlack.woff", weight: "950", style: "normal" },
        { path: "../fonts/IRANYekanX/Woff2/IRANYekanXFaNum-Heavy.woff2", weight: "950", style: "normal" },
        { path: "../fonts/IRANYekanX/Woff/IRANYekanXFaNum-Heavy.woff", weight: "950", style: "normal" },
    ],
    variable: "--font-iranyekanx",
    display: "swap",
});

export const modam = localFont({
    src: [
        { path: "../fonts/Modam/Modam-ExtraLight.ttf", weight: "200", style: "normal" },
        { path: "../fonts/Modam/Modam-Light.ttf", weight: "300", style: "normal" },
        { path: "../fonts/Modam/Modam-Regular.ttf", weight: "400", style: "normal" },
        { path: "../fonts/Modam/Modam-Medium.ttf", weight: "500", style: "normal" },
        { path: "../fonts/Modam/Modam-SemiBold.ttf", weight: "600", style: "normal" },
        { path: "../fonts/Modam/Modam-Bold.ttf", weight: "700", style: "normal" },
        { path: "../fonts/Modam/Modam-ExtraBold.ttf", weight: "800", style: "normal" },
        { path: "../fonts/Modam/Modam-Black.ttf", weight: "900", style: "normal" },
    ],
    variable: "--font-modam",
    display: "swap",
});
