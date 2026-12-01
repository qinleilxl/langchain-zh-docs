---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/get_pydantic_major_version"
title: "get_pydantic_major_version"
qualifiedName: "langchain_core.utils.pydantic.get_pydantic_major_version"
descriptionZh: "获取 Pydantic 的主版本号；此函数已弃用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L55"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

获取 Pydantic 的主版本号；此函数已弃用。

**已弃用：** 请改用 [`PYDANTIC_VERSION`](https://reference.langchain.com/python/langchain-core/utils/pydantic/PYDANTIC_VERSION) 的 `.major` 属性。

## 签名 {#signature}

~~~python
get_pydantic_major_version() -> int
~~~

## 返回值 {#returns}

`int`：已安装的 Pydantic 的主版本号。
