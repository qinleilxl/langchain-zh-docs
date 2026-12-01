---
source: https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/ainvoke
title: ainvoke
kind: method
descriptionZh: 异步调用节点绑定的 Runnable。
qualifiedName: langgraph.pregel._read.PregelNode.ainvoke
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L265
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步调用节点绑定的 Runnable。

## 签名 {#signature}

```python
async def ainvoke(
    self,
    input: Any,
    config: RunnableConfig | None = None,
    **kwargs: Any | None,
) -> Any: ...
```

## 参数 {#parameters}

- `input`：直接传给绑定 Runnable 的输入。
- `config`：与节点的标签和元数据合并的调用配置。
- `**kwargs`：转发给绑定 Runnable 对应方法的关键字参数。

## 返回值 {#returns}

等待后得到绑定的 Runnable 返回的结果。

## 说明 {#notes}

此方法只委托给 `bound`，不执行节点的通道读取、输入转换或写入器。
