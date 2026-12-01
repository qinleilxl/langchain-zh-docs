---
source: https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteResponse
title: ExecuteResponse
kind: class
descriptionZh: 代码执行的结果。
qualifiedName: deepagents.backends.protocol.ExecuteResponse
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L821
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

代码执行的结果。采用简化的数据结构，便于大语言模型读取。

## 签名 {#signature}

```python
ExecuteResponse(
    self,
    output: str,
    exit_code: int | None = None,
    truncated: bool = False,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    output: str,
    exit_code: int | None = None,
    truncated: bool = False,
) -> None
```

## 字段与属性 {#properties}

- <span id="member-output-0"></span>[`output`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteResponse/output)：命令的标准输出与标准错误合并后的文本。

  ```python
  output: str
  ```

- <span id="member-exit_code-1"></span>[`exit_code`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteResponse/exit_code)：退出码。零表示成功，非零表示失败。无法确定退出码时为 `None`。

  ```python
  exit_code: int | None = None
  ```

- <span id="member-truncated-2"></span>[`truncated`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteResponse/truncated)：输出是否因后端限制而截断。

  ```python
  truncated: bool = False
  ```
