---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/grep_exclude_dirs
title: grep_exclude_dirs
kind: property
descriptionZh: grep 搜索时在任意深度跳过的目录名称。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.grep_exclude_dirs
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L1609
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`grep` 搜索时在任意深度跳过的目录名称。默认跳过 `.git`，因为其压缩对象包占据仓库的大部分字节，却不提供有用的字面匹配，遍历时还会读入整个对象库。子类可加入 `node_modules` 等目录，或设为 `()` 以不排除目录。若某个排除目录本身就是搜索起点，仍会搜索它。

## 签名 {#signature}

```python
grep_exclude_dirs: tuple[str, ...] = (".git",)
```
