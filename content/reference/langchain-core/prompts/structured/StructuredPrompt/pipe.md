---
source: https://reference.langchain.com/python/langchain-core/prompts/structured/StructuredPrompt/pipe
title: pipe
kind: method
descriptionZh: 通过管道将结构化提示连接到语言模型。
qualifiedName: langchain_core.prompts.structured.StructuredPrompt.pipe
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/structured.py#L180
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

通过管道将结构化提示连接到语言模型。

## 签名 {#signature}

```python
def pipe(
    self,
    *others: Runnable[Any, Other] | Callable[[Iterator[Any]], Iterator[Other]] | Callable[[AsyncIterator[Any]], AsyncIterator[Other]] | Callable[[Any], Other] | Mapping[str, Runnable[Any, Other] | Callable[[Any], Other] | Any],
    name: str | None=None,
) -> RunnableSerializable[dict[str, Any], Other]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="others"></span>`others` | `Runnable[Any, Other] \| Callable[[Iterator[Any]], Iterator[Other]] \| Callable[[AsyncIterator[Any]], AsyncIterator[Other]] \| Callable[[Any], Other] \| Mapping[str, Runnable[Any, Other] \| Callable[[Any], Other] \| Any]` | 否 | 结构化提示要连接的语言模型。 默认值：`()`。 |
| <span id="name"></span>`name` | `str \| None` | 否 | 管道的名称。 默认值：`None`。 |

## 返回值 {#returns}

`RunnableSerializable[dict[str, Any], Other]`

一个 `RunnableSequence` 对象。

## 异常 {#raises}

- `NotImplementedError`：第一个管道目标既不是 `BaseLanguageModel` 实例，也没有 `with_structured_output` 接口。
- `IndexError`：未传入任何管道目标。

第一个目标会配置为支持所指定的结构化输出，之后的步骤保持原有顺序。
