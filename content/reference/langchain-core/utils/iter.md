---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/utils/iter"
title: "iter"
qualifiedName: "langchain_core.utils.iter"
descriptionZh: "提供同步迭代器拆分、分批和关闭等辅助工具。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/iter.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

提供同步迭代器拆分、分批和关闭等辅助工具。

## 属性 {#properties}

- <span id="member-T-0"></span>[`T`](https://reference.langchain.com/python/langchain-core/utils/iter/T)：表示同步迭代工具中元素类型的类型变量。
- <span id="member-safetee-1"></span>[`safetee`](https://reference.langchain.com/python/langchain-core/utils/iter/safetee)：同步迭代器拆分工具 Tee 的类别名。

## 函数 {#functions}

- <span id="member-tee_peer-0"></span>[`tee_peer`](https://reference.langchain.com/python/langchain-core/utils/iter/tee_peer)：从共享的同步迭代器取值，并为同组迭代器维护缓冲。
- <span id="member-batch_iterate-1"></span>[`batch_iterate`](https://reference.langchain.com/python/langchain-core/utils/iter/batch_iterate)：将同步可迭代对象分成若干批次。

## 类 {#classes}

- <span id="member-NoLock-0"></span>[`NoLock`](https://reference.langchain.com/python/langchain-core/utils/iter/NoLock)：实现同步上下文管理协议，但不实际加锁的占位类。
- <span id="member-Tee-1"></span>[`Tee`](https://reference.langchain.com/python/langchain-core/utils/iter/Tee)：把一个同步迭代器拆分为多个各自推进的子迭代器。
