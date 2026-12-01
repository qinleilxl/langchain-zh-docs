---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/utils/aiter/aclosing/thing"
title: "thing"
qualifiedName: "langchain_core.utils.aiter.aclosing.thing"
descriptionZh: "上下文管理器包装的异步生成器或异步迭代器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/aiter.py#L308"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

上下文管理器包装的异步生成器或异步迭代器。

该属性保存构造时传入的对象；进入上下文时返回该对象。

## 签名 {#signature}

~~~python
thing: AsyncGenerator[Any, Any] | AsyncIterator[Any]
~~~
