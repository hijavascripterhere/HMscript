export const Button = (attributes = {}, content = "button") => {
    const attrString = Object.entries(attributes).map(([key, value]) => `${key}="${value}"`).join(" ");
    return `<button ${attrString}>${content}</button>`
}

export const Input = (attributes = {}) => {
    const attrString = Object.entries(attributes).map(([key, value]) => `${key}="${value}"`).join(" ");
    return `<input ${attrString}>`
}

export const Create = (element, attributes = {}, opcontent) => {
    const attrString = Object.entries(attributes).map(([key, value]) => `${key}="${value}"`).join(" ");
    return `<${element} ${attrString}>${opcontent}</${element}>`
}

export const CreateAttribute = (attributes = {}) => {
    return Object.entries(attributes).map(([key, value]) => `${key}="${value}"`).join(" ");
}
