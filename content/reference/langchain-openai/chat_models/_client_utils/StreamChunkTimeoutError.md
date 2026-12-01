---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/_client_utils/StreamChunkTimeoutError"
title: "StreamChunkTimeoutError"
kind: "class"
descriptionZh: "在 `stream_chunk_timeout` 规定的时间内未收到流式数据块时引发。"
status: "translated"
qualifiedName: "langchain_openai.chat_models._client_utils.StreamChunkTimeoutError"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/_client_utils.py#L577"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

在 `stream_chunk_timeout` 规定的时间内未收到流式数据块时引发。

在所有受支持的 Python 版本中，`issubclass(StreamChunkTimeoutError, asyncio.TimeoutError)` 和 `issubclass(StreamChunkTimeoutError, TimeoutError)` 都为真。现有的 `except asyncio.TimeoutError:` 和 `except TimeoutError:` 仍可捕获此异常。Python 3.11 及以上版本中，这两个异常是同一个对象，因此 `__bases__` 中只有 `asyncio.TimeoutError`。

结构化属性 `timeout_s`、`model_name` 和 `chunks_received` 与 WARNING 日志的 `extra=` 字段对应。诊断代码可以直接读取属性，无须用正则表达式解析消息。


## 签名 {#signature}


~~~python
StreamChunkTimeoutError(
    self,
    timeout_s: float,
    *,
    model_name: str | None = None,
    chunks_received: int = 0,
)
~~~


## 继承 {#extends}

- `*_StreamChunkTimeoutBases`

## 构造函数 {#constructors}


~~~python
__init__(
    self,
    timeout_s: float,
    *,
    model_name: str | None = None,
    chunks_received: int = 0,
) -> None
~~~

| 名称 | 类型 |
|---|---|
| `timeout_s` | `float` |
| `model_name` | `str \| None` |
| `chunks_received` | `int` |

## 属性 {#properties}

- <span id="member-timeout_s-0"></span>[`timeout_s`](https://reference.langchain.com/python/langchain-openai/chat_models/_client_utils/StreamChunkTimeoutError/timeout_s)
- <span id="member-model_name-1"></span>[`model_name`](https://reference.langchain.com/python/langchain-openai/chat_models/_client_utils/StreamChunkTimeoutError/model_name)
- <span id="member-chunks_received-2"></span>[`chunks_received`](https://reference.langchain.com/python/langchain-openai/chat_models/_client_utils/StreamChunkTimeoutError/chunks_received)
