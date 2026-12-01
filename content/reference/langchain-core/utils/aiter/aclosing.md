---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/utils/aiter/aclosing"
title: "aclosing"
qualifiedName: "langchain_core.utils.aiter.aclosing"
descriptionZh: "创建异步上下文管理器，在退出时尝试调用资源的 aclose 方法。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/aiter.py#L280"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

创建异步上下文管理器，在退出时尝试调用资源的 aclose 方法。

进入 `async with` 时返回原资源；退出时，如果资源存在 `aclose()`，则等待它执行。上下文管理器不吞掉块内的异常。

## 签名 {#signature}

~~~python
aclosing(thing: AsyncGenerator[Any, Any] | AsyncIterator[Any]) -> None
~~~

## 参数 {#parameters}

- <span id="thing"></span>`thing`（`AsyncGenerator[Any, Any] | AsyncIterator[Any]`）：要包装的异步生成器或异步迭代器。

## 继承关系 {#extends}

`AbstractAsyncContextManager[Any]`

## 构造方法 {#constructors}

<span id="member-__init__-0"></span>

~~~python
__init__(self, thing: AsyncGenerator[Any, Any] | AsyncIterator[Any]) -> None
~~~

## 属性 {#properties}

- <span id="member-thing-0"></span>[`thing`](https://reference.langchain.com/python/langchain-core/utils/aiter/aclosing/thing)：上下文管理器包装的异步生成器或异步迭代器。

## 示例 {#examples}

### 用异步上下文保证资源关闭 {#example-1}

~~~python
async with aclosing(<module>.fetch(<arguments>)) as agen:
    <block>
~~~

### 等效的清理流程 {#example-2}

~~~python
agen = <module>.fetch(<arguments>)
try:
    <block>
finally:
    await agen.aclose()

~~~

原文的尖括号内容是占位符。第二段示意假设资源提供 `aclose()`；实际实现还会先检查这个方法是否存在。
