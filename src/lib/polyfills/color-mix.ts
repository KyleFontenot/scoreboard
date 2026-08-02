/**
 * CSS color-mix() Polyfill
 *
 * This polyfill provides JavaScript support for the CSS color-mix() function
 * that allows mixing colors in different color spaces.
 */

export default function colorMixPolyfill() {
  // Helper functions for color parsing and conversion
  const colorUtils = {
    // Parse CSS color value to RGB components
    parseColor: function (colorStr: string): RgbaColor {
      // Create a temporary element to use the browser's color parsing
      const tempEl: HTMLDivElement = document.createElement("div");
      tempEl.style.color = colorStr;
      document.body.appendChild(tempEl);

      // Get computed RGB values
      const computedColor: string = window.getComputedStyle(tempEl).color;
      document.body.removeChild(tempEl);

      // Extract RGB values from computed color string (format: rgb(r, g, b) or rgba(r, g, b, a))
      const rgbMatch: RegExpMatchArray | null = computedColor.match(
        /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/,
      );

      if (rgbMatch) {
        return {
          r: parseInt(rgbMatch[1], 10),
          g: parseInt(rgbMatch[2], 10),
          b: parseInt(rgbMatch[3], 10),
          a: rgbMatch[4] !== undefined ? parseFloat(rgbMatch[4]) : 1,
        };
      }

      // Default to black if parsing fails
      return { r: 0, g: 0, b: 0, a: 1 };
    },

    // Convert RGB to HSL
    rgbToHsl: function (r: number, g: number, b: number) {
      r /= 255;
      g /= 255;
      b /= 255;

      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      let h = 0,
        s,
        l = (max + min) / 2;

      if (max === min) {
        h = s = 0; // achromatic
      } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

        switch (max) {
          case r:
            h = (g - b) / d + (g < b ? 6 : 0);
            break;
          case g:
            h = (b - r) / d + 2;
            break;
          case b:
            h = (r - g) / d + 4;
            break;
        }

        h /= 6;
      }

      return { h: h * 360, s: s * 100, l: l * 100 };
    },

    // Convert HSL to RGB
    hslToRgb: function (h: number, s: number, l: number) {
      h /= 360;
      s /= 100;
      l /= 100;

      let r, g, b;

      if (s === 0) {
        r = g = b = l; // achromatic
      } else {
        const hue2rgb = (p: number, q: number, t: number): number => {
          if (t < 0) t += 1;
          if (t > 1) t -= 1;
          if (t < 1 / 6) return p + (q - p) * 6 * t;
          if (t < 1 / 2) return q;
          if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
          return p;
        };

        const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        const p = 2 * l - q;

        r = hue2rgb(p, q, h + 1 / 3);
        g = hue2rgb(p, q, h);
        b = hue2rgb(p, q, h - 1 / 3);
      }

      return {
        r: Math.round(r * 255),
        g: Math.round(g * 255),
        b: Math.round(b * 255),
      };
    },
  };

  // Add OKLCH color space conversions
  const oklchUtils = {
    // Linear sRGB to Oklab conversion
    linearRgbToOklab: function (r: number, g: number, b: number) {
      // Convert to linear RGB
      r = r / 255;
      g = g / 255;
      b = b / 255;

      // sRGB to linear RGB
      r = r <= 0.04045 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
      g = g <= 0.04045 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4);
      b = b <= 0.04045 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4);

      // Linear RGB to Oklab
      const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
      const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
      const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

      const l_ = Math.cbrt(l);
      const m_ = Math.cbrt(m);
      const s_ = Math.cbrt(s);

      return {
        L: 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
        a: 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
        b: 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
      };
    },

    // Oklab to linear sRGB
    oklabToLinearRgb: function (L: number, A: number, B: number) {
      const l_ = L + 0.3963377774 * A + 0.2158037573 * B;
      const m_ = L - 0.1055613458 * A - 0.0638541728 * B;
      const s_ = L - 0.0894841775 * A - 1.291485548 * B;

      const l = l_ * l_ * l_;
      const m = m_ * m_ * m_;
      const s = s_ * s_ * s_;

      // Linear RGB
      let r = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
      let g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
      let b = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

      // Clamp values
      r = Math.max(0, Math.min(1, r));
      g = Math.max(0, Math.min(1, g));
      b = Math.max(0, Math.min(1, b));

      // Linear RGB to sRGB
      r = r <= 0.0031308 ? 12.92 * r : 1.055 * Math.pow(r, 1 / 2.4) - 0.055;
      g = g <= 0.0031308 ? 12.92 * g : 1.055 * Math.pow(g, 1 / 2.4) - 0.055;
      b = b <= 0.0031308 ? 12.92 * b : 1.055 * Math.pow(b, 1 / 2.4) - 0.055;

      return {
        r: Math.round(r * 255),
        g: Math.round(g * 255),
        b: Math.round(b * 255),
      };
    },

    // Oklab to OKLCH
    oklabToOklch: function (L: number, a: number, b: number) {
      const C = Math.sqrt(a * a + b * b);
      let h = (Math.atan2(b, a) * 180) / Math.PI;

      // Normalize hue to 0-360 range
      if (h < 0) h += 360;

      return { L, C, h };
    },

    // OKLCH to Oklab
    oklchToOklab: function (L: number, C: number, h: number) {
      const hRadians = (h * Math.PI) / 180;
      const a = C * Math.cos(hRadians);
      const b = C * Math.sin(hRadians);

      return { L, a, b };
    },

    // RGB to OKLCH
    rgbToOklch: function (r: number, g: number, b: number) {
      const oklab = this.linearRgbToOklab(r, g, b);
      return this.oklabToOklch(oklab.L, oklab.a, oklab.b);
    },

    // OKLCH to RGB
    oklchToRgb: function (L: number, C: number, h: number) {
      const oklab = this.oklchToOklab(L, C, h);
      return this.oklabToLinearRgb(oklab.L, oklab.a, oklab.b);
    },
  };



  // Main color-mix function
  interface RgbaColor {
    r: number;
    g: number;
    b: number;
    a: number;
  }

  interface HslColor {
    h: number;
    s: number;
    l: number;
  }

  interface OklchColor {
    L: number;
    C: number;
    h: number;
  }

  function colorMix(
    color1: string,
    color2: string,
    percentage: string = "50%",
    colorSpace: string = "srgb"
  ): string {
    // Parse percentage
    let percent: number = parseInt(percentage, 10) / 100;
    if (isNaN(percent)) percent = 0.5;

    // Ensure percentage is between 0 and 1
    percent = Math.max(0, Math.min(1, percent));

    // Parse colors to RGB
    const color1Rgb: RgbaColor = colorUtils.parseColor(color1);
    const color2Rgb: RgbaColor = colorUtils.parseColor(color2);

    let result: string;

    // Mix in specified color space
    switch (colorSpace.toLowerCase()) {
      case "oklch":
        // Convert to OKLCH
        const color1Oklch: OklchColor = oklchUtils.rgbToOklch(
          color1Rgb.r,
          color1Rgb.g,
          color1Rgb.b,
        );
        const color2Oklch: OklchColor = oklchUtils.rgbToOklch(
          color2Rgb.r,
          color2Rgb.g,
          color2Rgb.b,
        );

        // Mix OKLCH values - special handling for hue to ensure shortest path
        const mixedL: number =
          color1Oklch.L + (color2Oklch.L - color1Oklch.L) * percent;
        const mixedC: number =
          color1Oklch.C + (color2Oklch.C - color1Oklch.C) * percent;

        // Handle hue specially - go the shortest way around the circle
        let hueDiff: number = color2Oklch.h - color1Oklch.h;
        if (hueDiff > 180) hueDiff -= 360;
        if (hueDiff < -180) hueDiff += 360;

        const mixedH: number = (color1Oklch.h + hueDiff * percent + 360) % 360;
        const mixedA: number = color1Rgb.a + (color2Rgb.a - color1Rgb.a) * percent;

        // Convert back to RGB
        const mixedRgb: { r: number; g: number; b: number } = oklchUtils.oklchToRgb(mixedL, mixedC, mixedH);

        result =
          mixedA < 1
            ? `rgba(${mixedRgb.r}, ${mixedRgb.g}, ${mixedRgb.b}, ${mixedA.toFixed(2)})`
            : `rgb(${mixedRgb.r}, ${mixedRgb.g}, ${mixedRgb.b})`;
        break;

      case "hsl":
        // Convert to HSL
        const color1Hsl: HslColor = colorUtils.rgbToHsl(
          color1Rgb.r,
          color1Rgb.g,
          color1Rgb.b,
        );
        const color2Hsl: HslColor = colorUtils.rgbToHsl(
          color2Rgb.r,
          color2Rgb.g,
          color2Rgb.b,
        );

        // Mix HSL values
        const mixedHsl_H: number = color1Hsl.h + (color2Hsl.h - color1Hsl.h) * percent;
        const mixedHsl_S: number = color1Hsl.s + (color2Hsl.s - color1Hsl.s) * percent;
        const mixedHsl_L: number = color1Hsl.l + (color2Hsl.l - color1Hsl.l) * percent;
        const mixedHsl_A: number = color1Rgb.a + (color2Rgb.a - color1Rgb.a) * percent;

        // Convert back to RGB
        const mixedHslRgb: { r: number; g: number; b: number } = colorUtils.hslToRgb(
          mixedHsl_H,
          mixedHsl_S,
          mixedHsl_L,
        );

        result =
          mixedHsl_A < 1
            ? `rgba(${mixedHslRgb.r}, ${mixedHslRgb.g}, ${mixedHslRgb.b}, ${mixedHsl_A.toFixed(2)})`
            : `rgb(${mixedHslRgb.r}, ${mixedHslRgb.g}, ${mixedHslRgb.b})`;
        break;

      case "srgb":
      default:
        // Mix RGB values directly
        const mixedR: number = Math.round(
          color1Rgb.r + (color2Rgb.r - color1Rgb.r) * percent,
        );
        const mixedG: number = Math.round(
          color1Rgb.g + (color2Rgb.g - color1Rgb.g) * percent,
        );
        const mixedB: number = Math.round(
          color1Rgb.b + (color2Rgb.b - color1Rgb.b) * percent,
        );
        const mixedSrgb_A: number = color1Rgb.a + (color2Rgb.a - color1Rgb.a) * percent;

        result =
          mixedSrgb_A < 1
            ? `rgba(${mixedR}, ${mixedG}, ${mixedB}, ${mixedSrgb_A.toFixed(2)})`
            : `rgb(${mixedR}, ${mixedG}, ${mixedB})`;
        break;
    }

    return result;
  }

  if (typeof window === "undefined") {
    console.warn("colorMixPolyfill: window is undefined, skipping polyfill.");
  }
  else {
    //@ts-ignore
    window.colorMix = colorMix;
  }
  // Add to global namespace

  // Process all style properties to replace color-mix()
  function processColorMixInStyles() {
    // Process CSS variables first
    const rootStyle = getComputedStyle(document.documentElement);
    const cssVars: { [key: string]: string } = {};

    // Get all CSS variables
    for (let i = 0; i < rootStyle.length; i++) {
      const prop = rootStyle[i];
      if (prop.startsWith("--")) {
        const value = rootStyle.getPropertyValue(prop);
        if (value.includes("color-mix")) {
          const processed = processColorMixString(value);
          document.documentElement.style.setProperty(prop, processed);
          cssVars[prop] = processed;
        }
      }
    }

    // Process inline styles
    document.querySelectorAll('[style*="color-mix"]').forEach((el) => {
      const style = el.getAttribute("style");
      const processed = processColorMixString(style ?? "");
      el.setAttribute("style", processed);
    });

    // Process stylesheets
    Array.from(document.styleSheets).forEach((stylesheet) => {
      try {
        // Skip cross-origin stylesheets which we can't access
        if (
          stylesheet.href &&
          new URL(stylesheet.href).origin !== window.location.origin
        ) {
          return;
        }

        Array.from(stylesheet.cssRules || []).forEach((rule) => {
          if (rule.cssText.includes("color-mix")) {
            processRule(rule);
          }
        });
      } catch (e) {
        console.warn("Could not process stylesheet", e);
      }
    });
  }

  // Process a single CSS rule
  interface CSSStyleRuleLike {
    style?: CSSStyleDeclaration;
    cssRules?: CSSRuleList | CSSRule[];
    cssText?: string;
  }

  function processRule(rule: CSSStyleRuleLike): void {
    // Handle different rule types
    if (rule.style) {
      for (let i = 0; i < rule.style.length; i++) {
        const prop: string = rule.style[i];
        const value: string = rule.style.getPropertyValue(prop);

        if (value.includes("color-mix")) {
          const processed: string = processColorMixString(value);
          rule.style.setProperty(prop, processed);
        }
      }
    } else if (rule.cssRules) {
      // Process nested rules (e.g., media queries)
      Array.from(rule.cssRules).forEach(processRule);
    }
  }



  function processColorMixString(str: string): string {
    const colorMixRegex: RegExp =
      /color-mix\(\s*in\s+([a-z-]+)\s*,\s*([^,]+)\s*,\s*([^)]+)\s*\)/g;

    return str.replace(
      colorMixRegex,
      (
        space: string,
        color1: string,
        color2: string,
      ): string => {
        // Check if color2 has percentage
        let percent: string = "50%";
        let actualColor2: string = color2;

        const percentMatch: RegExpMatchArray | null = color2.match(/\s+([0-9.]+%)/);
        if (percentMatch) {
          percent = percentMatch[1];
          actualColor2 = color2.replace(percentMatch[0], "");
        }

        return colorMix(color1.trim(), actualColor2.trim(), percent, space);
      }
    );
  }

  // Run once. A MutationObserver here would re-walk every stylesheet on
  // every DOM mutation — catastrophic for INP. Dynamically injected styles
  // that contain color-mix() will not be polyfilled; this is acceptable
  // because color-mix() is natively supported in all evergreen browsers
  // since mid-2023, so this polyfill only fires on truly old browsers.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", processColorMixInStyles, {
      once: true,
    });
  } else {
    processColorMixInStyles();
  }
}
