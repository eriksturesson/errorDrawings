import { errorDetails } from "../utils/errorDetails";
import { terminalColours } from "../utils/terminalColours";
export function drawImpaled(error: unknown): void {
  //This error drawing was done before AI went popular, I have written this one with my own hands manualy, with love.
  const { code: errorCode, message: errorString } = errorDetails(error, "xxx");

  let terminalColour = terminalColours();
  console.log(`---------------------------------------`);
  console.log(`------------${terminalColour.BgRed}ERROR CODE ${errorCode}${terminalColour.Reset}-------------`);
  console.log(`${terminalColour.BgRed}ERROR STRING: ${errorString}${terminalColour.Reset}`);
  console.log(`---------------------------------------`);
  console.log(`------------------------${terminalColour.BgGreen}-${terminalColour.Reset}--------------`);
  console.log(`-----------------------${terminalColour.BgGreen}X-X${terminalColour.Reset}-------------`);
  console.log(`----------------------${terminalColour.BgGreen}--L--${terminalColour.Reset}------------`);
  console.log(`-----------------------${terminalColour.BgGreen}---${terminalColour.Reset}-------------`);
  console.log(
    `--------------------${terminalColour.BgGreen}-${terminalColour.Reset}---${terminalColour.BgGreen}-${terminalColour.Reset}---${terminalColour.BgGreen}-${terminalColour.Reset}----------`
  );
  console.log(
    `---------------------${terminalColour.BgGreen}-${terminalColour.Reset}--${terminalColour.BgGreen}-${terminalColour.Reset}--${terminalColour.BgGreen}-${terminalColour.Reset}-----------`
  );
  console.log(`-----------------------${terminalColour.BgGreen}---${terminalColour.Reset}-------------`);
  console.log(`------------------------${terminalColour.BgGreen}-${terminalColour.Reset}--------------`);
  console.log(`------------------------${terminalColour.BgGreen}-${terminalColour.Reset}--------------`);
  console.log(`-----------------------${terminalColour.BgGreen}---${terminalColour.Reset}-------------`);
  console.log(
    `---------------------${terminalColour.BgGreen}-${terminalColour.Reset}--${terminalColour.BgRed}-${terminalColour.Reset}--${terminalColour.BgGreen}-${terminalColour.Reset}-----------`
  );
  console.log(
    `-------------------${terminalColour.BgGreen}-${terminalColour.Reset}---${terminalColour.BgRed}---${terminalColour.Reset}---${terminalColour.BgGreen}-${terminalColour.Reset}---------`
  );
  console.log(`-----------------------${terminalColour.BgRed}---${terminalColour.Reset}-------------`);
  console.log(
    `-----------------${terminalColour.BgGreen}-${terminalColour.Reset}-----${terminalColour.BgRed}---${terminalColour.Reset}-------------`
  );
  console.log(
    `----------------${terminalColour.BgGreen}O-O${terminalColour.Reset}----${terminalColour.BgRed}---${terminalColour.Reset}-------------`
  );
  console.log(
    `---------------${terminalColour.BgGreen}--L--${terminalColour.Reset}---${terminalColour.BgRed}---${terminalColour.Reset}-------------`
  );
  console.log(
    `----------------${terminalColour.BgGreen}---${terminalColour.Reset}---${terminalColour.BgGreen}-${terminalColour.Reset}${terminalColour.BgRed}---${terminalColour.Reset}-------------`
  );
  console.log(
    `-----------------${terminalColour.BgGreen}-${terminalColour.Reset}--${terminalColour.BgGreen}-${terminalColour.Reset}--${terminalColour.BgRed}---${terminalColour.Reset}-------------`
  );
  console.log(
    `----------------${terminalColour.BgGreen}---${terminalColour.Reset}----${terminalColour.BgRed}---${terminalColour.Reset}-------------`
  );
  console.log(
    `-----------------${terminalColour.BgGreen}-${terminalColour.Reset}-${terminalColour.BgGreen}-${terminalColour.Reset}---${terminalColour.BgRed}---${terminalColour.Reset}-------------`
  );
  console.log(
    `-----------------${terminalColour.BgGreen}-${terminalColour.Reset}---${terminalColour.BgGreen}-${terminalColour.Reset}-${terminalColour.BgRed}---${terminalColour.Reset}-------------`
  );
  console.log(
    `----------------${terminalColour.BgGreen}---${terminalColour.Reset}----${terminalColour.BgRed}---${terminalColour.Reset}-------------`
  );
  console.log(
    `---------------${terminalColour.BgGreen}-${terminalColour.Reset}---${terminalColour.BgGreen}-${terminalColour.Reset}---${terminalColour.BgRed}---${terminalColour.Reset}-------------`
  );
  console.log(
    `--------------${terminalColour.BgGreen}-${terminalColour.Reset}-----${terminalColour.BgGreen}-${terminalColour.Reset}--${terminalColour.BgRed}---${terminalColour.Reset}-------------`
  );
  console.log(`-----------------------${terminalColour.BgRed}---${terminalColour.Reset}-------------`);
  console.log(`---------------------------------------`);
}
