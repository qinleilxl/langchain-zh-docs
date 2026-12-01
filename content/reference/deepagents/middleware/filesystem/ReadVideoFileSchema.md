---
source: https://reference.langchain.com/python/deepagents/middleware/filesystem/ReadVideoFileSchema
title: ReadVideoFileSchema
kind: class
descriptionZh: 可选的视频帧提取功能可用时，read_file 工具使用的输入结构。
qualifiedName: deepagents.middleware.filesystem.ReadVideoFileSchema
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/filesystem.py#L1469
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

可选的视频帧提取功能可用时，`read_file` 工具使用的输入结构。

与 [`ReadFileSchema`](https://reference.langchain.com/python/deepagents/middleware/filesystem/ReadFileSchema) 的区别只在 `offset` 和 `limit` 的说明：读取视频时按秒解释这两个字段。

## 签名 {#signature}

```python
ReadVideoFileSchema()
```

## 继承 {#extends}

[`ReadFileSchema`](https://reference.langchain.com/python/deepagents/middleware/filesystem/ReadFileSchema)

## 字段与属性 {#properties}

- <span id="member-offset-0"></span>[`offset`](https://reference.langchain.com/python/deepagents/middleware/filesystem/ReadVideoFileSchema/offset)（`int = DEFAULT_READ_OFFSET`）：对于文本，从该行开始读取，行号从 0 开始。对于视频，从该时间开始采样，单位为秒。默认值为 0。
- <span id="member-limit-1"></span>[`limit`](https://reference.langchain.com/python/deepagents/middleware/filesystem/ReadVideoFileSchema/limit)（`int = DEFAULT_READ_LIMIT`）：对于文本，表示最多读取的行数；对于视频，表示采样时长，单位为秒。默认值为 100。

## 继承的字段 {#inherited-properties}

- <span id="inherited-ReadFileSchema-file_path-0"></span>[`file_path`](https://reference.langchain.com/python/deepagents/middleware/filesystem/ReadFileSchema/file_path)：要读取的文件的绝对路径。不能使用相对路径。
