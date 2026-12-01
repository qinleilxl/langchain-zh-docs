---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/WRITES_IDX_MAP
title: WRITES_IDX_MAP
kind: attribute
descriptionZh: 为特殊写入类型分配负索引，避免与普通写入的列表索引冲突。
qualifiedName: langgraph.checkpoint.base.WRITES_IDX_MAP
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L824
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

为特殊写入类型分配负索引，避免与普通写入的列表索引冲突。

实现检查点保存器时，`put_writes` 应使用这个映射。

## 签名 {#signature}

```python
WRITES_IDX_MAP = {ERROR: -1, SCHEDULED: -2, INTERRUPT: -3, RESUME: -4}
```
