---
title: "internal"
kind: "module"
descriptionZh: "供 LangChain 内部使用的调用栈检查工具。"
qualifiedName: "langchain_core._api.internal"
source: "https://reference.langchain.com/python/langchain-core/_api/internal"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/internal.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

供 LangChain 内部使用的调用栈检查工具。

beta 和弃用装饰器可用它来区分内部调用与用户代码发起的调用。

## 函数 {#functions}

- <span id="member-is_caller_internal-0"></span>[`is_caller_internal`](https://reference.langchain.com/python/langchain-core/_api/internal/is_caller_internal)：根据调用栈深度判断调用方是否来自 LangChain 内部。
