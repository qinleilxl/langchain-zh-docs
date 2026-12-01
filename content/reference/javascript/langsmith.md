---
title: langsmith
kind: package
qualifiedName: langsmith
descriptionZh: LangSmith TypeScript SDK 的安装、链路追踪和评估指南，以及自动生成的 REST 客户端用法。
source: https://reference.langchain.com/javascript/langsmith
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-javascript/tree/64f7b824728860d8ffa32068b4b5c8f479d1ee1c
licenseSource: https://github.com/langchain-ai/langsmith-javascript/blob/64f7b824728860d8ffa32068b4b5c8f479d1ee1c/LICENSE
version: 0.12.0
status: translated
---

# langsmith

<span id="section-description"></span>

> [!NOTE]
> 本页翻译官方 TypeScript 包入口的安装、指南和示例。末尾索引精选常用入口；未收录中文详情的符号链接至官方英文参考。

## LangSmith 客户端 SDK {#langsmith-client-sdk}

![npm 版本](https://img.shields.io/npm/v/langsmith?logo=npm) [![JavaScript 下载量](https://img.shields.io/npm/dm/langsmith)](https://www.npmjs.com/package/langsmith)

此包提供用于访问 [LangSmith 平台](https://smith.langchain.com/)的 TypeScript 客户端。

安装命令：

```bash
pnpm add langsmith
```

LangSmith 帮助你和团队开发、评估语言模型与智能体。它兼容任何大语言模型应用，也可以与广泛使用的开源框架 [LangChain](https://github.com/hwchase17/langchainjs) 无缝集成。LangChain 简化了语言模型应用的开发。

> **注意：** 不使用 LangChain 开源包也可以使用 LangSmith。如果你使用自己的框架，设置好账号后即可跳到[不使用 LangChain 记录链路追踪](#logging-traces-outside-langchain)。

> **示例教程：** 如需探索更多用法，请查看 [LangSmith Cookbook](https://github.com/langchain-ai/langsmith-cookbook/tree/main) 仓库。

典型工作流程如下：

1. 创建 LangSmith 账号。
2. 记录链路追踪。
3. 调试、创建数据集并评估运行记录。

下文将逐步介绍具体做法。

### 1. 连接到 LangSmith {#1-connect-to-langsmith}

可通过 GitHub、Discord 账号或邮箱和密码注册 [LangSmith](https://smith.langchain.com/)。如果使用邮箱注册，请先验证邮箱地址，再登录。

然后在[设置页面](https://smith.langchain.com/settings)创建一个专用的 API 密钥。

> **注意：** 请将 API 密钥保存在安全的位置。密钥只会显示一次。

### 2. 记录链路追踪 {#2-log-traces}

你可以直接从 LangChain 应用记录链路追踪，也可以使用 LangSmith 的 RunTree。

#### 通过 LangChain 记录链路追踪 {#logging-traces-with-langchain}

LangSmith 可以直接与 JavaScript 版 LangChain 集成，记录大语言模型应用的链路追踪。

```bash
pnpm add langchain
```

1. **从设置页面复制环境变量并添加到应用中。**

设置以下环境变量，或者手动指定 LangChainTracer，即可开启追踪。

```typescript
process.env.LANGSMITH_TRACING = 'true';
process.env.LANGSMITH_ENDPOINT = 'https://api.smith.langchain.com';
// process.env.LANGSMITH_ENDPOINT = "https://eu.api.smith.langchain.com"; // If signed up in the EU region
process.env.LANGSMITH_API_KEY = '<YOUR-LANGSMITH-API-KEY>';
// process.env.LANGSMITH_PROJECT = "My Project Name"; // Optional: "default" is used if not set
// process.env.LANGSMITH_WORKSPACE_ID = "<YOUR-WORKSPACE-ID>"; // Required for org-scoped API keys
```

> **提示：** 项目用于将链路追踪分组。每次运行都会记录到某个项目；没有指定项目时使用 `default`。

2. **在 LangChain 中运行智能体、链或语言模型。**

环境变量设置正确后，应用会自动连接 LangSmith 平台。

```typescript
import { ChatOpenAI } from 'langchain/chat_models/openai';

const chat = new ChatOpenAI({ temperature: 0 });
const response = await chat.predict('Translate this sentence from English to French. I love programming.');
console.log(response);
```

#### 不使用 LangChain 记录链路追踪 {#logging-traces-outside-langchain}

无需依赖任何 LangChain 代码，也能使用 LangSmith 开发平台。你可以设置相应的环境变量，也可以直接在 RunTree 中指定连接信息。

1. **从设置页面复制环境变量并添加到应用中。**

```bash
export LANGSMITH_TRACING="true";
export LANGSMITH_API_KEY=<YOUR-LANGSMITH-API-KEY>
# export LANGSMITH_PROJECT="My Project Name" #  Optional: "default" is used if not set
# export LANGSMITH_ENDPOINT=https://api.smith.langchain.com # or your own server
```

### 集成 {#integrations}

LangSmith 提供 `traceable` 包装函数，可以追踪常用框架中的任意函数或大语言模型调用。下文给出几种示例。

#### OpenAI SDK {#openai-sdk}

使用 LangSmith 追踪 [OpenAI SDK](https://platform.openai.com/docs/api-reference) 调用，最简单的方法是使用 LangSmith 0.1.3 及更高版本提供的 `wrapOpenAI` 包装函数。

首先设置 LangSmith API 密钥：

```bash
export LANGSMITH_TRACING="true";
export LANGSMITH_API_KEY=<your-api-key>
```

然后安装 LangSmith SDK 和 OpenAI SDK：

```bash
npm install langsmith openai
```

接着初始化 OpenAI 客户端，并用 `wrapOpenAI` 包装它，为文本补全和聊天补全方法开启追踪：

```typescript
import { OpenAI } from 'openai';
import { wrapOpenAI } from 'langsmith/wrappers';

const openai = wrapOpenAI(new OpenAI());

await openai.chat.completions.create({
  model: 'gpt-5.4',
  messages: [{ content: 'Hi there!', role: 'user' }],
});
```

也可以使用 `traceable` 函数包装需要使用的客户端方法：

```typescript
import { traceable } from 'langsmith/traceable';

const openai = new OpenAI();

const createCompletion = traceable(openai.chat.completions.create.bind(openai.chat.completions), {
  name: 'OpenAI Chat Completion',
  run_type: 'llm',
});

await createCompletion({
  model: 'gpt-5.4',
  messages: [{ content: 'Hi there!', role: 'user' }],
});
```

注意使用 `.bind` 保留函数的上下文。附加配置对象中的 `run_type` 字段将该函数标记为大语言模型调用，并为 OpenAI 启用 token 用量追踪。

在其他函数内部或一系列步骤中调用 OpenAI 客户端时，可以在同样由 `traceable` 包装的函数中调用上述已包装的方法，自动生成嵌套的链路追踪。

```typescript
const nestedTrace = traceable(async (text: string) => {
  const completion = await openai.chat.completions.create({
    model: 'gpt-5.4',
    messages: [{ content: text, role: 'user' }],
  });
  return completion;
});

await nestedTrace('Why is the sky blue?');
```

```typescript
{
  "id": "chatcmpl-8sPToJQLLVepJvyeTfzZMOMVIKjMo",
  "object": "chat.completion",
  "created": 1707978348,
  "model": "gpt-5.4",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "The sky appears blue because of a phenomenon known as Rayleigh scattering. The Earth's atmosphere is composed of tiny molecules, such as nitrogen and oxygen, which are much smaller than the wavelength of visible light. When sunlight interacts with these molecules, it gets scattered in all directions. However, shorter wavelengths of light (blue and violet) are scattered more compared to longer wavelengths (red, orange, and yellow). \n\nAs a result, when sunlight passes through the Earth's atmosphere, the blue and violet wavelengths are scattered in all directions, making the sky appear blue. This scattering of shorter wavelengths is also responsible for the vibrant colors observed during sunrise and sunset, when the sunlight has to pass through a thicker portion of the atmosphere, causing the longer wavelengths to dominate the scattered light."
      },
      "logprobs": null,
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 13,
    "completion_tokens": 154,
    "total_tokens": 167
  },
  "system_fingerprint": null
}

```

**提示：** [查看上述代码生成的 LangSmith 链路追踪示例](https://smith.langchain.com/public/4af46ef6-b065-46dc-9cf0-70f1274edb01/r)。

### Next.js {#nextjs}

与前面的示例类似，你可以在 Next.js 应用中使用 `traceable` 包装任意函数。

在 Next.js 和类似的服务端框架中，可以包装整个导出的路由处理函数，从而把子运行归到同一条链路追踪下。例如：

```typescript
import { NextRequest, NextResponse } from 'next/server';

import { OpenAI } from 'openai';
import { traceable } from 'langsmith/traceable';
import { wrapOpenAI } from 'langsmith/wrappers';

export const runtime = 'edge';

const handler = traceable(
  async function () {
    const openai = wrapOpenAI(new OpenAI());

    const completion = await openai.chat.completions.create({
      model: 'gpt-5.4',
      messages: [{ content: 'Why is the sky blue?', role: 'user' }],
    });

    const response1 = completion.choices[0].message.content;

    const completion2 = await openai.chat.completions.create({
      model: 'gpt-5.4',
      messages: [
        { content: 'Why is the sky blue?', role: 'user' },
        { content: response1, role: 'assistant' },
        { content: 'Cool thank you!', role: 'user' },
      ],
    });

    const response2 = completion2.choices[0].message.content;

    return {
      text: response2,
    };
  },
  {
    name: 'Simple Next.js handler',
  },
);

export async function POST(req: NextRequest) {
  const result = await handler();
  return NextResponse.json(result);
}
```

处理函数内部的两个 OpenAI 调用都会被追踪，记录各自的输入、输出和 token 用量。

**提示：** [查看上述代码生成的 LangSmith 链路追踪示例](https://smith.langchain.com/public/faaf26ad-8c59-4622-bcfe-b7d896733ca6/r)。

### Vercel AI SDK {#vercel-ai-sdk}

[Vercel AI SDK](https://sdk.vercel.ai/docs) 集成了多种模型提供商。以下示例演示如何在 Next.js 处理函数中追踪输出：

```typescript
import { traceable } from 'langsmith/traceable';
import { OpenAIStream, StreamingTextResponse } from 'ai';

// Note: There are no types for the Mistral API client yet.
import MistralClient from '@mistralai/mistralai';

const client = new MistralClient(process.env.MISTRAL_API_KEY || '');

export async function POST(req: Request) {
  // Extract the `messages` from the body of the request
  const { messages } = await req.json();

  const mistralChatStream = traceable(client.chatStream.bind(client), {
    name: 'Mistral Stream',
    run_type: 'llm',
  });

  const response = await mistralChatStream({
    model: 'mistral-tiny',
    maxTokens: 1000,
    messages,
  });

  // Convert the response into a friendly text-stream. The Mistral client responses are
  // compatible with the Vercel AI SDK OpenAIStream adapter.
  const stream = OpenAIStream(response as any);

  // Respond with the stream
  return new StreamingTextResponse(stream);
}
```

更多示例请见 [AI SDK 文档](https://sdk.vercel.ai/docs)。

### 其他 SDK {#arbitrary-sdks}

可以使用通用的 `wrapSDK` 方法为任意 SDK 添加追踪。

注意，这会追踪 SDK 的**所有**方法，而不仅限于聊天补全端点。如果 SDK 还提供其他方法，建议只在大语言模型调用中使用包装后的 SDK。

以下示例使用 Anthropic SDK：

```typescript
import { wrapSDK } from 'langsmith/wrappers';
import { Anthropic } from '@anthropic-ai/sdk';

const originalSDK = new Anthropic();
const sdkWithTracing = wrapSDK(originalSDK);

const response = await sdkWithTracing.messages.create({
  messages: [
    {
      role: 'user',
      content: `What is 1 + 1? Respond only with "2" and nothing else.`,
    },
  ],
  model: 'claude-3-sonnet-20240229',
  max_tokens: 1024,
});
```

**提示：** [查看上述代码生成的 LangSmith 链路追踪示例](https://smith.langchain.com/public/0e7248af-bbed-47cf-be9f-5967fea1dec1/r)。

##### 另一种方法：**使用 RunTree 记录链路追踪** {#alternatives-log-traces-using-a-runtree}

RunTree 用于追踪应用。每个 RunTree 对象都必须指定 name 和 run_type。这两个字段及其他重要属性如下：

- `name`：`string`，用于标识组件的用途。
- `run_type`：`string`，目前可选 `"llm"`、`"chain"` 或 `"tool"`，将来还会增加其他选项。
- `inputs`：`Record<string, any>`，传给组件的输入。
- `outputs`：`Optional<Record<string, any>>`，组件返回的值（可选）。
- `error`：`Optional<string>`，调用期间可能出现的错误消息。

```typescript
import { RunTree, RunTreeConfig } from 'langsmith';

const parentRunConfig: RunTreeConfig = {
  name: 'My Chat Bot',
  run_type: 'chain',
  inputs: {
    text: "Summarize this morning's meetings.",
  },
  serialized: {}, // Serialized representation of this chain
  // project_name: "Defaults to the LANGSMITH_PROJECT env var"
  // apiUrl: "Defaults to the LANGSMITH_ENDPOINT env var"
  // apiKey: "Defaults to the LANGSMITH_API_KEY env var"
};

const parentRun = new RunTree(parentRunConfig);

await parentRun.postRun();

const childLlmRun = await parentRun.createChild({
  name: 'My Proprietary LLM',
  run_type: 'llm',
  inputs: {
    prompts: ['You are an AI Assistant. The time is XYZ.' + " Summarize this morning's meetings."],
  },
});

await childLlmRun.postRun();

await childLlmRun.end({
  outputs: {
    generations: ['I should use the transcript_loader tool' + ' to fetch meeting_transcripts from XYZ'],
  },
});

await childLlmRun.patchRun();

const childToolRun = await parentRun.createChild({
  name: 'transcript_loader',
  run_type: 'tool',
  inputs: {
    date: 'XYZ',
    content_type: 'meeting_transcripts',
  },
});
await childToolRun.postRun();

await childToolRun.end({
  outputs: {
    meetings: ['Meeting1 notes..'],
  },
});

await childToolRun.patchRun();

const childChainRun = await parentRun.createChild({
  name: 'Unreliable Component',
  run_type: 'tool',
  inputs: {
    input: 'Summarize these notes...',
  },
});

await childChainRun.postRun();

try {
  // .... the component does work
  throw new Error('Something went wrong');
} catch (e) {
  await childChainRun.end({
    error: `I errored again ${e.message}`,
  });
  await childChainRun.patchRun();
  throw e;
}

await childChainRun.patchRun();

await parentRun.end({
  outputs: {
    output: ['The meeting notes are as follows:...'],
  },
});

// False directs to not exclude child runs
await parentRun.patchRun();
```

### 评估 {#evaluation}

##### 从已有运行记录创建数据集 {#create-a-dataset-from-existing-runs}

运行记录保存到 LangSmith 后，就可以将它们转换成数据集。此处示例使用 Client；也可以通过网页界面操作，参见 [LangSmith 文档](https://docs.smith.langchain.com/docs/)。

```typescript
import { Client } from 'langsmith/client';
const client = new Client({
  // apiUrl: "https://api.langchain.com", // Defaults to the LANGSMITH_ENDPOINT env var
  // apiKey: "my_api_key", // Defaults to the LANGSMITH_API_KEY env var
  /* callerOptions: {
         maxConcurrency?: Infinity; // Maximum number of concurrent requests to make
         maxRetries?: 6; // Maximum number of retries to make
    */
});
const datasetName = 'Example Dataset';
// We will only use examples from the top level AgentExecutor run here,
// and exclude runs that errored.
const runs = await client.listRuns({
  projectName: 'my_project',
  executionOrder: 1,
  error: false,
});

const dataset = await client.createDataset(datasetName, {
  description: 'An example dataset',
});

for (const run of runs) {
  await client.createExample(run.inputs, run.outputs ?? {}, {
    datasetId: dataset.id,
  });
}
```

### 更多文档 {#additional-documentation}

要进一步了解 LangSmith 平台，请查阅[文档](https://docs.smith.langchain.com/docs/)。

## 自动生成的 REST 客户端 {#generated-rest-client}

同一个包还包含自动生成的底层客户端（`Langsmith`）。以下部分由 Stainless 维护。

### 安装 {#installation}

```bash
npm install git+ssh://git@github.com:langchain-ai/langsmith-javascript.git
```

> **注意：** 此包[发布到 npm](https://www.stainless.com/docs/guides/publish) 后，安装命令为 `npm install langsmith`。

### 用法 {#usage}

此库的完整 API 清单见 [api.md](https://github.com/langchain-ai/langsmith-javascript/blob/64f7b824728860d8ffa32068b4b5c8f479d1ee1c/api.md)。

```typescript
import Langsmith from 'langsmith';

const client = new Langsmith({
  apiKey: process.env['LANGSMITH_API_KEY'], // This is the default and can be omitted
  tenantID: process.env['LANGSMITH_TENANT_ID'], // This is the default and can be omitted
});

const page = await client.runs.queryV2({ project_ids: ['00000000-0000-0000-0000-000000000000'] });
const run = page.items[0];

console.log(run.id);
```

### 流式响应 {#streaming-responses}

客户端通过服务器发送事件（Server-Sent Events，SSE）支持流式响应。

```typescript
import Langsmith from 'langsmith';

const client = new Langsmith();

const stream = await client.runs.streaming.queryV2();
for await (const queryPatchEvent of stream) {
  console.log(queryPatchEvent.items);
}
```

如果需要取消流，可以用 `break` 退出循环，也可以调用 `stream.controller.abort()`。

#### 请求与响应类型 {#request--response-types}

此库为所有请求参数和响应字段提供 TypeScript 类型定义。可按如下方式导入并使用这些类型：

```typescript
import Langsmith from 'langsmith';

const client = new Langsmith({
  apiKey: process.env['LANGSMITH_API_KEY'], // This is the default and can be omitted
  tenantID: process.env['LANGSMITH_TENANT_ID'], // This is the default and can be omitted
});

const params: Langsmith.RunQueryV2Params = {
  project_ids: ['00000000-0000-0000-0000-000000000000'],
};
const [run]: [Langsmith.Run] = await client.runs.queryV2(params);
```

各方法、请求参数和响应字段的说明都写在文档注释中。在大多数现代编辑器中，将鼠标悬停在相应符号上即可看到说明。

### 错误处理 {#handling-errors}

如果库无法连接 API，或 API 返回表示失败的状态码（即 4xx 或 5xx 响应），就会抛出 `APIError` 的子类：

```typescript
const page = await client.runs
  .queryV2({ project_ids: ['00000000-0000-0000-0000-000000000000'] })
  .catch(async (err) => {
    if (err instanceof Langsmith.APIError) {
      console.log(err.status); // 400
      console.log(err.name); // BadRequestError
      console.log(err.headers); // {server: 'nginx', ...}
    } else {
      throw err;
    }
  });
```

错误类型与状态码的对应关系如下：

| 状态码 | 错误类型 |
| --- | --- |
| 400 | `BadRequestError` |
| 401 | `AuthenticationError` |
| 403 | `PermissionDeniedError` |
| 404 | `NotFoundError` |
| 422 | `UnprocessableEntityError` |
| 429 | `RateLimitError` |
| >=500 | `InternalServerError` |
| 不适用 | `APIConnectionError` |

#### 重试 {#retries}

默认情况下，部分错误会自动重试 2 次，并采用短暂的指数退避。默认会重试的情况包括连接错误（例如网络连接问题）、408 请求超时、409 冲突、429 请求频率超限，以及状态码 ≥ 500 的内部错误。

可使用 `maxRetries` 选项配置或关闭重试：

```typescript
// Configure the default for all requests:
const client = new Langsmith({
  maxRetries: 0, // default is 2
});

// Or, configure per-request:
await client.runs.queryV2({ project_ids: ['00000000-0000-0000-0000-000000000000'] }, {
  maxRetries: 5,
});
```

#### 超时 {#timeouts}

请求默认在 1.5 分钟后超时。可通过 `timeout` 选项调整：

```typescript
// Configure the default for all requests:
const client = new Langsmith({
  timeout: 20 * 1000, // 20 seconds (default is 1.5 minutes)
});

// Override per-request:
await client.runs.queryV2({ project_ids: ['00000000-0000-0000-0000-000000000000'] }, {
  timeout: 5 * 1000,
});
```

请求超时会抛出 `APIConnectionTimeoutError`。

注意，超时的请求[默认会重试两次](#retries)。

### 自动分页 {#auto-pagination}

Langsmith API 中用于列出资源的方法采用分页。可以用 `for await … of` 语法遍历各页中的条目：

```typescript
async function fetchAllRuns(params) {
  const allRuns = [];
  // Automatically fetches more pages as needed.
  for await (const run of client.runs.queryV2({
    project_ids: ['00000000-0000-0000-0000-000000000000'],
  })) {
    allRuns.push(run);
  }
  return allRuns;
}
```

也可以一次请求一页：

```typescript
let page = await client.runs.queryV2({ project_ids: ['00000000-0000-0000-0000-000000000000'] });
for (const run of page.items) {
  console.log(run);
}

// Convenience methods are provided for manually paginating:
while (page.hasNextPage()) {
  page = await page.getNextPage();
  // ...
}
```

### 高级用法 {#advanced-usage}

#### 访问原始响应数据（例如响应头） {#accessing-raw-response-data-eg-headers}

所有方法都返回 `APIPromise`。调用其 `.asResponse()` 方法，可以取得 `fetch()` 返回的原始 `Response`。该方法一收到成功响应的响应头就返回，不读取响应体，因此你可以自行解析响应或处理响应流。

也可以使用 `.withResponse()` 同时获取原始 `Response` 和解析后的数据。与 `.asResponse()` 不同，该方法会读取响应体，解析完成后才返回。

```typescript
const client = new Langsmith();

const response = await client.runs
  .queryV2({ project_ids: ['00000000-0000-0000-0000-000000000000'] })
  .asResponse();
console.log(response.headers.get('X-My-Header'));
console.log(response.statusText); // access the underlying Response object

const { data: page, response: raw } = await client.runs
  .queryV2({ project_ids: ['00000000-0000-0000-0000-000000000000'] })
  .withResponse();
console.log(raw.headers.get('X-My-Header'));
for await (const run of page) {
  console.log(run.id);
}
```

#### 日志 {#logging}

> **重要：** 所有日志消息仅用于调试。日志的格式和内容可能随版本变化。

##### 日志级别 {#log-levels}

可以通过以下两种方式配置日志级别：

1. 使用 `LANGCHAIN_LOG` 环境变量。
2. 使用客户端选项 `logLevel`（设置后优先于环境变量）。

```typescript
import Langsmith from 'langsmith';

const client = new Langsmith({
  logLevel: 'debug', // Show all log messages
});
```

可用的日志级别按输出从多到少排列：

- `'debug'`：显示调试信息、普通信息、警告和错误。
- `'info'`：显示普通信息、警告和错误。
- `'warn'`：显示警告和错误（默认）。
- `'error'`：只显示错误。
- `'off'`：关闭所有日志。

在 `'debug'` 级别，所有 HTTP 请求和响应都会写入日志，包括请求头、响应头及消息体。部分与身份验证有关的头字段会被遮蔽，但请求体和响应体中的敏感数据仍可能可见。

##### 自定义日志记录器 {#custom-logger}

此库默认通过 `globalThis.console` 输出日志，也可以提供自定义日志记录器。支持大多数日志库，包括 [pino](https://www.npmjs.com/package/pino)、[winston](https://www.npmjs.com/package/winston)、[bunyan](https://www.npmjs.com/package/bunyan)、[consola](https://www.npmjs.com/package/consola)、[signale](https://www.npmjs.com/package/signale) 和 [@std/log](https://jsr.io/@std/log)。如果你使用的日志记录器无法正常工作，请提交问题。

使用自定义日志记录器时，`logLevel` 仍决定哪些消息会输出。低于配置级别的消息不会传给该日志记录器。

```typescript
import Langsmith from 'langsmith';
import pino from 'pino';

const logger = pino();

const client = new Langsmith({
  logger: logger.child({ name: 'Langsmith' }),
  logLevel: 'debug', // Send all messages to pino, allowing it to filter
});
```

#### 发起自定义或未公开的请求 {#making-customundocumented-requests}

此库的类型定义便于访问有文档的 API。如果需要访问尚未提供文档的端点、参数或响应属性，也可以使用此库。

##### 未提供文档的端点 {#undocumented-endpoints}

要向未提供文档的端点发起请求，可以使用 `client.get`、`client.post` 等对应 HTTP 方法的客户端接口。发起这些请求时仍会遵循重试等客户端选项。

```typescript
await client.post('/some/path', {
  body: { some_prop: 'foo' },
  query: { some_query_arg: 'bar' },
});
```

##### 未提供文档的请求参数 {#undocumented-request-params}

如果要发送未提供文档的参数，可以在对应参数处使用 `// @ts-expect-error`。此库不会在运行时检查请求是否符合类型，因此附加的值会原样发送。

```typescript
client.runs.queryV2({
  // ...
  // @ts-expect-error baz is not yet public
  baz: 'undocumented option',
});
```

对于 `GET` 请求，附加参数放在查询字符串中；其他请求将附加参数放在请求体中。

若要显式发送附加参数，可以使用请求选项 `query`、`body` 和 `headers`。

##### 未提供文档的响应属性 {#undocumented-response-properties}

若要读取未提供文档的响应属性，可以使用 `// @ts-expect-error` 访问响应对象，或者将响应对象断言为所需类型。与请求参数一样，此库不会校验或移除 API 响应中的额外属性。

#### 自定义 fetch 客户端 {#customizing-the-fetch-client}

默认情况下，此库要求运行环境已定义全局 `fetch` 函数。

若要使用其他 `fetch` 函数，可以替换全局实现：

```typescript
import fetch from 'my-fetch';

globalThis.fetch = fetch;
```

也可以将其传给客户端：

```typescript
import Langsmith from 'langsmith';
import fetch from 'my-fetch';

const client = new Langsmith({ fetch });
```

#### Fetch 选项 {#fetch-options}

如果希望自定义 `fetch` 选项而不替换 `fetch` 函数，可以在实例化客户端或发起请求时传入 `fetchOptions` 对象。单个请求中的选项优先于客户端选项。

```typescript
import Langsmith from 'langsmith';

const client = new Langsmith({
  fetchOptions: {
    // `RequestInit` options
  },
});
```

##### 配置代理 {#configuring-proxies}

可通过自定义 `fetchOptions` 来调整代理行为，为请求添加特定运行环境的代理选项：

![Node](https://raw.githubusercontent.com/stainless-api/sdk-assets/refs/heads/main/node.svg) **Node**（[文档](https://github.com/nodejs/undici/blob/main/docs/docs/api/ProxyAgent.md#example---proxyagent-with-fetch)）

```typescript
import Langsmith from 'langsmith';
import * as undici from 'undici';

const proxyAgent = new undici.ProxyAgent('http://localhost:8888');
const client = new Langsmith({
  fetchOptions: {
    dispatcher: proxyAgent,
  },
});
```

![Bun](https://raw.githubusercontent.com/stainless-api/sdk-assets/refs/heads/main/bun.svg) **Bun**（[文档](https://bun.sh/guides/http/proxy)）

```typescript
import Langsmith from 'langsmith';

const client = new Langsmith({
  fetchOptions: {
    proxy: 'http://localhost:8888',
  },
});
```

![Deno](https://raw.githubusercontent.com/stainless-api/sdk-assets/refs/heads/main/deno.svg) **Deno**（[文档](https://docs.deno.com/api/deno/~/Deno.createHttpClient)）

```typescript
import Langsmith from 'npm:langsmith';

const httpClient = Deno.createHttpClient({ proxy: { url: 'http://localhost:8888' } });
const client = new Langsmith({
  fetchOptions: {
    client: httpClient,
  },
});
```

#### 沙箱 AWS 身份验证代理 {#sandbox-aws-auth-proxy}

沙箱中的代码需要调用 AWS 服务时，可以使用沙箱 AWS 身份验证代理。代理将实际的 AWS 凭据保留在沙箱外，并使用 SigV4 为支持的 AWS HTTPS 请求签名。这样，沙箱中的代码就能正常使用 AWS SDK，无需在文件、环境变量、Shell 历史记录或日志中保存长期 AWS 密钥。

将 AWS 凭据保存为 LangSmith 工作区密钥，按工作区的需要命名。然后使用 AWS 身份验证代理配置创建沙箱：

```typescript
import { SandboxClient, awsAuth, proxyConfig, workspaceSecret } from 'langsmith/sandbox';

const client = new SandboxClient();
const authConfig = proxyConfig({
  rules: [
    awsAuth({
      accessKeyId: workspaceSecret('SANDBOX_AWS_ACCESS_KEY_ID'),
      secretAccessKey: workspaceSecret('SANDBOX_AWS_SECRET_ACCESS_KEY'),
    }),
  ],
});

const sandbox = await client.createSandbox({
  name: 'aws-sandbox',
  proxyConfig: authConfig,
});

try {
  const result = await sandbox.run('node your-aws-script.js');
  console.log(result.stdout);
} finally {
  await sandbox.delete();
}
```

如果应用需要在创建沙箱时传入短期的只写 AWS 凭据，请用 `opaqueSecret("...")` 代替 `workspaceSecret(...)`。不接受直接传入明文 AWS 凭据，须将它们包装成 `opaqueSecret(...)` 值。

#### 沙箱 GCP 身份验证代理 {#sandbox-gcp-auth-proxy}

沙箱代码需要调用 Google API 时，可以使用沙箱 GCP 身份验证代理。代理将服务账号 JSON 保留在沙箱外，并为其自动匹配到的 Google API 主机注入 OAuth Bearer 令牌。

将服务账号 JSON 保存为 LangSmith 工作区密钥，然后使用 GCP 身份验证代理配置创建沙箱：

```typescript
import { SandboxClient, gcpAuth, proxyConfig, workspaceSecret } from 'langsmith/sandbox';

const client = new SandboxClient();
const authConfig = proxyConfig({
  rules: [
    gcpAuth({
      serviceAccountJson: workspaceSecret('SANDBOX_GCP_SERVICE_ACCOUNT_JSON'),
      scopes: ['https://www.googleapis.com/auth/devstorage.read_write'],
    }),
  ],
});

const sandbox = await client.createSandbox({
  name: 'gcp-sandbox',
  proxyConfig: authConfig,
});

try {
  const result = await sandbox.run('node your-gcp-script.js');
  console.log(result.stdout);
} finally {
  await sandbox.delete();
}
```

对于短期、只写的服务账号 JSON，请使用 `opaqueSecret("...")`。不接受直接传入明文服务账号 JSON。

#### 沙箱挂载 {#sandbox-mounts}

如果创建 LangSmith 沙箱时需要通过文件系统访问外部数据（例如对象存储桶或公开 Git 仓库），请传入 `mountConfig`。挂载规范中只包含挂载目标。服务提供商的凭据保存在 `mountConfig.auth` 中，后端会将它们展开为运行时的代理身份验证规则。也可以传入 `proxyConfig`，设置与挂载无关的代理行为，例如自定义请求头、回调、访问控制和通用出站规则。对于同一提供商，显式的 AWS 或 GCP 代理身份验证规则与 `mountConfig` 中的身份验证配置互斥。

S3 挂载需要 AWS 身份验证：

```typescript
import { awsAuth, mountConfig, s3Mount, workspaceSecret } from 'langsmith/sandbox';

const mountCfg = mountConfig({
  auth: [
    awsAuth({
      accessKeyId: workspaceSecret('SANDBOX_AWS_ACCESS_KEY_ID'),
      secretAccessKey: workspaceSecret('SANDBOX_AWS_SECRET_ACCESS_KEY'),
    }),
  ],
  mounts: [
    s3Mount({
      id: 'customer_data',
      mountPath: '/mnt/mounts/customer-data',
      bucket: 'example-bucket',
      prefix: 'datasets/customer-data',
      region: 'us-east-1',
      endpointUrl: 'https://s3.amazonaws.com',
      pathStyle: false,
      readOnly: false,
    }),
  ],
});

const sandbox = await client.createSandbox({
  name: 's3-mount-sandbox',
  mountConfig: mountCfg,
});

try {
  const result = await sandbox.run('ls /mnt/mounts/customer-data');
  console.log(result.stdout);
} finally {
  await sandbox.delete();
}
```

GCS 挂载需要 GCP 身份验证：

```typescript
import { gcpAuth, gcsMount, mountConfig, workspaceSecret } from 'langsmith/sandbox';

const mountCfg = mountConfig({
  auth: [
    gcpAuth({
      serviceAccountJson: workspaceSecret('SANDBOX_GCP_SERVICE_ACCOUNT_JSON'),
    }),
  ],
  mounts: [
    gcsMount({
      id: 'customer_data',
      mountPath: '/mnt/mounts/customer-data',
      bucket: 'example-bucket',
      prefix: 'datasets/customer-data',
    }),
  ],
});

const sandbox = await client.createSandbox({
  name: 'gcs-mount-sandbox',
  mountConfig: mountCfg,
});

try {
  const result = await sandbox.run('ls /mnt/mounts/customer-data');
  console.log(result.stdout);
} finally {
  await sandbox.delete();
}
```

挂载公开的 Git 仓库不需要 AWS 或 GCP 身份验证：

```typescript
import { gitMount, mountConfig } from 'langsmith/sandbox';

const mountCfg = mountConfig({
  mounts: [
    gitMount({
      id: 'repo',
      mountPath: '/mnt/repo',
      remoteUrl: 'https://github.com/langchain-ai/langsmith-javascript.git',
      ref: { type: 'branch', name: 'main' },
      refreshIntervalSeconds: 60,
    }),
  ],
});

const sandbox = await client.createSandbox({
  name: 'git-mount-sandbox',
  mountConfig: mountCfg,
});

try {
  const result = await sandbox.run('ls /mnt/repo');
  console.log(result.stdout);
} finally {
  await sandbox.delete();
}
```

如果远程私有 Git 仓库要求由代理管理身份验证，可以使用底层 `proxyConfig` 规则。目前还没有面向私有 Git 仓库的高级身份验证辅助函数。

### 常见问题 {#frequently-asked-questions}

### 语义化版本 {#semantic-versioning}

此包通常遵循[语义化版本（SemVer）](https://semver.org/spec/v2.0.0.html)约定，但有些不向后兼容的变更可能会随次版本发布：

1. 仅影响静态类型、不破坏运行时行为的变更。
2. 库内部接口的变更。这些接口从技术上讲可以公开访问，但没有面向外部使用者设计或提供文档。*（如果你依赖此类内部接口，请提交 GitHub 问题告知我们。）*
3. 预计实际不会影响绝大多数用户的变更。

我们重视向后兼容性，并尽力确保升级过程顺畅。

欢迎反馈。如果有疑问、发现错误或有建议，请[提交问题](https://www.github.com/langchain-ai/langsmith-javascript/issues)。

### 运行要求 {#requirements}

支持 TypeScript 4.9 或更高版本。

支持以下运行环境：

- 网页浏览器（最新的 Chrome、Firefox、Safari、Edge 等）。
- Node.js 20 LTS 或更高且[尚未停止维护](https://endoflife.date/nodejs)的版本。
- Deno 1.28.0 或更高版本。
- Bun 1.0 或更高版本。
- Cloudflare Workers。
- Vercel Edge Runtime。
- Jest 28 或更高版本，使用 `"node"` 环境（暂不支持 `"jsdom"`）。
- Nitro 2.6 或更高版本。

目前不支持 React Native。

如果你希望支持其他运行环境，请在 GitHub 提交问题，或为已有问题投票。

### 参与贡献 {#contributing}

请参阅[贡献指南](https://github.com/langchain-ai/langsmith-javascript/blob/64f7b824728860d8ffa32068b4b5c8f479d1ee1c/CONTRIBUTING.md)。

## 常用 API 入口 {#common-api-entries}

此索引精选官方包入口中的常用条目。尚无中文详情的条目会打开官方英文 API 参考。如需完整的符号列表，可以通过页尾的“官方英文参考”打开原文。

### 类 {#section-classes}

- [`Client`](https://reference.langchain.com/javascript/langsmith/index/Client)：与 LangSmith 平台交互的 SDK 客户端，常用于管理运行记录及数据集。
- [`Langsmith`](https://reference.langchain.com/javascript/langsmith/client/Langsmith)：自动生成的底层 REST 客户端，按资源组织操作。
- [`RunTree`](https://reference.langchain.com/javascript/langsmith/run_trees/RunTree)：表示一条根链路追踪或某次子运行。
- [`SandboxClient`](https://reference.langchain.com/javascript/langsmith/sandbox/SandboxClient)：与沙箱服务器交互的客户端。
- [`APIPromise`](https://reference.langchain.com/javascript/langsmith/api-promise/APIPromise)：扩展 `Promise`，便于同时获取 SDK 请求的解析结果和原始响应。

### 函数 {#section-functions}

- [`traceable`](https://reference.langchain.com/javascript/langsmith/traceable/traceable)：包装函数并记录其运行过程。
- [`wrapOpenAI`](https://reference.langchain.com/javascript/langsmith/wrappers/wrapOpenAI)：包装 OpenAI 客户端以追踪补全调用。
- [`wrapSDK`](https://reference.langchain.com/javascript/langsmith/wrappers/wrapSDK)：包装 SDK 并为调用添加追踪。
- [`evaluate`](https://reference.langchain.com/javascript/langsmith/evaluation/evaluate)：使用数据集和评估器运行评估。

### 导出模块 {#section-modules}

- [`index`](https://reference.langchain.com/javascript/langsmith/index)：包的默认导出与命名导出。
- [`client`](https://reference.langchain.com/javascript/langsmith/client)：自动生成的客户端模块。

### 接口 {#section-interfaces}

- [`EvaluateOptions`](https://reference.langchain.com/javascript/langsmith/evaluation/EvaluateOptions)：评估的配置项。
- [`RunEvaluator`](https://reference.langchain.com/javascript/langsmith/evaluation/RunEvaluator)：评估运行记录的接口。

### 类型 {#section-types}

- [`TraceableConfig`](https://reference.langchain.com/javascript/langsmith/traceable/TraceableConfig)：`traceable` 的配置类型。
- [`EvaluationResult`](https://reference.langchain.com/javascript/langsmith/evaluation/EvaluationResult)：评估结果类型。

[查看此版本的 MIT 许可与版权声明](/assets/reference-licenses/langsmith-typescript-LICENSE.txt)。
