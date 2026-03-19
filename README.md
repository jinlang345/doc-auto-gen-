# docs-auto-gen Skill Package

Automatically generate documentation for source files.

## Features

- Auto-generate README.md files
- Create API documentation from code comments
- Generate usage examples
- Export documentation as HTML, Markdown, or JSON

## Usage

```bash
npx skills add doc-auto-gen/doc-auto-gen
```

## Installation

```bash
npm install -g doc-auto-gen
```

Then run:

```typescript
import { generateDocs } from 'doc-auto-gen'
a

await generateDocs('./src/index.ts')
```

## License

MIT