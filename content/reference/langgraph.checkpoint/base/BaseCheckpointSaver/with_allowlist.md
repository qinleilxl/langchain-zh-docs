---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/with_allowlist
title: with_allowlist
kind: method
descriptionZh: 派生一个包含额外 MessagePack 允许项的检查点保存器浅拷贝。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.with_allowlist
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L742
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

派生一个包含额外 MessagePack 允许项的检查点保存器浅拷贝。

只有序列化器需要更新时才返回浅拷贝；否则返回当前实例。支持 `JsonPlusSerializer`，也支持以它作为内部序列化器的 `EncryptedSerializer`。

## 签名 {#signature}

```python
with_allowlist(
    self, extra_allowlist: Collection[tuple[str, ...]]
) -> BaseCheckpointSaver[V]
```

## 参数 {#parameters}

- `extra_allowlist`（`Collection[tuple[str, ...]]`）：要加入 MessagePack 允许列表的条目。

## 返回值 {#returns}

`BaseCheckpointSaver[V]`：返回派生的保存器，或在无需更新时返回当前实例。
