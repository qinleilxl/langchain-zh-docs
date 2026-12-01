---
kind: "constant"
source: "https://reference.langchain.com/python/langchain-core/utils/utils/LC_ID_PREFIX"
title: "LC_ID_PREFIX"
qualifiedName: "langchain_core.utils.utils.LC_ID_PREFIX"
descriptionZh: "追踪和回调系统使用的运行标识符前缀。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/utils.py#L498"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

追踪和回调系统使用的运行标识符前缀。

包括 LLM 调用、链执行和工具调用在内的每次运行都有自己的 UUID。追踪使用运行标识符来关联父子操作。

## 签名 {#signature}

~~~python
LC_ID_PREFIX = "lc_run-"
~~~
