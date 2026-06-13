(() => {
    const canvas = document.getElementById('starfield')
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2)
    let stars = []
    let shootingStars = []
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    let scrollY = 0
    let rafId = null
    let running = false
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const LAYERS = [
        { count: 0.00018, speed: 0.012, size: [0.4, 1.0], alpha: [0.25, 0.55], hue: 215 },
        { count: 0.00012, speed: 0.028, size: [0.7, 1.6], alpha: [0.4, 0.8], hue: 205 },
        { count: 0.00006, speed: 0.05, size: [1.0, 2.4], alpha: [0.6, 1.0], hue: 200 },
    ]

    const rand = (a, b) => a + Math.random() * (b - a)

    const build = () => {
        W = canvas.clientWidth
        H = canvas.clientHeight
        canvas.width = W * DPR
        canvas.height = H * DPR
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0)

        stars = []
        LAYERS.forEach((layer, li) => {
            const n = Math.floor(W * H * layer.count)
            for (let i = 0; i < n; i++) {
                stars.push({
                    x: Math.random() * W,
                    y: Math.random() * H,
                    baseY: Math.random() * H,
                    r: rand(layer.size[0], layer.size[1]),
                    a: rand(layer.alpha[0], layer.alpha[1]),
                    tw: rand(0, Math.PI * 2),
                    twSpeed: rand(0.6, 2.2),
                    layer: li,
                    hue: layer.hue + rand(-12, 18),
                    warm: Math.random() < 0.5,
                })
            }
        })
    }

    const spawnShooting = () => {
        const fromLeft = Math.random() < 0.5
        const y = rand(0, H * 0.5)
        shootingStars.push({
            x: fromLeft ? -50 : W + 50,
            y,
            vx: (fromLeft ? 1 : -1) * rand(6, 11),
            vy: rand(2.5, 4.5),
            life: 0,
            maxLife: rand(60, 100),
            len: rand(80, 160),
        })
    }

    let lastShoot = 0
    const maybeShoot = (t) => {
        if (t - lastShoot > rand(4200, 9000)) {
            lastShoot = t
            spawnShooting()
        }
    }

    let time = 0
    const draw = (t) => {
        time = t * 0.0015
        ctx.clearRect(0, 0, W, H)

        mouse.x += (mouse.tx - mouse.x) * 0.06
        mouse.y += (mouse.ty - mouse.y) * 0.06

        for (let i = 0; i < stars.length; i++) {
            const s = stars[i]
            const layer = LAYERS[s.layer]
            const px = (mouse.x - W / 2) * layer.speed
            const py = (mouse.y - H / 2) * layer.speed - scrollY * layer.speed * 0.35
            const x = s.x + px
            let y = s.y + py

            y = ((y % H) + H) % H;

            const twinkle = 0.55 + 0.45 * Math.sin(time * s.twSpeed + s.tw)
            const alpha = s.a * twinkle
            ctx.beginPath()
            ctx.arc(x, y, s.r, 0, Math.PI * 2)
            if (s.warm) {
                ctx.fillStyle = `hsla(45, 80%, 78%, ${alpha})`
            } else {
                ctx.fillStyle = `hsla(${s.hue}, 85%, 82%, ${alpha})`
            }
            ctx.fill()

            if (s.r > 1.5) {
                ctx.beginPath()
                ctx.arc(x, y, s.r * 3.2, 0, Math.PI * 2)
                const g = ctx.createRadialGradient(x, y, 0, x, y, s.r * 3.2)
                g.addColorStop(0, `hsla(${s.hue}, 90%, 80%, ${alpha * 0.28})`)
                g.addColorStop(1, 'hsla(210, 90%, 80%, 0)')
                ctx.fillStyle = g
                ctx.fill()
            }
        }

        maybeShoot(t)
        for (let i = shootingStars.length - 1; i >= 0; i--) {
            const sh = shootingStars[i]
            sh.x += sh.vx
            sh.y += sh.vy
            sh.life++
            const lifeRatio = sh.life / sh.maxLife
            const fade = Math.sin(lifeRatio * Math.PI)
            const tailX = sh.x - sh.vx * (sh.len / 10)
            const tailY = sh.y - sh.vy * (sh.len / 10)
            const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY)
            grad.addColorStop(0, `hsla(200, 100%, 90%, ${0.9 * fade})`)
            grad.addColorStop(1, 'hsla(200, 100%, 90%, 0)')
            ctx.strokeStyle = grad
            ctx.lineWidth = 2
            ctx.lineCap = 'round'
            ctx.beginPath()
            ctx.moveTo(sh.x, sh.y)
            ctx.lineTo(tailX, tailY)
            ctx.stroke()

            ctx.beginPath()
            ctx.arc(sh.x, sh.y, 1.6, 0, Math.PI * 2)
            ctx.fillStyle = `hsla(200,100%,95%,${fade})`
            ctx.fill()
            if (sh.life >= sh.maxLife || sh.x < -80 || sh.x > W + 80) {
                shootingStars.splice(i, 1)
            }
        }

        if (running) rafId = requestAnimationFrame(draw)
    }

    const start = () => {
        if (running) return
        running = true
        rafId = requestAnimationFrame(draw)
    }

    const stop = () => {
        running = false
        if (rafId) { cancelAnimationFrame(rafId); rafId = null }
    }

    window.addEventListener('pointermove', (e) => {
        mouse.tx = e.clientX
        mouse.ty = e.clientY
    })

    window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true })
    window.addEventListener('resize', build)

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop()
        else if (!reduceMotion) start()
    })

    build()
    mouse.x = mouse.tx = W / 2
    mouse.y = mouse.ty = H / 2
    if (reduceMotion) {
        draw(0)
    } else {
        start()
    }
})()
