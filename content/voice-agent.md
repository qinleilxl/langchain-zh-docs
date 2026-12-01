---
title: Build a voice agent with LangChain
titleZh: 用 LangChain 构建语音智能体
source: https://docs.langchain.com/oss/python/langchain/voice-agent
status: translated
---

> ## 文档索引
> 完整文档索引见：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可从索引查找上游文档的所有页面。

# 用 LangChain 构建语音智能体

## 概览 {#overview}

聊天界面一直是我们与 AI 交互的主要方式，而多模态 AI 的进展带来了新的可能。借助高质量的生成模型和表现力更强的文本转语音（text-to-speech，TTS）系统，智能体的交互体验可以更接近自然对话。

语音智能体就是一个例子。无需用键盘和鼠标输入，用户可以直接开口与智能体交流。对某些场景来说，这种方式更自然，也更容易参与。

### 什么是语音智能体？ {#what-are-voice-agents}

语音智能体是能够与用户进行自然口语对话的[智能体（agent）](https://docs.langchain.com/oss/python/langchain/agents.md)。它将语音识别、自然语言处理、生成式 AI 和文本转语音结合起来，使对话自然连贯。

适用场景包括：

- 客户支持
- 个人助理
- 免手操作界面
- 辅导与培训

### 语音智能体如何工作？ {#how-do-voice-agents-work}

从整体上看，每个语音智能体都要完成三个任务：

1. **听**：采集音频并转写。
2. **思考**：理解意图、推理并规划。
3. **说**：生成音频并流式传回给用户。

不同架构的区别在于这些步骤的执行顺序和衔接方式。生产环境中主要有两种架构：

#### 1. 语音转文本 → 智能体 → 文本转语音（夹层架构） {#1-stt-agent-tts-architecture-the-sandwich}

夹层架构（sandwich architecture）由三个独立组件组成：语音转文本（speech-to-text，STT）、处理文本的 LangChain 智能体和文本转语音（TTS）。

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

- 可以独立控制各个组件，按需更换 STT 或 TTS 供应商。
- 可以使用目前文本模型的最新能力。
- 各组件边界清晰，便于理解系统行为。

**缺点：**

- 需要协调多项服务。
- 流水线管理更复杂。
- 将语音转成文本会丢失语调、情绪等信息。

#### 2. 语音到语音架构（S2S） {#2-speech-to-speech-architecture-s2s}

语音到语音（speech-to-speech，S2S）使用多模态模型直接处理输入音频，并直接生成输出音频。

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

- 组件更少，架构更简单。
- 简单交互的延迟通常更低。
- 直接处理音频，可以保留语调和其他细微的语音信息。

**缺点：**

- 可选模型较少，更容易被单一供应商绑定。
- 功能可能落后于文本模型。
- 音频处理过程较难查看。
- 可控性和定制空间较小。

本指南采用**夹层架构**，以兼顾性能、可控性和对新模型能力的支持。使用某些 STT 和 TTS 供应商时，它可以将延迟控制在 700 毫秒以内，同时保留对各个模块的控制。

### 演示应用概览 {#demo-application-overview}

我们将用夹层架构构建一个帮三明治店处理订单的语音智能体。示例涵盖架构中的三个组件：使用 [AssemblyAI](https://www.assemblyai.com/) 进行语音转文本，再用 [Cartesia](https://cartesia.ai/) 合成语音。也可以为大多数其他供应商编写适配器。

[voice-sandwich-demo 仓库](https://github.com/langchain-ai/voice-sandwich-demo)提供完整的参考应用。本指南将逐步讲解这个应用。

演示应用使用 WebSocket 在浏览器和服务器之间进行实时双向通信。相同架构也可以改用其他传输方式，如电话系统（Twilio、Vonage）或 WebRTC。

### 架构 {#architecture}

示例采用流式流水线，各阶段异步处理数据：

**客户端（浏览器）**

- 从麦克风采集音频，并编码为 PCM。
- 与后端服务器建立 WebSocket 连接。
- 实时将音频分块发送给服务器。
- 接收并播放合成语音。

**服务器（Python）**

- 接受客户端发来的 WebSocket 连接。

- 协调三个流水线阶段：
  - [语音转文本（STT）](#1-speech-to-text)：把音频转发给 STT 供应商（如 AssemblyAI），并接收转写事件。
  - [智能体](#2-langchain-agent)：用 LangChain 智能体处理转写文本，流式输出回答的词元（token）。
  - [文本转语音（TTS）](#3-text-to-speech)：把智能体的回答发送给 TTS 供应商（如 Cartesia），并接收音频块。

- 将合成音频返回给客户端播放。

流水线用异步生成器（async generator）实现各阶段的流式处理。下游无需等待上游结束就能开始工作，从而降低端到端延迟。

## 准备工作 {#setup}

有关安装和配置的具体步骤，请参阅[仓库的 README](https://github.com/langchain-ai/voice-sandwich-demo#readme)。

## 1. 语音转文本 {#1-speech-to-text}

STT 阶段把传入的音频流转换为文字。实现采用生产者—消费者模式，同时发送音频和接收转写结果。

### 关键概念 {#key-concepts}

**生产者—消费者模式（producer-consumer pattern）**：向 STT 服务发送音频块的同时接收转写事件。无需等待全部音频到达即可开始转写。

**事件类型：**

- `stt_chunk`：STT 服务处理音频时返回的部分转写结果。
- `stt_output`：已整理格式的最终转写结果，用于触发智能体处理。

**WebSocket 连接**：与 AssemblyAI 的实时 STT API 保持长连接，使用 16 kHz 的 PCM 音频，并启用对话轮次的自动格式化。

### 实现 {#implementation}

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import AsyncIterator
import asyncio
from assemblyai_stt import AssemblyAISTT
from events import VoiceAgentEvent

async def stt_stream(
    audio_stream: AsyncIterator[bytes],
) -> AsyncIterator[VoiceAgentEvent]:
    """
    Transform stream: Audio (Bytes) → Voice Events (VoiceAgentEvent)

    Uses a producer-consumer pattern where:
    - Producer: Reads audio chunks and sends them to AssemblyAI
    - Consumer: Receives transcription events from AssemblyAI
    """
    stt = AssemblyAISTT(sample_rate=16000)

    async def send_audio():
        """Background task that pumps audio chunks to AssemblyAI."""
        try:
            async for audio_chunk in audio_stream:
                await stt.send_audio(audio_chunk)
        finally:
            # Signal completion when audio stream ends
            await stt.close()

    # Launch audio sending in background
    send_task = asyncio.create_task(send_audio())

    try:
        # Receive and yield transcription events as they arrive
        async for event in stt.receive_events():
            yield event
    finally:
        # Cleanup
        with contextlib.suppress(asyncio.CancelledError):
            send_task.cancel()
            await send_task
        await stt.close()
```

该应用实现了一个 AssemblyAI 客户端，用于管理 WebSocket 连接和解析消息。以下是具体实现。对于其他 STT 供应商，也可以编写类似的适配器。

> [accordion] AssemblyAI 客户端
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> class AssemblyAISTT:
>     def __init__(self, api_key: str | None = None, sample_rate: int = 16000):
>         self.api_key = api_key or os.getenv("ASSEMBLYAI_API_KEY")
>         self.sample_rate = sample_rate
>         self._ws: WebSocketClientProtocol | None = None
>
>     async def send_audio(self, audio_chunk: bytes) -> None:
>         """Send PCM audio bytes to AssemblyAI."""
>         ws = await self._ensure_connection()
>         await ws.send(audio_chunk)
>
>     async def receive_events(self) -> AsyncIterator[STTEvent]:
>         """Yield STT events as they arrive from AssemblyAI."""
>         async for raw_message in self._ws:
>             message = json.loads(raw_message)
>
>             if message["type"] == "Turn":
>                 # Final formatted transcript
>                 if message.get("turn_is_formatted"):
>                     yield STTOutputEvent.create(message["transcript"])
>                 # Partial transcript
>                 else:
>                     yield STTChunkEvent.create(message["transcript"])
>
>     async def _ensure_connection(self) -> WebSocketClientProtocol:
>         """Establish WebSocket connection if not already connected."""
>         if self._ws is None:
>             url = f"wss://streaming.assemblyai.com/v3/ws?sample_rate={self.sample_rate}&format_turns=true"
>             self._ws = await websockets.connect(
>                 url,
>                 additional_headers={"Authorization": self.api_key}
>             )
>         return self._ws
> ```

## 2. LangChain 智能体 {#2-langchain-agent}

智能体阶段通过 LangChain [智能体](https://docs.langchain.com/oss/python/langchain/agents.md)处理转写文本，并流式输出回答中的词元。本例流式输出智能体生成的所有[文本内容块](https://docs.langchain.com/oss/python/langchain/messages.md#content-block-reference)。

### 关键概念 {#key-concepts-1}

**流式回答**：智能体通过 [`stream_events(version="v3")`](https://docs.langchain.com/oss/python/langchain/streaming) 和 `stream.messages` 随生成随输出词元，无需等到回答完整。这让 TTS 阶段可以立即开始合成语音。

**对话记忆**：通过唯一的会话线程标识符，[检查点记录器（checkpointer）](https://docs.langchain.com/oss/python/langchain/short-term-memory.md)可以在多个对话轮次之间保留状态，使智能体能够参考先前的交流内容。

### 实现 {#implementation-1}

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.utils.uuid import uuid7
from langchain.agents import create_agent
from langchain.messages import HumanMessage
from langgraph.checkpoint.memory import InMemorySaver

# Define agent tools
def add_to_order(item: str, quantity: int) -> str:
    """Add an item to the customer's sandwich order."""
    return f"Added {quantity} x {item} to the order."

def confirm_order(order_summary: str) -> str:
    """Confirm the final order with the customer."""
    return f"Order confirmed: {order_summary}. Sending to kitchen."

# Create agent with tools and memory
agent = create_agent(
    model="google_genai:gemini-4-hydrogen",  # Select your model
    tools=[add_to_order, confirm_order],
    system_prompt="""You are a helpful sandwich shop assistant.
    Your goal is to take the user's order. Be concise and friendly.
    Do NOT use emojis, special characters, or markdown.
    Your responses will be read by a text-to-speech engine.""",
    checkpointer=InMemorySaver(),
)

async def agent_stream(
    event_stream: AsyncIterator[VoiceAgentEvent],
) -> AsyncIterator[VoiceAgentEvent]:
    """
    Transform stream: Voice Events → Voice Events (with Agent Responses)

    Passes through all upstream events and adds agent_chunk events
    when processing STT transcripts.
    """
    # Generate unique thread ID for conversation memory
    thread_id = str(uuid7())

    async for event in event_stream:
        # Pass through all upstream events
        yield event

        # Process final transcripts through the agent
        if event.type == "stt_output":
            # Stream agent response with conversation context
            stream = await agent.astream_events(
                {"messages": [HumanMessage(content=event.transcript)]},
                {"configurable": {"thread_id": thread_id}},
                version="v3",
            )

            # Yield agent response chunks as they arrive
            async for message in stream.messages:
                async for token in message.text:
                    yield AgentChunkEvent.create(token)
```

## 3. 文本转语音 {#3-text-to-speech}

TTS 阶段将智能体回答的文字合成为语音，并流式传回客户端。与 STT 阶段一样，它用生产者—消费者模式并发处理文本发送和音频接收。

### 关键概念 {#key-concepts-2}

**并发处理**：该实现合并了两条异步流：

- **上游处理**：原样传递所有事件，并将智能体生成的文本块发送给 TTS 供应商。
- **音频接收**：接收 TTS 供应商传回的合成音频块。

**流式文本转语音**：一些供应商（如 [Cartesia](https://cartesia.ai/)）一收到文本就开始合成音频。因此，在智能体生成完整回答前，就可以开始播放。

**事件透传（event passthrough）**：所有上游事件都原样传递，因此客户端或其他观察方能够跟踪整条流水线的状态。

### 实现 {#implementation-2}

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from cartesia_tts import CartesiaTTS
from utils import merge_async_iters

async def tts_stream(
    event_stream: AsyncIterator[VoiceAgentEvent],
) -> AsyncIterator[VoiceAgentEvent]:
    """
    Transform stream: Voice Events → Voice Events (with Audio)

    Merges two concurrent streams:
    1. process_upstream(): passes through events and sends text to Cartesia
    2. tts.receive_events(): yields audio chunks from Cartesia
    """
    tts = CartesiaTTS()

    async def process_upstream() -> AsyncIterator[VoiceAgentEvent]:
        """Process upstream events and send agent text to Cartesia."""
        async for event in event_stream:
            # Pass through all events
            yield event
            # Send agent text to Cartesia for synthesis
            if event.type == "agent_chunk":
                await tts.send_text(event.text)

    try:
        # Merge upstream events with TTS audio events
        # Both streams run concurrently
        async for event in merge_async_iters(
            process_upstream(),
            tts.receive_events()
        ):
            yield event
    finally:
        await tts.close()
```

该应用实现了一个 Cartesia 客户端，用于管理 WebSocket 连接和流式音频。以下是具体实现。对于其他 TTS 供应商，也可以编写类似的适配器。

> [accordion] Cartesia 客户端
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import base64
> import json
> import websockets
>
> class CartesiaTTS:
>     def __init__(
>         self,
>         api_key: Optional[str] = None,
>         voice_id: str = "f6ff7c0c-e396-40a9-a70b-f7607edb6937",
>         model_id: str = "sonic-3",
>         sample_rate: int = 24000,
>         encoding: str = "pcm_s16le",
>     ):
>         self.api_key = api_key or os.getenv("CARTESIA_API_KEY")
>         self.voice_id = voice_id
>         self.model_id = model_id
>         self.sample_rate = sample_rate
>         self.encoding = encoding
>         self._ws: WebSocketClientProtocol | None = None
>
>     def _generate_context_id(self) -> str:
>         """Generate a valid context_id for Cartesia."""
>         timestamp = int(time.time() * 1000)
>         counter = self._context_counter
>         self._context_counter += 1
>         return f"ctx_{timestamp}_{counter}"
>
>     async def send_text(self, text: str | None) -> None:
>         """Send text to Cartesia for synthesis."""
>         if not text or not text.strip():
>             return
>
>         ws = await self._ensure_connection()
>         payload = {
>             "model_id": self.model_id,
>             "transcript": text,
>             "voice": {
>                 "mode": "id",
>                 "id": self.voice_id,
>             },
>             "output_format": {
>                 "container": "raw",
>                 "encoding": self.encoding,
>                 "sample_rate": self.sample_rate,
>             },
>             "language": self.language,
>             "context_id": self._generate_context_id(),
>         }
>         await ws.send(json.dumps(payload))
>
>     async def receive_events(self) -> AsyncIterator[TTSChunkEvent]:
>         """Yield audio chunks as they arrive from Cartesia."""
>         async for raw_message in self._ws:
>             message = json.loads(raw_message)
>
>             # Decode and yield audio chunks
>             if "data" in message and message["data"]:
>                 audio_chunk = base64.b64decode(message["data"])
>                 if audio_chunk:
>                     yield TTSChunkEvent.create(audio_chunk)
>
>     async def _ensure_connection(self) -> WebSocketClientProtocol:
>         """Establish WebSocket connection if not already connected."""
>         if self._ws is None:
>             url = (
>                 f"wss://api.cartesia.ai/tts/websocket"
>                 f"?api_key={self.api_key}&cartesia_version={self.cartesia_version}"
>             )
>             self._ws = await websockets.connect(url)
>
>         return self._ws
> ```

### LangSmith {#langsmith}

用 LangChain 构建的应用经常包含多项步骤，其间会多次调用大语言模型。随着应用变复杂，能看清链或智能体内部发生了什么就很重要。可以使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-voice-agent)检查这些执行过程。

在上面的链接注册后，设置环境变量，即可开始记录追踪信息：

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_TRACING="true"
export LANGSMITH_API_KEY="..."
```

也可以在 Python 中设置：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import getpass
import os

os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass()
```

## 组合完整流水线 {#putting-it-all-together}

完整流水线将三个阶段串联起来：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.runnables import RunnableGenerator

pipeline = (
    RunnableGenerator(stt_stream)      # Audio → STT events
    | RunnableGenerator(agent_stream)  # STT events → Agent events
    | RunnableGenerator(tts_stream)    # Agent events → TTS audio
)

# Use in WebSocket endpoint
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()

    async def websocket_audio_stream():
        """Yield audio bytes from WebSocket."""
        while True:
            data = await websocket.receive_bytes()
            yield data

    # Transform audio through pipeline
    output_stream = pipeline.atransform(websocket_audio_stream())

    # Send TTS audio back to client
    async for event in output_stream:
        if event.type == "tts_chunk":
            await websocket.send_bytes(event.audio)
```

我们用 [RunnableGenerator](https://reference.langchain.com/python/langchain-core/runnables) 组合流水线的各个步骤。LangChain 内部用这个抽象来管理[组件间的流式传输](https://reference.langchain.com/python/langchain-core/runnables)。

每个阶段独立且并发地处理事件：音频一到就开始转写，有了转写结果智能体就开始推理，一生成文本就开始合成语音。这种架构能把延迟降到 700 毫秒以下，支持自然的语音对话。

要进一步了解如何使用 LangChain 构建智能体，请参阅[智能体指南](https://docs.langchain.com/oss/python/langchain/agents.md)。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/voice-agent.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
