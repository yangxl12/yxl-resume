const motion = document.querySelector('#motion')
const dragon = document.querySelector('.dragon')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let moving
function toggle(enabled) {
  moving = enabled
  document.body.classList.toggle('off', !enabled)
  motion.textContent = enabled ? 'Ⅱ 动效 ON' : '▷ 动效 OFF'
  motion.setAttribute('aria-pressed', String(enabled))
  dragon.style.transform = ''
}
toggle(!reduced.matches)
motion.onclick = () => toggle(!moving)
reduced.onchange = () => toggle(!reduced.matches)
document.querySelector('#home').onpointermove = e => {
  if (moving && e.pointerType === 'mouse' && innerWidth > 760)
    dragon.style.transform = 'translate(' + (e.clientX / innerWidth - .5)*30 + 'px,' + (e.clientY / innerHeight - .5)*24 + 'px)'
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

