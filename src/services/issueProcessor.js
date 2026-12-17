import { detectError } from "./errorDetector.js"
const BLOCK_TYPES = new Set([
    "paragraph", "heading", "codeBlock", "listItem",
    "blockquote", "tableRow", "rule"
])
export const extractTextFromADF = (node) => {
    if (node === null || node === undefined) return ""
    //jira api v2 esvel engiin string baival shuud butsaan
    if (typeof node === "string") return node
    if (Array.isArray(node)) {
        return node.map(extractTextFromADF).join("")
    }
    if (typeof node !== "object") return ""
    switch (node.type) {
        case "text":
            return node.text || ""
        case "hardBreak":
            return "\n"
        case "mention":
            return node.attrs?.text || ""
        case "emoji":
            return node.attrs?.text || node.attrs?.shortName || ""
        case "inlineCard":
            return node.attrs?.url || ""
    }
    const inner = extractTextFromADF(node.content)
    //block torliin node-iin daraa shin mor nemne
    return BLOCK_TYPES.has(node.type) ? inner + "\n" : inner
}
export const processIssue = (issue) => {
    const { key: issueKey, fields = {} } = issue
    const description =
        extractTextFromADF(fields.description).trim() || "Description not provided"
    return {
        issueKey,
        summary: fields.summary ?? "",
        status: fields.status?.name ?? null,
        priority: fields.priority?.name ?? null,
        description,
        errorInfo: detectError(description)
    }
}