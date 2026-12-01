---
title: "deprecation"
kind: "module"
descriptionZh: "将 LangChain API 标记为已弃用的一组辅助函数。"
qualifiedName: "langchain_core._api.deprecation"
source: "https://reference.langchain.com/python/langchain-core/_api/deprecation"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/deprecation.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将 LangChain API 标记为已弃用的一组辅助函数。

此模块改编自 Matplotlib 的 [`_api/deprecation.py`](https://github.com/matplotlib/matplotlib/blob/main/lib/matplotlib/_api/deprecation.py) 模块。

**注意：** 此模块仅供 LangChain 内部使用。请勿在自己的代码中使用，API 可能在没有预先通知的情况下变更。

## 属性 {#properties}

- <span id="member-T-0"></span>[`T`](https://reference.langchain.com/python/langchain-core/_api/deprecation/T)：弃用装饰器使用的类型变量。

## 函数 {#functions}

- <span id="member-is_caller_internal-0"></span>[`is_caller_internal`](https://reference.langchain.com/python/langchain-core/_api/internal/is_caller_internal)：根据调用栈深度判断调用方是否来自 LangChain 内部。
- <span id="member-deprecated-1"></span>[`deprecated`](https://reference.langchain.com/python/langchain-core/_api/deprecation/deprecated)：将函数、类或属性标记为已弃用的装饰器工厂。
- <span id="member-suppress_langchain_deprecation_warning-2"></span>[`suppress_langchain_deprecation_warning`](https://reference.langchain.com/python/langchain-core/_api/deprecation/suppress_langchain_deprecation_warning)：在上下文范围内屏蔽 LangChain 的弃用警告。
- <span id="member-warn_deprecated-3"></span>[`warn_deprecated`](https://reference.langchain.com/python/langchain-core/_api/deprecation/warn_deprecated)：发出标准格式的弃用警告。
- <span id="member-surface_langchain_deprecation_warnings-4"></span>[`surface_langchain_deprecation_warnings`](https://reference.langchain.com/python/langchain-core/_api/deprecation/surface_langchain_deprecation_warnings)：重新显示 LangChain 的弃用警告。
- <span id="member-rename_parameter-5"></span>[`rename_parameter`](https://reference.langchain.com/python/langchain-core/_api/deprecation/rename_parameter)：以装饰器声明函数参数从 `old` 改名为 `new`。

## 类 {#classes}

- <span id="member-LangChainDeprecationWarning-0"></span>[`LangChainDeprecationWarning`](https://reference.langchain.com/python/langchain-core/_api/deprecation/LangChainDeprecationWarning)：用于提醒 LangChain 用户某个 API 已弃用的警告类。
- <span id="member-LangChainPendingDeprecationWarning-1"></span>[`LangChainPendingDeprecationWarning`](https://reference.langchain.com/python/langchain-core/_api/deprecation/LangChainPendingDeprecationWarning)：用于提醒 LangChain 用户某个 API 将在未来弃用的警告类。
