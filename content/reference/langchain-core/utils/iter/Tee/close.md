---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/utils/iter/Tee/close"
title: "close"
qualifiedName: "langchain_core.utils.iter.Tee.close"
descriptionZh: "关闭当前 Tee 的所有子迭代器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/iter.py#L196"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

关闭当前 Tee 的所有子迭代器。

逐一关闭子迭代器；在 `with` 退出时也会调用此方法。

## 签名 {#signature}

~~~python
close(self) -> None
~~~

## 返回值 {#returns}

`None`。
