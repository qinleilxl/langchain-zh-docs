---
source: https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware
title: SummarizationMiddleware
kind: class
descriptionZh: 当对话达到指定的长度阈值时，生成旧消息的摘要，同时保留近期消息。
qualifiedName: langchain.agents.middleware.summarization.SummarizationMiddleware
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/summarization.py#L263
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
SummarizationMiddleware(
    model: str | BaseChatModel,
    *,
    trigger: ContextSize | TriggerClause | list[ContextSize | TriggerClause] | None = None,
    keep: ContextSize = ("messages", _DEFAULT_MESSAGES_TO_KEEP),
    token_counter: TokenCounter = count_tokens_approximately,
    summary_prompt: str = DEFAULT_SUMMARY_PROMPT,
    trim_tokens_to_summarize: int | None = _DEFAULT_TRIM_TOKEN_LIMIT,
    summarizer: Summarizer | None = None,
    **deprecated_kwargs: Any,
)
```

## 工作方式 {#description}

中间件检查消息长度，达到阈值时压缩较早的历史记录。截断位置会尽量避开模型工具调用与对应工具结果之间，避免只保留其中一半。

摘要生成出错时通常会在进程内重试，总计最多三次尝试。不可重试的 `ModelError`（例如身份验证或无效请求）不会按此规则重试。如果发生 `ContextOverflowError`，会裁掉历史记录的中段再试一次。最终失败时抛出底层异常。

## 参数 {#parameters}

### `model` {#model}

必填：聊天模型对象或模型标识。默认使用该模型生成摘要。即使指定了不同的 `summarizer`，中间件仍使用 `model` 的模型配置来确定上下文比例阈值，并用于 token 计数。

### `trigger` {#trigger}

默认 `None`。可传单个 [`ContextSize`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextSize) 元组、单个 [`TriggerClause`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/TriggerClause) 字典，或混合两者的列表。元组表示一个阈值；字典里的条件必须同时满足；列表里任一元素满足就会触发。

### `keep` {#keep}

摘要后要保留多少近期历史。只接受一个 `ContextSize`，默认 `("messages", 20)`。示例：`("tokens", 3000)` 按 token 数保留，`("fraction", 0.3)` 按模型最大输入 token 数的 30% 保留。

### `token_counter` {#token_counter}

默认 `count_tokens_approximately`。用来计算消息 token 数的函数。

### `summary_prompt` {#summary_prompt}

默认 `DEFAULT_SUMMARY_PROMPT`。摘要所用的提示词模板。

### `trim_tokens_to_summarize` {#trim_tokens_to_summarize}

准备摘要输入时保留的最大 token 数，默认 `4000`（`_DEFAULT_TRIM_TOKEN_LIMIT`）。传 `None` 会跳过这一步的裁剪。

### `summarizer` {#summarizer}

默认 `None`。仅替换生成摘要的方式，不改变触发时机或选择哪些消息来摘要。

- 聊天模型对象或模型名：通过 `summary_prompt` 调用，与默认摘要模型使用同类重试机制。用 `model.with_config(...)` 包装后的模型会按 `Runnable` 处理。
- `Runnable` 或函数：接收裁剪后的消息并返回摘要文本，不使用 `summary_prompt`。异步函数要求以异步方式运行智能体；异步调用同步函数时，会在线程池中执行。

已弃用的关键字 `max_tokens_before_summary` 和 `messages_to_keep` 分别改用 `trigger=("tokens", x)` 和 `keep=("messages", x)`。

## 示例 {#examples}

```python
from langchain.agents import create_agent
from langchain.agents.middleware import SummarizationMiddleware

agent = create_agent(
    "openai:gpt-5.5",
    middleware=[
        SummarizationMiddleware(
            model="openai:gpt-5.5",
            trigger=[{"tokens": 5_000, "messages": 12}, ("messages", 80)],
            keep=("messages", 16),
        )
    ],
)
```

这段配置在「至少 5,000 个 token 且至少 12 条消息」或「至少 80 条消息」任一成立时触发摘要。

## 基类与主要成员 {#bases}

继承 `AgentMiddleware[AgentState[ResponseT], ContextT, ResponseT]`。主要属性与构造参数同名。模型前置钩子有同步 [`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware/before_model) 和异步 [`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware/abefore_model)。

本页覆盖公开构造参数及基本用法。钩子签名和继承成员以英文 API 参考为准。
