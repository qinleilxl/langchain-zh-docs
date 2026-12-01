---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/aclear_cache
title: aclear_cache
kind: method
descriptionZh: 异步清除指定节点的结果缓存。
qualifiedName: langgraph.pregel.main.Pregel.aclear_cache
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L4267
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步清除指定节点的结果缓存。

## 签名 {#signature}

```python
async def aclear_cache(self, nodes: Sequence[str] | None = None) -> None: ...
```

## 参数 {#parameters}

- <span id="nodes"></span>`nodes`：要清除缓存的节点名。省略或传入空序列时清除所有节点的缓存；未识别的节点名会被忽略。

## 异常 {#raises}

`ValueError`：图未配置缓存。
