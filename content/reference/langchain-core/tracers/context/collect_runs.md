---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/context/collect_runs"
title: "collect_runs"
qualifiedName: "langchain_core.tracers.context.collect_runs"
descriptionZh: "在当前上下文中收集所有运行的轨迹。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/context.py#L93"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在当前上下文中收集所有运行的轨迹。

通过返回的处理器可以读取根运行列表和各根运行的子运行，不需要上传到 LangSmith。退出上下文会恢复之前的收集器。

## 签名 {#signature}

~~~python
@contextmanager
def collect_runs() -> Generator[RunCollectorCallbackHandler, None, None]:
~~~

## 示例 {#description}

以固定源码中的示例收集运行并读取根运行 ID。示例中的 `chain` 表示已构建的链。

~~~pycon
>>> with collect_runs() as runs_cb:
        chain.invoke("foo")
        run_id = runs_cb.traced_runs[0].id
~~~

## 产出值 {#yields}

进入 `with` 块时提供一个 `RunCollectorCallbackHandler`。
