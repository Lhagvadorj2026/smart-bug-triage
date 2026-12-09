import { detectError } from "./errorDetector.js"
export const processIssue = (issue) => {
    const issueKey = issue.key
    const summary = issue.fields.summary
    const rawDescription = issue.fields.description
    let description = rawDescription
        ? extractTextFromADF(rawDescription)
        : "Description not provided"
    if (!description) {
        description = "Description not provided"
    }
    const errorInfo = detectError(description)

    return {
        issueKey,
        summary,
        description,
        errorInfo
    }
}
export const extractTextFromADF = (description) => {
    if (description === null || description === undefined) {
        return ""
    }

    if (Array.isArray(description)) {
        return description.map((item) => {
            return extractTextFromADF(item)
        }).join(" ")
    }

    if (typeof description === "object") {
        if (description.type === "text") {
            return description.text || ""
        }

        if (description.type === "doc") {
            return extractTextFromADF(description.content)
        }

        if (description.content) {
            return extractTextFromADF(description.content)
        }
    }

    return ""
}