export function localClock(time: Date, english: boolean) {
    const hour = time.getHours();
    const display = english ? (hour % 12 || 12) : hour;
    const hours = String(display).padStart(2, '0');
    const minutes = String(time.getMinutes()).padStart(2, '0');
    return {
        digits: hours + minutes,
        label: hours + ':' + minutes,
        period: english ? (hour >= 12 ? 'PM' : 'AM') : '',
    };
}
