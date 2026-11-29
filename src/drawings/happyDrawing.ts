import { errorDetails } from "../utils/errorDetails";
import { terminalColours } from "../utils/terminalColours";

export function drawHappy(error: unknown): void {
  const { code: infoCode, message: infoString } = errorDetails(error, "info");
  const terminalColour = terminalColours();

  console.log(`---------------------------------------`);
  console.log(`------------${terminalColour.BgBlue}INFO CODE ${infoCode}${terminalColour.Reset}-------------`);
  console.log(`${terminalColour.BgBlue}INFO STRING: ${infoString}${terminalColour.Reset}`);
  console.log(`---------------------------------------`);
  console.log(`-------------------${terminalColour.BgBlue}(^_^)${terminalColour.Reset}--------------------`);
  console.log(`------------------${terminalColour.BgBlue}--|||--${terminalColour.Reset}-------------------`);
  console.log(`-------------------${terminalColour.BgBlue}---${terminalColour.Reset}--------------------`);
  console.log(`------------------${terminalColour.BgBlue}-------${terminalColour.Reset}-------------------`);
  console.log(`-------------------${terminalColour.BgBlue}---${terminalColour.Reset}--------------------`);
  console.log(`---------------------------------------`);
}
