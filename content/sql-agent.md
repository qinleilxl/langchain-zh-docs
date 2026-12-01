---
title: Build a SQL agent
titleZh: 构建 SQL 智能体
source: https://docs.langchain.com/oss/python/langchain/sql-agent
status: translated
---

> ## 文档索引
> 完整文档索引见：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可从索引查找上游文档的所有页面。

# 构建 SQL 智能体

## 概览 {#overview}

本教程介绍如何使用 LangChain 的[智能体（agent）](https://docs.langchain.com/oss/python/langchain/agents.md)回答与 SQL 数据库内容有关的问题。

整体流程如下：

1. 从数据库获取可用的表及其结构。
2. 判断哪些表与问题有关。
3. 读取相关表的结构（schema）。
4. 根据问题和表结构生成查询。
5. 用大语言模型复查查询，找出常见错误。
6. 执行查询并取得结果。
7. 根据数据库引擎返回的错误修正查询，直到执行成功。
8. 根据查询结果组织回答。

> [!WARNING]
>
> 构建针对 SQL 数据库的问答系统需要执行由模型生成的 SQL 查询，这本身有风险。务必按智能体的实际需要，将数据库连接权限限制在最小范围内。这样可以降低风险，但无法完全消除模型驱动系统的风险。

### 相关概念 {#concepts}

本教程涉及以下概念：

- 读取 SQL 数据库的[工具（tools）](https://docs.langchain.com/oss/python/langchain/tools.md)
- LangChain [智能体](https://docs.langchain.com/oss/python/langchain/agents.md)
- [人在回路（human-in-the-loop）](https://docs.langchain.com/oss/python/langchain/human-in-the-loop.md)流程

## 准备工作 {#setup}

**1. 安装依赖**

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install langchain langgraph
```

**2. 配置 LangSmith**

配置 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-sql-agent)，用于查看链（chain）或智能体内部发生了什么。然后设置以下环境变量：

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_TRACING="true"
export LANGSMITH_API_KEY="..."
```

## 构建 SQL 智能体 {#build-your-sql-agent}

**1. 选择大语言模型（LLM）**

请选择支持[工具调用（tool calling）](https://docs.langchain.com/oss/python/integrations/providers/overview.md)的模型：

> [tab] OpenAI
>
> 参阅 [OpenAI 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/openai/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[openai]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[openai]"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
>
> os.environ["OPENAI_API_KEY"] = "sk-..."
>
> model = init_chat_model("gpt-6.1-sol")
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_openai import ChatOpenAI
>
> os.environ["OPENAI_API_KEY"] = "sk-..."
>
> model = ChatOpenAI(model="gpt-6.1-sol")
> ```

> [tab] Anthropic
>
> 参阅 [Anthropic 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/anthropic/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[anthropic]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[anthropic]"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
>
> os.environ["ANTHROPIC_API_KEY"] = "sk-..."
>
> model = init_chat_model("claude-sonnet-4-6")
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_anthropic import ChatAnthropic
>
> os.environ["ANTHROPIC_API_KEY"] = "sk-..."
>
> model = ChatAnthropic(model="claude-sonnet-4-6")
> ```

> [tab] Azure
>
> 参阅 [Azure 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/azure_chat_openai/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[openai]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[openai]"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
>
> os.environ["AZURE_OPENAI_API_KEY"] = "..."
> os.environ["AZURE_OPENAI_ENDPOINT"] = "..."
> os.environ["OPENAI_API_VERSION"] = "2025-03-01-preview"
>
> model = init_chat_model(
>     "azure_openai:gpt-6.1-sol",
>     azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
> )
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_openai import AzureChatOpenAI
>
> os.environ["AZURE_OPENAI_API_KEY"] = "..."
> os.environ["AZURE_OPENAI_ENDPOINT"] = "..."
> os.environ["OPENAI_API_VERSION"] = "2025-03-01-preview"
>
> model = AzureChatOpenAI(
>     model="gpt-6.1-sol",
>     azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"]
> )
> ```

> [tab] Google Gemini
>
> 参阅 [Google GenAI 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[google-genai]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[google-genai]"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
>
> os.environ["GOOGLE_API_KEY"] = "..."
>
> model = init_chat_model("google_genai:gemini-4-hydrogen")
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_google_genai import ChatGoogleGenerativeAI
>
> os.environ["GOOGLE_API_KEY"] = "..."
>
> model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")
> ```

> [tab] AWS Bedrock
>
> 参阅 [AWS Bedrock 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/bedrock/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[aws]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[aws]"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.chat_models import init_chat_model
>
> # Follow the steps here to configure your credentials:
> # https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html
>
> model = init_chat_model(
>     "us.anthropic.claude-sonnet-4-6",
>     model_provider="bedrock_converse",
> )
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_aws import ChatBedrock
>
> model = ChatBedrock(model="us.anthropic.claude-sonnet-4-6")
> ```

> [tab] HuggingFace
>
> 参阅 [HuggingFace 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/huggingface/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[huggingface]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[huggingface]"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
>
> os.environ["HUGGINGFACEHUB_API_TOKEN"] = "hf_..."
>
> model = init_chat_model(
>     "microsoft/Phi-3-mini-4k-instruct",
>     model_provider="huggingface",
>     temperature=0.7,
>     max_tokens=1024,
> )
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_huggingface import ChatHuggingFace, HuggingFaceEndpoint
>
> os.environ["HUGGINGFACEHUB_API_TOKEN"] = "hf_..."
>
> llm = HuggingFaceEndpoint(
>     repo_id="microsoft/Phi-3-mini-4k-instruct",
>     temperature=0.7,
>     max_length=1024,
> )
> model = ChatHuggingFace(llm=llm)
> ```

> [tab] OpenRouter
>
> 参阅 [OpenRouter 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/openrouter/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain-openrouter"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain-openrouter"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
>
> os.environ["OPENROUTER_API_KEY"] = "sk-..."
>
> model = init_chat_model(
>     "auto",
>     model_provider="openrouter",
> )
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_openrouter import ChatOpenRouter
>
> os.environ["OPENROUTER_API_KEY"] = "sk-..."
>
> model = ChatOpenRouter(model="auto")
> ```

以下示例中的输出使用 OpenAI 模型生成。

**2. 配置数据库**

本教程使用 [SQLite 数据库](https://www.sqlitetutorial.net/sqlite-sample-database/)。SQLite 是轻量级数据库，配置和使用都很方便。这里加载的示例数据库 `chinook` 模拟了一家数字媒体商店。

为方便下载，示例数据库（`Chinook.db`）托管在公开的 Google Cloud Storage（GCS）存储桶中。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import pathlib
import requests

url = "https://storage.googleapis.com/benchmarks-artifacts/chinook/Chinook.db"
local_path = pathlib.Path("Chinook.db")

if local_path.exists():
    print(f"{local_path} already exists, skipping download.")
else:
    response = requests.get(url, timeout=60)
    if response.status_code == 200:
        local_path.write_bytes(response.content)
        print(f"File downloaded and saved as {local_path}")
    else:
        print(f"Failed to download the file. Status code: {response.status_code}")
```

我们用 Python 内置的 `sqlite3` 模块与数据库交互：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import sqlite3

con = sqlite3.connect("Chinook.db")
cursor = con.cursor()

cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
tables = [row[0] for row in cursor.fetchall() if not row[0].startswith("sqlite_")]

print("Dialect: sqlite")
print(f"Available tables: {tables}")

cursor.execute("SELECT * FROM Artist LIMIT 5;")
print(f"Sample output: {cursor.fetchall()}")
con.close()
```

```
Dialect: sqlite
Available tables: ['Album', 'Artist', 'Customer', 'Employee', 'Genre', 'Invoice', 'InvoiceLine', 'MediaType', 'Playlist', 'PlaylistTrack', 'Track']
Sample output: [(1, 'AC/DC'), (2, 'Accept'), (3, 'Aerosmith'), (4, 'Alanis Morissette'), (5, 'Alice In Chains')]
```

**3. 添加与数据库交互的工具**

> [!WARNING]
>
> 以下数据库工具只是用于演示的简单封装，未做安全加固，不适用于生产环境。请严格限制数据库权限，并在执行模型生成的 SQL 之前，加入适合具体应用的校验。

使用 `langchain.tools` 的 `@tool` 装饰器，可以把数据库操作轻量封装成[工具](https://docs.langchain.com/oss/python/langchain/tools.md)：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import sqlite3
from langchain.tools import tool

# Below are minimal tools for demonstration purposes.
# They are not intended to be secure or for production use.

@tool
def sql_db_list_tables() -> str:
    """Input is an empty string, output is a comma-separated list of tables in the database."""
    con = sqlite3.connect("Chinook.db")
    try:
        cursor = con.cursor()
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
        tables = [row[0] for row in cursor.fetchall() if not row[0].startswith("sqlite_")]
        return ", ".join(tables)
    finally:
        con.close()

@tool
def sql_db_schema(table_names: str) -> str:
    """Input to this tool is a comma-separated list of tables, output is the schema and sample rows for those tables.
    Be sure that the tables actually exist by calling sql_db_list_tables first!
    Example Input: table1, table2, table3"""
    con = sqlite3.connect("Chinook.db")
    try:
        cursor = con.cursor()
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
        valid_tables = {row[0] for row in cursor.fetchall() if not row[0].startswith("sqlite_")}
        results = []
        for table in table_names.split(","):
            table = table.strip()
            if table not in valid_tables:
                results.append(f"Error: table_names {{{table!r}}} not found in database")
                continue
            cursor.execute("SELECT sql FROM sqlite_master WHERE type='table' AND name=?;", (table,))
            schema_row = cursor.fetchone()
            if schema_row:
                results.append(schema_row[0])
                try:
                    quoted_table = '"' + table.replace('"', '""') + '"'
                    cursor.execute(f"SELECT * FROM {quoted_table} LIMIT 3;")
                    rows = cursor.fetchall()
                    if rows:
                        col_names = [description[0] for description in cursor.description]
                        results.append(
                            f"/*\n3 rows from {table} table:\n"
                            + "\t".join(col_names)
                            + "\n"
                            + "\n".join("\t".join(str(x) for x in row) for row in rows)
                            + "\n*/"
                        )
                except Exception as e:
                    results.append(f"Error fetching sample rows: {e}")
        return "\n\n".join(results)
    finally:
        con.close()

@tool
def sql_db_query(query: str) -> str:
    """Input to this tool is a detailed and correct SQL query, output is a result from the database.
    If the query is not correct, an error message will be returned.
    If an error is returned, rewrite the query, check the query, and try again.
    If you encounter an issue with Unknown column 'xxxx' in 'field list', use sql_db_schema to query the correct table fields."""
    con = sqlite3.connect("Chinook.db")
    try:
        cursor = con.cursor()
        cursor.execute(query)
        res = cursor.fetchall()
        return str(res)
    except Exception as e:
        return f"Error: {e}"
    finally:
        con.close()

@tool
def sql_db_query_checker(query: str) -> str:
    """Use this tool to double check if your query is correct before executing it.
    Always use this tool before executing a query with sql_db_query!"""
    trigger_prompt = """{query}
Double check the sqlite query above for common mistakes, including:
- Using NOT IN with NULL values
- Using UNION when UNION ALL should have been used
- Using BETWEEN for exclusive ranges
- Data type mismatch in predicates
- Properly quoting identifiers
- Using the correct number of arguments for functions
- Casting to the correct data type
- Using the proper columns for joins

If there are any of the above mistakes, rewrite the query. If there are no mistakes, just reproduce the original query.

Output the final SQL query only.

SQL Query: """.format(query=query)

    response = model.invoke(trigger_prompt)
    return response.text.strip()

tools = [sql_db_list_tables, sql_db_schema, sql_db_query, sql_db_query_checker]

# Use a distinct loop variable so it does not shadow the `tool` decorator.
for t in tools:
    print(f"{t.name}: {t.description}\n")
```

```
sql_db_query: Input to this tool is a detailed and correct SQL query, output is a result from the database.
    If the query is not correct, an error message will be returned.
    If an error is returned, rewrite the query, check the query, and try again.
    If you encounter an issue with Unknown column 'xxxx' in 'field list', use sql_db_schema to query the correct table fields.

sql_db_schema: Input to this tool is a comma-separated list of tables, output is the schema and sample rows for those tables.
    Be sure that the tables actually exist by calling sql_db_list_tables first!
    Example Input: table1, table2, table3

sql_db_list_tables: Input is an empty string, output is a comma-separated list of tables in the database.

sql_db_query_checker: Use this tool to double check if your query is correct before executing it.
    Always use this tool before executing a query with sql_db_query!
```

**4. 创建智能体**

用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 可以用很少的代码构建一个 [ReAct 智能体](https://arxiv.org/pdf/2210.03629)。智能体理解请求并生成 SQL 语句，再由工具执行。如果执行出错，工具会把报错信息返回给模型。模型结合原请求和报错重新生成语句。这个过程可以反复进行，直到查询成功或达到迭代上限。把错误信息作为反馈交给模型，是一种有效的做法。

初始化智能体时，通过明确的系统提示词（system prompt）定制其行为：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
system_prompt = """
You are an agent designed to interact with a SQL database.
Given an input question, create a syntactically correct {dialect} query to run,
then look at the results of the query and return the answer. Unless the user
specifies a specific number of examples they wish to obtain, always limit your
query to at most {top_k} results.

You can order the results by a relevant column to return the most interesting
examples in the database. Never query for all the columns from a specific table,
only ask for the relevant columns given the question.

You MUST double check your query before executing it. If you get an error while
executing a query, rewrite the query and try again.

DO NOT make any DML statements (INSERT, UPDATE, DELETE, DROP etc.) to the
database.

To start you should ALWAYS look at the tables in the database to see what you
can query. Do NOT skip this step.

Then you should query the schema of the most relevant tables.
""".format(
    dialect="sqlite",
    top_k=5,
)
```

然后用模型、工具和提示词创建智能体：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent


agent = create_agent(
    model,
    tools,
    system_prompt=system_prompt,
)
```

**5. 运行智能体**

用一个示例查询来运行智能体，并观察它的行为：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
question = "Which genre on average has the longest tracks?"

stream = agent.stream_events(
    {"messages": [{"role": "user", "content": question}]},
    version="v3",
)
for kind, item in stream.interleave("messages", "tool_calls"):
    if kind == "messages":
        for token in item.text:
            print(token, end="", flush=True)
    elif kind == "tool_calls":
        print(f"\nTool call: {item.tool_name}({item.input})")
        for delta in item.output_deltas:
            print(delta, end="", flush=True)
        print(f"\nTool result: {item.output}")

final_state = stream.output
```

```
================================ Human Message =================================

Which genre on average has the longest tracks?
================================== Ai Message ==================================
Tool Calls:
  sql_db_list_tables (call_BQsWg8P65apHc8BTJ1NPDvnM)
 Call ID: call_BQsWg8P65apHc8BTJ1NPDvnM
  Args:
================================= Tool Message =================================
Name: sql_db_list_tables

Album, Artist, Customer, Employee, Genre, Invoice, InvoiceLine, MediaType, Playlist, PlaylistTrack, Track
================================== Ai Message ==================================
Tool Calls:
  sql_db_schema (call_i89tjKECFSeERbuACYm4w0cU)
 Call ID: call_i89tjKECFSeERbuACYm4w0cU
  Args:
    table_names: Track, Genre
================================= Tool Message =================================
Name: sql_db_schema


CREATE TABLE "Genre" (
	"GenreId" INTEGER NOT NULL,
	"Name" NVARCHAR(120),
	PRIMARY KEY ("GenreId")
)

/*
3 rows from Genre table:
GenreId	Name
1	Rock
2	Jazz
3	Metal
*/


CREATE TABLE "Track" (
	"TrackId" INTEGER NOT NULL,
	"Name" NVARCHAR(200) NOT NULL,
	"AlbumId" INTEGER,
	"MediaTypeId" INTEGER NOT NULL,
	"GenreId" INTEGER,
	"Composer" NVARCHAR(220),
	"Milliseconds" INTEGER NOT NULL,
	"Bytes" INTEGER,
	"UnitPrice" NUMERIC(10, 2) NOT NULL,
	PRIMARY KEY ("TrackId"),
	FOREIGN KEY("MediaTypeId") REFERENCES "MediaType" ("MediaTypeId"),
	FOREIGN KEY("GenreId") REFERENCES "Genre" ("GenreId"),
	FOREIGN KEY("AlbumId") REFERENCES "Album" ("AlbumId")
)

/*
3 rows from Track table:
TrackId	Name	AlbumId	MediaTypeId	GenreId	Composer	Milliseconds	Bytes	UnitPrice
1	For Those About To Rock (We Salute You)	1	1	1	Angus Young, Malcolm Young, Brian Johnson	343719	11170334	0.99
2	Balls to the Wall	2	2	1	U. Dirkschneider, W. Hoffmann, H. Frank, P. Baltes, S. Kaufmann, G. Hoffmann	342562	5510424	0.99
3	Fast As a Shark	3	2	1	F. Baltes, S. Kaufman, U. Dirkscneider & W. Hoffman	230619	3990994	0.99
*/
================================== Ai Message ==================================
Tool Calls:
  sql_db_query_checker (call_G64yYm6R6UauiVPCXJZMA49b)
 Call ID: call_G64yYm6R6UauiVPCXJZMA49b
  Args:
    query: SELECT Genre.Name, AVG(Track.Milliseconds) AS AverageLength FROM Track INNER JOIN Genre ON Track.GenreId = Genre.GenreId GROUP BY Genre.Name ORDER BY AverageLength DESC LIMIT 5;
================================= Tool Message =================================
Name: sql_db_query_checker

SELECT Genre.Name, AVG(Track.Milliseconds) AS AverageLength FROM Track INNER JOIN Genre ON Track.GenreId = Genre.GenreId GROUP BY Genre.Name ORDER BY AverageLength DESC LIMIT 5;
================================== Ai Message ==================================
Tool Calls:
  sql_db_query (call_AnO3SrhD0ODJBxh6dHMwvHwZ)
 Call ID: call_AnO3SrhD0ODJBxh6dHMwvHwZ
  Args:
    query: SELECT Genre.Name, AVG(Track.Milliseconds) AS AverageLength FROM Track INNER JOIN Genre ON Track.GenreId = Genre.GenreId GROUP BY Genre.Name ORDER BY AverageLength DESC LIMIT 5;
================================= Tool Message =================================
Name: sql_db_query

[('Sci Fi & Fantasy', 2911783.0384615385), ('Science Fiction', 2625549.076923077), ('Drama', 2575283.78125), ('TV Shows', 2145041.0215053763), ('Comedy', 1585263.705882353)]
================================== Ai Message ==================================

On average, the genre with the longest tracks is "Sci Fi & Fantasy" with an average track length of approximately 2,911,783 milliseconds. This is followed by "Science Fiction," "Drama," "TV Shows," and "Comedy."
```

智能体正确写出了查询，先检查再执行，最后根据查询结果回答。

> [!NOTE]
>
> 可在 [LangSmith 追踪记录](https://smith.langchain.com/public/cd2ce887-388a-4bb1-a29d-48208ce50d15/r)中查看这次运行的所有细节，包括执行步骤、调用的工具和模型收到的提示词。

**6. 在 Studio 中运行（可选）**

[Studio](https://docs.langchain.com/langsmith/studio.md)提供客户端侧的交互循环和记忆功能，可以用聊天界面查询数据库。你可以问“这个数据库的结构是什么？”或“给我看排名前 5 位客户的发票”。界面会显示生成的 SQL 命令及执行结果。操作方式如下。

> [accordion] 在 Studio 中运行智能体
>
> 除了前面提到的软件包，还需要执行以下步骤：
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U langgraph-cli[inmem]>=0.4.0
> ```
>
> 在要运行应用的目录中创建 `langgraph.json`，内容如下：
>
> ```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {
>   "dependencies": ["."],
>   "graphs": {
>       "agent": "./sql_agent.py:agent",
>       "graph": "./sql_agent_langgraph.py:graph"
>   },
>   "env": ".env"
> }
> ```
>
> 创建 `sql_agent.py`，写入以下内容：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # sql_agent.py for studio
> import pathlib
> import sqlite3
>
> import requests
> from langchain.agents import create_agent
> from langchain.chat_models import init_chat_model
> from langchain.tools import tool
>
> # Initialize an LLM
> model = init_chat_model("openai:gpt-6.1-sol")
>
> # Get the database, store it locally
> url = "https://storage.googleapis.com/benchmarks-artifacts/chinook/Chinook.db"
> local_path = pathlib.Path("Chinook.db")
>
> if local_path.exists():
>     print(f"{local_path} already exists, skipping download.")
> else:
>     response = requests.get(url, timeout=60)
>     if response.status_code == 200:
>         local_path.write_bytes(response.content)
>         print(f"File downloaded and saved as {local_path}")
>     else:
>         print(f"Failed to download the file. Status code: {response.status_code}")
>
> # Below are minimal tools for demonstration purposes.
>
> @tool
> def sql_db_list_tables() -> str:
>     """Input is an empty string, output is a comma-separated list of tables in the database."""
>     con = sqlite3.connect("Chinook.db")
>     try:
>         cursor = con.cursor()
>         cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
>         tables = [row[0] for row in cursor.fetchall() if not row[0].startswith("sqlite_")]
>         return ", ".join(tables)
>     finally:
>         con.close()
>
> @tool
> def sql_db_schema(table_names: str) -> str:
>     """Input to this tool is a comma-separated list of tables, output is the schema and sample rows for those tables.
>     Be sure that the tables actually exist by calling sql_db_list_tables first!
>     Example Input: table1, table2, table3"""
>     con = sqlite3.connect("Chinook.db")
>     try:
>         cursor = con.cursor()
>         cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
>         valid_tables = {row[0] for row in cursor.fetchall() if not row[0].startswith("sqlite_")}
>         results = []
>         for table in table_names.split(","):
>             table = table.strip()
>             if table not in valid_tables:
>                 results.append(f"Error: table_names {{{table!r}}} not found in database")
>                 continue
>             cursor.execute("SELECT sql FROM sqlite_master WHERE type='table' AND name=?;", (table,))
>             schema_row = cursor.fetchone()
>             if schema_row:
>                 results.append(schema_row[0])
>                 try:
>                     quoted_table = '"' + table.replace('"', '""') + '"'
>                     cursor.execute(f"SELECT * FROM {quoted_table} LIMIT 3;")
>                     rows = cursor.fetchall()
>                     if rows:
>                         col_names = [description[0] for description in cursor.description]
>                         results.append(
>                             f"/*\n3 rows from {table} table:\n"
>                             + "\t".join(col_names)
>                             + "\n"
>                             + "\n".join("\t".join(str(x) for x in row) for row in rows)
>                             + "\n*/"
>                         )
>                 except Exception as e:
>                     results.append(f"Error fetching sample rows: {e}")
>         return "\n\n".join(results)
>     finally:
>         con.close()
>
> @tool
> def sql_db_query(query: str) -> str:
>     """Input to this tool is a detailed and correct SQL query, output is a result from the database.
>     If the query is not correct, an error message will be returned.
>     If an error is returned, rewrite the query, check the query, and try again.
>     If you encounter an issue with Unknown column 'xxxx' in 'field list', use sql_db_schema to query the correct table fields."""
>     con = sqlite3.connect("Chinook.db")
>     try:
>         cursor = con.cursor()
>         cursor.execute(query)
>         res = cursor.fetchall()
>         return str(res)
>     except Exception as e:
>         return f"Error: {e}"
>     finally:
>         con.close()
>
> @tool
> def sql_db_query_checker(query: str) -> str:
>     """Use this tool to double check if your query is correct before executing it.
>     Always use this tool before executing a query with sql_db_query!"""
>     trigger_prompt = """{query}
> Double check the sqlite query above for common mistakes, including:
> - Using NOT IN with NULL values
> - Using UNION when UNION ALL should have been used
> - Using BETWEEN for exclusive ranges
> - Data type mismatch in predicates
> - Properly quoting identifiers
> - Using the correct number of arguments for functions
> - Casting to the correct data type
> - Using the proper columns for joins
>
> If there are any of the above mistakes, rewrite the query. If there are no mistakes, just reproduce the original query.
>
> Output the final SQL query only.
>
> SQL Query: """.format(query=query)
>
>     response = model.invoke(trigger_prompt)
>     return response.text.strip()
>
> tools = [sql_db_list_tables, sql_db_schema, sql_db_query, sql_db_query_checker]
>
> # Use a distinct loop variable so it does not shadow the `tool` decorator.
> for t in tools:
>     print(f"{t.name}: {t.description}\n")
>
> # Use create_agent
> system_prompt = """
> You are an agent designed to interact with a SQL database.
> Given an input question, create a syntactically correct {dialect} query to run,
> then look at the results of the query and return the answer. Unless the user
> specifies a specific number of examples they wish to obtain, always limit your
> query to at most {top_k} results.
>
> You can order the results by a relevant column to return the most interesting
> examples in the database. Never query for all the columns from a specific table,
> only ask for the relevant columns given the question.
>
> You MUST double check your query before executing it. If you get an error while
> executing a query, rewrite the query and try again.
>
> DO NOT make any DML statements (INSERT, UPDATE, DELETE, DROP etc.) to the
> database.
>
> To start you should ALWAYS look at the tables in the database to see what you
> can query. Do NOT skip this step.
>
> Then you should query the schema of the most relevant tables.
> """.format(
>     dialect="sqlite",
>     top_k=5,
> )
>
> agent = create_agent(
>     model,
>     tools,
>     system_prompt=system_prompt,
> )
> ```

**7. 加入人工审核**

在执行智能体生成的 SQL 查询前，最好先检查是否会产生意外操作，或有没有效率问题。

LangChain 智能体支持内置的[人在回路中间件（human-in-the-loop middleware）](https://docs.langchain.com/oss/python/langchain/human-in-the-loop.md)，可对工具调用加入人工监督。下面配置智能体，使它准备调用 `sql_db_query` 时暂停，等待人工审核：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware # [!code highlight]
from langgraph.checkpoint.memory import InMemorySaver # [!code highlight]


agent = create_agent(
    model,
    tools,
    system_prompt=system_prompt,
    middleware=[ # [!code highlight]
        HumanInTheLoopMiddleware( # [!code highlight]
            interrupt_on={"sql_db_query": True}, # [!code highlight]
            description_prefix="Tool execution pending approval", # [!code highlight]
        ), # [!code highlight]
    ], # [!code highlight]
    checkpointer=InMemorySaver(), # [!code highlight]
)
```

> [!NOTE]
>
> 我们还为智能体添加了[检查点记录器（checkpointer）](https://docs.langchain.com/oss/python/langchain/short-term-memory.md)，使执行可以暂停后恢复。详细说明和可用的配置项见[人在回路指南](https://docs.langchain.com/oss/python/langchain/human-in-the-loop.md)。

现在运行智能体时，它会在执行 `sql_db_query` 前暂停，等待审核：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
question = "Which genre on average has the longest tracks?"
config = {"configurable": {"thread_id": "1"}} # [!code highlight]

stream = agent.stream_events( # [!code highlight]
    {"messages": [{"role": "user", "content": question}]},
    config, # [!code highlight]
    version="v3",
)
for kind, item in stream.interleave("messages", "tool_calls"):
    if kind == "messages":
        for token in item.text:
            print(token, end="", flush=True)
    elif kind == "tool_calls":
        print(f"\nTool call: {item.tool_name}({item.input})")
if stream.interrupted: # [!code highlight]
    print("INTERRUPTED:") # [!code highlight]
    interrupt = stream.interrupts[0] # [!code highlight]
    for request in interrupt.value["action_requests"]: # [!code highlight]
        print(request["description"]) # [!code highlight]
```

```
...

INTERRUPTED:
Tool execution pending approval

Tool: sql_db_query
Args: {'query': 'SELECT g.Name AS Genre, AVG(t.Milliseconds) AS AvgTrackLength FROM Track t JOIN Genre g ON t.GenreId = g.GenreId GROUP BY g.Name ORDER BY AvgTrackLength DESC LIMIT 1;'}
```

可以通过 [`Command`](https://docs.langchain.com/oss/python/langgraph/graph-api-send-command.md#combine-control-flow-and-state-updates-with-command)恢复执行，本例选择批准查询：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import Command # [!code highlight]

stream = agent.stream_events( # [!code highlight]
    Command(resume={"decisions": [{"type": "approve"}]}), # [!code highlight]
    config,
    version="v3",
)
for kind, item in stream.interleave("messages", "tool_calls"):
    if kind == "messages":
        for token in item.text:
            print(token, end="", flush=True)
    elif kind == "tool_calls":
        print(f"\nTool call: {item.tool_name}({item.input})")
if stream.interrupted:
    print("INTERRUPTED:")
    interrupt = stream.interrupts[0]
    for request in interrupt.value["action_requests"]:
        print(request["description"])
```

```
================================== Ai Message ==================================
Tool Calls:
  sql_db_query (call_7oz86Epg7lYRqi9rQHbZPS1U)
 Call ID: call_7oz86Epg7lYRqi9rQHbZPS1U
  Args:
    query: SELECT Genre.Name, AVG(Track.Milliseconds) AS AvgDuration FROM Track JOIN Genre ON Track.GenreId = Genre.GenreId GROUP BY Genre.Name ORDER BY AvgDuration DESC LIMIT 5;
================================= Tool Message =================================
Name: sql_db_query

[('Sci Fi & Fantasy', 2911783.0384615385), ('Science Fiction', 2625549.076923077), ('Drama', 2575283.78125), ('TV Shows', 2145041.0215053763), ('Comedy', 1585263.705882353)]
================================== Ai Message ==================================

The genre with the longest average track length is "Sci Fi & Fantasy" with an average duration of about 2,911,783 milliseconds, followed by "Science Fiction" and "Drama."
```

详见[人在回路指南](https://docs.langchain.com/oss/python/langchain/human-in-the-loop.md)。

## 后续步骤 {#next-steps}

如果需要更深入地定制，请参阅[直接使用 LangGraph 基础组件实现 SQL 智能体](https://docs.langchain.com/oss/python/langgraph/sql-agent.md)的教程。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/sql-agent.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
