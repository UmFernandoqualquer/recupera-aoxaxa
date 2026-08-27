let cartas = [
  { nome: "3 de Espadas", valor: 10 },
  { nome: "4 de Copas", valor: 1 },
  { nome: "7 de Ouros", valor: 4 },
  { nome: "A de Paus", valor: 8 },
  { nome: "2 de Copas", valor: 9 }
];

async function selectionSort(array) {
  for (let i = 0; i < array.length - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < array.length; j++) {
      if (array[j].valor < array[minIndex].valor) {
        minIndex = j;
      }
    }
    [array[i], array[minIndex]] = [array[minIndex], array[i]];
    console.clear();
    console.log(`Iteração ${i+1}:`);
    array.forEach((carta, idx) => {
      if (idx === i) {
        console.log(`-> ${carta.nome} (valor ${carta.valor})`);
      } else {
        console.log(`   ${carta.nome} (valor ${carta.valor})`);
      }
    });

    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  console.log("\nOrdenação concluída!");
}

selectionSort(cartas);