import type { FunctionPlotOptions, PolarOptions } from './types';
import type { ChartMeta } from './chart';
/** Reject domains, ticks and axis types that cannot define a polar grid. */
export declare function validatePolarOptions(options: FunctionPlotOptions): void;
/** Expand the narrower domain around its center so both axes use the same units per pixel. */
export declare function getPolarDomains(xDomain: number[], yDomain: number[], width: number, height: number): {
    xDomain: number[];
    yDomain: number[];
};
/** Find the nearest and farthest distances from the origin to a rectangular viewport. */
export declare function getPolarRadiusDomain(xDomain: number[], yDomain: number[]): [number, number];
/**
 * Select radial ticks inside the configured and visible radius bounds.
 * Automatic ticks target roughly 50 pixels of spacing; explicit ticks take precedence.
 */
export declare function getPolarRadii(polar: PolarOptions, visibleDomain: [number, number], pixelsPerUnit?: number): number[];
/** Normalize explicit angles or distribute a tick count over one revolution. */
export declare function getPolarAngles(polar: PolarOptions): number[];
/** Format common multiples of pi as fractions, falling back to decimal radians. */
export declare function formatPolarAngle(angle: number, unit: 'radians' | 'degrees'): string;
/**
 * Intersect a ray from center with the viewport rectangle. For each axis,
 * solve 0 <= center + direction * distance <= extent, then intersect the two
 * distance intervals with distance >= 0.
 *
 *       +---------+  viewport
 *       |    /    |
 *       |   /     |  ray enters at start and leaves at end
 *       +--/------+
 *         center
 */
export declare function getPolarRayInterval(center: [number, number], direction: [number, number], width: number, height: number): number[];
/** Select the outermost visible ring from ascending pixel radii and anchor its label away from the ray. */
export declare function getPolarLabelLayout(center: [number, number], direction: [number, number], radii: number[], width: number, height: number): {
    position: [number, number];
    textAnchor: string;
};
/** Render clipped circles/rays, with angular labels fitted inside the SVG viewport. */
export declare function renderPolarGrid(canvas: any, meta: ChartMeta, options: FunctionPlotOptions): void;
