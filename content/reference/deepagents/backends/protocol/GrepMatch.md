---
source: https://reference.langchain.com/python/deepagents/backends/protocol/GrepMatch
title: GrepMatch
kind: class
descriptionZh: 一次 grep 搜索中的单条匹配结果。
qualifiedName: deepagents.backends.protocol.GrepMatch
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L159
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

一次 `grep` 搜索中的单条匹配结果。

## 签名 {#signature}

```python
GrepMatch()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    path: str,
    line: int,
    text: str,
    context_before: NotRequired[list[ContextLine]],
    context_after: NotRequired[list[ContextLine]],
)
```

## 字段与属性 {#properties}

- <span id="member-path-0"></span>[`path`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepMatch/path)：包含匹配项的文件路径。

  ```python
  path: str
  ```

- <span id="member-line-1"></span>[`line`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepMatch/line)：匹配行的行号，从 1 开始。

  ```python
  line: int
  ```

- <span id="member-text-2"></span>[`text`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepMatch/text)：匹配行的文本。

  ```python
  text: str
  ```

- <span id="member-context_before-3"></span>[`context_before`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepMatch/context_before)：匹配行之前的上下文。只有通过后端专用参数（如 [`FilesystemBackend.grep`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/grep) 的 `context_lines`）请求大于零的上下文行数时，才会和 `context_after` 一起出现。两个键要么在所有匹配项中成对出现，要么都不出现。若为列表但没有元素，说明该侧没有可用的上下文，例如命中位于文件边界、相邻行本身也命中（命中行不会重复算作上下文），或后端无法重新读取文件。重新读取失败时，`GrepResult.error` 会报告错误。

  ```python
  context_before: NotRequired[list[ContextLine]]
  ```

- <span id="member-context_after-4"></span>[`context_after`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepMatch/context_after)：匹配行之后的上下文。何时提供此字段，与 `context_before` 相同。

  ```python
  context_after: NotRequired[list[ContextLine]]
  ```
