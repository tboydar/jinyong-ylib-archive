'use strict'
const el = id => document.getElementById(id)
const host = 'http://jinyong.ylib.com.tw'
const playback = (stamp, path) => 'https://web.archive.org/web/' + stamp + '/' + host + path
const dateText = s => s.slice(0, 4) + '-' + s.slice(4, 6) + '-' + s.slice(6, 8)
const timeText = s => s.slice(8, 10) + ':' + s.slice(10, 12) + ':' + s.slice(12)
const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s+/g, '').replaceAll('雕', '鵰').replaceAll('台', '臺')
const searchable = records.map(item => normalize([
  categories[item.group], item.title, item.series, item.note, host + item.path, item.published, dateText(item.stamp)
].join(' ')))
const size = 10
const icons = ['book', 'peaks', 'tea', 'bird', 'fan', 'sword']
let group = -1
let query = ''
let page = 0
let selection = []
const series = el('series')
const search = el('query')

function element(tag, value, className) {
  const node = document.createElement(tag)
  if (value) node.textContent = value
  if (className) node.className = className
  return node
}

function icon(name, className) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  const use = document.createElementNS(svg.namespaceURI, 'use')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('class', className)
  use.setAttribute('href', '#' + name)
  svg.append(use)
  return svg
}

function jump(id) {
  el(id).scrollIntoView({ block: 'start' })
}

function chooseGroup(index, scroll = true) {
  query = search.value = ''
  group = index
  setSeries()
  filter()
  if (scroll) jump('collection')
}

categories.forEach((title, i) => {
  const button = element('button')
  const total = records.filter(r => r.group === i).length
  button.append(icon(icons[i], 'emblem'), element('strong', title), element('span', total + ' 筆'))
  button.addEventListener('click', () => chooseGroup(group === i ? -1 : i))
  el('categories').append(button)
})

function setSeries() {
  const options = new Set(records.filter(r => group < 0 || r.group === group).map(r => r.series))
  series.replaceChildren(new Option('所有專欄', ''))
  for (const name of options) series.add(new Option(name, name))
}

function filter() {
  const needle = normalize(query.replace(/^https?:\/\//i, ''))
  selection = records.filter((r, i) => (group < 0 || r.group === group)
    && (!series.value || r.series === series.value) && searchable[i].includes(needle))
  Array.from(el('categories').children).forEach((button, i) => button.setAttribute('aria-pressed', i === group))
  const filtered = !!(query || group >= 0 || series.value)
  el('reset').hidden = !filtered
  el('heading').textContent = query ? '搜尋「' + query + '」' : series.value || categories[group] || '全部館藏'
  el('count').textContent = selection.length + ' 筆'
  el('empty').hidden = selection.length !== 0
  showPage(0)
}

function showPage(n) {
  page = n
  el('entries').replaceChildren()
  for (const item of selection.slice(n * size, n * size + size)) {
    const row = element('li')
    const button = element('button')
    const label = element('span', '', 'label')
    label.append(element('span', item.title, 'name'))
    if (item.note) label.append(element('span', item.note, 'summary'))
    const category = item.via ? item.series : categories[item.group]
    button.append(element('span', category, 'tag'), label, element('span', item.published || item.type, 'type'), icon('arrow', 'line'))
    button.setAttribute('aria-haspopup', 'dialog')
    button.addEventListener('click', () => details(item))
    row.append(button)
    el('entries').append(row)
  }
  const pages = Math.ceil(selection.length / size)
  el('paging').hidden = pages <= 1
  el('prev').disabled = n === 0
  el('next').disabled = n + 1 >= pages
  el('position').textContent = '第 ' + (n + 1) + ' 頁 ／ 共 ' + pages + ' 頁'
}

function details(item) {
  el('item-label').textContent = categories[item.group] + '　／　' + item.series
  el('item-title').textContent = item.title
  el('item-note').textContent = item.note || (item.type === '頁內段落'
    ? '這一筆對應原頁中的一個段落。若回放未自動定位，請在頁內搜尋題名。'
    : '已在舊站目錄找到這個題名，並在 Wayback 索引比對到網址。尚未逐篇核讀，若回放失效，可改看原目錄。')
  const facts = el('facts')
  facts.replaceChildren()
  function add(key, value) {
    facts.append(element('dt', key), element('dd', value))
  }
  add('查核狀態', item.type)
  if (item.published) add('目錄刊期', item.published)
  add('快照時間', dateText(item.stamp) + ' ' + timeText(item.stamp) + ' UTC')
  add('舊站網址', host + item.path)
  el('open').href = playback(item.stamp, item.path)
  const src = sources[item.via]
  el('source').hidden = !src
  if (src) el('source').href = playback(src.stamp, src.path)
  el('detail').showModal()
}

el('all').textContent = '全部 ' + records.length + ' 筆 ↓'
el('reset').addEventListener('click', () => chooseGroup(-1))
el('all').addEventListener('click', () => {
  chooseGroup(-1, false)
  jump('results')
})
series.addEventListener('change', filter)
el('search').addEventListener('submit', event => {
  event.preventDefault()
  group = -1
  query = search.value.trim()
  setSeries()
  filter()
  el('heading').focus({ preventScroll: true })
  jump('collection')
})
search.addEventListener('input', () => {
  if (query && !search.value) chooseGroup(-1, false)
})
for (const [key, delta] of [['prev', -1], ['next', 1]]) {
  el(key).addEventListener('click', () => {
    showPage(page + delta)
    el('heading').focus({ preventScroll: true })
    jump('results')
  })
}
setSeries()
filter()

// 年月日均為 Internet Archive 的 UTC 擷取時間。
const issues = {
  '19990128124309': ['上下分頁的早期茶館', '這次抓到的首頁把招牌和內容分成兩個框架。另存於同年十月的下框裡，射鵰漫畫、布袋戲偶和兩本新書擠在同一張消息單上。', ['1999 年茶館首頁內框', '金庸茶館叢書']],
  '20011128123550': ['一闋《九張機》，幾種讀法', '詩詞專欄追問《九張機》的出處，星座專欄談慕容復，武林字典又開了聚賢廳。當天的畫作聯展正向讀者徵集《笑傲江湖》人物。', ['詩詞金庸', '金庸星人類', '畫作聯展']],
  '20080103102839': ['楊過和阿朱，各有話題', '新年伊始，首頁上有人談楊過向金輪國師行禮的版本差異，也有人畫下楊過的素描。「蝴蝶谷半仙」這一期則輪到阿朱。', ['蝴蝶谷半仙', '畫作聯展']],
  '20100209202124': ['曲洋與劉正風的合奏', '茶館把一篇談兩位琴簫知己的文章放上首頁。旁邊的新聞欄傳來另一件新鮮事，金庸電子書即將在書展亮相。', ['蝴蝶谷半仙', '金庸新新聞']],
  '20140209111755': ['四個版面，四種讀法', '四則讀者話題佔了首頁。從武俠常見的假死橋段、儀琳說故事，談到小說人物如何過節，還有人拿金庸來聊養生。', ['飛鴻雪泥', '武林字典']],
  '20260308164655': ['四路話題，重讀《鹿鼎記》', '這份快照仍顯示正宗、歷史、情愛、另類四版的選題。從小說主旨和外文版本，到阿九的心境與韋小寶的奇遇。快照時間不代表這些討論發表於 2026 年。', ['飛鴻雪泥', '金書一覽']]
}
const year = el('year')
const day = el('day')
function showEdition() {
  const t = day.value
  const [title, note, related] = issues[t] || ['首頁存檔', '這個時間點有存檔索引，尚未編寫導讀。可直接查看回放，若圖片或框架缺失，請試試同年的其他日期。', []]
  el('edition').textContent = dateText(t) + '　' + title
  el('story').textContent = note
  el('related').replaceChildren()
  for (const label of related) {
    const link = element('button', label)
    link.addEventListener('click', () => details(records.find(r => r.title === label)))
    el('related').append(link)
  }
  el('visit').href = playback(t, '/')
  for (const button of el('years').children) button.setAttribute('aria-pressed', t === button.value)
}
function showYear(y, stamp) {
  year.value = y
  const captures = homeDates.filter(t => t.startsWith(y))
  day.replaceChildren(...captures.map(t => new Option(dateText(t).slice(5) + '　' + timeText(t), t)))
  if (stamp) day.value = stamp
  el('history-count').textContent = '本年 ' + captures.length + ' 筆，歷年共 ' + homeDates.length + ' 筆。時間為 UTC。'
  showEdition()
}
for (const y of new Set(homeDates.map(t => t.slice(0, 4)))) year.add(new Option(y + ' 年', y))
for (const stamp of Object.keys(issues)) {
  const y = stamp.slice(0, 4)
  const button = element('button', y)
  button.value = stamp
  button.addEventListener('click', () => showYear(y, stamp))
  el('years').append(button)
}
year.addEventListener('change', () => showYear(year.value))
day.addEventListener('change', showEdition)
showYear('2001', '20011128123550')
