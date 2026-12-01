---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/get_run_url"
title: "get_run_url"
qualifiedName: "langchain_core.tracers.langchain.LangChainTracer.get_run_url"
descriptionZh: "获取最近一次根运行在 LangSmith 中的 URL。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py#L319"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

获取最近一次根运行在 LangSmith 中的 URL。

初次写入项目时，运行可能尚未可读；实现会在出现 LangSmith 错误时重试查询。

## 签名 {#signature}

~~~python
def get_run_url(self) -> str:
~~~

## 返回值 {#returns}

`str`：根运行在 LangSmith 中的 URL。

## 异常 {#raises}

`ValueError`：找不到已追踪的运行，或无法找到运行 URL。固定版本中，LangSmith 查询在用尽重试后也可能传播重试异常。
