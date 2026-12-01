---
source: https://reference.langchain.com/python/deepagents/backends/utils/InvalidGlobPatternError
title: InvalidGlobPatternError
kind: exception
descriptionZh: 共享 glob 匹配器拒绝编译给定的模式时抛出的异常。
qualifiedName: deepagents.backends.utils.InvalidGlobPatternError
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L166
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

共享 glob 匹配器拒绝编译给定的模式时抛出的异常。

此类型继承 `ValueError`，现有的 `except ValueError` 仍能捕获。只捕获此异常可以准确识别模式错误，避免把路径规范化触发的其他 `ValueError` 误报成模式问题。

## 签名 {#signature}

```python
class InvalidGlobPatternError(ValueError): ...
```
