---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointMetadata/step
title: step
kind: attribute
descriptionZh: 检查点对应的步骤编号。
qualifiedName: langgraph.checkpoint.base.CheckpointMetadata.step
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L50
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

检查点对应的步骤编号。

第一个 `"input"` 检查点编号为 `-1`，第一个 `"loop"` 检查点编号为 `0`，后续检查点依次编号。

## 签名 {#signature}

```python
step: int
```
