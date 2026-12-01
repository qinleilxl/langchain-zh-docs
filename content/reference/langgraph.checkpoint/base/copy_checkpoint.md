---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/copy_checkpoint
title: copy_checkpoint
kind: function
descriptionZh: 复制检查点。
qualifiedName: langgraph.checkpoint.base.copy_checkpoint
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L127
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

复制检查点。

该函数会复制通道值、版本映射和各节点的已读版本映射，但不会递归深拷贝通道中的值。

## 签名 {#signature}

```python
copy_checkpoint(checkpoint: Checkpoint) -> Checkpoint
```
