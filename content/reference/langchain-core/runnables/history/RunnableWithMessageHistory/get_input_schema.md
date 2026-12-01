---
source: https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory/get_input_schema
title: get_input_schema
kind: method
descriptionZh: 根据消息键配置，为被包装组件生成对应的输入模式。
qualifiedName: langchain_core.runnables.history.RunnableWithMessageHistory.get_input_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/history.py#L393
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据消息键配置，为被包装组件生成对应的输入模式。

## 签名 {#signature}

```python
def get_input_schema(self, config: RunnableConfig | None=None) -> type[BaseModel]:
    ...
```
