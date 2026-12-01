---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStoreRetriever/validate_search_type"
title: "validate_search_type"
qualifiedName: "langchain_core.vectorstores.base.VectorStoreRetriever.validate_search_type"
descriptionZh: "验证搜索类型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L987"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

验证搜索类型。

## 签名 {#signature}

```python
def validate_search_type(
    cls,
    values: dict[str, Any],
) -> Any:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="values"></span>`values` | `dict[str, Any]` | 是 | 要验证的值。 |

## 返回值 {#returns}

`Any`

验证后的值。

## 异常 {#raises}

- `ValueError`：当 `search_type` 不是允许的搜索类型时抛出。
- `ValueError`：当应提供 `score_threshold` 而未提供浮点数时抛出。阈值应在 `0` 到 `1` 之间。

仅在 `search_type` 为 `"similarity_score_threshold"` 时要求在 `search_kwargs` 中传入 `score_threshold`。此版本的验证器只检查它是否为 `float`，没有单独验证数值范围。
