---
title: "warn_deprecated"
kind: "function"
descriptionZh: "发出标准格式的弃用警告。"
qualifiedName: "langchain_core._api.deprecation.warn_deprecated"
source: "https://reference.langchain.com/python/langchain-core/_api/deprecation/warn_deprecated"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/deprecation.py#L479"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

发出标准格式的弃用警告。

未提供自定义消息时，会按参数组装弃用版本、移除计划、替代 API 和补充说明。

**版本说明：** 上游文档称自定义消息会替换 `%(since)s`、`%(name)s`、`%(alternative)s`、`%(obj_type)s`、`%(addendum)s` 和 `%(removal)s`。1.8.0 实际会直接使用非空的自定义消息，不会做占位符替换。

## 签名 {#signature}

~~~python
def warn_deprecated(
    since: str,
    *,
    message: str = "",
    name: str = "",
    alternative: str = "",
    alternative_import: str = "",
    pending: bool = False,
    obj_type: str = "",
    addendum: str = "",
    removal: str = "",
    package: str = "",
) -> None
~~~

## 参数 {#parameters}

- <span id="since"></span>`since: str`：该 API 开始弃用的版本。
- <span id="message"></span>`message: str`（默认 `''`）：自定义弃用警告。传入非空字符串时直接采用该文本；否则按其他参数生成默认消息。
- <span id="name"></span>`name: str`（默认 `''`）：已弃用对象的名称。
- <span id="alternative"></span>`alternative: str`（默认 `''`）：可替代已弃用 API 的其他 API 名称。填写后，默认警告会提示使用该替代项。
- <span id="alternative_import"></span>`alternative_import: str`（默认 `''`）：替代 API 的完整导入路径。与 `alternative` 二选一。
- <span id="pending"></span>`pending: bool`（默认 `False`）：为 `True` 时，发出 `LangChainPendingDeprecationWarning`（属于 `PendingDeprecationWarning`），而不是 `LangChainDeprecationWarning`。不能与非空的 `removal` 同用。
- <span id="obj_type"></span>`obj_type: str`（默认 `''`）：已弃用对象的类型。
- <span id="addendum"></span>`addendum: str`（默认 `''`）：追加到默认警告消息末尾的补充说明。
- <span id="removal"></span>`removal: str`（默认 `''`）：预计移除该 API 的版本。保持空字符串时，默认警告不显示移除版本。不能与 `pending=True` 同用。
- <span id="package"></span>`package: str`（默认 `''`）：已弃用对象所属的包。
