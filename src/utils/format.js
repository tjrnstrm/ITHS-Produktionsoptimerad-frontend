const sv = 'sv-SE'

export const formatPrice = (value) => `${value.toFixed(2).replace('.', ',')} kr`

export const formatDate = (iso) =>
    new Intl.DateTimeFormat(sv, {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(new Date(iso))

export const fromNow = (iso) => {
    const realTimeformat = new Intl.RelativeTimeFormat(sv, {
        numeric: 'always'
    })
    const diffSeconds = (new Date(iso) - Date.now()) / 1000
    const units = [
        ['year', 31536000],
        ['month', 2592000],
        ['day', 86400],
        ['hour', 3600],
        ['minute', 60]
    ]
    for (const [unit, seconds] of units) {
        if (Math.abs(diffSeconds) >= seconds) {
            return realTimeformat.format(
                Math.round(diffSeconds / seconds),
                unit
            )
        }
    }
    return realTimeformat.format(Math.round(diffSeconds), 'second')
}

export const today = () => {
    const weekday = new Intl.DateTimeFormat(sv, { weekday: 'long' }).format(
        new Date()
    )
    return weekday.charAt(0).toUpperCase() + weekday.slice(1).toLowerCase()
}

export const isOpenNow = () => {
    const now = new Date()
    const day = now.getDay()
    const weekend = day === 0 || day === 6
    const open = new Date(now)
    open.setHours(weekend ? 9 : 7, 0, 0, 0)
    const close = new Date(now)
    close.setHours(weekend ? 17 : 19, 0, 0, 0)
    return now > open && now < close
}
