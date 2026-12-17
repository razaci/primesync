const filters = document.querySelector('.filters')
const buttons = [...filters.querySelectorAll('button')]
const cards = [...document.querySelectorAll('.card')]
const status = document.querySelector('#filter-status')

filters.hidden = false
for (const button of buttons) {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter
    for (const option of buttons) option.setAttribute('aria-pressed', String(option === button))
    for (const card of cards) card.hidden = filter !== 'all' && card.dataset.category !== filter
    const count = cards.filter(card => !card.hidden).length
    status.textContent = count === 1 ? '1 project shown' : count + ' projects shown'
  })
}
