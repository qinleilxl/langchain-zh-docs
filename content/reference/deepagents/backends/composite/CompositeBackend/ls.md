---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/ls
title: ls
kind: method
descriptionZh: 列出目录的直接内容，不递归。
qualifiedName: deepagents.backends.composite.CompositeBackend.ls
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L300
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

列出目录的直接内容，不递归。

路径命中某条路由时，只列出相应后端的目录。路径为 `"/"` 时，合并默认后端的根目录内容和代表各路由的虚拟目录；其他路径只查询默认后端。

## 签名 {#signature}

```python
def ls(self, path: str) -> LsResult: ...
```

## 参数 {#parameters}

- <span id="path"></span>`path`：以 `/` 开头的绝对目录路径。

## 返回值 {#returns}

返回 `LsResult`，其中包含目录条目或错误。

## 示例 {#examples}

```python
result = composite.ls("/")
result = composite.ls("/memories/")
```
