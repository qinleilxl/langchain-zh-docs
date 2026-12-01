---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler"
title: "FileCallbackHandler"
qualifiedName: "langchain_core.callbacks.file.FileCallbackHandler"
descriptionZh: "将回调输出写入文件的处理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/file.py#L21"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将回调输出写入文件的处理器。

为兼容旧用法，此处理器既可以用作上下文管理器（推荐），也可以直接实例化（已弃用）。

## 签名 {#signature}

```python
FileCallbackHandler(filename: str, mode: str='a', color: str | None=None)
```

## 说明 {#description}

**说明**

不通过上下文管理器使用时，首次使用会发出弃用警告。文件会在 `__init__` 中立即打开，并在 `__del__` 中或显式调用 `close()` 时关闭。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="filename"></span>`filename` | `str` | 是 | 要写入的文件路径。 |
| <span id="mode"></span>`mode` | `str` | 否 | 文件打开模式；`'a'` 表示追加写入。默认值：`'a'`。 |
| <span id="color"></span>`color` | `str \| None` | 否 | 文本输出的默认颜色。默认值：`None`。 |

## 继承关系 {#extends}

- [`BaseCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler)

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    filename: str,
    mode: str = 'a',
    color: str | None = None,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `filename` | `str` |
| `mode` | `str` |
| `color` | `str \| None` |

## 属性 {#properties}

- <span id="member-filename-0"></span>[`filename`](https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/filename)：写入回调输出的文件路径。
- <span id="member-mode-1"></span>[`mode`](https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/mode)：打开输出文件所用的模式。
- <span id="member-color-2"></span>[`color`](https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/color)：输出文本使用的默认颜色。
- <span id="member-file-3"></span>[`file`](https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/file)：供处理器写入的文本文件对象，以 UTF-8 编码打开。

## 方法 {#methods}

- <span id="member-close-0"></span>[`close()`](https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/close)：如果文件已打开，就关闭它。
- <span id="member-on_chain_start-1"></span>[`on_chain_start()`](https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/on_chain_start)：输出即将进入链的提示。
- <span id="member-on_chain_end-2"></span>[`on_chain_end()`](https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/on_chain_end)：输出链已运行结束的提示。
- <span id="member-on_agent_action-3"></span>[`on_agent_action()`](https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/on_agent_action)：处理智能体动作，并写入动作日志。
- <span id="member-on_tool_end-4"></span>[`on_tool_end()`](https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/on_tool_end)：处理工具结束事件，写入工具输出，可选择添加前缀。
- <span id="member-on_text-5"></span>[`on_text()`](https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/on_text)：处理文本输出。
- <span id="member-on_agent_finish-6"></span>[`on_agent_finish()`](https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/on_agent_finish)：处理智能体的结束事件，并写入结束日志。

## 继承的成员 {#inherited-members}

### `BaseCallbackHandler`

- <span id="inherited-BaseCallbackHandler-raise_error-0"></span>[`raise_error`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/raise_error)
- <span id="inherited-BaseCallbackHandler-run_inline-1"></span>[`run_inline`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/run_inline)
- <span id="inherited-BaseCallbackHandler-ignore_llm-2"></span>[`ignore_llm`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_llm)
- <span id="inherited-BaseCallbackHandler-ignore_retry-3"></span>[`ignore_retry`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_retry)
- <span id="inherited-BaseCallbackHandler-ignore_chain-4"></span>[`ignore_chain`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_chain)
- <span id="inherited-BaseCallbackHandler-ignore_agent-5"></span>[`ignore_agent`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_agent)
- <span id="inherited-BaseCallbackHandler-ignore_retriever-6"></span>[`ignore_retriever`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_retriever)
- <span id="inherited-BaseCallbackHandler-ignore_chat_model-7"></span>[`ignore_chat_model`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_chat_model)
- <span id="inherited-BaseCallbackHandler-ignore_custom_event-8"></span>[`ignore_custom_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_custom_event)

### `LLMManagerMixin`

- <span id="inherited-LLMManagerMixin-on_llm_new_token-0"></span>[`on_llm_new_token()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_new_token)
- <span id="inherited-LLMManagerMixin-on_llm_end-1"></span>[`on_llm_end()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_end)
- <span id="inherited-LLMManagerMixin-on_llm_error-2"></span>[`on_llm_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_error)
- <span id="inherited-LLMManagerMixin-on_stream_event-3"></span>[`on_stream_event()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_stream_event)

### `ChainManagerMixin`

- <span id="inherited-ChainManagerMixin-on_chain_error-0"></span>[`on_chain_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin/on_chain_error)

### `ToolManagerMixin`

- <span id="inherited-ToolManagerMixin-on_tool_error-0"></span>[`on_tool_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/ToolManagerMixin/on_tool_error)

### `RetrieverManagerMixin`

- <span id="inherited-RetrieverManagerMixin-on_retriever_error-0"></span>[`on_retriever_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin/on_retriever_error)
- <span id="inherited-RetrieverManagerMixin-on_retriever_end-1"></span>[`on_retriever_end()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin/on_retriever_end)

### `CallbackManagerMixin`

- <span id="inherited-CallbackManagerMixin-on_llm_start-0"></span>[`on_llm_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_llm_start)
- <span id="inherited-CallbackManagerMixin-on_chat_model_start-1"></span>[`on_chat_model_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_chat_model_start)
- <span id="inherited-CallbackManagerMixin-on_retriever_start-2"></span>[`on_retriever_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_retriever_start)
- <span id="inherited-CallbackManagerMixin-on_tool_start-3"></span>[`on_tool_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_tool_start)

### `RunManagerMixin`

- <span id="inherited-RunManagerMixin-on_retry-0"></span>[`on_retry()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_retry)
- <span id="inherited-RunManagerMixin-on_custom_event-1"></span>[`on_custom_event()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_custom_event)
