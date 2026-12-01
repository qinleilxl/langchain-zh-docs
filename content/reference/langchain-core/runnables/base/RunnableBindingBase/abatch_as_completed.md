---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/abatch_as_completed
title: abatch_as_completed
kind: method
descriptionZh: 合并配置和关键字参数，再按完成顺序异步生成底层组件的批处理结果。
qualifiedName: langchain_core.runnables.base.RunnableBindingBase.abatch_as_completed
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L6138
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

合并配置和关键字参数，再按完成顺序异步生成底层组件的批处理结果。

## 签名 {#signature}

```python
@overload
def abatch_as_completed(self, inputs: Sequence[Input], config: RunnableConfig | Sequence[RunnableConfig] | None=None, *, return_exceptions: Literal[False]=False, **kwargs: Any | None) -> AsyncIterator[tuple[int, Output]]:
    ...

@overload
def abatch_as_completed(self, inputs: Sequence[Input], config: RunnableConfig | Sequence[RunnableConfig] | None=None, *, return_exceptions: Literal[True], **kwargs: Any | None) -> AsyncIterator[tuple[int, Output | Exception]]:
    ...

async def abatch_as_completed(self, inputs: Sequence[Input], config: RunnableConfig | Sequence[RunnableConfig] | None=None, *, return_exceptions: bool=False, **kwargs: Any | None) -> AsyncIterator[tuple[int, Output | Exception]]:
    ...
```
