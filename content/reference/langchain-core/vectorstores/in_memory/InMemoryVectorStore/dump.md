---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/dump"
title: "dump"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.dump"
descriptionZh: "将向量存储写入文件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L537"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将向量存储写入文件。

## 签名 {#signature}

```python
def dump(
    self,
    path: str,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="path"></span>`path` | `str` | 是 | 保存向量存储的文件路径。 |
