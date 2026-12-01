---
kind: "constant"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/NO_DEFAULT"
title: "NO_DEFAULT"
qualifiedName: "langchain_core.utils.pydantic.NO_DEFAULT"
descriptionZh: "区分「未提供默认值」和「默认值为 None」的内部哨兵对象。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L398"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

区分「未提供默认值」和「默认值为 `None`」的内部哨兵对象。

它只用于判断是否有显式默认值，不会作为正常的模型默认值写入字段。

## 签名 {#signature}

~~~python
NO_DEFAULT = object()
~~~
