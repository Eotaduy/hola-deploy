import { describe, it, expect } from 'vitest'
import { getQuote } from './quote.js'

describe('getQuote', () => {
  it('should return a string', () => {
    const quote = getQuote()
    expect(typeof quote).toBe('string')
  })

  it('should return a non-empty string', () => {
    const quote = getQuote()
    expect(quote.length).toBeGreaterThan(0)
  })

  it('should return one of the predefined quotes', () => {
    const validQuotes = [
      "La vida es lo que pasa mientras haces otros planes.",
      "El único modo de hacer un gran trabajo es amar lo que haces.",
      "No cuentes los días, haz que los días cuenten.",
      "La creatividad es la inteligencia divirtiéndose.",
      "El éxito es ir de fracaso en fracaso sin perder el entusiasmo.",
      "Sé el cambio que quieres ver en el mundo.",
      "La mejor manera de predecir el futuro es crearlo.",
      "Cada día es una nueva oportunidad para cambiar tu vida."
    ]
    const quote = getQuote()
    expect(validQuotes).toContain(quote)
  })

  it('should return different quotes over multiple calls (randomness)', () => {
    const quotes = new Set()
    for (let i = 0; i < 50; i++) {
      quotes.add(getQuote())
    }
    expect(quotes.size).toBeGreaterThan(1)
  })
})
