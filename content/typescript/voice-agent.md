---
title: Build a voice agent with LangChain
titleZh: 用 LangChain 构建语音智能体
source: https://docs.langchain.com/oss/javascript/langchain/voice-agent
status: translated
---

> ## 文档索引
> 获取完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先从索引中查找相关页面。

# 用 LangChain 构建语音智能体

## 概览 {#overview}

聊天界面一直是我们和 AI 交互的主要方式，但多模态 AI 的突破带来了新的可能。高质量的生成模型和富有表现力的文本转语音（TTS）系统，让智能体不再只是工具，也能成为自然的对话伙伴。

语音智能体就是一个例子。你无需通过键盘和鼠标输入，而是可以直接开口跟它交谈。在某些场景中，这种交互方式更自然，也更容易让人投入。

### 什么是语音智能体？ {#what-are-voice-agents}

语音智能体是一种可以与用户自然交谈的[智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)。它结合语音识别、自然语言处理、生成式 AI 和文本转语音技术，让口头对话自然流畅。

它适用于多种场景，包括：

* 客户支持
* 个人助理
* 免手操作界面
* 辅导与培训

### 语音智能体如何工作？ {#how-do-voice-agents-work}

概括来说，任何语音智能体都需要处理三项任务：

1. **听**：采集音频并把它转写成文字。
2. **思考**：理解意图，进行推理和规划。
3. **说**：生成音频，以流的形式传回给用户。

不同架构的区别在于这些步骤的执行顺序和衔接方式。在生产环境中，语音智能体主要采用下面两种架构之一：

#### 1. STT → 智能体 → TTS：「三明治」架构 {#1-stt->-agent->-tts-architecture-the-“sandwich”}

三明治架构由三个独立的组件组成：语音转文本（STT）、基于文本的 LangChain 智能体、文本转语音（TTS）。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
flowchart LR
    A[User Audio] --> B[Speech-to-Text]
    B --> C[LangChain Agent]
    C --> D[Text-to-Speech]
    D --> E[Audio Output]

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710

    class A,E trigger
    class B,C,D process
```

**优点：**

* 可以完全控制每个组件，按需替换 STT 或 TTS 供应商。
* 可以使用最新的文本模型能力。
* 组件间边界清晰，运行过程容易理解。

**缺点：**

* 需要协调多个服务。
* 流水线管理更复杂。
* 将语音转写为文本会丢失语气、情绪等信息。

#### 2. 语音到语音架构（S2S） {#2-speech-to-speech-architecture-s2s}

语音到语音架构使用多模态模型直接处理音频输入、生成音频输出。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
flowchart LR
    A[User Audio] --> B[Multimodal Model]
    B --> C[Audio Output]

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710

    class A,C trigger
    class B process
```

**优点：**

* 组件较少，架构更简单。
* 对于简单交互，通常延迟更低。
* 直接处理音频，能保留语气等语音细节。

**缺点：**

* 可选模型较少，绑定单一供应商的风险较高。
* 功能可能落后于文本模型。
* 音频处理过程透明度较低。
* 可控制和自定义的空间更小。

本指南演示**三明治架构**，兼顾性能、可控性和新一代模型的能力。选用合适的 STT 和 TTS 服务时，三明治架构既能把延迟降到 700 毫秒以内，又能让各个模块保持可控。

### 演示应用概览 {#demo-application-overview}

我们将通过三明治架构构建一个语音智能体，用于处理一家三明治店的订单。应用会展示这种架构的全部三个组件，使用 [AssemblyAI](https://www.assemblyai.com/) 进行语音转写，并使用 [Cartesia](https://cartesia.ai/) 将文本合成为语音。也可以自己编写适配器来支持其他供应商。

[voice-sandwich-demo](https://github.com/langchain-ai/voice-sandwich-demo) 仓库提供了一个端到端的参考应用。下文将逐步讲解该应用。

演示使用 WebSocket 在浏览器和服务器之间进行实时双向通信。同样的架构也可适配其他传输方式，例如 Twilio、Vonage 等电话系统，或 WebRTC 连接。

### 架构 {#architecture}

演示实现了一条流式流水线，每个阶段都异步处理数据：

**客户端（浏览器）**

* 采集麦克风音频并编码为 PCM。
* 与后端服务器建立 WebSocket 连接。
* 实时将音频分块流式传送到服务器。
* 接收并播放合成的语音。

**服务器（Node.js）**

* 接受来自客户端的 WebSocket 连接。

* 编排三个阶段：
  * [语音转文本（STT）](#1-speech-to-text)：将音频转发给 STT 供应商（如 AssemblyAI），并接收转写事件。
  * [智能体](#2-langchain-agent)：由 LangChain 智能体处理转写文本，流式发送响应词元。
  * [文本转语音（TTS）](#3-text-to-speech)：将智能体的回答发给 TTS 供应商（如 Cartesia），并接收分块音频。

* 将合成语音传给客户端播放。

流水线通过异步迭代器支持每个阶段流式处理。下游不用等上游处理完成就能开始工作，从而尽量降低端到端延迟。

## 准备工作 {#setup}

详细安装和配置说明见[仓库 README](https://github.com/langchain-ai/voice-sandwich-demo#readme)。

## 1. 语音转文本 {#1-speech-to-text}

STT 阶段将输入音频流转写为文本。这里使用生产者-消费者模式，同时发送音频流和接收转写结果。

### 关键概念 {#key-concepts}

**生产者-消费者模式**：一边向 STT 服务发送音频分块，一边接收转写事件。无需等待全部音频到齐，就可以开始转写。

**事件类型：**

* `stt_chunk`：STT 服务处理音频期间返回的部分转写结果。
* `stt_output`：最终格式化的转写结果，会触发智能体处理。

**WebSocket 连接**：与 AssemblyAI 的实时 STT API 保持长连接，使用 16 kHz 的 PCM 音频，并自动为每轮转写结果设置格式。

### 实现 {#implementation}

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { AssemblyAISTT } from "./assemblyai";
import type { VoiceAgentEvent } from "./types";

async function* sttStream(
  audioStream: AsyncIterable<Uint8Array>
): AsyncGenerator<VoiceAgentEvent> {
  const stt = new AssemblyAISTT({ sampleRate: 16000 });
  const passthrough = writableIterator<VoiceAgentEvent>();

  // Producer: pump audio chunks to AssemblyAI
  const producer = (async () => {
    try {
      for await (const audioChunk of audioStream) {
        await stt.sendAudio(audioChunk);
      }
    } finally {
      await stt.close();
    }
  })();

  // Consumer: receive transcription events
  const consumer = (async () => {
    for await (const event of stt.receiveEvents()) {
      passthrough.push(event);
    }
  })();

  try {
    // Yield events as they arrive
    yield* passthrough;
  } finally {
    // Wait for producer and consumer to complete
    await Promise.all([producer, consumer]);
  }
}
```

应用实现了一个 AssemblyAI 客户端，用于管理 WebSocket 连接和解析消息。实现见下方，其他 STT 供应商也可以用类似的适配器接入。

> [accordion] AssemblyAI 客户端
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export class AssemblyAISTT {
>   protected _bufferIterator = writableIterator<VoiceAgentEvent.STTEvent>();
>   protected _connectionPromise: Promise<WebSocket> | null = null;
>
>   async sendAudio(buffer: Uint8Array): Promise<void> {
>     const conn = await this._connection;
>     conn.send(buffer);
>   }
>
>   async *receiveEvents(): AsyncGenerator<VoiceAgentEvent.STTEvent> {
>     yield* this._bufferIterator;
>   }
>
>   protected get _connection(): Promise<WebSocket> {
>     if (this._connectionPromise) return this._connectionPromise;
>
>     this._connectionPromise = new Promise((resolve, reject) => {
>       const params = new URLSearchParams({
>         sample_rate: this.sampleRate.toString(),
>         format_turns: "true",
>       });
>       const url = `wss://streaming.assemblyai.com/v3/ws?${params}`;
>       const ws = new WebSocket(url, {
>         headers: { Authorization: this.apiKey },
>       });
>
>       ws.on("open", () => resolve(ws));
>
>       ws.on("message", (data) => {
>         const message = JSON.parse(data.toString());
>         if (message.type === "Turn") {
>           if (message.turn_is_formatted) {
>             this._bufferIterator.push({
>               type: "stt_output",
>               transcript: message.transcript,
>               ts: Date.now()
>             });
>           } else {
>             this._bufferIterator.push({
>               type: "stt_chunk",
>               transcript: message.transcript,
>               ts: Date.now()
>             });
>           }
>         }
>       });
>     });
>
>     return this._connectionPromise;
>   }
> }
> ```

## 2. LangChain 智能体 {#2-langchain-agent}

此阶段由 LangChain [智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)处理转写文本，再流式发送响应词元。本例会流式传输智能体生成的所有[文本内容块](https://docs.langchain.com/oss/javascript/langchain/messages.md#content-block-reference)。

### 关键概念 {#key-concepts-2}

**流式响应**：智能体将 [`stream_events(version="v3")`](https://docs.langchain.com/oss/javascript/langchain/streaming) 与 `stream.messages` 一起使用，边生成边发送响应词元，无需等待完整的回答。这样 TTS 阶段就能立刻开始合成。

**对话记忆**：[检查点保存器](https://docs.langchain.com/oss/javascript/langchain/short-term-memory.md)通过唯一的线程 ID 跨轮保留对话状态，让智能体可以参考之前的对话。

### 实现 {#implementation-2}

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";
import { HumanMessage } from "@langchain/core/messages";
import { MemorySaver } from "@langchain/langgraph";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { uuid7 } from "langsmith";

// Define agent tools
const addToOrder = tool(
  async ({ item, quantity }) => {
    return `Added ${quantity} x ${item} to the order.`;
  },
  {
    name: "add_to_order",
    description: "Add an item to the customer's sandwich order.",
    schema: z.object({
      item: z.string(),
      quantity: z.number(),
    }),
  }
);

const confirmOrder = tool(
  async ({ orderSummary }) => {
    return `Order confirmed: ${orderSummary}. Sending to kitchen.`;
  },
  {
    name: "confirm_order",
    description: "Confirm the final order with the customer.",
    schema: z.object({
      orderSummary: z.string().describe("Summary of the order"),
    }),
  }
);

// Create agent with tools and memory
const agent = createAgent({
  model: "claude-haiku-4-5",
  tools: [addToOrder, confirmOrder],
  checkpointer: new MemorySaver(),
  systemPrompt: `You are a helpful sandwich shop assistant.
Your goal is to take the user's order. Be concise and friendly.
Do NOT use emojis, special characters, or markdown.
Your responses will be read by a text-to-speech engine.`,
});

async function* agentStream(
  eventStream: AsyncIterable<VoiceAgentEvent>
): AsyncGenerator<VoiceAgentEvent> {
  // Generate unique thread ID for conversation memory
  const threadId = uuid7();

  for await (const event of eventStream) {
    // Pass through all upstream events
    yield event;

    // Process final transcripts through the agent
    if (event.type === "stt_output") {
      const stream = await agent.streamEvents(
        { messages: [new HumanMessage(event.transcript)] },
        {
          configurable: { thread_id: threadId },
          version: "v3",
        }
      );

      // Yield agent response chunks as they arrive
      for await (const message of stream.messages) {
        for await (const token of message.text) {
          yield { type: "agent_chunk", text: token, ts: Date.now() };
        }
      }
    }
  }
}
```

## 3. 文本转语音 {#3-text-to-speech}

TTS 阶段将智能体的回答合成为音频，再流式传给客户端。和 STT 阶段一样，这里也用生产者-消费者模式，同时发送文本和接收音频。

### 关键概念 {#key-concepts-3}

**并发处理**：实现合并了两个异步流：

* **上游处理**：透传所有事件，并将智能体生成的文本分块发送给 TTS 供应商。
* **音频接收**：接收 TTS 供应商返回的合成音频分块。

**流式 TTS**：有些供应商（如 [Cartesia](https://cartesia.ai/)）一收到文本就开始合成音频，因此可以在智能体给出完整回答之前就开始播放。

**事件透传**：所有上游事件原样传到下游，让客户端或其他观察者可以追踪整条流水线的状态。

### 实现 {#implementation-3}

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { CartesiaTTS } from "./cartesia";

async function* ttsStream(
  eventStream: AsyncIterable<VoiceAgentEvent>
): AsyncGenerator<VoiceAgentEvent> {
  const tts = new CartesiaTTS();
  const passthrough = writableIterator<VoiceAgentEvent>();

  // Producer: read upstream events and send text to Cartesia
  const producer = (async () => {
    try {
      for await (const event of eventStream) {
        passthrough.push(event);
        if (event.type === "agent_chunk") {
          await tts.sendText(event.text);
        }
      }
    } finally {
      await tts.close();
    }
  })();

  // Consumer: receive audio from Cartesia
  const consumer = (async () => {
    for await (const event of tts.receiveEvents()) {
      passthrough.push(event);
    }
  })();

  try {
    // Yield events from both producer and consumer
    yield* passthrough;
  } finally {
    await Promise.all([producer, consumer]);
  }
}
```

应用实现了 Cartesia 客户端，用于管理 WebSocket 连接和流式音频传输。实现见下方，其他 TTS 供应商也可以用类似的适配器接入。

> [accordion] Cartesia 客户端
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export class CartesiaTTS {
>   protected _bufferIterator = writableIterator<VoiceAgentEvent.TTSEvent>();
>   protected _connectionPromise: Promise<WebSocket> | null = null;
>
>   async sendText(text: string | null): Promise<void> {
>     if (!text || !text.trim()) return;
>
>     const conn = await this._connection;
>     const payload = { text, try_trigger_generation: false };
>     conn.send(JSON.stringify(payload));
>   }
>
>   async *receiveEvents(): AsyncGenerator<VoiceAgentEvent.TTSEvent> {
>     yield* this._bufferIterator;
>   }
>
>   protected _generateContextId(): string {
>     const timestamp = Date.now();
>     const counter = this._contextCounter++;
>     return `ctx_${timestamp}_${counter}`;
>   }
>
>   protected get _connection(): Promise<WebSocket> {
>     if (this._connectionPromise) return this._connectionPromise;
>
>     this._connectionPromise = new Promise((resolve, reject) => {
>       const params = new URLSearchParams({
>         api_key: this.apiKey,
>         cartesia_version: this.cartesiaVersion,
>       });
>       const url = `wss://api.cartesia.ai/tts/websocket?${params.toString()}`;
>       const ws = new WebSocket(url);
>
>       ws.on("open", () => {
>         resolve(ws);
>       });
>
>       ws.on("message", (data: WebSocket.RawData) => {
>         const message: CartesiaTTSResponse = JSON.parse(data.toString());
>         if (message.data) {
>           this._bufferIterator.push({
>             type: "tts_chunk",
>             audio: message.data,
>             ts: Date.now(),
>           });
>         } else if (message.error) {
>           throw new Error(`Cartesia error: ${message.error}`);
>         }
>       });
>     });
>
>     return this._connectionPromise;
>   }
> }
> ```

### LangSmith {#langsmith}

使用 LangChain 构建的很多应用包含多个步骤，并会多次调用大语言模型。随着应用变得复杂，查看链或智能体内部的执行过程就尤为重要。可以使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-voice-agent) 检查这些过程。

通过上面的链接注册后，设置以下环境变量即可开始记录追踪：

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_TRACING="true"
export LANGSMITH_API_KEY="..."
```

## 将三个阶段串联起来 {#putting-it-all-together}

完整的流水线将三个阶段串联在一起：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// using https://hono.dev/
app.get("/ws", upgradeWebSocket(async () => {
  const inputStream = writableIterator<Uint8Array>();

  // Chain the three stages
  const transcriptEventStream = sttStream(inputStream);
  const agentEventStream = agentStream(transcriptEventStream);
  const outputEventStream = ttsStream(agentEventStream);

  // Process pipeline and send TTS audio to client
  const flushPromise = (async () => {
    for await (const event of outputEventStream) {
      if (event.type === "tts_chunk") {
        currentSocket?.send(event.audio);
      }
    }
  })();

  return {
    onMessage(event) {
      // Push incoming audio into pipeline
      const data = event.data;
      if (Buffer.isBuffer(data)) {
        inputStream.push(new Uint8Array(data));
      }
    },
    async onClose() {
      inputStream.cancel();
      await flushPromise;
    },
  };
}));
```

每个阶段独立并发处理事件：有音频就开始转写，有转写文本就开始推理，有智能体生成的文字就开始合成语音。这种架构可将延迟降到 700 毫秒以内，让对话更自然。

关于用 LangChain 构建智能体的更多介绍，见[智能体指南](https://docs.langchain.com/oss/javascript/langchain/agents.md)。

***

将[这些文档](https://docs.langchain.com/use-these-docs.md)通过 MCP 接入你常用的智能体，即可实时查阅。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/voice-agent.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
