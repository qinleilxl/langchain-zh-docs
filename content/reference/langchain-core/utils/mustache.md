---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/utils/mustache"
title: "mustache"
qualifiedName: "langchain_core.utils.mustache"
descriptionZh: "提供 Mustache 模板词法分析和渲染工具。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/mustache.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

提供 Mustache 模板词法分析和渲染工具。

实现改编自 [Chevron](https://github.com/noahmorrison/chevron)，原项目使用 [MIT 许可](/assets/licenses/chevron.txt)。

## 属性 {#properties}

- <span id="member-logger-0"></span>[`logger`](https://reference.langchain.com/python/langchain-core/utils/mustache/logger)：本模块使用的日志记录器，可报告模板中找不到的值。
- <span id="member-g_token_cache-1"></span>[`g_token_cache`](https://reference.langchain.com/python/langchain-core/utils/mustache/g_token_cache)：在模板字符串和已解析的标记序列之间建立映射的缓存。
- <span id="member-EMPTY_DICT-2"></span>[`EMPTY_DICT`](https://reference.langchain.com/python/langchain-core/utils/mustache/EMPTY_DICT)：用于默认参数的空只读映射。

## 函数 {#functions}

- <span id="member-grab_literal-0"></span>[`grab_literal`](https://reference.langchain.com/python/langchain-core/utils/mustache/grab_literal)：从模板中取出直到下一个标签之前的字面文本。
- <span id="member-l_sa_check-1"></span>[`l_sa_check`](https://reference.langchain.com/python/langchain-core/utils/mustache/l_sa_check)：从标签左侧初步判断它能否独占一行。
- <span id="member-r_sa_check-2"></span>[`r_sa_check`](https://reference.langchain.com/python/langchain-core/utils/mustache/r_sa_check)：根据标签类型及其右侧文本判断标签能否独占一行。
- <span id="member-parse_tag-3"></span>[`parse_tag`](https://reference.langchain.com/python/langchain-core/utils/mustache/parse_tag)：从模板中解析一个 Mustache 标签及其类型。
- <span id="member-tokenize-4"></span>[`tokenize`](https://reference.langchain.com/python/langchain-core/utils/mustache/tokenize)：逐个生成 Mustache 模板中的文本和标签标记。
- <span id="member-render-5"></span>[`render`](https://reference.langchain.com/python/langchain-core/utils/mustache/render)：根据变量作用域和内联局部模板渲染 Mustache 模板。

## 类 {#classes}

- <span id="member-ChevronError-0"></span>[`ChevronError`](https://reference.langchain.com/python/langchain-core/utils/mustache/ChevronError)：表示 Mustache 模板语法错误的异常类型。

## 类型别名 {#type-aliases}

- <span id="member-Scopes-0"></span>[`Scopes`](https://reference.langchain.com/python/langchain-core/utils/mustache/Scopes)：表示渲染器在查找模板变量时使用的作用域列表。
