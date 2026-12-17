const motion = document.querySelector('#motion')
const dragon = document.querySelector('.dragon')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let moving
function toggle(enabled) {
  moving = enabled
  document.body.classList.toggle('off', !enabled)
  dragon.style.removeProperty('--tilt')
  motion.textContent = enabled ? 'Ⅱ 动效 ON' : '▷ 动效 OFF'
  motion.setAttribute('aria-pressed', String(enabled))
  dragon.style.transform = ''
}
toggle(!reduced.matches)
motion.onclick = () => toggle(!moving)
reduced.onchange = () => toggle(!reduced.matches)
const hero = document.querySelector('#home')
async function mountDragon() {
  const response = await fetch(dragon.querySelector('img').src)
  if (!response.ok) return
  const svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml').documentElement
  if (svg.localName === 'svg') dragon.replaceChildren(document.importNode(svg, true))
}
mountDragon().catch(() => { /* Keep the static illustration offline. */ })
hero.onpointermove = e => {
  if (!moving || e.pointerType !== 'mouse' || innerWidth <= 760) return
  const x = e.clientX / innerWidth - .5
  const y = e.clientY / innerHeight - .5
  dragon.style.transform = 'perspective(1000px) rotateY(' + x*14 + 'deg) rotateX(' + -y*10 + 'deg)'
  dragon.style.setProperty('--tilt', -y*9 + 'deg')
}
hero.onpointerleave = () => {
  dragon.style.transform = ''
  dragon.style.removeProperty('--tilt')
}
const links = [...document.querySelectorAll('nav a')]
function highlight() {
  const active = links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= 120).pop()
  links.forEach(a => a.classList.toggle('active', a === active))
}
addEventListener('scroll', highlight, {passive:true})
highlight()
const play = document.querySelector('#play')
const steps = document.querySelectorAll('.console li')
let step = 0
function reserveHeight() {
  const list = steps[0].parentElement
  steps.forEach(item => item.hidden = false)
  list.style.minHeight = '0'
  list.style.minHeight = list.offsetHeight + 'px'
  if (step) steps.forEach((item,i) => item.hidden = i >= step)
}
reserveHeight()
addEventListener('resize', reserveHeight)
play.hidden = false
play.onclick = () => {
  step = step % steps.length + 1
  steps.forEach((item,i) => item.hidden = i >= step)
  play.textContent = step === steps.length ? '↻ 重新回放' : '下一步 →　' + step + ' / ' + steps.length
}

