---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForChainGroup/copy"
title: "copy"
qualifiedName: "langchain_core.callbacks.manager.CallbackManagerForChainGroup.copy"
descriptionZh: "返回此链组回调管理器的副本。处理器、标签和元数据容器会复制，父级运行管理器保持不变。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L1746"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

返回此链组回调管理器的副本。处理器、标签和元数据容器会复制，父级运行管理器保持不变。

## 签名 {#signature}

```python
def copy(
    self,
) -> CallbackManagerForChainGroup:
    ...
```
