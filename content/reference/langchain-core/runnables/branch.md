---
source: https://reference.langchain.com/python/langchain-core/runnables/branch
title: branch
kind: module
descriptionZh: 可根据条件选择执行哪个分支的可运行组件。
qualifiedName: langchain_core.runnables.branch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/branch.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

可根据条件选择执行哪个分支的可运行组件。

## 属性 {#properties}

- <span id="member-Input-0"></span>[`Input`](https://reference.langchain.com/python/langchain-core/runnables/utils/Input)
- <span id="member-Output-1"></span>[`Output`](https://reference.langchain.com/python/langchain-core/runnables/utils/Output)

## 函数 {#functions}

- <span id="member-coerce_to_runnable-0"></span>[`coerce_to_runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/coerce_to_runnable)：将类似 `Runnable` 的对象转换为 `Runnable`。
- <span id="member-ensure_config-1"></span>[`ensure_config`](https://reference.langchain.com/python/langchain-core/runnables/config/ensure_config)：将配置规范化为字典，并补上默认值。
- <span id="member-get_async_callback_manager_for_config-2"></span>[`get_async_callback_manager_for_config`](https://reference.langchain.com/python/langchain-core/runnables/config/get_async_callback_manager_for_config)：获取配置对应的异步回调管理器。
- <span id="member-get_callback_manager_for_config-3"></span>[`get_callback_manager_for_config`](https://reference.langchain.com/python/langchain-core/runnables/config/get_callback_manager_for_config)：获取配置对应的回调管理器。
- <span id="member-patch_config-4"></span>[`patch_config`](https://reference.langchain.com/python/langchain-core/runnables/config/patch_config)：使用新值更新配置。
- <span id="member-get_unique_config_specs-5"></span>[`get_unique_config_specs`](https://reference.langchain.com/python/langchain-core/runnables/utils/get_unique_config_specs)：对一组配置字段规范进行去重。

## 类 {#classes}

- <span id="member-Runnable-0"></span>[`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)：可以调用、批量运行、流式输出、转换或组合的工作单元。
- <span id="member-RunnableSerializable-1"></span>[`RunnableSerializable`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable)：可以序列化为 JSON 的可运行组件。
- <span id="member-RunnableConfig-2"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：用于运行 `Runnable` 的配置。
- <span id="member-ConfigurableFieldSpec-3"></span>[`ConfigurableFieldSpec`](https://reference.langchain.com/python/langchain-core/runnables/utils/ConfigurableFieldSpec)：描述用户可配置字段的规范。
- <span id="member-RunnableBranch-4"></span>[`RunnableBranch`](https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch)：根据条件选择要执行的分支的 `Runnable`。

## 类型别名 {#type-aliases}

- <span id="member-RunnableLike-0"></span>[`RunnableLike`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLike)
- <span id="member-TypeBaseModel-1"></span>[`TypeBaseModel`](https://reference.langchain.com/python/langchain-core/utils/pydantic/TypeBaseModel)
