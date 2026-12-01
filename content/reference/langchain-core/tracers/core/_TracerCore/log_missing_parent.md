---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/core/_TracerCore/log_missing_parent"
title: "log_missing_parent"
qualifiedName: "langchain_core.tracers.core._TracerCore.log_missing_parent"
descriptionZh: "是否在找不到已指定的父运行时记录诊断日志。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/core.py#L72"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

是否在找不到已指定的父运行时记录诊断日志。

默认是 `True`。固定实现以 DEBUG 级别记录，并将无法匹配父运行的记录当作根运行处理。

## 签名 {#signature}

~~~python
log_missing_parent: bool = True
~~~
