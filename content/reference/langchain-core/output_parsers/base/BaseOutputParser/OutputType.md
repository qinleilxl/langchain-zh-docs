---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/OutputType"
title: "OutputType"
kind: "property"
descriptionZh: "返回此解析器的输出类型。"
qualifiedName: "langchain_core.output_parsers.base.BaseOutputParser.OutputType"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/base.py#L183"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

返回此解析器的输出类型。

根据类的第一个类型参数推断此属性。

## 签名 {#signature}

```python
OutputType: type[T]
```

## 异常 {#raises}

- `TypeError`：无法推断此类的 `OutputType` 时抛出。
