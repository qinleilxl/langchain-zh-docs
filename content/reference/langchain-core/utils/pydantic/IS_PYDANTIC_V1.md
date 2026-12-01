---
kind: "constant"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/IS_PYDANTIC_V1"
title: "IS_PYDANTIC_V1"
qualifiedName: "langchain_core.utils.pydantic.IS_PYDANTIC_V1"
descriptionZh: "表示当前版本是否直接使用 Pydantic v1 的兼容标记；在此发行版中恒为 False。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L70"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

表示当前版本是否直接使用 Pydantic v1 的兼容标记；在此发行版中恒为 `False`。

该标记不测试模型类是否来自 `pydantic.v1`。安装 Pydantic v2 后仍可以使用其 v1 兼容模型。

## 签名 {#signature}

~~~python
IS_PYDANTIC_V1 = False
~~~
