---
source: https://reference.langchain.com/python/langgraph.store/base/validate_op_namespace
title: validate_op_namespace
kind: function
descriptionZh: 在存储执行操作之前，验证该操作携带的命名空间标签。
qualifiedName: langgraph.store.base.validate_op_namespace
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L1346
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

在存储执行操作之前，验证该操作携带的命名空间标签。

`BaseStore` 的高层方法会在构造批次之前校验标签。直接调用 `batch()` 或 `abatch()` 时会绕过这些方法。如果存储把命名空间序列化为以分隔符连接的文本，就应在执行每个操作之前调用此函数，避免单个标签 `"foo.bar"` 被解释成两层命名空间 `("foo", "bar")`。

该函数校验 [`GetOp`](https://reference.langchain.com/python/langgraph.store/base/GetOp) 和 [`PutOp`](https://reference.langchain.com/python/langgraph.store/base/PutOp) 的命名空间、[`SearchOp`](https://reference.langchain.com/python/langgraph.store/base/SearchOp) 的命名空间前缀，以及 [`ListNamespacesOp`](https://reference.langchain.com/python/langgraph.store/base/ListNamespacesOp) 中每条匹配条件的路径。它只校验标签，并不额外要求路径非空或禁止保留的根标签。

## 签名 {#signature}

```python
validate_op_namespace(
    op: Op,
) -> None
```

## 参数 {#parameters}

- `op`（`Op`）：要验证的存储操作。

## 返回值 {#returns}

校验通过时返回 `None`。

## 异常 {#raises}

- [`InvalidNamespaceError`](https://reference.langchain.com/python/langgraph.store/base/InvalidNamespaceError)：标签为空字符串、不是字符串，或含有点号（`.`）或 NUL 字符（`\x00`）。
