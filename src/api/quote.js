const quotes = [
  "La vida es lo que pasa mientras haces otros planes.",
  "El único modo de hacer un gran trabajo es amar lo que haces.",
  "No cuentes los días, haz que los días cuenten.",
  "La creatividad es la inteligencia divirtiéndose.",
  "El éxito es ir de fracaso en fracaso sin perder el entusiasmo.",
  "Sé el cambio que quieres ver en el mundo.",
  "La mejor manera de predecir el futuro es crearlo.",
  "Cada día es una nueva oportunidad para cambiar tu vida."
];

export function getQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}
