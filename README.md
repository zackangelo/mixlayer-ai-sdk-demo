# mixlayer-ai-sdk-demo

Minimal Node.js CLI example using `@ai-sdk/openai` against Mixlayer and streaming output to the terminal.

## Requirements

- Node.js 18+ (Node.js 20+ recommended)
- npm
- A Mixlayer API key

## Initialize The Repo

If you are starting from GitHub:

```bash
git clone <your-repo-url>
cd dreambase-test
npm install
```

If you already have the folder locally, just run:

```bash
npm install
```

## Configure Environment

Set your API key in your shell before running:

```bash
export MIXLAYER_API_KEY="your_api_key_here"
```

You can verify it is set:

```bash
echo "$MIXLAYER_API_KEY"
```

## Run The Script

Run directly with `tsx`:

```bash
npx tsx index.ts
```

The script streams tokens to stdout as they are generated.

