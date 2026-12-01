---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/list/MarkdownListOutputParser/parse_iter"
title: "parse_iter"
kind: "method"
descriptionZh: "逐项查找 Markdown 列表条目的匹配结果。"
qualifiedName: "langchain_core.output_parsers.list.MarkdownListOutputParser.parse_iter"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/list.py#L243"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

逐项查找 Markdown 列表条目的匹配结果。

## 签名 {#signature}

```python
def parse_iter(self, text: str) -> Iterator[re.Match[str]]: ...
```
