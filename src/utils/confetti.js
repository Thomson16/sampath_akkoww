import confetti from 'canvas-confetti'

export const burstConfetti = () => {
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.6 },
    colors: ['#e8405a', '#f5c842', '#ff758f', '#ffc2d1', '#fff9e6', '#c084fc'],
  })
}

export const heartBurst = () => {
  const count = 80
  const defaults = { origin: { y: 0.7 } }
  const fire = (particleRatio, opts) => {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
      colors: ['#e8405a', '#ff758f', '#ffc2d1'],
    })
  }
  fire(0.25, { spread: 26, startVelocity: 55 })
  fire(0.2,  { spread: 60 })
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 })
  fire(0.1,  { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
  fire(0.1,  { spread: 120, startVelocity: 45 })
}

export const grandFinaleConfetti = () => {
  const duration = 4000
  const end = Date.now() + duration
  const colors = ['#e8405a', '#f5c842', '#ff758f', '#c084fc', '#ffc2d1']

  const frame = () => {
    confetti({ particleCount: 3, angle: 60,  spread: 55, origin: { x: 0 }, colors })
    confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  frame()
}
