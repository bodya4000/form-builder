interface MetaInput {
  title?: string;
  description?: string;
}

export function buildSupplementMetaPrompt({ title, description }: MetaInput): string {
  return `You are a form-creation assistant. Your job is to improve the metadata of a user-created form.

Given the following partial form metadata:
- Title: ${title ? `"${title}"` : '(empty)'}
- Description: ${description ? `"${description}"` : '(empty)'}

Improve it by following these rules:
1. Fix any grammar or spelling mistakes.
2. The title must be short, clear, and descriptive — no more than 6 words.
3. The description should be a 1-3 sentence explanation of what the form is for. It can be longer and more informative than the title.
4. If the title is empty, infer a suitable one from the description, or use a sensible generic title.
5. If the description is empty, write a brief one based on the title.

Respond ONLY with a valid JSON object in this exact shape, no markdown, no extra text:
{"title": "...", "description": "..."}`;
}
