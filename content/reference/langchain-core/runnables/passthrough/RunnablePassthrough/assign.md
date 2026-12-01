---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/assign
title: assign
kind: method
descriptionZh: 合并字典输入与映射参数生成的输出。
qualifiedName: langchain_core.runnables.passthrough.RunnablePassthrough.assign
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L205
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

合并字典输入与映射参数生成的输出。

## 签名 {#signature}

```python
@classmethod
def assign(cls, **kwargs: Runnable[dict[str, Any], Any] | Callable[[dict[str, Any]], Any] | Mapping[str, Runnable[dict[str, Any], Any] | Callable[[dict[str, Any]], Any]]) -> RunnableAssign:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="kwargs"></span>`**kwargs` | `Runnable[dict[str, Any], Any] \| Callable[[dict[str, Any]], Any] \| Mapping[str, Runnable[dict[str, Any], Any] \| Callable[[dict[str, Any]], Any]]` | 否 | 一个 `Runnable`、一个可调用对象，或一个从键映射到这些对象的 `Mapping`。 |

## 返回值 {#returns}

`RunnableAssign`

一个 `Runnable`，用于把字典输入与映射参数生成的输出合并。
