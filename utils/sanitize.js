function sanitizeEmail(value) {
    if (typeof value !== "string") return null;

    return value
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "");
}