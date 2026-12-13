const ERROR_TYPES = [
    "TypeError",
    "ReferenceError",
    "SyntaxError",
    "RangeError",
    "ECONNREFUSED",
    "NullPointerException"
]
const NOT_FOUND = { found: false, errorType: null, message: null }
export const detectError = (description) => {
    if (typeof description !== "string" || !description) {
        return NOT_FOUND
    }

    const lines = description.split("\n")
    for (const errorType of ERROR_TYPES) {
        //aldaanii ner aguulsan ehnii moriig olno
        const line = line.find((text) => text.includes(errorType))
        if (line) {
            return { found: true, errorType, message: line.trim() }
        }
    }
    return NOT_FOUND
}