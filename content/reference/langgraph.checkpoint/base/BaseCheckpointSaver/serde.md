---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/serde
title: serde
kind: attribute
descriptionZh: 检查点保存器的序列化器。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.serde
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L239
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

检查点保存器的序列化器。

默认使用 `JsonPlusSerializer()`。构造保存器时，可传入其他序列化器；旧版序列化器通过 `maybe_add_typed_methods()` 补齐带类型接口。

## 签名 {#signature}

```python
serde: SerializerProtocol
```
