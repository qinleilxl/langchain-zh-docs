---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_input_schema
title: get_input_schema
kind: method
descriptionZh: 获取描述图输入结构的 Pydantic 模型。
qualifiedName: langgraph.pregel.main.Pregel.get_input_schema
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L1092
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

获取描述图输入结构的 Pydantic 模型。单个通道时使用 Runnable 的模式处理逻辑；多个通道时分别按基本通道的 `UpdateType` 建立模型字段。

## 签名 {#signature}

```python
def get_input_schema(self, config: RunnableConfig | None = None) -> type[BaseModel]: ...
```

## 参数 {#parameters}

- <span id="config"></span>`config`：与当前图默认配置合并的可选运行配置。

## 返回值 {#returns}

描述该结构的 Pydantic 模型类。
