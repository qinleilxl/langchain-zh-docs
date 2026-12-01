---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/input/get_color_mapping"
title: "get_color_mapping"
qualifiedName: "langchain_core.utils.input.get_color_mapping"
descriptionZh: "为一组条目分配受支持的颜色名称。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/input.py#L14"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为一组条目分配受支持的颜色名称。

使用 `blue`、`yellow`、`pink`、`green`、`red` 的可用颜色，移除排除项后循环分配。

## 签名 {#signature}

~~~python
get_color_mapping(
    items: list[str], excluded_colors: list[str] | None = None
) -> dict[str, str]
~~~

## 参数 {#parameters}

- <span id="items"></span>`items`（`list[str]`）：要分配颜色的条目名称。
- <span id="excluded_colors"></span>`excluded_colors`（`list[str] | None`）：不参与分配的颜色名称。默认值 `None` 表示不排除任何颜色。

## 返回值 {#returns}

`dict[str, str]`：条目名称到颜色名称的映射。

## 异常 {#raises}

没有任何可用颜色时，抛出 `ValueError`。
