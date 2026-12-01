---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/return_direct
title: return_direct
kind: attribute
descriptionZh: 指定工具结果是否直接返回。
qualifiedName: langchain_core.tools.base.BaseTool.return_direct
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L496
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

是否直接返回工具输出。

设为 `True` 时，`AgentExecutor` 会在调用该工具后停止循环。

## 签名 {#signature}

```python
return_direct: bool = False
```
