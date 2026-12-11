export const CreateAttribute = (element, attributes = {}) => {
    Object.assign(element, attributes)
}

export const Create = (element) => {

    if (typeof element !== "string") {
        throw new Error("HMscript: Element must be a string.");
    }

    if (!element.trim()) {
        throw new Error("HMscript: Element cannot be empty.");
    }

    const newElm = document.createElement(element);

    return newElm;
}

export const Mount = (parent, element) => {
    parent.appendChild(element)
}