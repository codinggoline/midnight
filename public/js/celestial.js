(() => {
    const sun = document.querySelector('.sun')
    const moon = document.querySelector('.moon')

    if (!sun || !moon) return

    // place a star on the bow, p ∈ [0,1] : 0 = sunrise (left horizon), 0.5 = zenith, 1 = sunset (right horizon)
    const place = (el, p) => {
        const x = p * 100
        const alt = Math.sin(p * Math.PI)
        const y = 50 - alt * 46
        el.style.left = x + 'vw'
        el.style.top = y + 'vh'

        el.style.opacity = String(Math.max(0, Math.min(1, alt * 1.4 + 0.12)) * 0.85)
    }

    const update = () => {
        const d = new Date()
        const t = d.getHours() + d.getMinutes() / 60

        // Sun : m ∈ [6,18]
        const sp = (t - 6) / 12
        if (sp >= 0 && sp <= 1) { sun.style.display = ''; place(sun, sp) }
        else { sun.style.opacity = '0'; sun.style.display = 'none' }

        // Moon : m ∈ [18,6]
        const tm = t <= 6 ? t + 24 : t
        const mp = (tm - 18) / 12
        if (mp >= 0 && mp <= 1) { moon.style.display = ''; place(moon, mp) }
        else { moon.style.opacity = '0'; moon.style.display = 'none' }
    }

    update()
    setInterval(update, 30000)
})()
