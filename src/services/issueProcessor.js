export const processIssue = (issue) => {
    const issueKey = issue.key
    const summary = issue.fields.summary
    let description = issue.fields.description
    if (!description) {
        description = "Description not provided"
    }
    let errorMessage = "";
    if (typeof description === "string") {
        if (description.includes("Error")) {
            errorMessage = description
        }
    }
    return {
        issueKey,
        summary,
        description
    }
}
export const extractTextFromADF = (description) => {
    if (description === null || description === undefined) {
        return ""
    }
    if (typeof description === "object") {
        if (Array.isArray(description)) {
            description.content.map((item) => {
                if (item.type === "text") {
                    return item.text
                }
                if (item.content) {
                    return extractTextFromADF(item.content)
                }
            }).join("")
        }
        if (description.type === "doc") {









        }
    }
