export async function generateDocs(filePath: string): Promise<string> {
  const fs = await import('fs/promises');
  const doc = `# ${filePath.split('/').pop()?.split('.').slice(-1)}\n\n---\n\n## Overview\n\nThis file provides \`...\` functionality.\n\n---\n\n## Usage Examples\n\n```typescript\n// Example usage\nawait generateDocs('${filePath}')\n```\n\n---\n\n## File Structure\n\n| Section | Description |\n|---------|-------------|\n| Overview | File purpose |\n| Usage | Example code |\n\n---\n\n---\n\n*Auto-generated on ${new Date().toISOString()}*`;

  return doc;
}
