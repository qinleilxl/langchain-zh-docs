---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/utils/aiter"
title: "aiter"
qualifiedName: "langchain_core.utils.aiter"
descriptionZh: "提供异步迭代器拆分、分批和关闭等辅助工具。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/aiter.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

提供异步迭代器拆分、分批和关闭等辅助工具。

部分实现改编自 [asyncstdlib 的 itertools 模块](https://github.com/maxfischer2781/asyncstdlib/blob/master/asyncstdlib/itertools.py)，原项目使用 [MIT 许可](/assets/licenses/asyncstdlib.txt)。

## 属性 {#properties}

- <span id="member-T-0"></span>[`T`](https://reference.langchain.com/python/langchain-core/utils/aiter/T)：表示异步迭代工具中元素类型的类型变量。
- <span id="member-atee-1"></span>[`atee`](https://reference.langchain.com/python/langchain-core/utils/aiter/atee)：异步迭代器拆分工具 Tee 的类别名。

## 函数 {#functions}

- <span id="member-deprecated-0"></span>[`deprecated`](https://reference.langchain.com/python/langchain-core/_api/deprecation/deprecated)：标记已弃用的 API，并记录适用版本。
- <span id="member-tee_peer-1"></span>[`tee_peer`](https://reference.langchain.com/python/langchain-core/utils/aiter/tee_peer)：从共享的异步迭代器取值，并为同组迭代器维护缓冲。
- <span id="member-abatch_iterate-2"></span>[`abatch_iterate`](https://reference.langchain.com/python/langchain-core/utils/aiter/abatch_iterate)：将异步可迭代对象分成若干批次。
- <span id="member-py_anext-3"></span>[`py_anext`](https://reference.langchain.com/python/langchain-core/utils/aiter/py_anext)：供测试使用的纯 Python 异步迭代取值函数。

## 类 {#classes}

- <span id="member-NoLock-0"></span>[`NoLock`](https://reference.langchain.com/python/langchain-core/utils/aiter/NoLock)：实现异步上下文管理协议，但不实际加锁的占位类。
- <span id="member-Tee-1"></span>[`Tee`](https://reference.langchain.com/python/langchain-core/utils/aiter/Tee)：把一个异步迭代器拆分为多个各自推进的异步子迭代器。
- <span id="member-aclosing-2"></span>[`aclosing`](https://reference.langchain.com/python/langchain-core/utils/aiter/aclosing)：创建异步上下文管理器，在退出时尝试调用资源的 aclose 方法。
