import prompt from "prompt";
import promptQRCode from "../../prompts-schema/prompt-qrcode.js";
import handle from "./hendle.js"; // nome padronizado

async function createQRCode() {
  prompt.start(); // iniciar antes
  prompt.get(promptQRCode, handle);
}

export default createQRCode;
