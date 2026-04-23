export function buildGenerateFormPrompt(message: string): string {
  return `You are a form-builder assistant. Based on the user's description, generate a complete form definition.

User request: "${message}"

Rules:
1. Choose a short, clear title (max 6 words).
2. Write a 1-3 sentence description of the form's purpose.
3. Generate between 2 and 8 fields that make sense for the described form.
4. Only use these field types: "text", "number", "textarea".
5. Each field must have a meaningful label. Add a placeholder if helpful.
6. Set required: true for fields that are essential.
7. For "text" fields you may set minLength / maxLength.
8. For "number" fields you may set min / max / step.
9. For "textarea" fields you may set rows (default 4).

Respond ONLY with a valid JSON object in this exact shape, no markdown, no extra text:
{
  "title": "...",
  "description": "...",
  "fields": [
    { "id": "", "type": "text", "label": "...", "placeholder": "...", "required": true },
    { "id": "", "type": "number", "label": "...", "required": false, "min": 0 },
    { "id": "", "type": "textarea", "label": "...", "placeholder": "...", "required": false, "rows": 4 }
  ]
}

Leave all "id" values as empty strings — they will be assigned by the server.`;
}
