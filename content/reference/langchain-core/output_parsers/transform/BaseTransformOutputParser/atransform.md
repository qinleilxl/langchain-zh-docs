---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/transform/BaseTransformOutputParser/atransform"
title: "atransform"
kind: "method"
descriptionZh: "异步将输入转换为目标输出格式。"
qualifiedName: "langchain_core.output_parsers.transform.BaseTransformOutputParser.atransform"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/transform.py#L76"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步将输入转换为目标输出格式。

## 签名 {#signature}

```python
async def atransform(
    self,
    input: AsyncIterator[str | BaseMessage],
    config: RunnableConfig | None=None,
    **kwargs: Any,
) -> AsyncIterator[T]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="input"></span>`input` | `AsyncIterator[str \| BaseMessage]` | 是 | 要转换的输入。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 转换所用的配置。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |

## 产出值 {#yields}

逐项产出转换后的结果。
