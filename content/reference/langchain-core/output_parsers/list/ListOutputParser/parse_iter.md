---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/list/ListOutputParser/parse_iter"
title: "parse_iter"
kind: "method"
descriptionZh: "解析大语言模型的调用输出。"
qualifiedName: "langchain_core.output_parsers.list.ListOutputParser.parse_iter"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/list.py#L61"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

解析大语言模型的调用输出。

## 签名 {#signature}

```python
def parse_iter(self, text: str) -> Iterator[re.Match[str]]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="text"></span>`text` | `str` | 是 | 大语言模型的调用输出。 |

## 产出值 {#yields}

迭代器逐项返回输出各部分对应的匹配对象。
