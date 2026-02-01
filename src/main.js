import './style.css'
import { getQuote } from './api/quote.js'

document.querySelector('#app').innerHTML = `
  <div class="container">
    <h1>Frases del Día</h1>
    <p id="quote" class="quote">${getQuote()}</p>
    <button id="new-quote">Nueva frase</button>
  </div>
`

document.querySelector('#new-quote').addEventListener('click', () => {
  document.querySelector('#quote').textContent = getQuote();
});
