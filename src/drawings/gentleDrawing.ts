import { errorDetails } from "../utils/errorDetails";
import { terminalColours } from "../utils/terminalColours";

export function drawGentleError(error: unknown): void {
  const { code: errorCode, message: errorString } = errorDetails(error, "xxx");
  const terminalColour = terminalColours();

  console.log(`---------------------------------------`);
  console.log(`------------${terminalColour.BgYellow}WARNING CODE ${errorCode}${terminalColour.Reset}-----------`);
  console.log(`${terminalColour.BgYellow}WARNING STRING: ${errorString}${terminalColour.Reset}`);
  console.log(`---------------------------------------`);
  console.log(`-------------------${terminalColour.BgYellow}(-_-)${terminalColour.Reset}--------------------`);
  console.log(`------------------${terminalColour.BgYellow}--|||--${terminalColour.Reset}-------------------`);
  console.log(`-------------------${terminalColour.BgYellow}---${terminalColour.Reset}--------------------`);
  console.log(`------------------${terminalColour.BgYellow}-------${terminalColour.Reset}-------------------`);
  console.log(`-------------------${terminalColour.BgYellow}---${terminalColour.Reset}--------------------`);
  console.log(`---------------------------------------`);
}
