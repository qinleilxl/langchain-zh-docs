---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/utils/check_package_version"
title: "check_package_version"
qualifiedName: "langchain_core.utils.utils.check_package_version"
descriptionZh: "检查已安装的软件包版本是否满足给定的上下限。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/utils.py#L146"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检查已安装的软件包版本是否满足给定的上下限。

通过发行包元数据读取版本，并按 `packaging.version` 的规则比较。可以同时指定多个限制；设为 `None` 的限制不参与比较。

## 签名 {#signature}

~~~python
check_package_version(
    package: str,
    lt_version: str | None = None,
    lte_version: str | None = None,
    gt_version: str | None = None,
    gte_version: str | None = None,
) -> None
~~~

## 参数 {#parameters}

- <span id="package"></span>`package`（`str`）：已安装的软件包发行名称。
- <span id="lt_version"></span>`lt_version`（`str | None`）：不包含端点的上限。
- <span id="lte_version"></span>`lte_version`（`str | None`）：包含端点的上限。
- <span id="gt_version"></span>`gt_version`（`str | None`）：不包含端点的下限。
- <span id="gte_version"></span>`gte_version`（`str | None`）：包含端点的下限。

## 返回值 {#returns}

`None`：满足所有给定限制。

## 异常 {#raises}

任一限制不满足时，抛出 `ValueError`。未安装该包时，元数据读取也会报错。
