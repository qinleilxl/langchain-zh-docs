---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/container"
title: "container"
kind: "attribute"
descriptionZh: "本次请求使用的代码执行容器。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.container"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1564"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

本次请求使用的代码执行容器。

可传入先前响应中的容器 ID，也可传入容器参数字典，例如指定要加载到容器的[技能](https://platform.claude.com/docs/en/build-with-claude/skills-guide)。使用这些技能前，需要先绑定[代码执行](https://docs.langchain.com/oss/python/integrations/chat/anthropic#code-execution)工具。


~~~python
model = ChatAnthropic(
    model="claude-opus-5",
    container={
        "skills": [{"type": "anthropic", "skill_id": "pptx", "version": "latest"}]
    },
).bind_tools([{"type": "code_execution_20260521", "name": "code_execution"}])
~~~

也可以在调用模型时传入此参数，覆盖这里配置的值。


## 签名 {#signature}


~~~python
container: dict[str, Any] | str | None = None
~~~
