---
title: "warn_beta"
kind: "function"
descriptionZh: "发出标准格式的 beta 警告。"
qualifiedName: "langchain_core._api.beta_decorator.warn_beta"
source: "https://reference.langchain.com/python/langchain-core/_api/beta_decorator/warn_beta"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/beta_decorator.py#L226"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

发出标准格式的 beta 警告。

默认提示该 API 仍在开发中，接口可能发生变化。警告类型为 `LangChainBetaWarning`。

**版本说明：** 上游文档把 `message` 描述为支持 `%(name)s`、`%(obj_type)s` 等占位符；在 1.8.0 的实现中，非空的自定义消息直接用作警告文本，不会替换占位符。

## 签名 {#signature}

~~~python
def warn_beta(
    *,
    message: str = "",
    name: str = "",
    obj_type: str = "",
    addendum: str = "",
) -> None
~~~

## 参数 {#parameters}

- <span id="message"></span>`message: str`（默认 `''`）：自定义警告消息，传入非空字符串时直接采用该文本。
- <span id="name"></span>`name: str`（默认 `''`）：被标记为 beta 的对象名称。
- <span id="obj_type"></span>`obj_type: str`（默认 `''`）：被标记为 beta 的对象类型。
- <span id="addendum"></span>`addendum: str`（默认 `''`）：追加到默认警告消息末尾的补充说明。
