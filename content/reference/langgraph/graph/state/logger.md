---
source: https://reference.langchain.com/python/langgraph/graph/state/logger
title: logger
kind: attribute
descriptionZh: 状态图模块使用的 Python 日志记录器。
qualifiedName: langgraph.graph.state.logger
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L96
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

由 `logging.getLogger(__name__)` 获取的模块日志记录器。图已编译后再添加边等不会反映到已编译图中的变更，会通过该记录器发出警告。

## 定义 {#signature}

```python
logger = logging.getLogger(__name__)
```
