---
title: "beta_decorator"
kind: "module"
descriptionZh: "为 LangChain API 添加 beta 标记的一组辅助函数。"
qualifiedName: "langchain_core._api.beta_decorator"
source: "https://reference.langchain.com/python/langchain-core/_api/beta_decorator"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/beta_decorator.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为 LangChain API 添加 beta 标记的一组辅助函数。

此模块借鉴了 Matplotlib 的 [`_api/deprecation.py`](https://github.com/matplotlib/matplotlib/blob/main/lib/matplotlib/_api/deprecation.py) 模块。

**注意：** 此模块仅供 LangChain 内部使用。请勿在自己的代码中使用，API 可能在没有预先通知的情况下变更。

## 属性 {#properties}

- <span id="member-T-0"></span>[`T`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator/T)：beta 装饰器使用的类型变量。

## 函数 {#functions}

- <span id="member-is_caller_internal-0"></span>[`is_caller_internal`](https://reference.langchain.com/python/langchain-core/_api/internal/is_caller_internal)：根据调用栈深度判断调用方是否来自 LangChain 内部。
- <span id="member-beta-1"></span>[`beta`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator/beta)：将函数、类或属性标记为 beta 的装饰器工厂。
- <span id="member-suppress_langchain_beta_warning-2"></span>[`suppress_langchain_beta_warning`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator/suppress_langchain_beta_warning)：在上下文范围内屏蔽 `LangChainBetaWarning`。
- <span id="member-warn_beta-3"></span>[`warn_beta`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator/warn_beta)：发出标准格式的 beta 警告。
- <span id="member-surface_langchain_beta_warnings-4"></span>[`surface_langchain_beta_warnings`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator/surface_langchain_beta_warnings)：重新显示 LangChain 的 beta 警告。

## 类 {#classes}

- <span id="member-LangChainBetaWarning-0"></span>[`LangChainBetaWarning`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator/LangChainBetaWarning)：用于提醒 LangChain 用户某个 API 仍处于 beta 阶段的警告类。
