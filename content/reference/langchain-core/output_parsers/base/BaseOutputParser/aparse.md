---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/aparse"
title: "aparse"
kind: "method"
descriptionZh: "异步将单条字符串形式的模型输出解析为结构化结果。"
qualifiedName: "langchain_core.output_parsers.base.BaseOutputParser.aparse"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/base.py#L303"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步将单条字符串形式的模型输出解析为结构化结果。

## 签名 {#signature}

```python
async def aparse(self, text: str) -> T: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="text"></span>`text` | `str` | 是 | 语言模型的字符串输出。 |

## 返回值 {#returns}

`T`

结构化输出。
