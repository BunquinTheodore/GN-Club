/**
 * The hero's wall of event photos: rows of slanted tiles drift past in turn left and right, and now and then a tile flips
 * from an event picture to a person's reaction, or back.
 */

/** Two sheets with the same event photos in the same order, as photos and as posters. */
const SHEETS = { small: ["wall-photo-3-small", "wall-poster-3-small"], large: ["wall-photo-3", "wall-poster-3"] };
/** The reaction faces a tile turns into, on sheets of their own with the same number of columns. */
const FACE_SHEETS = { small: "faces-react-small", large: "faces-react" };
const FACE_COUNT = 26;
const SHEET_COLUMNS = 10;
const PHOTOS = 60;

const MAX_ROWS = 7;
/** How far the top of a tile leans to the right, as a part of its height. */
const LEAN = 0.2126;
const GAP_PX = 5;
const MAX_PIXEL_RATIO = 1.5;
const BACKGROUND = "#0d110c";

/** Tile heights per second. */
const DRIFT = 0.13;
const FLIP_SECONDS = 0.45;
const SECONDS_BETWEEN_FLIPS = 0.22;
/** The wave after a press: seconds of delay for each tile away from the middle. */
const WAVE_DELAY = 0.07;
const MAX_REMEMBERED_FLIPS = 900;

type Flip = { row: number; column: number; count: number; start: number };

const startsAsPoster = (row: number, column: number) => (((column * 7 + row * 5) % 9) + 9) % 9 < 4;

/** Some tiles show a face from the start, so the mix is there before anything has flipped. */
const startsAsFace = (row: number, column: number) => (((column * 3 + row * 2) % 7) + 7) % 7 < 2;

export function startMosaic(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const dress = matchMedia("(max-width: 700px)").matches ? "small" : "large";
  const sheets = [...SHEETS[dress], FACE_SHEETS[dress]].map((name) => {
    const image = new Image();
    image.onload = build;
    image.src = `/images/crowd/${name}.webp`;
    return image;
  });
  const flips = new Map<string, Flip>();

  let width = 0;
  let height = 0;
  let size = 0;
  let gap = 0;
  let rows = MAX_ROWS;
  let photosPerRow = 0;
  let tiles: HTMLCanvasElement[][] = [];

  let time = 0;
  let lastFrame = 0;
  let nextFlip = 0;
  let frame = 0;
  let visible = false;

  function build() {
    const ratio = Math.min(devicePixelRatio || 1, MAX_PIXEL_RATIO);
    width = canvas.width = Math.round(canvas.clientWidth * ratio);
    height = canvas.height = Math.round(canvas.clientHeight * ratio);
    gap = Math.round(GAP_PX * ratio);
    // As many rows as fit without the same photo showing twice in one row.
    for (rows = MAX_ROWS; rows > 1; rows--) {
      photosPerRow = Math.floor(PHOTOS / rows);
      const pitch = height / rows;
      if (photosPerRow >= Math.ceil((width + pitch * 1.25) / pitch) + 1) break;
    }
    photosPerRow = Math.floor(PHOTOS / rows);
    size = Math.ceil(height / rows) - gap;
    if (size <= 0 || !sheets.every((sheet) => sheet.complete && sheet.naturalWidth)) return;
    // Cutting is the slow part, and dragging a window edge mostly leaves the tile size as it was.
    if (tiles[0]?.[0].height !== size) {
      tiles = sheets.map((sheet, index) => Array.from({ length: index === 2 ? FACE_COUNT : PHOTOS }, (_, photo) => cutTile(sheet, photo, size)));
    }
    draw();
  }

  /** The columns of a row that are in view, and how far the row has drifted. */
  function inView(row: number) {
    const pitch = size + gap;
    const offset = (row % 2 ? -1 : 1) * time * size * DRIFT + row * pitch * LEAN;
    return { offset, first: Math.floor((offset - size * (1 + LEAN)) / pitch), last: Math.ceil((width + offset) / pitch) };
  }

  function draw() {
    if (!tiles.length || !context) return;
    context.fillStyle = BACKGROUND;
    context.fillRect(0, 0, width, height);
    const pitch = size + gap;
    const tileWidth = size * (1 + LEAN);
    for (let row = 0; row * pitch < height; row++) {
      const { offset, first, last } = inView(row);
      for (let column = first; column <= last; column++) {
        const { face, scale } = sideOf(row, column);
        const photo = (row % rows) * photosPerRow + (((column % photosPerRow) + photosPerRow) % photosPerRow);
        const picture = face
          ? tiles[2][(((row * 11 + column * 5) % FACE_COUNT) + FACE_COUNT) % FACE_COUNT]
          : tiles[startsAsPoster(row, column) ? 1 : 0][photo];
        const x = column * pitch - offset + (tileWidth * (1 - scale)) / 2;
        context.drawImage(picture, x, row * pitch, tileWidth * scale, size);
      }
    }
  }

  /** Whether a tile shows a face or its event picture, and how wide it is while it turns. */
  function sideOf(row: number, column: number) {
    const flip = flips.get(`${row}:${column}`);
    const before = startsAsFace(row, column);
    if (!flip) return { face: before, scale: 1 };
    const after = flip.count % 2 ? !before : before;
    const progress = (time - flip.start) / FLIP_SECONDS;
    if (progress >= 1) return { face: after, scale: 1 };
    if (progress < 0) return { face: !after, scale: 1 };
    return { face: progress < 0.5 ? !after : after, scale: Math.abs(Math.cos(progress * Math.PI)) };
  }

  function flip(row: number, column: number, delay: number) {
    const key = `${row}:${column}`;
    flips.set(key, { row, column, count: (flips.get(key)?.count ?? 0) + 1, start: time + delay });
  }

  function forgetFlipsOutOfView() {
    for (const [key, { row, column }] of flips) {
      const { first, last } = inView(row);
      if (column < first || column > last) flips.delete(key);
    }
  }

  function tick(now: number) {
    time += Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    if (time > nextFlip && tiles.length) {
      nextFlip = time + SECONDS_BETWEEN_FLIPS;
      const row = Math.floor((Math.random() * height) / (size + gap));
      const { first, last } = inView(row);
      flip(row, first + Math.floor(Math.random() * (last - first + 1)), 0);
      if (flips.size > MAX_REMEMBERED_FLIPS) forgetFlipsOutOfView();
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  function playOrPause() {
    cancelAnimationFrame(frame);
    if (!visible || reducedMotion.matches) return;
    lastFrame = performance.now();
    frame = requestAnimationFrame(tick);
  }

  const resizing = new ResizeObserver(build);
  resizing.observe(canvas);
  const watching = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    playOrPause();
  });
  watching.observe(canvas);
  reducedMotion.addEventListener("change", playOrPause);

  return {
    flipAll() {
      if (!tiles.length) return;
      const still = reducedMotion.matches;
      for (let row = 0; row * (size + gap) < height; row++) {
        const { first, last } = inView(row);
        const middle = (first + last) / 2;
        for (let column = first; column <= last; column++) {
          flip(row, column, still ? -FLIP_SECONDS : Math.hypot(column - middle, row - 2) * WAVE_DELAY);
        }
      }
      if (still) draw();
    },
    stop() {
      cancelAnimationFrame(frame);
      resizing.disconnect();
      watching.disconnect();
      reducedMotion.removeEventListener("change", playOrPause);
      for (const sheet of sheets) {
        sheet.onload = null;
        sheet.src = "";
      }
      tiles = [];
      flips.clear();
    },
  };
}

/** One photo, cut to the slanted tile shape once so that every frame only has to copy it. */
function cutTile(sheet: HTMLImageElement, photo: number, size: number) {
  const tile = document.createElement("canvas");
  const width = (tile.width = Math.ceil(size * (1 + LEAN)));
  tile.height = size;
  const context = tile.getContext("2d");
  if (!context) return tile;
  context.beginPath();
  context.moveTo(size * LEAN, 0);
  context.lineTo(width, 0);
  context.lineTo(size, size);
  context.lineTo(0, size);
  context.closePath();
  context.clip();
  const square = sheet.naturalWidth / SHEET_COLUMNS;
  const cropHeight = (square * size) / width;
  const left = (photo % SHEET_COLUMNS) * square;
  const top = Math.floor(photo / SHEET_COLUMNS) * square + (square - cropHeight) * 0.3;
  context.drawImage(sheet, left, top, square, cropHeight, 0, 0, width, size);
  return tile;
}
