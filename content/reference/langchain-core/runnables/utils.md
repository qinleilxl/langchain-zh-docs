---
source: https://reference.langchain.com/python/langchain-core/runnables/utils
title: utils
kind: module
descriptionZh: 提供 `Runnable` 对象共用的各类辅助功能。
qualifiedName: langchain_core.runnables.utils
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

提供 `Runnable` 对象共用的各类辅助功能。

## 属性 {#properties}

- <span id="member-Input-0"></span>[`Input`](https://reference.langchain.com/python/langchain-core/runnables/utils/Input)
- <span id="member-Output-1"></span>[`Output`](https://reference.langchain.com/python/langchain-core/runnables/utils/Output)
- <span id="member-Addable-2"></span>[`Addable`](https://reference.langchain.com/python/langchain-core/runnables/utils/Addable)

## 函数 {#functions}

- <span id="member-create_model-0"></span>[`create_model`](https://reference.langchain.com/python/langchain-core/utils/pydantic/create_model)
- <span id="member-gated_coro-1"></span>[`gated_coro`](https://reference.langchain.com/python/langchain-core/runnables/utils/gated_coro)
- <span id="member-gather_with_concurrency-2"></span>[`gather_with_concurrency`](https://reference.langchain.com/python/langchain-core/runnables/utils/gather_with_concurrency)
- <span id="member-accepts_run_manager-3"></span>[`accepts_run_manager`](https://reference.langchain.com/python/langchain-core/runnables/utils/accepts_run_manager)
- <span id="member-accepts_config-4"></span>[`accepts_config`](https://reference.langchain.com/python/langchain-core/runnables/utils/accepts_config)
- <span id="member-accepts_context-5"></span>[`accepts_context`](https://reference.langchain.com/python/langchain-core/runnables/utils/accepts_context)
- <span id="member-asyncio_accepts_context-6"></span>[`asyncio_accepts_context`](https://reference.langchain.com/python/langchain-core/runnables/utils/asyncio_accepts_context)
- <span id="member-coro_with_context-7"></span>[`coro_with_context`](https://reference.langchain.com/python/langchain-core/runnables/utils/coro_with_context)
- <span id="member-get_function_first_arg_dict_keys-8"></span>[`get_function_first_arg_dict_keys`](https://reference.langchain.com/python/langchain-core/runnables/utils/get_function_first_arg_dict_keys)
- <span id="member-get_lambda_source-9"></span>[`get_lambda_source`](https://reference.langchain.com/python/langchain-core/runnables/utils/get_lambda_source)
- <span id="member-get_function_nonlocals-10"></span>[`get_function_nonlocals`](https://reference.langchain.com/python/langchain-core/runnables/utils/get_function_nonlocals)
- <span id="member-indent_lines_after_first-11"></span>[`indent_lines_after_first`](https://reference.langchain.com/python/langchain-core/runnables/utils/indent_lines_after_first)
- <span id="member-add-12"></span>[`add`](https://reference.langchain.com/python/langchain-core/runnables/utils/add)
- <span id="member-aadd-13"></span>[`aadd`](https://reference.langchain.com/python/langchain-core/runnables/utils/aadd)
- <span id="member-get_unique_config_specs-14"></span>[`get_unique_config_specs`](https://reference.langchain.com/python/langchain-core/runnables/utils/get_unique_config_specs)
- <span id="member-is_async_generator-15"></span>[`is_async_generator`](https://reference.langchain.com/python/langchain-core/runnables/utils/is_async_generator)
- <span id="member-is_async_callable-16"></span>[`is_async_callable`](https://reference.langchain.com/python/langchain-core/runnables/utils/is_async_callable)

## 类 {#classes}

- <span id="member-IsLocalDict-0"></span>[`IsLocalDict`](https://reference.langchain.com/python/langchain-core/runnables/utils/IsLocalDict)
- <span id="member-IsFunctionArgDict-1"></span>[`IsFunctionArgDict`](https://reference.langchain.com/python/langchain-core/runnables/utils/IsFunctionArgDict)
- <span id="member-NonLocals-2"></span>[`NonLocals`](https://reference.langchain.com/python/langchain-core/runnables/utils/NonLocals)
- <span id="member-FunctionNonLocals-3"></span>[`FunctionNonLocals`](https://reference.langchain.com/python/langchain-core/runnables/utils/FunctionNonLocals)
- <span id="member-GetLambdaSource-4"></span>[`GetLambdaSource`](https://reference.langchain.com/python/langchain-core/runnables/utils/GetLambdaSource)
- <span id="member-AddableDict-5"></span>[`AddableDict`](https://reference.langchain.com/python/langchain-core/runnables/utils/AddableDict)
- <span id="member-SupportsAdd-6"></span>[`SupportsAdd`](https://reference.langchain.com/python/langchain-core/runnables/utils/SupportsAdd)
- <span id="member-ConfigurableField-7"></span>[`ConfigurableField`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableField)
- <span id="member-ConfigurableFieldSingleOption-8"></span>[`ConfigurableFieldSingleOption`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSingleOption)
- <span id="member-ConfigurableFieldMultiOption-9"></span>[`ConfigurableFieldMultiOption`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldMultiOption)
- <span id="member-ConfigurableFieldSpec-10"></span>[`ConfigurableFieldSpec`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSpec)

## 类型别名 {#type-aliases}

- <span id="member-StreamEvent-0"></span>[`StreamEvent`](https://reference.langchain.com/python/langchain-core/runnables/schema/StreamEvent)
- <span id="member-AnyConfigurableField-1"></span>[`AnyConfigurableField`](https://reference.langchain.com/python/langchain-core/runnables/utils/AnyConfigurableField)
