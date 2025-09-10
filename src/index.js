import prompt from "prompt";
import mainPrompt from "./prompts-schema/prompt-main.js";
import createQRCode from "./serveces/qr-code/create.js";
import createPassword from "./serveces/password/create.js";

async function main() {
  // inicia o prompt
  prompt.start();

  // pede a entrada
  prompt.get(mainPrompt, async (err, result) => {
    if (err) {
      console.error("Erro no prompt:", err);
      return;
    }

    if (result.select == 1) {
      await createQRCode();
    } else if (result.select == 2) {
      await createPassword();
    }
  });
}

main();
