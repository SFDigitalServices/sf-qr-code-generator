# No generative AI in the running app

AI tools may be used to write the app. The running app must not use generative AI in any form. This holds even when another skill describes an AI feature or an approved way to call a model: those skills are for other kinds of apps.

## Prohibited in the running app

- Calls to any generative AI or LLM service, from any provider, through an SDK, a REST call, or a proxy.
- Model files or runtimes bundled in the container (local LLMs, image generators, speech or text generation).
- Chatbots, "ask a question" boxes, AI search, AI summaries, retrieval-augmented generation, embeddings, or vector search.
- Content generated at request time: summaries, translations, rewrites, alt text, images.
- Third-party widgets or embeds with AI features (chat widgets, "smart" help buttons).
- AI SDKs, API keys, system prompts, or agent definitions anywhere in the repository, even if unused. Remove them.

## How this is checked: marker search

Search the repository, lockfiles, Dockerfile, deploy config, and CSP. Any match fails the check. This list is a starting point and will be maintained centrally **[TBD: location of shared list]**. It can't catch a determined workaround, such as a call routed through an unlisted proxy.

**Dependency names** (in `package.json`, `requirements*.txt`, `pyproject.toml`, `go.mod`, lockfiles, Dockerfile): `openai`, `anthropic`, `@anthropic-ai/sdk`, `google-genai`, `@google/genai`, `@google/generative-ai`, `google-cloud-aiplatform`, `vertexai`, `langchain`, `llama-index`, `llamaindex`, `transformers`, `sentence-transformers`, `torch`, `tensorflow`, `onnxruntime`, `ollama`, `cohere`, `mistralai`, `huggingface_hub`, `@azure/openai`, `@aws-sdk/client-bedrock-runtime`, `@aws-sdk/client-textract`.

**Hostnames** (anywhere in code, config, or CSP): `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `aiplatform.googleapis.com`, `bedrock-runtime`, `openai.azure.com`, `huggingface.co`.

**Model files** (repository or image): `.gguf`, `.safetensors`, `.onnx`, `.pt`, `.pth`.

**Keys and secrets:** environment variables or secrets named like `*_API_KEY` for any provider above.

## Gray areas: ask first, default to no

Classic machine learning and cloud APIs that aren't "generative" in the usual sense (machine translation, OCR, speech-to-text, sentiment, image classification). If it sends visitor input or resident-visible content to a model, treat it as prohibited until Digital Services says otherwise.

## If a builder wants an AI feature

Don't build it. Say what the rule is, and offer an alternative: a curated FAQ, keyword search over content already on the page, a decision-tree page, or pre-written static content. Point them to **[TBD: Emerging Technology / Agile Governance contact]** if they think the use case warrants a review.
