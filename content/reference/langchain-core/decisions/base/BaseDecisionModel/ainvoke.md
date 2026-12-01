---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/decisions/base/BaseDecisionModel/ainvoke"
title: "ainvoke"
qualifiedName: "langchain_core.decisions.base.BaseDecisionModel.ainvoke"
descriptionZh: "异步处理一次分类请求。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/base.py#L122"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步处理一次分类请求。

通过 Runnable 的配置管理回调和追踪，并在存在活动追踪且提供方报告用量时记录 token 用量。

## 签名 {#signature}

~~~python
async def ainvoke(
    self,
    input: ClassifierRequest,
    config: RunnableConfig | None = None,
    **_: Any,
) -> ClassifierResponse:
~~~

## 参数 {#parameters}

- <span id="input"></span>`input`：要评估的状态和问题。
- <span id="config"></span>`config`：可选的 Runnable 配置，可设置回调、标签、元数据和追踪选项。默认值为 `None`。
- <span id="_"></span>`**_`：为了与 `Runnable` 的接口兼容而接收，实际不使用。

## 返回值 {#returns}

返回 [`ClassifierResponse`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse)，其中包含以答案 ID 为键的带类型答案和请求元数据。
