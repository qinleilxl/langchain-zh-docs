---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/xml/XMLOutputParser/parse"
title: "parse"
kind: "method"
descriptionZh: "解析大语言模型的调用输出。"
qualifiedName: "langchain_core.output_parsers.xml.XMLOutputParser.parse"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/xml.py#L207"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

解析大语言模型的调用输出。

## 签名 {#signature}

```python
def parse(self, text: str) -> dict[str, str | list[Any]]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="text"></span>`text` | `str` | 是 | 大语言模型的调用输出。 |

## 返回值 {#returns}

`dict[str, str | list[Any]]`

表示解析结果的 `dict`。

## 异常 {#raises}

- `OutputParserException`：XML 格式不正确。
- `ImportError`：选用了 `defusedxml` 解析器，但未安装 `defusedxml`。
