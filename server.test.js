import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { createApp } from "./server.js";
import { isValidUrl } from "./src/url.js";

let server;
let base;

before(async () => {
  server = createApp();
  await new Promise((resolve) => server.listen(0, resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

describe("server", () => {
  it("serves the page with security headers and no cookies", async () => {
    const response = await fetch(`${base}/`);
    assert.equal(response.status, 200);
    for (const name of [
      "content-security-policy",
      "strict-transport-security",
      "x-content-type-options",
      "referrer-policy",
    ]) {
      assert.ok(response.headers.get(name), `missing ${name}`);
    }
    assert.equal(response.headers.get("set-cookie"), null);
    assert.equal(response.headers.get("access-control-allow-origin"), null);
    assert.match(response.headers.get("content-security-policy"), /^default-src 'self'/);
  });

  it("answers /health-check with 200 and nothing sensitive", async () => {
    const response = await fetch(`${base}/health-check`);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), "ok");
  });

  it("sends the headers on 404 and 405 responses too", async () => {
    const missing = await fetch(`${base}/nope`);
    assert.equal(missing.status, 404);
    assert.ok(missing.headers.get("content-security-policy"));
    const post = await fetch(`${base}/`, { method: "POST", body: "x" });
    assert.equal(post.status, 405);
    assert.ok(post.headers.get("content-security-policy"));
  });

  it("rejects every method that accepts input", async () => {
    for (const method of ["POST", "PUT", "PATCH", "DELETE"]) {
      const response = await fetch(`${base}/`, { method, body: "x" });
      assert.equal(response.status, 405, method);
    }
  });

  it("does not serve files outside public/", async () => {
    for (const path of ["/../package.json", "/%2e%2e/package.json", "/server.js", "/node_modules/qrcode/package.json"]) {
      const response = await fetch(`${base}${path}`);
      assert.equal(response.status, 404, path);
    }
  });

  it("serves the City seal files unchanged", async () => {
    for (const name of ["seal-black.svg", "seal-white.svg"]) {
      const response = await fetch(`${base}/assets/${name}`);
      const original = readFileSync(`.kiro/skills/frontend-design/assets/${name}`, "utf8");
      assert.equal(await response.text(), original);
    }
  });
});

describe("page", () => {
  it("loads only its own files", () => {
    const html = readFileSync("public/index.html", "utf8");
    assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)[^>]*>/, "inline script");
    assert.doesNotMatch(html, /\sstyle=/, "inline style");
    assert.doesNotMatch(html, /<form/, "form element");
    assert.doesNotMatch(html, /(?:src|href)="https?:\/\//, "external file loaded by the page");
  });

  it("gives every image a src", () => {
    const html = readFileSync("public/index.html", "utf8");
    for (const tag of html.match(/<img\b[^>]*>/g)) {
      assert.match(tag, /\ssrc="/, tag);
    }
  });

  it("tells people nothing they type is sent, saved, or logged", () => {
    const html = readFileSync("public/index.html", "utf8");
    assert.match(html, /Nothing you enter here is sent, saved, or logged/);
  });
});

describe("isValidUrl", () => {
  it("accepts http and https addresses", () => {
    assert.equal(isValidUrl("https://sf.gov/example"), true);
    assert.equal(isValidUrl("http://sf.gov"), true);
  });

  it("rejects other schemes and text that is not an address", () => {
    for (const text of ["", "sf.gov", "javascript:alert(1)", "ftp://sf.gov", "hello world"]) {
      assert.equal(isValidUrl(text), false, text);
    }
  });
});

describe("repository", () => {
  const markers = [
    "openai", "anthropic", "@google/genai", "@google/generative-ai", "langchain",
    "llama-index", "transformers", "torch", "tensorflow", "onnxruntime", "ollama",
    "cohere", "mistralai", "huggingface", "bedrock-runtime", "@aws-sdk/client-textract",
  ];

  it("has no generative AI markers in the dependencies", () => {
    const lock = readFileSync("package-lock.json", "utf8").toLowerCase();
    for (const marker of markers) {
      assert.ok(!lock.includes(`"${marker}`) && !lock.includes(`/${marker}"`), marker);
    }
  });

  it("has no model files", () => {
    const found = [];
    const walk = (dir) => {
      for (const name of readdirSync(dir)) {
        if (name === "node_modules" || name === ".git") continue;
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walk(path);
        else if (/\.(gguf|safetensors|onnx|pt|pth)$/.test(name)) found.push(path);
      }
    };
    walk(".");
    assert.deepEqual(found, []);
  });
});
