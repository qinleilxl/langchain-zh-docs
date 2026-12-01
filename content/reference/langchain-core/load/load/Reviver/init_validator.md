---
title: "init_validator"
kind: "attribute"
descriptionZh: "在实例化之前运行的可选校验回调。"
qualifiedName: "langchain_core.load.load.Reviver.init_validator"
source: "https://reference.langchain.com/python/langchain-core/load/load/Reviver/init_validator"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L458"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在实例化之前运行的可选校验回调。

默认使用 `default_init_validator` 阻止 Jinja2 模板。校验函数接收序列化记录中的类路径和构造关键字参数；拒绝时需抛出异常。

## 签名 {#signature}

~~~python
self.init_validator = init_validator
~~~
