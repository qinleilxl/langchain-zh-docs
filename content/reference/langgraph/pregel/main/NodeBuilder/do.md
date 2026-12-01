---
source: https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder/do
title: do
kind: method
descriptionZh: 指定节点运行的逻辑。
qualifiedName: langgraph.pregel.main.NodeBuilder.do
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L310
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

指定节点运行的逻辑。多次调用时会按加入顺序把这些操作串成一个 Runnable 序列。

## 签名 {#signature}

```python
def do(
    self,
    node: RunnableLike,
) -> Self: ...
```

## 参数 {#parameters}

- <span id="node"></span>`node`：可转换为 Runnable 的函数、Runnable 或其他受支持的对象。

## 返回值 {#returns}

当前构建器，可继续链式调用。
