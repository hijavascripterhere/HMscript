export const CreateAttribute = (element, attributes = {}) => {
    Object.assign(element, attributes)
}

export const Create = (element, content = "") => {

    if (typeof element !== "string") {
        throw new Error("HMscript: Element must be a string.");
    }

    if (!element.trim()) {
        throw new Error("HMscript: Element cannot be empty.");
    }

    if (typeof content !== "string") {
        throw new Error("HMscript: Content must be a string.");
    }

    const newElm = document.createElement(element);

    newElm.textContent = content;

    return newElm;
}

export const Mount = (parent, element) => {
    parent.appendChild(element)
}