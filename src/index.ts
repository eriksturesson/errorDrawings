import { drawGentleError } from "./drawings/gentleDrawing";
import { drawHappy } from "./drawings/happyDrawing";
import { drawImpaled } from "./drawings/impaledDrawing";
import { errorDetails } from "./utils/errorDetails";
export type { CustomError } from "./interfaces/ErrorTypes";
export function drawError(error: unknown): void {
  drawImpaled(error);
}

export function drawWarning(error: unknown): void {
  drawGentleError(error);
}

export function drawInfo(error: unknown): void {
  drawHappy(error);
}

export default function drawLog(error: unknown): void {
  const severity = errorDetails(error, "xxx").severity || "error";

  switch (severity) {
    case "info":
      drawInfo(error);
      break;
    case "warning":
      drawWarning(error);
      break;
    case "critical":
      drawError(error);
      break;
    default:
      drawError(error);
  }
}
