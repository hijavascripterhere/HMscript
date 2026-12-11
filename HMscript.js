export const CreateAttribute = (attributes = {}) => {
    return Object.entries(attributes).map(([key, value]) => `${key}="${value}"`).join(" ");
}
