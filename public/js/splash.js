(() => {
    const splash = document.getElementById('splash')
    if (!splash) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let seen = false

    try { seen = sessionStorage.getItem('splash-seen') === '1' } catch (e) {}

    const remove = () => { if (splash && splash.parentNode) splash.remove() }

    const liftoff = () => {
        splash.classList.add('lift')
        try { sessionStorage.setItem('splash-seen', '1') } catch (e) {}
        setTimeout(remove, 1000)
    }

    if (seen) { splash.remove(); return }

    const delay = reduce ? 600 : 2400
    window.addEventListener('load', function () { setTimeout(liftoff, delay) })
    if (document.readyState === 'complete') setTimeout(liftoff, delay)

    setTimeout(liftoff, 5000)
})();