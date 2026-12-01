---
title: "LangChain decorators integrations"
titleZh: "LangChain Decorators 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/langchain_decorators"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 LangChain Decorators。"
---

# LangChain Decorators 集成

> [!NOTE]
>
> 免责声明：`LangChain decorators` 并非由 LangChain 团队创建，也不由该团队提供支持。

> `LangChain decorators` 是架构在 LangChain 之上的一层语法糖 🍭，让你更方便地编写自定义 LangChain 提示与链。
>
> 如果要反馈问题、提出建议或贡献代码，请在以下仓库中提交议题：
> [ju-bezdek/langchain-decorators 仓库](https://github.com/ju-bezdek/langchain-decorators)


主要设计原则和优点：

- 代码更符合 Python 惯用写法（`pythonic`）。
- 可以编写多行提示，无需因缩进而打断代码的结构。
- 利用 IDE 自带的**提示**、**类型检查**和**文档弹窗**，快速查看函数里的提示及其所用参数。
- 可以充分利用 🦜🔗 LangChain 生态系统。
- 支持**可选参数**。
- 将多个提示绑定到同一个类，方便它们共享参数。


这里有一个用 **LangChain Decorators ✨** 编写的简单示例：

``` python
@llm_prompt
def write_me_short_post(topic:str, platform:str="twitter", audience:str = "developers")->str:
    """
    Write me a short header for my post about {topic} for {platform} platform.
    It should be for {audience} audience.
    (Max 15 words)
    """
    return

# run it naturally
write_me_short_post(topic="starwars")
# or
write_me_short_post(topic="starwars", platform="redit")
```

# 快速入门 {#quick-start}

## 安装 {#installation}

```bash
pip install langchain_decorators
```

```bash uv
uv add langchain_decorators
```

## 示例 {#examples}

建议从以下示例开始：
- [Jupyter 笔记本](https://github.com/ju-bezdek/langchain-decorators/blob/main/example_notebook.ipynb)
- [Colab 笔记本](https://colab.research.google.com/drive/1no-8WfeP6JaLD9yUtkPgym6x0G9ZYZOG#scrollTo=N4cf__D0E2Yk)

# 定义其他参数 {#defining-other-parameters}
这里只需用 `llm_prompt` 装饰器将函数标记为提示，就能把它作为 LLMChain 使用。


标准 LLMChain 除了 inputs_variables 和提示，还需要更多初始化参数。装饰器隐藏了这些实现细节。
有以下几种配置方式：

1. 使用**全局设置**：

``` python
# define global settings for all prompty (if not set - chatGPT is the current default)
from langchain_decorators import GlobalSettings

GlobalSettings.define_settings(
    default_llm=ChatOpenAI(temperature=0.0), this is default... can change it here globally
    default_streaming_llm=ChatOpenAI(temperature=0.0,streaming=True), this is default... can change it here for all ... will be used for streaming
)
```
2. 使用预定义的**提示类型**：

``` python
#You can change the default prompt types
from langchain_decorators import PromptTypes, PromptTypeSettings

PromptTypes.AGENT_REASONING.llm = ChatOpenAI()

# Or you can just define your own ones:
class MyCustomPromptTypes(PromptTypes):
    GPT4=PromptTypeSettings(llm=ChatOpenAI(model="gpt-4"))

@llm_prompt(prompt_type=MyCustomPromptTypes.GPT4)
def write_a_complicated_code(app_idea:str)->str:
    ...

```
3. **直接在装饰器中**定义设置：

``` python
from langchain_openai import OpenAI

@llm_prompt(
    llm=OpenAI(temperature=0.7),
    stop_tokens=["\nObservation"],
    ...
    )
def creative_writer(book_title:str)->str:
    ...
```
## 传入记忆或回调 {#passing-a-memory-andor-callbacks}

要传入记忆或回调，可以在函数中声明相应参数；也可以用 kwargs 传入任意参数。

```python

@llm_prompt()
async def write_me_short_post(topic:str, platform:str="twitter", memory:SimpleMemory = None):
    """
    {history_key}
    Write me a short header for my post about {topic} for {platform} platform.
    It should be for {audience} audience.
    (Max 15 words)
    """
    pass

await write_me_short_post(topic="old movies")

```
# 简化流式输出 {#simplified-streaming}

要使用流式输出：
- 将提示定义为异步函数。
- 在装饰器中开启流式输出，也可以定义一个启用了流式输出的 PromptType。
- 用 StreamingContext 捕获输出流。

这样只需标记哪些提示需要流式输出，不必考虑要用哪一个大语言模型，也不用创建并把流处理器传递到链的特定部分。只需在提示或提示类型上开启或关闭流式输出。

只有在流式上下文中调用时，才会产生流式输出。在上下文中可以定义简单的函数来处理输出流。

``` python
# this code example is complete and should run as it is

from langchain_decorators import StreamingContext, llm_prompt

# this will mark the prompt for streaming (useful if we want stream just some prompts in our app... but don't want to pass distribute the callback handlers)
# note that only async functions can be streamed (will get an error if it's not)
@llm_prompt(capture_stream=True)
async def write_me_short_post(topic:str, platform:str="twitter", audience:str = "developers"):
    """
    Write me a short header for my post about {topic} for {platform} platform.
    It should be for {audience} audience.
    (Max 15 words)
    """
    pass


# just an arbitrary  function to demonstrate the streaming... will be some websockets code in the real world
tokens=[]
def capture_stream_func(new_token:str):
    tokens.append(new_token)

# if we want to capture the stream, we need to wrap the execution into StreamingContext...
# this will allow us to capture the stream even if the prompt call is hidden inside higher level method
# only the prompts marked with capture_stream will be captured here
with StreamingContext(stream_to_stdout=True, callback=capture_stream_func):
    result = await run_prompt()
    print("Stream finished ... we can distinguish tokens thanks to alternating colors")


print("\nWe've captured",len(tokens),"tokens🎉\n")
print("Here is the result:")
print(result)
```
# 提示声明 {#prompt-declarations}
默认将整个函数文档字符串用作提示，也可显式标记提示所在的部分。

## 为提示编写文档 {#documenting-your-prompt}

可以通过使用语言标签 `<prompt>` 的代码块，指定文档哪一部分是提示定义：

``` python
@llm_prompt
def write_me_short_post(topic:str, platform:str="twitter", audience:str = "developers"):
    """
    Here is a good way to write a prompt as part of a function docstring, with additional documentation for devs.

    It needs to be a code block, marked as a `<prompt>` language
    ```<prompt>
    Write me a short header for my post about {topic} for {platform} platform.
    It should be for {audience} audience.
    (Max 15 words)
    ```
    Now only to code block above will be used as a prompt, and the rest of the docstring will be used as a description for developers.
    (It has also a nice benefit that IDE (like VS code) will display the prompt properly (not trying to parse it as markdown, and thus not showing new lines properly))
    """
    return
```

## 用对话消息编写提示 {#chat-messages-prompt}

对话模型的提示可以定义为一组消息模板，方法如下：

``` python
@llm_prompt
def simulate_conversation(human_input:str, agent_role:str="a pirate"):
    """
    ## System message
     - note the `:system` suffix inside the <prompt:_role_> tag


    ```<prompt:system>
    You are a {agent_role} hacker. You mus act like one.
    You reply always in code, using python or javascript code block...
    for example:

    ... do not reply with anything else.. just with code - respecting your role.
    ```
    # human message
    (we are using the real role that are enforced by the LLM - GPT supports system, assistant, user)
    ``` <prompt:user>
    Helo, who are you
    ```
    a reply:


    ``` <prompt:assistant>
    \``` python <<- escaping inner code block with \ that should be part of the prompt
    def hello():
        print("Argh... hello you pesky pirate")
    \```
    ```

    we can also add some history using placeholder
    ```<prompt:placeholder>
    {history}
    ```
    ```<prompt:user>
    {human_input}
    ```

    Now only to code block above will be used as a prompt, and the rest of the docstring will be used as a description for developers.
    (It has also a nice benefit that IDE (like VS code) will display the prompt properly (not trying to parse it as markdown, and thus not showing new lines properly))
    """
    pass

```

上面使用的是模型原生角色。对于 ChatGPT，它们包括 assistant、user 和 system。


# 可选段落 {#optional-sections}
- 可以将提示中的整个段落设为可选。
- 如果该段落缺少任何输入，则整段都不会渲染。

语法如下：

``` python
@llm_prompt
def prompt_with_optional_partials():
    """
    this text will be rendered always, but

    {? anything inside this block will be rendered only if all the {value}s parameters are not empty (None | "")   ?}

    you can also place it in between the words
    this too will be rendered{? , but
        this  block will be rendered only if {this_value} and {this_value}
        is not empty?} !
    """
```
# 输出解析器 {#output-parsers}

- llm_prompt 装饰器会根据输出类型自动尝试选择最合适的解析器；若没有设置，则返回原始字符串。
- 原生支持自动处理 list、dict 和 Pydantic 输出。

``` python
# this code example is complete and should run as it is

from langchain_decorators import llm_prompt

@llm_prompt
def write_name_suggestions(company_business:str, count:int)->list:
    """ Write me {count} good name suggestions for company that {company_business}
    """
    pass

write_name_suggestions(company_business="sells cookies", count=5)
```
## 更复杂的结构 {#more-complex-structures}

对于字典或 Pydantic，需要指定格式说明。
手动编写格式说明可能比较繁琐，可以让输出解析器根据 Pydantic 模型自动生成这些说明。

``` python
from langchain_decorators import llm_prompt
from pydantic import BaseModel, Field


class TheOutputStructureWeExpect(BaseModel):
    name:str = Field (description="The name of the company")
    headline:str = Field( description="The description of the company (for landing page)")
    employees:list[str] = Field(description="5-8 fake employee names with their positions")

@llm_prompt()
def fake_company_generator(company_business:str)->TheOutputStructureWeExpect:
    """ Generate a fake company that {company_business}
    {FORMAT_INSTRUCTIONS}
    """
    return

company = fake_company_generator(company_business="sells cookies")

# print the result nicely formatted
print("Company name: ",company.name)
print("company headline: ",company.headline)
print("company employees: ",company.employees)

```
# 将提示绑定到对象 {#binding-the-prompt-to-an-object}

``` python
from pydantic import BaseModel
from langchain_decorators import llm_prompt

class AssistantPersonality(BaseModel):
    assistant_name:str
    assistant_role:str
    field:str

    @property
    def a_property(self):
        return "whatever"

    def hello_world(self, function_kwarg:str=None):
        """
        We can reference any {field} or {a_property} inside our prompt... and combine it with {function_kwarg} in the method
        """


    @llm_prompt
    def introduce_your_self(self)->str:
        """
        ``` <prompt:system>
        You are an assistant named {assistant_name}.
        Your role is to act as {assistant_role}
        ```
        ```<prompt:user>
        Introduce your self (in less than 20 words)
        ```
        """


personality = AssistantPersonality(assistant_name="John", assistant_role="a pirate")

print(personality.introduce_your_self(personality))
```


# 更多示例 {#more-examples}

- [此 Colab 笔记本](https://colab.research.google.com/drive/1no-8WfeP6JaLD9yUtkPgym6x0G9ZYZOG#scrollTo=N4cf__D0E2Yk)包含以上示例和其他示例。
- 其中包括完全使用 LangChain Decorators 的 [ReAct 智能体的重新实现](https://colab.research.google.com/drive/1no-8WfeP6JaLD9yUtkPgym6x0G9ZYZOG#scrollTo=3bID5fryE2Yp)。
