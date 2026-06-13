(() => {
    const splitKinetic = () => {
        document.querySelectorAll('.kinetic').forEach((el) => {
            const frag = document.createDocumentFragment()
            let wi = 0;
            [...el.childNodes].forEach((node) => {
                if (node.nodeType === 3) {
                    node.textContent.split(/(\s+)/).forEach((tok) => {
                        if (tok === '') return
                        if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(tok)); return }
                        const w = document.createElement('span'); w.className = 'word'
                        const inner = document.createElement('span'); inner.style.setProperty('--wi', `${wi++}`); inner.textContent = tok
                        w.appendChild(inner); frag.appendChild(w)
                    })
                } else if (node.nodeType === 1) {
                    const w = document.createElement('span'); w.className = 'word'
                    const inner = document.createElement('span'); inner.style.setProperty('--wi', `${wi++}`)
                    inner.appendChild(node.cloneNode(true))
                    w.appendChild(inner); frag.appendChild(w)
                }
            });
            el.innerHTML = ''
            el.appendChild(frag)
        })
    }

    splitKinetic();
    document.addEventListener('i18n:applied', () => { splitKinetic(); })

    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add('in')
                if (e.target.dataset.level) {
                    const bar = e.target.querySelector('.bar i')
                    if (bar) bar.style.width = e.target.dataset.level + '%'
                }
                io.unobserve(e.target)
            }
        });
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' })

    document.querySelectorAll('.reveal, .kinetic, [data-level]').forEach((el) => io.observe(el))

    const ghosts = [...document.querySelectorAll('.stack-title')].map((t) => ({
        el: t,
        ghost: t.querySelector('.ghost'),
        lead: t.querySelector('.lead'),
    }))

    const planets = [...document.querySelectorAll('.planet')].map((p) => ({
        el: p,
        speed: parseFloat(p.dataset.speed) || 0.1,
    }))

    let ticking = false
    function onScroll() {
        if (ticking) return
        ticking = true
        requestAnimationFrame(() => {
            const vh = window.innerHeight
            const sy = window.scrollY
            planets.forEach((p) => {
                p.el.style.transform = `translate3d(0, ${(-sy * p.speed).toFixed(1)}px, 0)`
            })
            ghosts.forEach((g) => {
                if (!g.ghost) return
                const rect = g.el.getBoundingClientRect()
                const progress = (vh - rect.top) / (vh + rect.height) - 0.5
                const x = progress * -140
                const y = progress * 60
                const op = Math.max(0, 0.5 - Math.abs(progress) * 0.6)
                g.ghost.style.transform = `translate(${x}px, ${y - 34}px) scale(1.06)`
                g.ghost.style.opacity = op
                g.lead.style.transform = `translateY(${progress * -22}px)`
            });
            ticking = false
        });
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()

    const nav = document.querySelector('.nav')
    function onNav() {
        if (window.scrollY > 24) nav.classList.add('solid')
        else nav.classList.remove('solid')
    }
    window.addEventListener('scroll', onNav, { passive: true })
    onNav()
})()
