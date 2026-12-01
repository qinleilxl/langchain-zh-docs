---
kind: "alias"
source: "https://reference.langchain.com/python/langchain-core/tracers/core/SCHEMA_FORMAT_TYPE"
title: "SCHEMA_FORMAT_TYPE"
qualifiedName: "langchain_core.tracers.core.SCHEMA_FORMAT_TYPE"
descriptionZh: "声明两种内部追踪数据格式的类型别名。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/core.py#L38"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

声明两种内部追踪数据格式的类型别名。

可取 `"original"` 或 `"streaming_events"`。追踪器构造方法还接受 `"original+chat"`，该值未列入此别名。

## 签名 {#signature}

~~~python
SCHEMA_FORMAT_TYPE = Literal["original", "streaming_events"]
~~~
