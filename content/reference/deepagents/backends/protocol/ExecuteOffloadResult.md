---
source: https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteOffloadResult
title: ExecuteOffloadResult
kind: class
descriptionZh: BaseSandbox.execute_with_offload 的结果。
qualifiedName: deepagents.backends.protocol.ExecuteOffloadResult
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L868
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`BaseSandbox.execute_with_offload`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/execute_with_offload) 的结果。

`offloaded` 描述输出的保存方式，因此没有放在普通 `execute` 使用的 [`ExecuteResponse`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteResponse) 中。

## 签名 {#signature}

```python
ExecuteOffloadResult(
    self,
    offloaded: bool,
    response: ExecuteResponse,
    preview_has_truncation_marker: bool = False,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    offloaded: bool,
    response: ExecuteResponse,
    preview_has_truncation_marker: bool = False,
) -> None
```

## 字段与属性 {#properties}

- <span id="member-offloaded-0"></span>[`offloaded`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteOffloadResult/offloaded)：是否把输出另存到捕获路径。为 `True` 时，`response.output` 只包含预览，完整输出保存在沙箱文件系统中的捕获路径；为 `False` 时，`response.output` 就是完整输出。

  ```python
  offloaded: bool
  ```

- <span id="member-response-1"></span>[`response`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteOffloadResult/response)：命令的执行结果。若输出命中大小限制，`response.truncated` 为 `True`。

  ```python
  response: ExecuteResponse
  ```

- <span id="member-preview_has_truncation_marker-2"></span>[`preview_has_truncation_marker`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteOffloadResult/preview_has_truncation_marker)：预览生成代码是否插入了 `... [N lines truncated] ...` 标记。命令本身也可能输出完全相同的文本，因此只能通过此字段判断该标记是否确由预览插入。它仅指这一种标记。预览可能直接用其他提示说明丢失了哪些输出，这些提示无需各自的标志，具体措辞见 `backends.sandbox` 中的 `_build_capture_execute_cmd`。如果 `offloaded` 为 `False`，此字段始终为 `False`。

  ```python
  preview_has_truncation_marker: bool = False
  ```
