---
title: "Event streaming"
titleZh: "事件流"
source: "https://docs.langchain.com/oss/python/langgraph/event-streaming"
descriptionZh: "通过消息、状态、子图、输出和扩展的类型化投影，流式处理 LangGraph 的运行过程。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 事件流

> 通过消息、状态、子图、输出和扩展的类型化投影，流式处理 LangGraph 的运行过程。

对于大多数 LangGraph 应用代码，建议用事件流在同一进程中处理流式输出。它返回一个运行流对象，可以同时通过多种方式读取。

## 快速入门 {#quickstart}

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = graph.stream_events({
    "messages": [{"role": "user", "content": "What is 42 * 17?"}],
}, version="v3")

for message in stream.messages:
    for token in message.text:
        print(token, end="", flush=True)

final_state = stream.output
```

要从部署在 Agent Server 上的图接收流式输出，请参阅 [LangSmith 流式 API](https://docs.langchain.com/langsmith/streaming.md)。

## 各部分如何配合 {#how-the-pieces-fit-together}

流式机制主要分为两层：

1. **流式输出**从 Pregel 引擎发出原始的图执行事件。
2. **事件流**将这些事件标准化，交给流转换器处理，并提供类型化投影。

> **Pregel 引擎**：运行图中的步骤。
>
> ↓ 发出
>
> **原始 Pregel 事件**：`updates`、`values`、`messages`、`custom`、`checkpoints`、`tasks`、`debug`。
>
> ↓ 发送给
>
> **事件路由器**：将各事件送入转换器流水线。
>
> ↓ 依次经过
>
> **流转换器**
>
> `ValuesTransformer`、`MessagesTransformer`、其他内置和自定义转换器。
>
> ↓ 生成
>
> **事件流**：供应用代码使用的事件投影。

事件路由器连接这两层。它接收标准化的 Pregel 事件，把每个事件依次交给已注册的流转换器。内置转换器创建 `stream.messages`、`stream.values`、`stream.subgraphs`、`stream.output` 等标准投影。自定义转换器可在 `stream.extensions` 下提供特定应用所需的投影。

## 事件流提供什么 {#what-event-streaming-provides}

运行流基于一条底层事件流提供以下类型化投影：

| 投影 | 用途 |
| - | - |
| `stream` | 遍历每个协议事件。 |
| `stream.messages` | 流式读取聊天模型消息和新增的词元。 |
| `stream.values` | 遍历状态快照并等待最终值。 |
| `stream.output` | 等待最终输出。 |
| `stream.subgraphs` | 发现并观察嵌套图的执行。 |
| `stream.interrupts` | 查看人工介入时的中断载荷。 |
| `stream.interrupted` | 检查运行是否因等待人工输入而暂停。 |
| `stream.extensions` | 读取自定义流转换器提供的投影。 |

多个消费者可以并发读取这些投影。读取 `stream.messages` 不会消耗 `stream.values`、`stream.subgraphs` 或 `stream.output` 所需的事件。

事件流位于[流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)的上一层。后者通过 `stream_mode` 的 `updates`、`values`、`messages`、`custom`、`checkpoints`、`tasks`、`debug` 等模式公开原始执行事件。需要直接访问这些低层模式时，请用流式输出；应用代码适合按类型化投影处理时，请用事件流。

## 流式读取消息 {#stream-messages}

使用 `stream.messages` 获取聊天模型输出：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = graph.stream_events(input, version="v3")

for message in stream.messages:
    text = str(message.text)
    usage = message.output.usage_metadata

    print(text)
    print(usage)
```

同步代码中的 `message.text` 可以迭代。遍历它可逐词元输出，也可以调用 `str(message.text)` 得到完整文本。

`message.reasoning` 提供推理增量。`message.tool_calls` 提供工具调用数据块，每块包含调用的 `id`、`name`，以及本次新增的 `args`。若需要按到达顺序交错处理文本、推理和工具调用数据块，请直接遍历消息流的原始事件，不要分别读取各个投影。

## 流式读取子图 {#stream-subgraphs}

使用 `stream.subgraphs` 观察嵌套图的运行，无需解析命名空间字符串：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = graph.stream_events(input, version="v3")

for subgraph in stream.subgraphs:
    print(subgraph.graph_name, subgraph.path)

    for message in subgraph.messages:
        print(message.text)
```

`subgraph.graph_name` 是已编译图或智能体的 `name`。工具启动一个有名称的智能体时，例如 Deep Agents 的 `task` 工具调用 `create_agent(name=...)` 创建的智能体，这里会显示该名称。开启该作用域的 `lifecycle` 事件包含 `cause`，指向触发它的工具调用。详情见[生命周期](#lifecycle)。

各产品专用的流式接口见 [Deep Agents 流式输出](https://docs.langchain.com/oss/python/deepagents/event-streaming.md)和 [LangChain 智能体流式输出](https://docs.langchain.com/oss/python/langchain/streaming.md)。前者介绍子智能体的流，后者介绍工具调用和中间件事件。

## 流式读取状态 {#stream-state}

使用 `stream.values`，可以在每步完成后流式读取完整状态快照：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = graph.stream_events(input, version="v3")

for snapshot in stream.values:
    print(snapshot)

final_state = stream.output
```

## 流式读取多个投影 {#stream-multiple-projections}

在异步代码中并发读取时，把 `astream_events` 与 `asyncio.gather` 配合使用：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio

stream = await graph.astream_events(input, version="v3")

async def consume_messages():
    async for message in stream.messages:
        print(f"[llm] node={message.node}")

async def consume_subgraphs():
    async for subgraph in stream.subgraphs:
        print(f"[subgraph] path={subgraph.path}")

await asyncio.gather(consume_messages(), consume_subgraphs())
```

同步代码中，用 `stream.interleave(...)` 严格按到达顺序读取多个投影：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = graph.stream_events(input, version="v3")

for name, item in stream.interleave("values", "messages", "subgraphs"):
    if name == "values":
        print(f"[state] keys={list(item)}")
    elif name == "messages":
        print(f"[llm] node={item.node}")
    elif name == "subgraphs":
        print(f"[subgraph] path={item.path}")
```

## 从中断中恢复 {#resume-after-an-interrupt}

图因等待人工输入而暂停时，查看 `stream.interrupted` 和 `stream.interrupts`，再传入 `Command` 重新调用 `stream_events(..., version="v3")`，即可恢复。

恢复要求图编译时配置了检查点保存器，且配置中带有线程 ID。参阅[持久化](https://docs.langchain.com/oss/python/langgraph/persistence.md)。

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import Command

stream = graph.stream_events(input, version="v3")

for message in stream.messages:
    print(message.text)

if stream.interrupted:
    print(stream.interrupts)

stream = graph.stream_events(
    Command(resume={"decisions": [{"type": "approve"}]}),
    version="v3",
)
final_state = stream.output
```

## 流式读取所有协议事件 {#stream-all-protocol-events}

要读取原始协议事件流，直接迭代运行对象：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = graph.stream_events({
    "messages": [{"role": "user", "content": "What is 42 * 17?"}],
}, version="v3")

for event in stream:
    namespace = event["params"]["namespace"]
    print(namespace, event["method"], event["params"]["data"])
```

每个事件都使用 `ProtocolEvent` 封装通道专属的载荷。转换器的 `process(event)` 也会收到同样的数据结构。

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
class ProtocolEvent(TypedDict):
    seq: int                    # strictly increasing within a run; use for ordering
    method: str                 # channel name: "messages", "values", "updates", "custom", "tools", "lifecycle", ...
    params: ProtocolEventParams


class ProtocolEventParams(TypedDict):
    namespace: list[str]        # path of "<name>:<runtime_id>" segments from the root graph; [] is the root
    timestamp: int              # wall-clock milliseconds; can drift, don't rely on for ordering
    data: Any                   # channel-specific payload; shape depends on `method`
```

`namespace` 是从根图到发出事件的作用域的路径。根路径是空数组 `[]`。每次执行子作用域时都会加上一段 `"name:runtime_id"`，所以子图内嵌套的工具调用可能是 `["researcher:6f4d", "tools:91ac"]`。`:` 前是稳定的图或节点名称，后缀是本次调用的运行时 ID。若只关注特定子树，可自行按命名空间筛选；`stream.subgraphs` 已经为嵌套图执行做了这一步。

## 通道与事件生命周期 {#channels-and-event-lifecycle}

原始事件在各通道中传输。事件中的 `method` 是通道名称，每种通道发出特定结构的事件。

| 通道 | 用途 |
| - | - |
| `values` | 完整的图状态快照。 |
| `updates` | 各节点的状态增量。 |
| `messages` | 以内容块为单位的聊天模型输出。 |
| `tools` | 工具调用的开始、流式输出、结束和错误事件。 |
| `lifecycle` | 运行、子图和子智能体的状态变更。 |
| `checkpoints` | 用于分叉和时间旅行的轻量检查点事件封装。 |
| `input` | 人工介入时的输入请求和响应。 |
| `tasks` | Pregel 任务的创建事件和结果事件。 |
| `custom` | 由图代码发出的用户自定义载荷。 |
| `custom:<name>` | 应用自定义流转换器的输出。 |

类型化投影（如 `stream.messages`、`stream.values`）由这些通道构建。直接迭代运行对象时，原始事件在 `method` 字段给出通道名称。

### 消息 {#messages}

`messages` 通道将输出建模为内容块。数据中的 `event` 字段为下列值之一：

* `message-start`
* `content-block-start`
* `content-block-delta`
* `content-block-finish`
* `message-finish`

内容块有明确的边界。一个块开始后会发出零个或多个增量，并在同一消息的下一个块开始前结束。这样可以明确表达词元流、推理块、工具调用块和多模态内容，不依赖特定模型服务商的格式。

`message-finish` 事件可能带有 token 用量，以及记录模型为何停止的 `finish_reason`、`normalized_finish_reason` 和 `finish_state` 字段。取值见 [Messages 的结束原因](/docs/messages/#finish-reason)。

不可恢复的模型调用失败会作为消息错误事件发出。

每个 `content-block-delta` 事件都携带一个增量，对应 `index` 所指的内容块：

| 增量 `type` | 对内容块的作用 |
| - | - |
| `text-delta` | 将增量的 `text` 追加到内容块的 `text`。 |
| `reasoning-delta` | 将增量的 `reasoning` 追加到内容块的 `reasoning`。 |
| `data-delta` | 将增量的 `data` 追加到内容块的 `base64`。 |
| `tool-call-delta` | 将增量的 `args` 追加到内容块的 `args`。 |
| `block-delta` | 设置内容块中由 `fields` 指定的各个键，覆盖其先前的值。 |

`content-block-finish` 携带完整的内容块。如果遇到无法识别的增量类型，忽略它并继续读取。

以下写法可直接读取原始内容块事件，而不是使用 `stream.messages` 投影：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for event in stream:
    if event["method"] != "messages":
        continue

    data = event["params"]["data"][0]
    if not isinstance(data, dict):
        continue
    if data.get("event") != "content-block-delta":
        continue

    block = data.get("delta") or {}
    if block.get("type") == "text-delta":
        print(block.get("text", ""), end="", flush=True)
    elif block.get("type") == "reasoning-delta":
        print(f"[thinking]{block.get('reasoning', '')}", end="", flush=True)
    elif block.get("type") == "tool-call-delta":
        print(f"[args]{block.get('args', '')}", end="", flush=True)
```

### 工具 {#tools}

`tools` 通道公开工具执行过程。数据中的 `event` 字段为下列值之一：

* `tool-started`
* `tool-output-delta`
* `tool-finished`
* `tool-error`

工具事件通过工具调用 ID 关联，因此可以将一次工具执行与 `messages` 通道中触发它的工具调用内容块对应起来。

### 生命周期 {#lifecycle}

`lifecycle` 通道跟踪根运行、子图和子智能体的状态。数据中的 `event` 字段为下列值之一：

* `started`
* `running`
* `completed`
* `failed`
* `interrupted`

除 `event` 外，生命周期数据还可以有可选的 `graph_name`、`error` 和 `cause`。`cause` 说明子作用域为何启动，例如父工具调用、扇出的发送操作，或沿边跳转。

## 构建自定义投影 {#build-your-own-projection}

流转换器是事件流的投影层。它观察协议事件、维护自己的状态，并提供从运行过程派生的视图，例如工具活动、词元总量、进度事件、产物或另一协议使用的消息。转换器用 `StreamChannel` 这个基础投影组件发布这些视图。

内置投影（`stream.messages`、`stream.values`、`stream.subgraphs`、`stream.output`）和特定产品的投影（如 LangChain 的 `stream.tool_calls`、Deep Agents 的 `stream.subagents`）本身都是遵循同一约定的转换器。用户转换器可在编译时或调用时注册，叠加到内置转换器上，投影出现在 `stream.extensions` 下。

如果现有投影不符合应用需要的数据结构，就可以编写自己的转换器。

### 转换器如何工作 {#how-transformers-work}

事件流从 LangGraph 的 Pregel 引擎发出的流式结果开始。运行时将这些数据块标准化成协议事件，再由流处理器让每个事件依次经过一组流转换器。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
flowchart TD
    A[Pregel modes] --> B[Events]
    B --> C[Built-in projections]
    C --> D[User transformers]
    D --> E[Run projections]
```

流处理器负责分发一条流上的事件。对每个协议事件，它会：

1. 按顺序调用每个已注册转换器的 `process(event)` 钩子。
2. 将推送到具名 `StreamChannel` 的值接回协议事件流。
3. 把事件保存到运行流，除非转换器主动抑制它。
4. 运行结束时，对各转换器调用 `finalize()` 或 `fail()`。

转换器只观察事件，不回调图运行时。它们读取事件，将派生值推送到 `StreamChannel`、Promise 或其他投影对象。

### 转换器的结构 {#transformer-shape}

转换器实现 `StreamTransformer` 接口：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.stream import ProtocolEvent, StreamTransformer


class MyTransformer(StreamTransformer):
    def init(self) -> dict:
        ...

    def process(self, event: ProtocolEvent) -> bool:
        ...

    def finalize(self) -> None:
        ...

    def fail(self, err: BaseException) -> None:
        ...
```

* `init()` 创建投影对象。用户转换器的投影显示在 `stream.extensions` 下。
* `process()` 观察每个协议事件。`ProtocolEvent` 的结构见[流式读取所有协议事件](#stream-all-protocol-events)。只有确实希望抑制原始事件时，才返回 `false`。
* `finalize()` 在流正常结束后关闭或解析非通道投影。
* `fail()` 将错误传播到非通道投影。

### 声明所需的流模式 {#declaring-required-stream-modes}

`required_stream_modes` 决定生成流的过程中，底层图会发出哪些 Pregel 流模式的事件。运行时取所有已注册转换器的 `required_stream_modes` 的并集，作为图 `.stream()` 的 `stream_mode` 参数。**没有任何转换器请求的模式不会产生事件。** 只有声明 `("custom",)`，`custom` 事件才会进入这次运行的流。

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
class CustomTransformer(StreamTransformer):
    required_stream_modes = ("custom",)  # [!code highlight]

    def process(self, event: ProtocolEvent) -> bool:
        if event["method"] == "custom":
            ...
        return True
```

`process()` 收到图发出的每个事件，必须自行按 `event["method"]` 筛选。这个声明只开启上游事件的发送，不限制 `process()` 能看到的事件。合法值为 Pregel 流模式：`"messages"`、`"tools"`、`"custom"`、`"values"`、`"updates"`、`"checkpoints"`、`"tasks"`、`"debug"`。转换器应声明它要处理的每种模式。遗漏的模式不会由图发出，也就不会到达 `process()`。

### StreamChannel {#streamchannel}

`StreamChannel` 是转换器流式发布数值的基础投影组件。它始终在 `stream.extensions.<name>` 上提供可迭代的流。构造参数决定每次 `push()` 是否也作为 `custom:<name>` 事件进入运行的主事件流，即在遍历原始协议事件时能否看到这些投影值。

| 需求 | 用法 |
| - | - |
| 只使用旁路投影 | `StreamChannel()` |
| 每次推送也进入主事件流 | `StreamChannel(name)` |

具名通道的载荷必须可序列化，因为每次推送的值都会在主流中成为一个 `custom:<name>` 协议事件。将 Promise、异步可迭代对象、类实例等进程内句柄保留在匿名通道中。

流处理器负责通道的生命周期。`init()` 返回通道后，运行结束时，处理器会替你关闭通道或向它传递失败。转换器只负责推送值。

### 示例：具名通道 {#example-named-channel}

向 `StreamChannel` 传入字符串名称，即可通过 `stream.extensions` 提供流式投影，**并且**把每次推送的值作为 `custom:<name>` 协议事件转发到本次运行的主事件流：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import TypedDict

from langgraph.stream import ProtocolEvent, StreamChannel, StreamTransformer


class ToolActivity(TypedDict):
    name: str
    status: str


class ToolActivityTransformer(StreamTransformer):
    required_stream_modes = ("tools",)

    def __init__(self, scope: tuple[str, ...] = ()) -> None:
        super().__init__(scope)
        self.activity = StreamChannel[ToolActivity]("tool_activity")

    def init(self) -> dict:
        return {"tool_activity": self.activity}

    def process(self, event: ProtocolEvent) -> bool:
        if event["method"] != "tools":
            return True

        data = event["params"]["data"]
        if isinstance(data, dict) and data.get("tool_name") and data.get("event"):
            status = "error" if data["event"] == "tool-error" else "started"
            self.activity.push({"name": data["tool_name"], "status": status})
        return True
```

### 示例：匿名通道 {#example-unnamed-channel}

不提供名称时，通道只作为旁路投影，可以在 `stream.extensions` 上访问，遍历原始事件的消费者则看不到。对于包含 Promise、异步可迭代对象或类实例等进程内句柄的投影，这种方式最合适，因为这些值无法序列化到主事件流。

下面的示例将匿名通道与 `get_stream_writer` 配合使用。图节点通过它发出 `custom` 通道事件，转换器再把这些事件导入投影：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.config import get_stream_writer
from langgraph.stream import ProtocolEvent, StreamChannel, StreamTransformer


def node(state):
    writer = get_stream_writer()
    writer({"kind": "progress", "message": "retrieving context"})
    return state


class CustomTransformer(StreamTransformer):
    required_stream_modes = ("custom",)

    def __init__(self, scope: tuple[str, ...] = ()) -> None:
        super().__init__(scope)
        self.log = StreamChannel()

    def init(self) -> dict:
        return {"custom": self.log}

    def process(self, event: ProtocolEvent) -> bool:
        if event["method"] == "custom":
            self.log.push(event["params"]["data"])
        return True


stream = graph.stream_events(input, version="v3", transformers=[CustomTransformer])

for item in stream.extensions["custom"]:
    print(item)
```

### 示例：最终值投影 {#example-final-value-projection}

如果不希望投影进入主事件流，请使用匿名流、Promise 或其他进程内对象：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.stream import ProtocolEvent, StreamChannel, StreamTransformer


class StatsTransformer(StreamTransformer):
    required_stream_modes = ("messages",)

    def __init__(self, scope: tuple[str, ...] = ()) -> None:
        super().__init__(scope)
        self.total_tokens = 0
        self.total_tokens_log = StreamChannel[int]()

    def init(self) -> dict:
        return {"total_tokens": self.total_tokens_log}

    def process(self, event: ProtocolEvent) -> bool:
        data = event["params"]["data"]
        if isinstance(data, dict):
            usage = data.get("usage") or {}
            self.total_tokens += usage.get("output_tokens") or 0
        return True

    def finalize(self) -> None:
        self.total_tokens_log.push(self.total_tokens)
        self.total_tokens_log.close()
```

### 在调用时或编译时注册 {#register-at-call-time-or-compile-time}

如果只想局部试用，可以在调用时传入转换器：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = graph.stream_events(
    input,
    version="v3",
    transformers=[StatsTransformer, ToolActivityTransformer],
)
```

如果要求该图的每次运行都产生投影，请在编译时将转换器加入图中：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph = builder.compile(
    transformers=[StatsTransformer, ToolActivityTransformer],
)
```

### 内置转换器：`ToolCallTransformer` {#built-in-toolcalltransformer}

LangGraph 内置了 `ToolCallTransformer`。注册它后，就可以在普通 `StateGraph` 上使用 `stream.tool_calls`：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.prebuilt import ToolCallTransformer

stream = graph.stream_events(input, version="v3", transformers=[ToolCallTransformer])

for tool_call in stream.tool_calls:
    print(tool_call.tool_name, tool_call.input)
```

## 相关内容 {#related}

LangGraph 定义了流式输出的基础组件。如果配合 LangChain 或 Deep Agents 使用流式输出，请参阅相应产品文档：

* [LangChain 智能体流式输出](https://docs.langchain.com/oss/python/langchain/event-streaming.md)介绍 ReAct 式智能体的消息、工具调用和中间件更新。
* [Deep Agents 流式输出](https://docs.langchain.com/oss/python/deepagents/event-streaming.md)介绍子智能体、嵌套消息和子智能体的工具调用。
* [LangChain 前端模式](https://docs.langchain.com/oss/python/langchain/frontend/overview.md)和 [LangGraph 前端模式](https://docs.langchain.com/oss/python/langgraph/frontend/overview.md)展示如何根据流式状态构建界面。
* [LangSmith 流式 API](https://docs.langchain.com/langsmith/streaming.md)介绍如何从部署在 Agent Server 上的图接收流式输出。

事件和命令在传输层使用的格式定义在 [Agent Protocol](https://github.com/langchain-ai/agent-protocol) 仓库，可以通过 PyPI 上的 [`langchain-protocol`](https://pypi.org/project/langchain-protocol/) 或 npm 上的 [`@langchain/protocol`](https://www.npmjs.com/package/@langchain/protocol) 使用。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/event-streaming.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
