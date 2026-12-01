---
title: "Log10 integrations"
titleZh: "Log10 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/log10"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Log10。"
---

# Log10 集成

> [!WARNING]
>
> `langchain-community` 软件包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。

本页介绍如何在 LangChain 中使用 [Log10](https://log10.io)。

## Log10 是什么？ {#what-is-log10}

Log10 是一个无需代理的[开源](https://github.com/log10-io/log10)大语言模型数据管理和应用开发平台，可为 LangChain 调用记录日志、调试及添加标签。

## 快速入门 {#quick-start}

1. 在 [log10.io](https://log10.io) 创建免费账号。
2. 分别从 Settings（设置）和 Organization（组织）选项卡获取 `LOG10_TOKEN` 和 `LOG10_ORG_ID`，并将其添加为环境变量。
3. 另将 `LOG10_URL=https://log10.io` 和通常使用的大语言模型 API 密钥（例如 `OPENAI_API_KEY` 或 `ANTHROPIC_API_KEY`）添加到环境变量。

## 如何为 LangChain 启用 Log10 数据管理 {#how-to-enable-log10-data-management-for-langchain}

只需一行代码即可通过 `log10_callback` 接入 Log10，如下所示：

```python
from langchain_openai import ChatOpenAI
from langchain.messages import HumanMessage

from log10.langchain import Log10Callback
from log10.llm import Log10Config

log10_callback = Log10Callback(log10_config=Log10Config())

messages = [
    HumanMessage(content="You are a ping pong machine"),
    HumanMessage(content="Ping?"),
]

llm = ChatOpenAI(model="gpt-5.4-mini", callbacks=[log10_callback])
```

[Log10 与 LangChain 集成的日志文档](https://github.com/log10-io/log10/blob/main/logging.md#langchain-logger)

[详情和截图](https://log10.io/docs/observability/logs)，其中包括自行托管日志的说明

## 如何在 Log10 中使用标签 {#how-to-use-tags-with-log10}

> [!WARNING]
>
> `langchain-community` 软件包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。

```python
from langchain_openai import OpenAI
from langchain_community.chat_models import ChatAnthropic
from langchain_openai import ChatOpenAI
from langchain.messages import HumanMessage

from log10.langchain import Log10Callback
from log10.llm import Log10Config

log10_callback = Log10Callback(log10_config=Log10Config())

messages = [
    HumanMessage(content="You are a ping pong machine"),
    HumanMessage(content="Ping?"),
]

llm = ChatOpenAI(model="gpt-5.4-mini", callbacks=[log10_callback], temperature=0.5, tags=["test"])
completion = llm.invoke(messages, tags=["foobar"])
print(completion)

llm = ChatAnthropic(model="claude-sonnet-4-6", callbacks=[log10_callback], temperature=0.7, tags=["baz"])
llm.invoke(messages)
print(completion)

llm = OpenAI(model_name="gpt-3.5-turbo-instruct", callbacks=[log10_callback], temperature=0.5)
completion = llm.predict("You are a ping pong machine.\nPing?\n")
print(completion)
```

也可以混用直接的 OpenAI 调用以及通过 LangChain 发起的大语言模型调用：

```python
import os
from log10.load import log10, log10_session
import openai
from langchain_openai import OpenAI

log10(openai)

with log10_session(tags=["foo", "bar"]):
    # Log a direct OpenAI call
    response = openai.Completion.create(
        model="text-ada-001",
        prompt="Where is the Eiffel Tower?",
        temperature=0,
        max_tokens=1024,
        top_p=1,
        frequency_penalty=0,
        presence_penalty=0,
    )
    print(response)

    # Log a call via LangChain
    llm = OpenAI(model_name="text-ada-001", temperature=0.5)
    response = llm.predict("You are a ping pong machine.\nPing?\n")
    print(response)
```

## 如何调试 LangChain 调用 {#how-to-debug-langchain-calls}

[调试示例](https://log10.io/docs/observability/prompt_chain_debugging)

[更多 LangChain 示例](https://github.com/log10-io/log10/tree/main/examples#langchain)
