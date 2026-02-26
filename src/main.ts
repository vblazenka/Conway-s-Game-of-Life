// https://www.youtube.com/watch?v=ouipbDkwHWA
// https://websitesetup.org/wp-content/uploads/2015/11/Infopgraphic-CanvasCheatSheet-Final2.pdf

import './style.css'

const PLAY_STATE = {
  PAUSED: "PAUSED",
  PLAYING: "PLAYING"
} as const;

const CELL_LIFE = {
  "ALIVE": "ALIVE",
  "DEAD": "DEAD"
} as const

const CELL_SIZE = 24;

const createCell = ({ x, y, size, ctx }: { x: number, y: number, size: number, ctx: CanvasRenderingContext2D  }) => {
  ctx.fillStyle = "rgba(120, 120, 255, 1)";
  ctx.fillRect(x, y, size, size);
}

const setupGrid = () => {

}

const createCanvas = ({
  width,
  height,
}: {
  width: number,
  height: number,
}): {
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D
} => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (ctx === null) {
    throw new Error("Context already initialized.")
  }

  canvas.setAttribute("width", String(width));
  canvas.setAttribute("height",  String(height));

  ctx.fillStyle = "rgba(255, 255, 255, 1)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  return {
    canvas,
    ctx
  }
}

const createApp = ({
  rootElement,
  width,
  height,
}: {
  rootElement: Element | null,
  width: number,
  height: number,
}) => {
  const { canvas, ctx } = createCanvas({
    width,
    height,
  })

  for (let i = 0; i < width / CELL_SIZE; i++) {
    for (let j = 0; j < height / CELL_SIZE; j++) { 
      // createCell({ x: CELL_SIZE*i, y: CELL_SIZE*j, size: CELL_SIZE, ctx })
    }
  }



  if (!rootElement) {
    throw new Error("Provide correct root element.")
  }

  rootElement.appendChild(canvas)
}

createApp({
  rootElement: document.querySelector("#app"),
  width: 480,
  height: 480,
})