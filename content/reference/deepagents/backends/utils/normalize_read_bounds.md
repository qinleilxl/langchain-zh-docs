---
source: https://reference.langchain.com/python/deepagents/backends/utils/normalize_read_bounds
title: normalize_read_bounds
kind: function
descriptionZh: 把读取窗口的行偏移量和行数限制在非负范围内。
qualifiedName: deepagents.backends.utils.normalize_read_bounds
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L585
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

把读取窗口的行偏移量和行数限制在非负范围内。

这能处理模型传入 `offset=-1` 或 `limit=0` 等边界情况，避免生成 `ReadResult` 不允许的行范围。将行数归零后，调用方仍需把空窗口作为特例处理，因为没有有效的 `start_line` 和 `end_line`。`slice_read_response()`、沙箱后端和 LangSmith 后端通过 `ReadResult.no_lines_requested` 标记这类结果。

即使参数已标注为整数，也要保留 `int()` 转换：数值来自模型提供的工具参数，而沙箱后端会将其嵌入执行脚本。

## 签名 {#signature}

```python
def normalize_read_bounds(offset: int, limit: int) -> tuple[int, int]: ...
```

## 参数 {#parameters}

- <span id="offset"></span>`offset`：请求的行偏移量，从 0 起算。
- <span id="limit"></span>`limit`：请求的最多读取行数。

## 返回值 {#returns}

返回 `(offset, limit)`，两个值均转换为整数，下限为 0。
