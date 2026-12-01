---
kind: "constant"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/PYDANTIC_VERSION"
title: "PYDANTIC_VERSION"
qualifiedName: "langchain_core.utils.pydantic.PYDANTIC_VERSION"
descriptionZh: "解析后的 Pydantic 版本对象，来源是 pydantic.__version__。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L52"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

解析后的 Pydantic 版本对象，来源是 `pydantic.__version__`。

值由 `packaging.version.parse` 生成，可读取 `.major` 或 `.minor` 等属性。

## 签名 {#signature}

~~~python
PYDANTIC_VERSION = version.parse(pydantic.__version__)
~~~
