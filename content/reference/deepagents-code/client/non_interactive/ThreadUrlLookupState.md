---
source: https://reference.langchain.com/python/deepagents-code/client/non_interactive/ThreadUrlLookupState
title: ThreadUrlLookupState
kind: class
descriptionZh: 后台尝试查询 LangSmith 线程 URL 时使用的状态。
qualifiedName: deepagents_code.client.non_interactive.ThreadUrlLookupState
version: 0.2.8
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/1425cf0b7c5e88bff8735778af82cf5c90564085/libs/code/deepagents_code/client/non_interactive.py#L573
licenseSource: https://github.com/langchain-ai/deepagents/blob/1425cf0b7c5e88bff8735778af82cf5c90564085/libs/code/LICENSE
status: translated
---

后台尝试查询 LangSmith 线程 URL 时使用的状态。

为保证线程安全，后台线程先设置 `url`，再调用 `done.set()`。读取 `url` 前必须先检查 `done.is_set()`。

## 签名 {#signature}

```python
ThreadUrlLookupState(
    self,
    done: threading.Event = threading.Event(),
    url: str | None = None,
)
```

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    done: threading.Event = threading.Event(),
    url: str | None = None,
) -> None
```

| 参数 | 类型 |
| --- | --- |
| `done` | `threading.Event` |
| `url` | `str \| None` |

## 字段与属性 {#properties}

- <span id="member-done-0"></span>[`done`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/ThreadUrlLookupState/done)（`threading.Event`）：后台查询结束时设置的事件。
- <span id="member-url-1"></span>[`url`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/ThreadUrlLookupState/url)（`str | None`）：查到的 LangSmith 线程 URL。
