---
title: "suppress_langchain_beta_warning"
kind: "function"
descriptionZh: "在上下文范围内屏蔽 LangChainBetaWarning。"
qualifiedName: "langchain_core._api.beta_decorator.suppress_langchain_beta_warning"
source: "https://reference.langchain.com/python/langchain-core/_api/beta_decorator/suppress_langchain_beta_warning"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/beta_decorator.py#L218"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在上下文范围内屏蔽 `LangChainBetaWarning`。

退出上下文后恢复此前的警告过滤规则。上游文档字符串误写成 `LangChainDeprecationWarning`，此处以固定版实现为准。

## 签名 {#signature}

~~~python
@contextlib.contextmanager
def suppress_langchain_beta_warning() -> Generator[None, None, None]
~~~

## 返回值 {#returns}

`Generator[None, None, None]`：上下文管理器，可用于 `with` 语句。
