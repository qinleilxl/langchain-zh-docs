---
source: https://reference.langchain.com/python/langsmith/run_trees/run_status_from_exception
title: run_status_from_exception
kind: function
descriptionZh: 读取异常为 LangSmith 追踪显式指定的取消或中断状态。
qualifiedName: langsmith.run_trees.run_status_from_exception
version: 0.16.3
sourceDate: 2026-12-01
codeSource: https://github.com/langchain-ai/langsmith-python/blob/5a2b55c7d9ad87d25e1810671b4c6ba934907182/src/langsmith/run_trees.py#L45
licenseSource: https://github.com/langchain-ai/langsmith-python/blob/5a2b55c7d9ad87d25e1810671b4c6ba934907182/LICENSE
status: translated
---

读取异常为 LangSmith 追踪显式指定的结束状态。只有主动标记的停止才会被识别：异常本身的 `ls_run_status` 必须是 `cancelled` 或 `interrupted`；如果是 `CancelledError`，也会检查其第一个参数上的同名属性。

函数不会按异常类的名称判断。超时或未标记的 `CancelledError` 等普通异常返回 `None`，仍按错误记录。

## 签名 {#signature}

```python
run_status_from_exception(
    exc: Optional[BaseException],
) -> Optional[RunEndStatus]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `exc` | `Optional[BaseException]` | 是 | 要检查的异常；传入 `None` 时直接返回 `None`。 |

## 返回值 {#returns}

`Optional[RunEndStatus]`：显式标记的 `cancelled` 或 `interrupted`；没有有效标记则返回 `None`。
