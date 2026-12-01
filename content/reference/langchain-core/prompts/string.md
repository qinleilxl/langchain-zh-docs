---
source: https://reference.langchain.com/python/langchain-core/prompts/string
title: string
kind: module
descriptionZh: `BasePrompt` 模式定义。
qualifiedName: langchain_core.prompts.string
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/string.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

`BasePrompt` 模式定义。

## 属性 {#properties}

- <span id="member-formatter-0"></span>[`formatter`](https://reference.langchain.com/python/langchain-core/utils/formatting/formatter)
- <span id="member-PromptTemplateFormat-1"></span>[`PromptTemplateFormat: Literal['f-string', 'mustache', 'jinja2']`](https://reference.langchain.com/python/langchain-core/prompts/string/PromptTemplateFormat)
- <span id="member-Defs-2"></span>[`Defs: dict[str, 'Defs']`](https://reference.langchain.com/python/langchain-core/prompts/string/Defs)
- <span id="member-DEFAULT_FORMATTER_MAPPING-3"></span>[`DEFAULT_FORMATTER_MAPPING: dict[str, Callable[..., str]]`](https://reference.langchain.com/python/langchain-core/prompts/string/DEFAULT_FORMATTER_MAPPING)
- <span id="member-DEFAULT_VALIDATOR_MAPPING-4"></span>[`DEFAULT_VALIDATOR_MAPPING: dict[str, Callable[[str, list[str]], None]]`](https://reference.langchain.com/python/langchain-core/prompts/string/DEFAULT_VALIDATOR_MAPPING)

## 函数 {#functions}

- <span id="member-get_colored_text-0"></span>[`get_colored_text()`](https://reference.langchain.com/python/langchain-core/utils/input/get_colored_text)：获取带颜色的文本。
- <span id="member-is_interactive_env-1"></span>[`is_interactive_env()`](https://reference.langchain.com/python/langchain-core/utils/interactive_env/is_interactive_env)：判断当前是否在 IPython 或 Jupyter 中运行。
- <span id="member-jinja2_formatter-2"></span>[`jinja2_formatter()`](https://reference.langchain.com/python/langchain-core/prompts/string/jinja2_formatter)：使用 Jinja2 格式化模板。
- <span id="member-validate_jinja2-3"></span>[`validate_jinja2()`](https://reference.langchain.com/python/langchain-core/prompts/string/validate_jinja2)：检查输入变量是否与模板匹配。
- <span id="member-mustache_formatter-4"></span>[`mustache_formatter()`](https://reference.langchain.com/python/langchain-core/prompts/string/mustache_formatter)：使用 Mustache 格式化模板。
- <span id="member-mustache_template_vars-5"></span>[`mustache_template_vars()`](https://reference.langchain.com/python/langchain-core/prompts/string/mustache_template_vars)：提取 Mustache 模板中的顶层变量。
- <span id="member-mustache_schema-6"></span>[`mustache_schema()`](https://reference.langchain.com/python/langchain-core/prompts/string/mustache_schema)：提取 Mustache 模板中的变量。
- <span id="member-validate_f_string_template-7"></span>[`validate_f_string_template()`](https://reference.langchain.com/python/langchain-core/prompts/string/validate_f_string_template)：验证 f-string 模板并返回其输入变量。
- <span id="member-check_valid_template-8"></span>[`check_valid_template()`](https://reference.langchain.com/python/langchain-core/prompts/string/check_valid_template)：检查模板字符串是否有效。
- <span id="member-get_template_variables-9"></span>[`get_template_variables()`](https://reference.langchain.com/python/langchain-core/prompts/string/get_template_variables)：获取模板中的变量。
- <span id="member-is_subsequence-10"></span>[`is_subsequence()`](https://reference.langchain.com/python/langchain-core/prompts/string/is_subsequence)：如果 `child` 是 `parent` 的子序列，则返回 `True`。

## 类 {#classes}

- <span id="member-PromptValue-0"></span>[`PromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/PromptValue)：供各类语言模型使用的输入抽象基类。
- <span id="member-StringPromptValue-1"></span>[`StringPromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/StringPromptValue)：字符串形式的提示值。
- <span id="member-BasePromptTemplate-2"></span>[`BasePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate)：所有提示模板的基类，生成格式化的提示。
- <span id="member-StringPromptTemplate-3"></span>[`StringPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/string/StringPromptTemplate)：提供 `format` 方法并生成提示值的字符串提示基类。

## 子模块 {#modules}

- <span id="member-mustache-0"></span>[`mustache`](https://reference.langchain.com/python/langchain-core/utils/mustache)：改编自 [Chevron](https://github.com/noahmorrison/chevron)。
