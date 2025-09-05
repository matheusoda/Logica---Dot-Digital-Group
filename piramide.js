const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Função para criar uma linha de pirâmide
function makeLine(char, width, emptyLeft = 0) {
  return " ".repeat(emptyLeft) + char.repeat(width);
}

// Função para desenhar a pirâmide
function drawPyramid(height, char, count, inverted = false) {
  const lines = [];
  for (let i = 1; i <= height; i++) {
    const lineNum = inverted ? height - i + 1 : i;
    let line = "";

    for (let p = 0; p < count; p++) {
      let spaces = height - lineNum;
      let chars = 2 * lineNum - 1;
      if (p === 0 && count > 1) {
        // primeira pirâmide invisível
        line += " ".repeat(chars + spaces);
      } else {
        line += " ".repeat(spaces) + char.repeat(chars);
      }
      line += " "; // espaço entre pirâmides
    }
    lines.push(line);
  }
  return lines.join("\n");
}

// Perguntas sequenciais
rl.question("Altura da pirâmide: ", (heightInput) => {
  const height = parseInt(heightInput);

  rl.question("Caractere da pirâmide: ", (char) => {
    rl.question("Quantas pirâmides na mesma linha (1,2,3)? ", (countInput) => {
      const count = parseInt(countInput);

      rl.question("Pirâmide normal ou invertida? (n/i): ", (direction) => {
        const inverted = direction.toLowerCase() === "i";

        const output = drawPyramid(height, char, count, inverted);
        console.log("\n" + output);

        console.log(`\nTotal de linhas: ${height * count}`);
        rl.close();
      });
    });
  });
});
