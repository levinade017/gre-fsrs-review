# 抽查模板

## 单词抽查

```
🎯 GRE 单词抽查

请回忆以下单词的中文含义：

{{#each words}}
{{@index}}. **{{word}}** ({{phonetic}})
{{/each}}

---

回复数字选择：
- 回复 "1" 获取第1个单词的提示
- 回复 "2" 获取第2个单词的提示
...
- 回复 "答案" 查看所有正确答案
```

## 错题抽查

```
🎯 GRE 错题小考

{{#each questions}}
### 第{{@index}}题
{{question_text}}

{{#each options}}
{{this}}
{{/each}}

---
{{/each}}

---

回复 "1" 查看第1题提示
回复 "2" 查看第2题提示
...
回复 "答案" 查看完整解析
```

## 苏格拉底引导示例

### 单词引导流程

**题目**: aberrant
```
🦞 我知道这个单词，让我试试...
❌ 好像忘了...

提示1: 首字母是 "a"
❌ 还想不起来...

提示2: 词根是 "ab-" (离开)
❌ ...

提示3: 例句 - "The aberrant behavior shocked everyone."
这个单词意思是 "异常的、脱离常轨的"

✅ 记住了！
```

### 错题引导流程

```
🦞 第1题: The _______ nature of the debate...

请回想：这道题考察的是什么知识点？
> 我想想... 应该是关于描述辩论的形容词？

很好！再想想：题目中的关键词是什么？
> nature of the debate... 辩论的性质？

对了！辩论很激烈，应该选哪个词？
> acrimonious？

✅ 正确！acrimonious = 激烈的、充满火药味的
```

## 答案反馈模板

```
📊 抽查结果

单词:
{{#each word_results}}
- {{word}}: {{result}} ({{next_review}})
{{/each}}

错题:
{{#each wrong_results}}
- {{question_id}}: {{result}}
{{/each}}

📈 总体正确率: {{accuracy}}%

🔄 下次复习: {{next_review_date}}
```
