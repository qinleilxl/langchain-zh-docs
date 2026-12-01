---
source: https://reference.langchain.com/python/deepagents/backends/protocol/FileInfo
title: FileInfo
kind: class
descriptionZh: 文件列表中的结构化条目信息。
qualifiedName: deepagents.backends.protocol.FileInfo
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L129
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

文件列表中的结构化条目信息。

这是各后端共有的最小约定：只有 `path` 必填，其他字段仅在后端能够提供时出现。

## 签名 {#signature}

```python
FileInfo()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    path: str,
    is_dir: NotRequired[bool],
    size: NotRequired[int],
    modified_at: NotRequired[str],
)
```

## 字段与属性 {#properties}

- <span id="member-path-0"></span>[`path`](https://reference.langchain.com/python/deepagents/backends/protocol/FileInfo/path)：文件的绝对或相对路径。

  ```python
  path: str
  ```

- <span id="member-is_dir-1"></span>[`is_dir`](https://reference.langchain.com/python/deepagents/backends/protocol/FileInfo/is_dir)：该条目是否为目录。

  ```python
  is_dir: NotRequired[bool]
  ```

- <span id="member-size-2"></span>[`size`](https://reference.langchain.com/python/deepagents/backends/protocol/FileInfo/size)：文件的近似大小，单位为字节。

  ```python
  size: NotRequired[int]
  ```

- <span id="member-modified_at-3"></span>[`modified_at`](https://reference.langchain.com/python/deepagents/backends/protocol/FileInfo/modified_at)：文件最后修改时间。已知时以 ISO 8601 格式表示。

  ```python
  modified_at: NotRequired[str]
  ```
