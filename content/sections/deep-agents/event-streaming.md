---
title: "Event streaming"
titleZh: "事件流"
source: "https://docs.langchain.com/oss/python/deepagents/event-streaming"
descriptionZh: "以流式方式接收 Deep Agents 的子智能体、消息、工具调用与最终输出。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 事件流

> 以流式方式接收 Deep Agents 的子智能体、消息、工具调用与最终输出。

本页介绍 Deep Agents 特有的流式传输功能，重点是通过 `stream.subagents` 接收被委派的子智能体的事件。关于通用智能体流式传输（`stream.messages`、`stream.values`、工具调用及自定义更新），请参阅 [LangChain 事件流](https://docs.langchain.com/oss/python/langchain/event-streaming.md)。

## 接收子智能体的事件流 {#stream-subagents}

Deep Agents 在 LangGraph 的流式传输之上增加了子智能体投影。当你需要每次委派的 `task` 调用各有一个流句柄时，使用 `stream.subagents`。这个投影很轻量：先发现子智能体任务，只有在访问某个子智能体句柄上的消息、工具调用或值投影时，才会打开相应的流。

每个句柄的 `name` 是子智能体的配置名称，也就是协调者在调用 `task` 工具时传入的 `subagent_type`。Deep Agents 将该名称绑定到被委派的运行，因此可在流中按子智能体规范中的同一个名称筛选和路由。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = agent.stream_events(
    {
        "messages": [{"role": "user", "content": "Write me a haiku about the sea"}],
    },
    version="v3",
)

subagent_names: list[str] = []
for subagent in stream.subagents:
    print(subagent.name, subagent.path, subagent.status)

    for message in subagent.messages:
        print(message.text)

    subagent_names.append(subagent.name)
```

<Card title="查看示例追踪" href="https://smith.langchain.com/public/cb99e8da-078c-4f7f-935f-cfee3499714d/r" icon="external-link" rich>
打开此示例在 LangSmith 上的公开运行记录。
</Card>

## 子智能体流字段 {#subagent-stream-fields}

每个子智能体流公开与父运行同类的投影，例如消息、工具调用、嵌套子智能体和最终输出。通用的父运行流模型见 [LangChain 事件流](https://docs.langchain.com/oss/python/langchain/event-streaming.md)。

Python 为投影使用蛇形命名，例如 `tool_calls`。每个子智能体流可公开 `.messages`、`.tool_calls`、`.values`、`.subagents` 和 `.output`。

| 字段 | 说明 |
| - | - |
| `name` | 子智能体名称，取自协调者调用 `task` 时所选的 `subagent_type`。 |
| `messages` | 子智能体发出的消息。 |
| `subagents` | 嵌套子智能体调用。 |
| `output` | 子智能体的最终状态，或被委派任务的完成信号。 |
| `path` | 子智能体流的命名空间路径。 |
| `status` | 生命周期状态，例如 `started`、`completed`、`failed` 或 `interrupted`。 |
| `tool_calls` | 子智能体范围内的工具调用。 |

## 跟踪子智能体的生命周期 {#track-subagent-lifecycle}

只想显示哪些子智能体已启动、哪些已结束时，可以使用 `stream.subagents`。除非需要读取某个子智能体的对应投影，否则不必订阅消息流或值流。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = agent.stream_events(input, version="v3")

running = 0
completed = 0
failed = 0

for subagent in stream.subagents:
    running += 1
    print(f"{subagent.name}: started")

    try:
        _ = subagent.output
        running -= 1
        completed += 1
        print(f"{subagent.name}: completed")
    except Exception:
        running -= 1
        failed += 1
        print(f"{subagent.name}: failed")
```

<Card title="查看示例追踪" href="https://smith.langchain.com/public/932aef21-4019-4767-9632-246873501b39/r" icon="external-link" rich>
打开此示例在 LangSmith 上的公开运行记录。
</Card>

## 流式接收消息 {#stream-messages}

Deep Agents 的协调者和被委派的子智能体都能发出消息。使用 `stream.messages` 读取顶层消息，使用各子智能体的 `subagent.messages` 读取其消息。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = agent.stream_events(input, version="v3")

coordinator_messages: list[str] = []
for message in stream.messages:
    print("[coordinator]", message.text)
    coordinator_messages.append(message.text)

for subagent in stream.subagents:
    for message in subagent.messages:
        print(f"[{subagent.name}]", message.text)
```

<Card title="查看示例追踪" href="https://smith.langchain.com/public/64198e44-f030-46ae-9cfc-a469b038ac89/r" icon="external-link" rich>
打开此示例在 LangSmith 上的公开运行记录。
</Card>

## 流式接收工具调用 {#stream-tool-calls}

Deep Agents 会公开智能体树各层级的工具调用。用顶层 `stream.tool_calls` 获取协调者的工具调用，用各子智能体的 `subagent.tool_calls` 获取被委派任务的工具调用。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = agent.stream_events(input, version="v3")

coordinator_tool_names: list[str] = []
for call in stream.tool_calls:
    print("[coordinator tool]", call.tool_name, call.input)
    print(call.completed, call.error)
    coordinator_tool_names.append(call.tool_name)

for subagent in stream.subagents:
    for call in subagent.tool_calls:
        print(f"[{subagent.name} tool]", call.tool_name, call.input)
        for delta in call.output_deltas:
            print(delta, end="", flush=True)

        if call.completed and call.error is None:
            print(call.output)
        elif call.error is not None:
            print(call.error)
```

<Card title="查看示例追踪" href="https://smith.langchain.com/public/09b3ae28-a609-4281-af99-c66f8b27a579/r" icon="external-link" rich>
打开此示例在 LangSmith 上的公开运行记录。
</Card>

## 流式接收嵌套任务 {#stream-nested-work}

你可以递归遍历子智能体流，观察嵌套的子智能体、消息和工具调用。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = agent.stream_events(input, version="v3")

subagent_names: list[str] = []
for subagent in stream.subagents:
    print(f"subagent {subagent.name}: {subagent.status}")

    for tool_call in subagent.tool_calls:
        print(f"{tool_call.tool_name}({tool_call.input})")
        for delta in tool_call.output_deltas:
            print(delta, end="", flush=True)

    for nested in subagent.subagents:
        print(f"nested subagent {nested.name}: {nested.status}")

    subagent_names.append(subagent.name)
```

<Card title="查看示例追踪" href="https://smith.langchain.com/public/126270dd-d295-4081-87a5-6a73d795f3d7/r" icon="external-link" rich>
打开此示例在 LangSmith 上的公开运行记录。
</Card>

## 并发消费事件流 {#consume-concurrently}

协调者和子智能体的输出经常交错。如果界面需要实时更新，应并发消费各投影。

要在异步代码中并发消费，可以将 `astream_events` 与 `asyncio.gather` 一起使用：

```py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio

stream = await agent.astream_events(input, version="v3")

async def consume_coordinator():
    async for message in stream.messages:
        print("[coordinator]", await message.text)

async def consume_subagents():
    async for subagent in stream.subagents:
        async for message in subagent.messages:
            print(f"[{subagent.name}]", await message.text)

await asyncio.gather(consume_coordinator(), consume_subagents())
```

在同步代码中，改用 `stream.interleave(...)`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = agent.stream_events(input, version="v3")

for name, item in stream.interleave("messages", "subagents"):
    if name == "messages":
        print("[coordinator]", item.text)
    else:
        for message in item.messages:
            print(f"[{item.name}]", message.text)
```

<Card title="查看示例追踪" href="https://smith.langchain.com/public/c640cc12-1348-4743-84f7-987613a000dc/r" icon="external-link" rich>
打开此示例在 LangSmith 上的公开运行记录。
</Card>

如果需要协调者和所有子智能体事件的确切到达顺序，请遍历原始协议事件，并用 `namespace` 识别来源：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = agent.stream_events(input, version="v3")

text_deltas: list[str] = []
for event in stream:
    if event.get("method") != "messages":
        continue

    payload = event["params"]["data"][0]
    if not isinstance(payload, dict):
        continue
    if payload.get("event") != "content-block-delta":
        continue

    block = payload.get("delta") or {}
    if block.get("type") == "text-delta":
        source = "subagent" if event["params"]["namespace"] else "coordinator"
        print(f"[{source}] {block['text']}")
        text_deltas.append(block["text"])
```

<Card title="查看示例追踪" href="https://smith.langchain.com/public/6613bc7a-0726-4fd7-bf4a-67c7ebe8664d/r" icon="external-link" rich>
打开此示例在 LangSmith 上的公开运行记录。
</Card>

## 子智能体与子图的区别 {#subagents-versus-subgraphs}

`stream.subgraphs` 显示图的执行结构。`stream.subagents` 显示 Deep Agents 产品层的任务委派。构建面向用户的界面时使用 `stream.subagents`，它隐藏内部图节点，直接展示子智能体概念。

## 相关文档 {#related}

* [LangChain 事件流](https://docs.langchain.com/oss/python/langchain/event-streaming.md)介绍通用的智能体消息与工具调用流式传输。
* [前端子智能体流式传输](https://docs.langchain.com/oss/python/deepagents/frontend/subagent-streaming.md)介绍如何将协调者消息与子智能体卡片分开展示。
* [LangGraph 事件流](https://docs.langchain.com/oss/python/langgraph/event-streaming.md)介绍底层图的流式传输模型。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/event-streaming.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
