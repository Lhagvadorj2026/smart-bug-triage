export const detectError = (description) => {
    if (!description) {
        return {
            found: false,
            errorType: null,
            message: null
        }
    }
    if (typeof description !== "string") {
        return {
            found: false,
            errorType: null,
            message: null
        }
    }
    if (description.includes("TypeError")) {
        return {
            found: true,
            errorType: "TypeError",
            message: description

        }
    }
    if (description.includes("ReferenceError")) {
        return {
            found: true,
            errorType: "ReferenceError",
            message: description
        }
    }
    if (description.includes("SyntaxError")) {
        return {
            found: true,
            errorType: "SyntaxError",
            message: description
        }
    }

    return {
        found: false,
        errorType: null,
        message: null
    }

}
console.log(detectError("TypeError: Cannot read properties of undefined"))
console.log(detectError(null))
console.log(detectError("Login failed"))