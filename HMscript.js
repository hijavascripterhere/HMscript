export const CreateAttribute = (attributes = {}) => {
    return Object.entries(attributes).map(([key, value]) => `${key}="${value}"`).join(" ");
}

export const Create = (attributes = {}, element) => {
    const newelm = document.createElement(element)
    Object.assign(newelm, attributes)
    return newelm
}

export const Mount = (parent, element) => {
    parent.appendChild(element)
}