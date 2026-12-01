---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseLLMOutputParser/aparse_result"
title: "aparse_result"
kind: "method"
descriptionZh: "将一组候选的模型 `Generation` 对象解析为指定格式。"
qualifiedName: "langchain_core.output_parsers.base.BaseLLMOutputParser.aparse_result"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/base.py#L54"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将一组候选的模型 `Generation` 对象解析为指定格式。

## 签名 {#signature}

```python
async def aparse_result(self, result: list[Generation], *, partial: bool=False) -> T: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="result"></span>`result` | `list[Generation]` | 是 | 待解析的 `Generation` 列表。假定这些对象是同一个模型输入对应的不同候选输出。 |
| <span id="partial"></span>`partial` | `bool` | 否 | 是否将输出作为部分结果解析。对于支持解析部分结果的解析器，这一选项很有用。 默认值：`False`。 |

## 返回值 {#returns}

`T`

结构化输出。
