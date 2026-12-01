---
source: https://reference.langchain.com/python/deepagents/middleware/filesystem/ExecuteSchema
title: ExecuteSchema
kind: class
descriptionZh: execute 工具的输入结构。
qualifiedName: deepagents.middleware.filesystem.ExecuteSchema
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/filesystem.py#L1558
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`execute` 工具的输入结构。

## 签名 {#signature}

```python
ExecuteSchema()
```

## 继承 {#extends}

`BaseModel`

## 字段与属性 {#properties}

- <span id="member-command-0"></span>[`command`](https://reference.langchain.com/python/deepagents/middleware/filesystem/ExecuteSchema/command)（`str`）：要在沙箱环境中运行的 Shell 命令。
- <span id="member-timeout-1"></span>[`timeout`](https://reference.langchain.com/python/deepagents/middleware/filesystem/ExecuteSchema/timeout)（`int | None = None`）：可选的命令超时时间，单位为秒。指定后覆盖默认超时。
