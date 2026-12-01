---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/pydantic/PydanticOutputParser/parse"
title: "parse"
kind: "method"
descriptionZh: "将大语言模型的调用输出解析为 Pydantic 对象。"
qualifiedName: "langchain_core.output_parsers.pydantic.PydanticOutputParser.parse"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/pydantic.py#L85"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将大语言模型的调用输出解析为 Pydantic 对象。

## 签名 {#signature}

```python
def parse(self, text: str) -> TBaseModel: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="text"></span>`text` | `str` | 是 | 大语言模型的调用输出。 |

## 返回值 {#returns}

`TBaseModel`

解析得到的 Pydantic 对象。
