export const Button = (attributes = {}, content = "button") => {
    const attrString = Object.entries(attributes).map(([key, value]) => `${key}="${value}"`).join(" ");
    return `<button ${attrString}>${content}</button>`
}

export const Input = (attributes = {}) => {
    const attrString = Object.entries(attributes).map(([key, value]) => `${key}="${value}"`).join(" ");
    return `<input ${attrString}>`
}

export const Create = (element, attributes = {}, opcontent) => {
    const newelm = document.createElement(element)

    Object.entries(attributes).forEach(([key, value]) => {
        newelm.setAttribute(key, value)
    })

    document.container.appendChild(newelm)
}

export const addElm = (childElm, parentElm) => {
    document.parentElm.appendChild(childElm)
}
