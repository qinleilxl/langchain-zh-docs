---
source: https://reference.langchain.com/python/langchain-core/runnables/configurable
title: configurable
kind: module
descriptionZh: 定义可在运行时动态配置的 `Runnable` 对象。
qualifiedName: langchain_core.runnables.configurable
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/configurable.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

定义可在运行时动态配置的 `Runnable` 对象。

## 属性 {#properties}

- <span id="member-Input-0"></span>[`Input`](https://reference.langchain.com/python/langchain-core/runnables/utils/Input)
- <span id="member-Output-1"></span>[`Output`](https://reference.langchain.com/python/langchain-core/runnables/utils/Output)

## 函数 {#functions}

- <span id="member-ensure_config-0"></span>[`ensure_config`](https://reference.langchain.com/python/langchain-core/runnables/config/ensure_config)
- <span id="member-get_config_list-1"></span>[`get_config_list`](https://reference.langchain.com/python/langchain-core/runnables/config/get_config_list)
- <span id="member-get_executor_for_config-2"></span>[`get_executor_for_config`](https://reference.langchain.com/python/langchain-core/runnables/config/get_executor_for_config)
- <span id="member-merge_configs-3"></span>[`merge_configs`](https://reference.langchain.com/python/langchain-core/runnables/config/merge_configs)
- <span id="member-gather_with_concurrency-4"></span>[`gather_with_concurrency`](https://reference.langchain.com/python/langchain-core/runnables/utils/gather_with_concurrency)
- <span id="member-get_unique_config_specs-5"></span>[`get_unique_config_specs`](https://reference.langchain.com/python/langchain-core/runnables/utils/get_unique_config_specs)
- <span id="member-prefix_config_spec-6"></span>[`prefix_config_spec`](https://reference.langchain.com/python/langchain-core/runnables/configurable/prefix_config_spec)
- <span id="member-make_options_spec-7"></span>[`make_options_spec`](https://reference.langchain.com/python/langchain-core/runnables/configurable/make_options_spec)

## 类 {#classes}

- <span id="member-Runnable-0"></span>[`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)
- <span id="member-RunnableSerializable-1"></span>[`RunnableSerializable`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable)
- <span id="member-RunnableConfig-2"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)
- <span id="member-ConfigurableField-3"></span>[`ConfigurableField`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableField)
- <span id="member-ConfigurableFieldMultiOption-4"></span>[`ConfigurableFieldMultiOption`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldMultiOption)
- <span id="member-ConfigurableFieldSingleOption-5"></span>[`ConfigurableFieldSingleOption`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSingleOption)
- <span id="member-ConfigurableFieldSpec-6"></span>[`ConfigurableFieldSpec`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSpec)
- <span id="member-Graph-7"></span>[`Graph`](https://reference.langchain.com/python/langchain-core/runnables/graph/Graph)
- <span id="member-DynamicRunnable-8"></span>[`DynamicRunnable`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable)
- <span id="member-RunnableConfigurableFields-9"></span>[`RunnableConfigurableFields`](https://reference.langchain.com/python/langchain-core/runnables/configurable/RunnableConfigurableFields)
- <span id="member-StrEnum-10"></span>[`StrEnum`](https://reference.langchain.com/python/langchain-core/runnables/configurable/StrEnum)
- <span id="member-RunnableConfigurableAlternatives-11"></span>[`RunnableConfigurableAlternatives`](https://reference.langchain.com/python/langchain-core/runnables/configurable/RunnableConfigurableAlternatives)

## 类型别名 {#type-aliases}

- <span id="member-AnyConfigurableField-0"></span>[`AnyConfigurableField`](https://reference.langchain.com/python/langchain-core/runnables/utils/AnyConfigurableField)
- <span id="member-TypeBaseModel-1"></span>[`TypeBaseModel`](https://reference.langchain.com/python/langchain-core/utils/pydantic/TypeBaseModel)
