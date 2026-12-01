---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/CheckpointMetadata/source
title: source
kind: attribute
descriptionZh: 检查点的来源。
qualifiedName: langgraph.checkpoint.base.CheckpointMetadata.source
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L42
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

检查点的来源。

- `"input"`：从 `invoke`、`stream` 或 `batch` 的输入创建。
- `"loop"`：在 Pregel 循环中创建。
- `"update"`：由手动更新状态创建。
- `"fork"`：复制另一个检查点而创建。

## 签名 {#signature}

```python
source: Literal['input', 'loop', 'update', 'fork']
```
