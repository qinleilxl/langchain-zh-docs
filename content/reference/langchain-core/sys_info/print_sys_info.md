---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/sys_info/print_sys_info"
title: "print_sys_info"
qualifiedName: "langchain_core.sys_info.print_sys_info"
descriptionZh: "打印用于排查问题的系统及 Python 包信息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/sys_info.py#L36"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

打印用于排查问题的系统及 Python 包信息。

## 签名 {#signature}

~~~python
print_sys_info(
    *,
    additional_pkgs: Sequence[str] = (),
) -> None
~~~

输出到标准输出，包括操作系统和 Python 版本、已检测到的 LangChain 生态包及其版本、未安装的可选包，以及可查到版本的其他依赖项。

## 参数 {#parameters}

- `additional_pkgs`（`Sequence[str]`）：要额外列出的包名称。仅限关键字传参，默认不添加其他包。

## 返回值 {#returns}

不返回值；可直接查看打印结果。
