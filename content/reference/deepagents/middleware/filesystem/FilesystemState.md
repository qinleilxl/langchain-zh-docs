---
source: https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemState
title: FilesystemState
kind: class
descriptionZh: 文件系统中间件所使用的状态结构。
qualifiedName: deepagents.middleware.filesystem.FilesystemState
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/filesystem.py#L1381
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

文件系统中间件所使用的状态结构。

## 签名 {#signature}

```python
FilesystemState()
```

## 继承 {#extends}

`AgentState`

## 字段与属性 {#properties}

- <span id="member-files-0"></span>[`files`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemState/files)（`Annotated[NotRequired[dict[str, FileData]], DeltaChannel(_file_data_delta_reducer, snapshot_frequency=50)]`）：文件系统中的文件。通过 `DeltaChannel` 保存增量，每约 50 个 Pregel 步生成一份快照，限制读取时需要回溯的步数。
