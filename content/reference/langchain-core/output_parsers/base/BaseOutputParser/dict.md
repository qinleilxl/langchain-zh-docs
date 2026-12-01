---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/dict"
title: "dict"
kind: "method"
descriptionZh: "已弃用，请改用 `asdict()`。"
qualifiedName: "langchain_core.output_parsers.base.BaseOutputParser.dict"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/base.py#L347"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

已弃用，请改用 `asdict()`。

返回此输出解析器的字典表示。

## 签名 {#signature}

```python
def dict(self, **kwargs: Any) -> builtins.dict[str, Any]: ...
```

## 已弃用 {#deprecated}

自 1.4.2 版起弃用。请改用 `asdict()`。此方法将在 2.0.0 版移除。
