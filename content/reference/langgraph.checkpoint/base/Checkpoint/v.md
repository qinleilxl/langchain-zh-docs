---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/Checkpoint/v
title: v
kind: attribute
descriptionZh: 检查点格式的版本号。
qualifiedName: langgraph.checkpoint.base.Checkpoint.v
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L96
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

检查点格式的版本号。

上游字段说明中的当前版本 `1` 已过时。在所核对的版本中，旧版 `empty_checkpoint()` 生成版本 `2`；[当前 Pregel 运行时](https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_checkpoint.py#L40)生成版本 `4`，因此不能将该字段解释为固定值。

## 签名 {#signature}

```python
v: int
```
