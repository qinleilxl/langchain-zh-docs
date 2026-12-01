---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/writes_sort_key
title: writes_sort_key
kind: function
descriptionZh: 生成单个超步内写入的排序键。
qualifiedName: langgraph.checkpoint.base.writes_sort_key
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L185
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

生成单个超步内写入的排序键。

图运行时用该顺序应用同一超步内各任务的写入。`get_delta_channel_history` 等读取并重放写入的接口必须使用相同顺序，否则对顺序敏感的归约器可能重建出与原运行不同的值。`task_path` 是传入 `put_writes` 的路径字符串。

## 签名 {#signature}

```python
writes_sort_key(
    task_path: str, task_id: str = "", idx: int = 0
) -> tuple[str, str, int]
```
