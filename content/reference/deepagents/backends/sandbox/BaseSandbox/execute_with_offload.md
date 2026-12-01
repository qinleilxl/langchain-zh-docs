---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/execute_with_offload
title: execute_with_offload
kind: method
descriptionZh: 执行命令并捕获合并的输出。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.execute_with_offload
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L1650
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

执行命令并捕获合并的输出。输出未超过 `max_inline_bytes` 时直接返回；超过时留在沙箱的 `capture_path`，结果只返回预览，调用方可以提供 `read_file` 指针。

捕获量受 `max_capture_bytes` 的硬上限限制，但不会因此终止命令，原退出码仍保留。若 `enable_capture_offload=False`，命令不加包装，完整结果直接返回；调用方可自行处理较长结果。

## 签名 {#signature}

```python
def execute_with_offload(
    self,
    command: str,
    capture_path: str,
    *,
    max_inline_bytes: int,
    max_capture_bytes: int | None = None,
    timeout: int | None = None,
) -> ExecuteOffloadResult: ...
```

## 参数 {#parameters}

- <span id="command"></span>`command`：要执行的完整 Shell 命令字符串。
- <span id="capture_path"></span>`capture_path`：沙箱内用于存放超出内联阈值的输出的路径。
- <span id="max_inline_bytes"></span>`max_inline_bytes`：可以作为结果直接返回的输出字节数上限。
- <span id="max_capture_bytes"></span>`max_capture_bytes`：输出文件的字节数硬上限。为 `None` 时使用 `_EXECUTE_CAPTURE_MAX_BYTES`。
- <span id="timeout"></span>`timeout`：最长等待时间，单位为秒；为 `None` 时使用后端默认超时时间。

## 返回值 {#returns}

返回 `ExecuteOffloadResult`。当 `offloaded=True` 时，输出留在 `capture_path`，`response.output` 只含预览；`preview_has_truncation_marker` 说明预览是否以标记代替了中间行。若 `offloaded=False`，`response.output` 是直接执行得到的完整输出。
