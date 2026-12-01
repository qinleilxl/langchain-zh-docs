---
title: "BaseExampleSelector"
kind: "class"
descriptionZh: "用于选择提示词示例的抽象接口。"
qualifiedName: "langchain_core.example_selectors.base.BaseExampleSelector"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/base.py#L9"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于选择提示词示例的抽象接口。

子类需要实现 `add_example()` 和 `select_examples()`。基类的异步方法默认通过执行器运行这两个同步方法，也可以在子类中重写。

## 签名 {#signature}

~~~python
BaseExampleSelector()
~~~

## 基类 {#extends}

`ABC`

## 方法 {#methods}

- <span id="member-add_example-0"></span>[`add_example`](https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector/add_example)：将一个新示例加入存储。
- <span id="member-aadd_example-1"></span>[`aadd_example`](https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector/aadd_example)：以异步方式将一个新示例加入存储。
- <span id="member-select_examples-2"></span>[`select_examples`](https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector/select_examples)：根据输入选择要使用的示例。
- <span id="member-aselect_examples-3"></span>[`aselect_examples`](https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector/aselect_examples)：以异步方式根据输入选择要使用的示例。
