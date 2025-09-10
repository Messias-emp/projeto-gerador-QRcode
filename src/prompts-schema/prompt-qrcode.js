import chalk from "chalk";

const createQRCode = [
  {
    name: "link",
    description: chalk.yellow("Digite o link pra gerar o QR-Code"),
    required: true,
  },
  {
    name: "type",
    description: chalk.yellow(
      "Escolha entre o tipo de QR-CODE (1 - NORMAL ou 2 - TERMINAL)"
    ),
    pattern: /^[1-2]$/,
    message: "Escolha 1 ou 2",
    required: true,
  },
];

export default createQRCode;
