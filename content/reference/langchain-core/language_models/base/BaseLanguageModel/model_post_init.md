---
source: https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/model_post_init
title: model_post_init
kind: method
descriptionZh: 在 `__init__` 之后自动调用的 Pydantic V2 生命周期钩子。
qualifiedName: langchain_core.language_models.base.BaseLanguageModel.model_post_init
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/base.py#L222
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在 `__init__` 之后自动调用的 Pydantic V2 生命周期钩子。

把已安装的 `langchain-core` 版本，以及已安装时的 `langchain` 版本写入 `metadata["lc_versions"]`，让每条 LLM 跟踪记录都携带生成它的包版本。

合作伙伴软件包**不应**重写此方法。应改为定义一个 `@model_validator(mode="after")`，并调用 `_add_version` 把自己的版本添加到同一个字典。

**校验器命名**

每个子类的校验器**必须**使用唯一名称。Pydantic 会让子类的同名 `model_validator` 方法取代父类实现，而不会依次执行二者。例如，`BaseChatOpenAI` 的子类应使用 `_set_<partner>_version`，而不应使用 `_set_version`，否则父类的版本条目会被悄悄忽略。

## 签名 {#signature}

```python
def model_post_init(self, _context: Any, /) -> None: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="_context"></span>`_context` | `Any` | 是 | Pydantic 校验上下文，通常为 `None`。 |
