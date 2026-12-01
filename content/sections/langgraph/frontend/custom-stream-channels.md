---
title: "Custom stream channels"
titleZh: "自定义流式通道"
source: "https://docs.langchain.com/oss/python/langgraph/frontend/custom-stream-channels"
descriptionZh: "将服务端自定义数据流式传给前端，再通过 useExtension 和 useChannel 读取。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 自定义流式通道

> 将服务端自定义数据流式传给前端，再通过 useExtension 和 useChannel 读取。

LangGraph 智能体除了消息和工具调用，还能流式输出其他数据。服务器端的
**流转换器**可以在协议事件发往客户端的途中检查或改写事件，
并通过有名称的**自定义通道**发布自己的结构化数据。
前端可用两个选择器读取该通道：[`useExtension`](https://reference.langchain.com/javascript/langchain-react/useExtension) 获取最新的载荷，
[`useChannel`](https://reference.langchain.com/javascript/langchain-react/useChannel) 则在需要时直接读取原始事件。

下方的客服智能体示例使用转换器，
在每个事件到达浏览器前，遮蔽其中的电子邮件地址、电话号码、社会保障号码、卡号和 IP 地址等个人身份信息，
并通过
`redaction-stats` 通道发布累计遮蔽次数。侧边栏实时显示这些数值。

## 自定义通道如何工作 {#how-custom-channels-work}

自定义通道有两个端点。服务端的 [`StreamTransformer`](https://reference.langchain.com/python/langgraph/stream/_types/StreamTransformer) 打开一个
有名称的 [`StreamChannel`](https://reference.langchain.com/python/langgraph/stream/stream_channel/StreamChannel)，向其中推送载荷。
在客户端，选择器订阅对应的 `custom:<name>` 通道，
将载荷提供为响应式状态。

转换器的 `process` 方法在处理每个协议事件时运行。它可以就地修改
事件，例如这里会从 `messages`、`tools` 和 `values` 数据中遮蔽个人身份信息，
也可以在需要报告时通过旁路通道发送更新。

第 1 版前端 SDK 提供客户端选择器（`useExtension` 和 `useChannel`），
相关包包括 `@langchain/react`、`@langchain/vue`、
`@langchain/svelte` 和 `@langchain/angular`。

> [!NOTE]
>
> 流转换器和 `StreamChannel` 需要 `langgraph>=1.2`。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import time

from langgraph.stream import ProtocolEvent, StreamChannel, StreamTransformer


class RedactionStatsTransformer(StreamTransformer):
    def __init__(self, scope: tuple[str, ...] = ()) -> None:
        super().__init__(scope)
        # Open a channel named "redaction-stats".
        self.redaction_stats = StreamChannel("redaction-stats")
        self.counts = empty_counts()

    def init(self) -> dict[str, StreamChannel]:
        return {"redactionStats": self.redaction_stats}

    def process(self, event: ProtocolEvent) -> bool:
        # Redact event["params"]["data"] in place and tally what was found.
        delta = redact_in_place(event, self.counts)
        if delta:
            # Publish a payload on the channel.
            self.redaction_stats.push(
                {
                    "kind": "update",
                    "at": int(time.time() * 1000),
                    "delta": delta,
                    "counts": dict(self.counts),
                    "total": sum(self.counts.values()),
                }
            )
        return True  # Keep the (now-redacted) event in the stream.


def create_redaction_stats_transformer() -> RedactionStatsTransformer:
    return RedactionStatsTransformer()
```

构建智能体时添加转换器：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

agent = create_agent(
    model="anthropic:claude-haiku-4-5",
    tools=[...],
    transformers=[create_redaction_stats_transformer],
)
```

载荷类型由转换器推送的内容决定。下面的客户端示例
读取这种数据结构：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
type PiiType = "email" | "phone" | "ssn" | "credit_card" | "ip_address";

type RedactionStatsEvent = {
  kind: "update";
  at: number;
  delta: Partial<Record<PiiType, number>>;
  counts: Record<PiiType, number>;
  total: number;
};
```

## 配置 `useStream` {#setting-up-usestream}

照常接入 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream)。自定义通道选择器使用的就是这里
返回的 `stream` 句柄。

> [!NOTE]
>
> 代码示例使用 `useStream<typeof myAgent>` 让流状态具备类型安全性。关于类型推断，参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 后端。

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";

const AGENT_URL = "http://localhost:2024";

export function RedactionChat() {
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "custom_stream_channel",
  });

  return <RedactionStatsPanel stream={stream} />;
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { useStream } from "@langchain/vue";

const AGENT_URL = "http://localhost:2024";

const stream = useStream<typeof myAgent>({
  apiUrl: AGENT_URL,
  assistantId: "custom_stream_channel",
});
</script>

<template>
  <RedactionStatsPanel :stream="stream" />
</template>
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script lang="ts">
  import { useStream } from "@langchain/svelte";

  const AGENT_URL = "http://localhost:2024";

  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "custom_stream_channel",
  });
</script>

<RedactionStatsPanel {stream} />
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component } from "@angular/core";
import { injectStream } from "@langchain/angular";

const AGENT_URL = "http://localhost:2024";

@Component({
  selector: "app-redaction-chat",
  template: `<app-redaction-stats-panel [stream]="stream" />`,
})
export class RedactionChatComponent {
  stream = injectStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "custom_stream_channel",
  });
}
```

## 用 `useExtension` 读取最新载荷 {#read-the-latest-payload-with-useextension}

`useExtension` 订阅 `custom:<name>` 通道，
返回转换器推送的最新载荷。返回值已解包并具有类型。
如果界面只需当前值，例如实时计数器、
进度百分比或状态徽标，使用它最方便。

传入不带 `custom:` 前缀的通道名称（`"redaction-stats"`）：

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useExtension } from "@langchain/react";

const latest = useExtension<RedactionStatsEvent>(stream, "redaction-stats");
// latest?.total, latest?.counts.email, latest?.delta
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useExtension } from "@langchain/vue";

const latest = useExtension<RedactionStatsEvent>(stream, "redaction-stats");
// latest.value?.total
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useExtension } from "@langchain/svelte";

const latest = useExtension<RedactionStatsEvent>(stream, "redaction-stats");
// latest?.total
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { injectExtension } from "@langchain/angular";

const latest = injectExtension<RedactionStatsEvent>(stream, "redaction-stats");
// latest()?.total
```

返回值符合各框架的响应式模型：
React 和 Svelte 返回普通值，Vue 返回 `Ref`（`latest.value`），Angular 返回信号
（`latest()`）。收到第一条载荷前，值为 `undefined`。

可选的第三个参数 `target` 会将订阅范围限制在指定命名空间，
类似于 `useMessages(stream, node)` 将消息限制在某个已发现的图节点。
关于如何指定目标命名空间，参阅
[图的执行过程](https://docs.langchain.com/oss/python/langgraph/frontend/graph-execution.md)。

## 用 `useChannel` 缓存原始事件 {#buffer-raw-events-with-usechannel}

`useChannel` 可直接访问原始事件。它订阅一个或多个
通道，并返回容量有上限的底层协议事件缓冲区，
而不是单个已解包的值。需要历史记录（例如事件日志或审计记录）
而不是最新值，或者没有更高层的选择器
支持所需通道时，可以用这个接口。

传入完整的通道 ID（`"custom:redaction-stats"`）：

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useChannel } from "@langchain/react";

const rawEvents = useChannel(stream, ["custom:redaction-stats"]);
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useChannel } from "@langchain/vue";

const rawEvents = useChannel(stream, ["custom:redaction-stats"]);
// rawEvents.value
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useChannel } from "@langchain/svelte";

const rawEvents = useChannel(stream, ["custom:redaction-stats"]);
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { injectChannel } from "@langchain/angular";

const rawEvents = injectChannel(stream, ["custom:redaction-stats"]);
// rawEvents()
```

每一项都是原始协议事件，载荷位于
`event.params.data` 下，需要自行解包：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function parseRedactionStatsEvents(rawEvents: Event[]): RedactionStatsEvent[] {
  const out: RedactionStatsEvent[] = [];
  for (const event of rawEvents) {
    const data = event.params?.data;
    const payload = data?.payload ?? data;
    if (payload?.kind === "update") out.push(payload);
  }
  return out;
}
```

可用 options 参数控制缓冲区：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const rawEvents = useChannel(
  stream,
  ["custom:redaction-stats"],
  undefined, // target namespace
  { bufferSize: 200, replay: true },
);
```

| 选项 | 默认值 | 行为 |
| - | - | - |
| `bufferSize` | `"default"` | 最多缓存的事件数量。达到上限后丢弃较早的事件。 |
| `replay` | `true` | 选择器挂载时重放通道上已经收到的事件，而不只接收实时事件。 |

> [!NOTE]
>
> 常见场景优先选用更高层的选择器（`useExtension`、`useMessages`、
> `useToolCalls`、`useValues`）。它们返回已解包且具有类型的值，
> 只跟踪界面实际渲染的内容。需要原始事件流时，
> 再用 `useChannel`。

## 如何选择 `useExtension` 和 `useChannel` {#choosing-between-useextension-and-usechannel}

两者都能读取同一个自定义通道，区别在于返回的内容：

| | `useExtension` | `useChannel` |
| - | - | - |
| **返回值** | 最新载荷（`T \| undefined`） | 容量有限的原始事件缓冲区（`Event[]`） |
| **结构** | 已解包、带类型的载荷 | 原始协议事件，自行从 `event.params.data` 提取 |
| **订阅方式** | 通道名称（`"redaction-stats"`） | 完整的通道 ID（`["custom:redaction-stats"]`） |
| **适用情况** | 需要当前值 | 需要历史、日志或多个通道 |
| **选项** | 无 | `bufferSize`、`replay` |

常见做法是在同一个通道上结合两者：用 `useExtension` 更新
实时汇总（当前总数），用 `useChannel` 为可滚动的事件日志
提供该线程中的每次更新。

## 应用场景 {#use-cases}

服务端信号不适合表示成
消息、工具调用或图状态时，都可以使用自定义通道：

* **合规与遮蔽统计**：例如上例中已遮蔽的个人身份信息数量、
  已拦截的内容数量或触发的规则数量。
* **进度报告**：由长时间运行的工具发出
  完成百分比或步骤标签。
* **实时指标**：逐步累积的词元用量、延迟或成本。
* **来源与引用**：智能体根据检索到的文档生成答案时，
  将这些文档推送到侧边栏。
* **领域事件**：后端需要呈现的任何结构化更新，
  无需改动消息记录。

## 相关内容 {#related}

* [前端概览](https://docs.langchain.com/oss/python/langgraph/frontend/overview.md)：LangGraph 前端的流
  API 和架构。
* [图的执行过程](https://docs.langchain.com/oss/python/langgraph/frontend/graph-execution.md)：为多节点流程
  使用限定到命名空间的选择器。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/frontend/custom-stream-channels.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
