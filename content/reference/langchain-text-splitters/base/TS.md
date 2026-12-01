---
source: "https://reference.langchain.com/python/langchain-text-splitters/base/TS"
title: "TS"
kind: "attribute"
descriptionZh: "绑定到 TextSplitter 的类型变量，让基类的工厂方法能保留调用它的子类类型。"
status: "translated"
qualifiedName: "langchain_text_splitters.base.TS"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L29"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

绑定到 `TextSplitter` 的类型变量，让基类的工厂方法能保留调用它的子类类型。

## 声明 {#signature}

~~~python
TS = TypeVar('TS', bound='TextSplitter')
~~~

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L29)
