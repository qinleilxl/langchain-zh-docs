---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/utils/aiter/Tee/aclose"
title: "aclose"
qualifiedName: "langchain_core.utils.aiter.Tee.aclose"
descriptionZh: "异步关闭当前 Tee 的所有子迭代器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/aiter.py#L271"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步关闭当前 Tee 的所有子迭代器。

逐一等待子迭代器关闭；在 `async with` 退出时也会调用此方法。

## 签名 {#signature}

~~~python
aclose(self) -> None
~~~

## 返回值 {#returns}

`None`。
