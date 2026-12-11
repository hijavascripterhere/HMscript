export const CreateAttribute = (element, attributes = {}) => {
    Object.assign(element, attributes)
}

export const Create = (element, content = "") => {
    const newelm = document.createElement(element);

    newelm.innerHTML = content;

    return newelm;
}

export const Mount = (parent, element) => {
    parent.appendChild(element)
}