export function getDateTime(date) {
    const [year, month, day, hour, minute] = date;

    return new Date(year, month - 1, day, hour, minute);
}

export function formatDate(date) {
    return getDateTime(date).toLocaleDateString("da-DK");
}

export function formatTime(date) {
    return getDateTime(date).toLocaleTimeString("da-DK", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

export function formatTimeRange(date, durationMinutes) {
    const startTime = getDateTime(date);
    const endTime = getDateTime(date);

    endTime.setMinutes(endTime.getMinutes() + durationMinutes);

    const options = {
        hour: "2-digit",
        minute: "2-digit"
    };

    return startTime.toLocaleTimeString("da-DK", options)
        + " - "
        + endTime.toLocaleTimeString("da-DK", options);
}