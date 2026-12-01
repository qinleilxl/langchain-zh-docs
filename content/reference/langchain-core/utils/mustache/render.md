---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/mustache/render"
title: "render"
qualifiedName: "langchain_core.utils.mustache.render"
descriptionZh: "根据变量作用域和内联局部模板渲染 Mustache 模板。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/mustache.py#L468"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据变量作用域和内联局部模板渲染 Mustache 模板。

普通变量替换会进行 HTML 转义。局部模板（partial）通过内联映射提供；即使找不到相应名称，本版本也不会读取本地文件。

## 签名 {#signature}

~~~python
render(
    template: str | list[tuple[str, str]] = "",
    data: Mapping[str, Any] = EMPTY_DICT,
    partials_dict: Mapping[str, str] = EMPTY_DICT,
    padding: str = "",
    def_ldel: str = "{{",
    def_rdel: str = "}}",
    scopes: Scopes | None = None,
    warn: bool = False,  # noqa: FBT001,FBT002
    keep: bool = False,  # noqa: FBT001,FBT002
) -> str
~~~

## 参数 {#parameters}

- <span id="template"></span>`template`（`str | list[tuple[str, str]]`）：原始模板字符串或已生成的标记序列。默认值为空字符串。
- <span id="data"></span>`data`（`Mapping[str, Any]`）：模板变量的数据映射；默认为只读空映射。
- <span id="partials_dict"></span>`partials_dict`（`Mapping[str, str]`）：局部模板名到模板文本的映射，默认为只读空映射。
- <span id="padding"></span>`padding`（`str`）：内联局部模板使用的缩进文本，一般不需要调用方设置。默认为空字符串。
- <span id="def_ldel"></span>`def_ldel`（`str`）：默认左分隔符，为 `{{`。
- <span id="def_rdel"></span>`def_rdel`（`str`）：默认右分隔符，为 `}}`。
- <span id="scopes"></span>`scopes`（`Scopes | None`）：用于查找模板变量的作用域列表；默认值为 `None`，此时用 `data` 建立初始作用域。
- <span id="warn"></span>`warn`（`bool`）：找不到替换值时是否记录警告，默认为 `False`。
- <span id="keep"></span>`keep`（`bool`）：找不到替换值时是否在结果中保留变量占位符。默认为 `False`；设为 `True` 时，会用当前分隔符重建占位符，并在变量名两侧各加一个空格。

## 返回值 {#returns}

`str`：渲染完成的模板文本。
