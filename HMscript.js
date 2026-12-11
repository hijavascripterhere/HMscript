export const CreateAttribute = (element, attributes = {}) => {
    Object.assign(element, attributes)
}

export const Create = (element) => {
    return document.createElement(element)
}

export const Mount = (parent, element) => {
    parent.appendChild(element)
}