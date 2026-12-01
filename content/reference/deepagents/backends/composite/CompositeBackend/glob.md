---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/glob
title: glob
kind: method
descriptionZh: 按路径前缀路由，查找符合 glob 模式的文件。
qualifiedName: deepagents.backends.composite.CompositeBackend.glob
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L613
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

按路径前缀路由，查找符合 glob 模式的文件。

搜索路径命中某条路由时，只搜索对应后端；为 `"/"` 或 `None` 时搜索所有后端；其他路径只搜索默认后端。

合并多条路由时，针对某条路由的模式会转换成相对于该路由内部根目录的形式。只含文件名的裸模式保持原样，在各路由中递归匹配。以根目录为锚点但不指向任何路由的模式会跳过这些路由，因为其中的路径都比锚点允许的层级更深。

## 签名 {#signature}

```python
def glob(self, pattern: str, path: str | None = None) -> GlobResult: ...
```

## 参数 {#parameters}

- <span id="pattern"></span>`pattern`：用来匹配文件路径的 glob 模式。
- <span id="path"></span>`path`：搜索的起始目录。

## 返回值 {#returns}

返回包含匹配文件的 `GlobResult`；结果也可包含截断信息或错误。
