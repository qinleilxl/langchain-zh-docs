---
source: https://reference.langchain.com/python/langchain-core/language_models/fake/FakeListLLM/sleep
title: sleep
kind: attribute
descriptionZh: 两次响应之间的休眠时间，单位为秒。
qualifiedName: langchain_core.language_models.fake.FakeListLLM.sleep
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/fake.py#L26
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

两次响应之间的休眠时间，单位为秒。

`FakeListLLM` 会忽略此项，但子类会使用它。

## 签名 {#signature}

```python
sleep: float | None = None
```
