---
source: https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteArtifact
title: ExecuteArtifact
kind: class
descriptionZh: execute 工具结果附带的机器可读元数据。
qualifiedName: deepagents.backends.protocol.ExecuteArtifact
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L842
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`execute` 工具结果附带的机器可读元数据。

元数据由 `ToolMessage.artifact` 携带，与提供给模型的 `content` 一同返回，调用方可据此处理 Shell 命令失败。如果命令没有运行，例如校验失败或后端不支持执行，`artifact` 为 `None`，且 `ToolMessage.status` 为 `"error"`。

命令只要运行过，`status` 就是 `"success"`，即使退出码非零也是如此。模型应读取输出并判断如何继续。请用 `exit_code` 判断命令是否失败。

## 签名 {#signature}

```python
ExecuteArtifact()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    exit_code: NotRequired[int],
    truncated: NotRequired[bool],
    output_file: NotRequired[str],
)
```

## 字段与属性 {#properties}

- <span id="member-exit_code-0"></span>[`exit_code`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteArtifact/exit_code)：退出码。零表示成功，非零表示失败。无法获取退出码时省略。

  ```python
  exit_code: NotRequired[int]
  ```

- <span id="member-truncated-1"></span>[`truncated`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteArtifact/truncated)：后端是否因自身的限制丢弃了部分输出。仅把输出另存到文件不算截断。

  ```python
  truncated: NotRequired[bool]
  ```

- <span id="member-output_file-2"></span>[`output_file`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteArtifact/output_file)：后端保存捕获输出的文件路径；发生截断时，文件中的输出可能不完整。

  ```python
  output_file: NotRequired[str]
  ```
