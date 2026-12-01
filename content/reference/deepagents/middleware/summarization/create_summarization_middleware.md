---
source: https://reference.langchain.com/python/deepagents/middleware/summarization/create_summarization_middleware
title: create_summarization_middleware
kind: function
descriptionZh: 创建 Deep Agents 的 SummarizationMiddleware，根据传入模型选择默认设置。
qualifiedName: deepagents.middleware.summarization.create_summarization_middleware
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/summarization.py#L1922
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

创建 Deep Agents 的 `SummarizationMiddleware`，根据传入模型选择默认设置。

## 签名 {#signature}

```python
create_summarization_middleware(
    model: BaseChatModel,
    backend: BackendProtocol,
    *,
    summary_prompt: str = DEEPAGENTS_DEFAULT_SUMMARY_PROMPT,
    trim_tokens_to_summarize: int | None = None,
    token_counter: TokenCounter = count_tokens_approximately,
    summarizer: Summarizer | None = None,
) -> _DeepAgentsSummarizationMiddleware
```

## 参数 {#parameters}

- `model`：已解析的 `BaseChatModel` 实例。如果只有模型名字符串，先调用 `resolve_model()`。
- `backend`：用于持久保存对话历史的后端实例。
- `summary_prompt`：生成摘要所用的提示词模板。默认使用 `DEEPAGENTS_DEFAULT_SUMMARY_PROMPT`。
- `trim_tokens_to_summarize`：发送给摘要模型的较早历史记录的 Token 预算，由 `token_counter` 计数。先留出保留策略选中的近期消息，再应用此预算。例如设为 `4000` 时，只摘要较早历史中靠后的至多 4,000 个 Token，被裁去的部分不纳入摘要。该参数不控制何时触发摘要，也不限制生成的摘要长度。默认 `None`，即不裁剪，摘要所选的全部历史；直接构造 `SummarizationMiddleware` 时则默认为 `4000`。
- `token_counter`：计算消息 Token 数的函数。默认使用 `count_tokens_approximately`。
- `summarizer`：可选。自定义摘要函数，用于替换默认的摘要模型调用。参见 `SummarizationMiddleware`。

## 返回值 {#returns}

配置完成的 `SummarizationMiddleware` 实例。

## Deep Agents 版本的用途 {#why-this-exists-in-deepagents}

Deep Agents 的 `SummarizationMiddleware` 封装了 `langchain.agents.middleware.SummarizationMiddleware`，增加适合长期运行且要处理文件的智能体的功能。如果不需要以下功能，可以直接用 LangChain 的版本。

- **将移出的历史另存到后端。** 用摘要替换消息之前，先将移出的消息追加到配置的后端（默认路径为 `/conversation_history/{session_id}.md`）。摘要中记下路径；若注册了 `FilesystemMiddleware`，智能体可通过 `read_file` 重读完整历史。LangChain 的版本直接丢弃移出的消息，不提供恢复路径。
- **在摘要前截断工具参数。** 旧消息中较大的 `write_file` 或 `edit_file` 参数在达到更低阈值时会截短，通常能腾出足够的上下文而跳过摘要。通过 [`TruncateArgsSettings`](https://reference.langchain.com/python/deepagents/middleware/summarization/TruncateArgsSettings) 配置。
- **处理 `ContextOverflowError`。** 提供商因为请求超出上下文预算而拒绝时，中间件生成摘要再重试，不直接将错误向上传递。
- **保持消息状态原样。** 通过 `wrap_model_call` 在私有的 `_summarization_event` 上跟踪摘要，保留 `state["messages"]`。LangChain 的版本会在 `before_model` 中用 `RemoveMessage(id=REMOVE_ALL_MESSAGES)` 改写它。保留原消息有助于重放和评估，也便于与 `SummarizationToolMiddleware` 的 `compact_conversation` 工具共享状态。
- **自动选择触发与保留阈值。** LangChain 支持以比例设置阈值，但默认 `trigger=None`、`keep=("messages", 20)`。本工厂函数在模型提供 `max_input_tokens` 时按模型上下文比例选默认值，否则使用固定计数。详见 [`compute_summarization_defaults`](https://reference.langchain.com/python/deepagents/middleware/summarization/compute_summarization_defaults)。
