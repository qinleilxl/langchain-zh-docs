---
title: "aadd_example"
kind: "method"
descriptionZh: "以异步方式将一个新示例加入存储。"
qualifiedName: "langchain_core.example_selectors.base.BaseExampleSelector.aadd_example"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector/aadd_example"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/base.py#L24"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以异步方式将一个新示例加入存储。

默认在执行器中调用子类的同步 `add_example()`。

## 签名 {#signature}

~~~python
async def aadd_example(self, example: dict[str, str]) -> Any
~~~

## 参数 {#parameters}

- <span id="example"></span>`example: dict[str, str]`：示例字典。键是输入变量名，值是对应的变量值。

## 返回值 {#returns}

`Any`：返回值由具体实现决定。
