---
source: https://reference.langchain.com/python/deepagents/middleware/_state/private_state_field_names
title: private_state_field_names
kind: function
descriptionZh: 收集各状态结构中用 PrivateStateAttr 标注的字段名。
qualifiedName: deepagents.middleware._state.private_state_field_names
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/_state.py#L13
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

收集各状态结构中用 [`PrivateStateAttr`](https://reference.langchain.com/python/langchain/agents/middleware/types/PrivateStateAttr) 标注的字段名。

注解在运行时解析，因此引用了只在 `TYPE_CHECKING` 中定义的名称的状态结构无法检查。函数会记录警告并跳过该结构，而非让整个智能体失败，因为调用方可能提供多份互不相关的状态结构。请留意该警告：被跳过的结构不会登记任何私有字段，这些字段便会传给子智能体，并在返回时合并回来。

## 签名 {#signature}

```python
def private_state_field_names(*state_schemas: type[object]) -> frozenset[str]: ...
```

该参数是可变长度的位置参数（`*state_schemas`）。

## 参数 {#parameters}

- `state_schemas`：要检查的零个或多个状态类型。

## 返回值 {#returns}

以 `frozenset[str]` 返回已识别的私有字段名。
