---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/xml/_StreamingParser/parse"
title: "parse"
kind: "method"
descriptionZh: "解析一段文本。"
qualifiedName: "langchain_core.output_parsers.xml._StreamingParser.parse"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/xml.py#L81"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

解析一段文本。

## 签名 {#signature}

```python
def parse(self, chunk: str | BaseMessage) -> Iterator[AddableDict]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="chunk"></span>`chunk` | `str \| BaseMessage` | 是 | 要解析的文本片段，可以是 `str` 或 `BaseMessage`。 |

## 产出值 {#yields}

逐项返回以字典形式表示的 XML 元素。

## 异常 {#raises}

- `xml.etree.ElementTree.ParseError`：XML 格式不正确时可能抛出。
