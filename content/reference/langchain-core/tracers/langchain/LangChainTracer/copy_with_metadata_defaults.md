---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/copy_with_metadata_defaults"
title: "copy_with_metadata_defaults"
qualifiedName: "langchain_core.tracers.langchain.LangChainTracer.copy_with_metadata_defaults"
descriptionZh: "返回一个合并了追踪默认值的新追踪器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py#L191"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

返回一个合并了追踪默认值的新追踪器。

默认保留已有的同名元数据；列入 `OVERRIDABLE_LANGSMITH_INHERITABLE_METADATA_KEYS` 的键允许传入值覆盖已有值。提供非空标签列表时，与现有标签合并、去重并排序。新实例复用客户端、目标信息和运行及排序映射。

## 签名 {#signature}

~~~python
def copy_with_metadata_defaults(
    self,
    *,
    metadata: Mapping[str, str] | None = None,
    tags: list[str] | None = None,
) -> LangChainTracer:
~~~

## 参数 {#parameters}

- `metadata: Mapping[str, str] | None`：要合入追踪器默认值的元数据。
- `tags: list[str] | None`：要与已有标签合并的标签列表。

## 返回值 {#returns}

`LangChainTracer`：带合并后默认值的新追踪器。
