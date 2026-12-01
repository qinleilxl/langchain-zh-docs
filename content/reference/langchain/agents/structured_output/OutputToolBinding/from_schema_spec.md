---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/OutputToolBinding/from_schema_spec"
title: "from_schema_spec"
kind: "method"
descriptionZh: "根据模式规格创建 `OutputToolBinding` 实例。"
qualifiedName: "langchain.agents.structured_output.OutputToolBinding.from_schema_spec"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L339"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

根据模式规格创建 `OutputToolBinding` 实例。

## 签名 {#signature}

```python
from_schema_spec(
    cls,
    schema_spec: _SchemaSpec[SchemaT],
) -> Self
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="schema_spec"></span>`schema_spec` | `_SchemaSpec[SchemaT]` | 是 | 要转换的结构化输出模式规格。 |

## 返回值 {#returns}

`Self`。转换后的实例包含一个根据模式规格创建的工具。
