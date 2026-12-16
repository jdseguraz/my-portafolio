export interface WarpCarouselOptions {
  count: number;
  /** Paints item `item` onto `canvas`; `k` is pixels per card unit (a card is 256 × 320 units). */
  paint: (canvas: HTMLCanvasElement, item: number, k: number) => void;
  glows?: string[];
  /** false hides the coloured glow each card casts above and below the ring. */
  glow?: boolean;
  /** Stage units visible across (default 720); smaller means bigger cards. */
  span?: number;
  background?: string;
  warp?: number;
  trail?: number;
  autoplay?: boolean;
  interval?: number;
  step?: number;
  startIndex?: number;
  reducedMotion?: boolean;
  onChange?: (item: number, byUser: boolean) => void;
  onActivate?: (item: number) => void;
}

export interface WarpCarousel {
  next(): void;
  prev(): void;
  repaint(): void;
  setPaused(paused: boolean): void;
  destroy(): void;
}

export function create(root: HTMLElement, options: WarpCarouselOptions): WarpCarousel;
export const CARD_WIDTH: number;
export const CARD_HEIGHT: number;
