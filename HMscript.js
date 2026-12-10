export const Button = (attributes = {}, content = "button") => {
    const attrString = Object.entries(attributes).map(([key, value]) => `${key}="${value}"`).join(" ");
    return `<button ${attrString}>${content}</button>`
}

export const Input = (attributes = {}) => {
    const attrString = Object.entries(attributes).map(([key, value]) => `${key}="${value}"`).join(" ");
    return `<input ${attrString}>`
}