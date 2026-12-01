---
title: "base"
kind: "module"
descriptionZh: "定义在提示词中选用示例的接口。"
qualifiedName: "langchain_core.example_selectors.base"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/base"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/base.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

定义在提示词中选用示例的接口。

使用 [`BaseExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector) 可以统一实现示例的添加和选择，既支持同步调用，也支持异步调用。

## 函数 {#functions}

- <span id="member-run_in_executor-0"></span>[`run_in_executor`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)：在执行器中运行同步函数。

## 类 {#classes}

- <span id="member-BaseExampleSelector-0"></span>[`BaseExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector)：用于选择提示词示例的抽象接口。
