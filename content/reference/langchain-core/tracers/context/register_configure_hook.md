---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/context/register_configure_hook"
title: "register_configure_hook"
qualifiedName: "langchain_core.tracers.context.register_configure_hook"
descriptionZh: "注册一个回调管理器的配置钩子。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/context.py#L182"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

注册一个回调管理器的配置钩子。

配置回调管理器时，可从指定的上下文变量取得现有处理器。若指定的环境变量已启用且尚无对应类型的处理器，可据此创建处理器。

## 签名 {#signature}

~~~python
def register_configure_hook(
    context_var: ContextVar[Any | None],
    inheritable: bool,  # noqa: FBT001
    handle_class: type[BaseCallbackHandler] | None = None,
    env_var: str | None = None,
) -> None:
~~~

## 参数 {#parameters}

- <span id="context_var"></span>`context_var: ContextVar[Any | None]`：保存回调处理器的上下文变量。
- <span id="inheritable"></span>`inheritable: bool`：该处理器是否作为可继承的回调注册。
- <span id="handle_class"></span>`handle_class: type[BaseCallbackHandler] | None`：用于按环境变量配置的回调处理器类。
- <span id="env_var"></span>`env_var: str | None`：控制该处理器是否启用的环境变量名。

## 异常 {#raises}

`ValueError`：指定了 `env_var`，但未提供非 `None` 的 `handle_class`。
