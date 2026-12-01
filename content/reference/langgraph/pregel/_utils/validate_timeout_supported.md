---
source: https://reference.langchain.com/python/langgraph/pregel/_utils/validate_timeout_supported
title: validate_timeout_supported
kind: function
descriptionZh: 检查 Runnable 是否符合节点超时功能要求的异步执行条件。
qualifiedName: langgraph.pregel._utils.validate_timeout_supported
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_utils.py#L133
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

检查 Runnable 是否符合节点超时功能要求的异步执行条件。

## 签名 {#signature}

```python
def validate_timeout_supported(runnable: Runnable, *, name: str) -> None: ...
```

## 参数 {#parameters}

- `runnable`：要验证的节点执行逻辑。
- `name`：用于报告错误的节点名称。

## 异常 {#raises}

检测到不支持异步超时的执行逻辑时，引发用于报告同步节点超时配置错误的异常。

## 说明 {#notes}

在支持的顺序或并行组合中递归检查每个子步骤。自定义 Runnable 覆盖 `ainvoke()` 即被视为提供异步实现；检查不会判断其内部是否又调用了阻塞代码。
