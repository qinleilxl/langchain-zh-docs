---
title: "InitValidator"
kind: "alias"
descriptionZh: "反序列化时校验构造关键字参数的回调类型。"
qualifiedName: "langchain_core.load.load.InitValidator"
source: "https://reference.langchain.com/python/langchain-core/load/load/InitValidator"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L279"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

反序列化时校验构造关键字参数的回调类型。

回调接收 `class_path`（标识待实例化类的字符串元组，例如 `('langchain', 'schema', 'messages', 'AIMessage')`）和 `kwargs`（将传给构造函数的字典）。如不允许反序列化该对象，应抛出异常；通过校验时返回 `None`。

## 签名 {#signature}

~~~python
InitValidator = Callable[[tuple[str, ...], dict[str, Any]], None]
~~~
