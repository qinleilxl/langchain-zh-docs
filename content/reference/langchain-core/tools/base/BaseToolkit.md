---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseToolkit
title: BaseToolkit
kind: class
descriptionZh: 相关工具集合的抽象基类。
qualifiedName: langchain_core.tools.base.BaseToolkit
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L1936
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

由一组相关工具组成的工具包基类。

工具包把相关工具放在一起，以便协同完成某项任务或与某个系统交互。

## 签名 {#signature}

```python
BaseToolkit()
```

## 继承关系 {#extends}

- `BaseModel`
- `ABC`

## 方法 {#methods}

- <span id="member-get_tools-0"></span>[`get_tools()`](https://reference.langchain.com/python/langchain-core/tools/base/BaseToolkit/get_tools)：获取工具包包含的所有工具。
