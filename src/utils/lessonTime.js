const timeOptions = { hour: "2-digit", minute: "2-digit" };

export function getDateTime([year, month, day, hour, minute]) {
    return new Date(year, month - 1, day, hour, minute);
}

export function formatDate(date) {
    return getDateTime(date).toLocaleDateString("da-DK");
}

export function formatTime(date) {
    return getDateTime(date).toLocaleTimeString("da-DK", timeOptions);
}

export function formatTimeRange(date, durationMinutes) {
    const start = getDateTime(date);
    const end = getDateTime(date);
    end.setMinutes(end.getMinutes() + durationMinutes);

    return start.toLocaleTimeString("da-DK", timeOptions)
        + " - " + end.toLocaleTimeString("da-DK", timeOptions);
}
