'use strict'
const year = document.querySelector('#letter-year')
const keyword = document.querySelector('#keyword')
const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s+/g, '').replaceAll('雕', '鵰').replaceAll('台', '臺')
const issues = [...document.querySelectorAll('.letter-list > li')].map(row => ({
  row,
  date: row.querySelector('time').dateTime,
  subject: normalize(row.querySelector('span').textContent),
  details: row.querySelector('details'),
  // 題名後面的回放日期僅供查證，避免與電子報刊期混淆。
  items: [...row.querySelectorAll('details li')].map(item => normalize(item.firstChild.textContent))
}))
function filterLetters() {
  let hits = 0
  const term = normalize(keyword.value)
  for (const { row, date, subject, details, items } of issues) {
    const titleMatch = term !== '' && items.some(title => title.includes(term))
    row.hidden = !date.startsWith(year.value) || !(date.includes(term) || subject.includes(term) || titleMatch)
    if (details) details.open = titleMatch && !row.hidden
    if (!row.hidden) hits++
  }
  document.querySelector('#result').textContent = hits + ' 筆'
  document.querySelector('#no-letters').hidden = hits > 0
}
document.querySelector('#clear').addEventListener('click', () => {
  year.value = keyword.value = ''
  filterLetters()
  keyword.focus()
})
year.addEventListener('change', filterLetters)
keyword.addEventListener('input', filterLetters)
document.querySelector('.letter-form').hidden = false
filterLetters()
