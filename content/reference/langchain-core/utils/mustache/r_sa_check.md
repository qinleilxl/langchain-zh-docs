---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/mustache/r_sa_check"
title: "r_sa_check"
qualifiedName: "langchain_core.utils.mustache.r_sa_check"
descriptionZh: "根据标签类型及其右侧文本判断标签能否独占一行。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/mustache.py#L92"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据标签类型及其右侧文本判断标签能否独占一行。

只有左侧检查通过、标签类型允许独占一行，且标签之后到下一换行的部分为空或全是空白，才返回真。

## 签名 {#signature}

~~~python
r_sa_check(
    template: str,
    tag_type: str,
    is_standalone: bool,  # noqa: FBT001
) -> bool
~~~

## 参数 {#parameters}

- <span id="template"></span>`template`（`str`）：标签右侧的剩余模板。
- <span id="tag_type"></span>`tag_type`（`str`）：标签类型，例如 `section`。变量标签和不转义的变量标签不能按独占一行处理。
- <span id="is_standalone"></span>`is_standalone`（`bool`）：左侧检查是否通过。

## 返回值 {#returns}

`bool`：该标签能否独占一行。
