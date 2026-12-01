---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/utils/mock_now"
title: "mock_now"
qualifiedName: "langchain_core.utils.utils.mock_now"
descriptionZh: "在单元测试中将 datetime.datetime.now() 临时替换为固定时间。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/utils.py#L73"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在单元测试中将 `datetime.datetime.now()` 临时替换为固定时间。

进入上下文时替换模块里的 `datetime.datetime`，退出时恢复。模拟的 `now()` 返回指定时间的副本，不按传入的 `tz` 参数换算。

## 签名 {#signature}

~~~python
mock_now(dt_value: dt.datetime) -> Iterator[type]
~~~

## 参数 {#parameters}

- <span id="dt_value"></span>`dt_value`（`dt.datetime`）：希望 `datetime.datetime.now()` 返回的时间。

## 返回值 {#returns}

`with` 块可通过 `as` 取得替换后的日期时间类。

## 示例 {#examples}

### 在单元测试里固定当前时间 {#example-1}

运行前需要 `import datetime`，并导入 `mock_now`。

~~~python
with mock_now(datetime.datetime(2011, 2, 3, 10, 11)):
    assert datetime.datetime.now() == datetime.datetime(2011, 2, 3, 10, 11)
~~~
