---
source: https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemPermission
title: FilesystemPermission
kind: class
descriptionZh: 定义一条对文件系统操作生效的访问规则。
status: translated
qualifiedName: deepagents.middleware.filesystem.FilesystemPermission
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/filesystem.py#L375
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

一条文件系统操作访问规则。

对 `FilesystemBackend`（直接使用或作为 `CompositeBackend` 路由后端），规则同时匹配请求的路径和解析符号链接后的目标路径。任一路径被拒绝，工具调用都会被阻止。

## 签名 {#signature}

```python
FilesystemPermission(
    self,
    operations: list[FilesystemOperation],
    paths: list[str],
    mode: Literal['allow', 'deny', 'interrupt'] = 'allow',
)
```

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    operations: list[FilesystemOperation],
    paths: list[str],
    mode: Literal['allow', 'deny', 'interrupt'] = 'allow',
) -> None
```

| 名称 | 类型 |
|------|------|
| `operations` | `list[FilesystemOperation]` |
| `paths` | `list[str]` |
| `mode` | `Literal['allow', 'deny', 'interrupt']` |

## 属性 {#properties}

- <span id="member-operations-0"></span>[`operations: list[FilesystemOperation]`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemPermission/operations)
- <span id="member-paths-1"></span>[`paths: list[str]`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemPermission/paths)
- <span id="member-mode-2"></span>[`mode: Literal['allow', 'deny', 'interrupt']`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemPermission/mode)

## 相关指南 {#related-docs}

- [为托管的 Deep Agent 添加记忆](https://docs.langchain.com/langsmith/managed-deep-agents-memory)
- [后端](https://docs.langchain.com/oss/python/deepagents/backends)
- [人工审批](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop)
