# gre-fsrs-review (GRE FSRS 智能复习助手)

## 概述

帮助学生通过学而思国际GRE3000词背完单词，使用FSRS动态复习规则科学抗遗忘。

## 一句话介绍

**自动从学而思国际GRE网站获取你的单词和错题，按FSRS记忆曲线每天定时抽查，答对拉长间隔、答错加强复习，用苏格拉底引导帮你一步步想起来！**

---

## 🎯 触发关键词

- **抽查** - 启动随机抽查
- **小考** - 启动限时小考
- **复习** - 开始复习今日任务
- **抗遗忘** - 启动抗遗忘复习
- **设置时间** - 重新设置每日抽查时间
- **查看错题** - 查看已记录的错题库

---

## 🎬 完整工作流程

### 1. 首次安装（自动触发）

```
🦞 欢迎使用 GRE FSRS 智能复习助手！

我會每天定時抽查你的單詞和錯題，幫你科學抗遺忘～

請告訴我：你希望每天幾點進行抽查？
（例如：20:30、21:00、19:00）
```

→ 学生回复具体时间 → 创建Cron任务 → 发送确认

### 2. 数据获取（实时从学生账户抓取）

**每次抽查前自动执行：**

```
步骤1: Chrome Relay浏览器打开 https://gre.kmf.com/profile/wrong
       → 筛选"近7天"+"TC填空"科目
       → 获取学生错题列表

步骤2: 点击每道错题标题进入子页面
       → 提取完整题干
       → 提取所有选项（含中文释义）
       → 提取正确答案
       → 提取详细解析
       → 提取考点说明

步骤3: Chrome Relay浏览器打开 https://dict.kmf.com/word/record/today
       → 获取学生今日背的单词列表
       → 提取每个单词的中文释义
```

### 3. FSRS筛选（按算法排序）

```
复习优先级 = 错误次数 × (当前日期 - 上次复习日期)

优先考: 错误次数多 + 很久没复习的题目
其次考: 错误次数中等的题目
最后考: 最近刚错的题目
```

### 4. 发送抽查题目

- 显示完整题干
- 显示所有选项
- 等待学生作答

### 5. 苏格拉底引导（4级提示）

当学生回复"提示"时：
1. 💡 **提示1**：首字母 + 关键词
2. 💡 **提示2**：词根/词缀含义  
3. 💡 **提示3**：例句语境提示
4. ✅ **答案**：完整释义 + 谐音记忆

### 6. 记录结果并更新FSRS

| 作答结果 | FSRS更新 |
|----------|----------|
| 回答正确 ✅ | 间隔: 1→3→7→14→30天 |
| 回答错误 ❌ | 间隔重置为1天 |
| 完全忘记 😢 | 标记为最高优先级 |

---

## 功能详解

### 1. 数据获取（实时抓取）

使用Chrome Relay浏览器自动获取学生数据：

- **错题记录**: https://gre.kmf.com/profile/wrong
  - 筛选：近7天 + TC填空科目
  - 点击每道题获取：题干+选项+答案+解析+考点

- **背单词记录**: https://dict.kmf.com/word/record/today
  - 获取：单词+中文释义

### 2. FSRS动态复习算法

| 记忆状态 | 复习间隔 | 触发条件 |
|----------|----------|----------|
| 初次 | 1天 | 新导入 |
| 记住 | 3天 | 回答正确 |
| 记住 | 7天 | 连续2次正确 |
| 记住 | 14天 | 连续3次正确 |
| 记住 | 30天 | 连续4次正确 |
| 遗忘 | 1天 | 回答错误 |

---

## 📚 错题记录格式（标准）

每道错题包含：

```markdown
### 错题X: {题号}
- 来源: {题目来源}
- 题型: TC/RC/SE
- 题干: {完整题干}
- 选项: 
  - A. {英文} ({中文})
  - B. {英文} ({中文})
  - ...
- 答案: {正确答案}
- 中文: {中文释义}
- 解析: {详细解析}
- 考点: {考点说明}
- 错误次数: {N}次
- FSRS状态: {interval: N, next_review: YYYY-MM-DD, streak: N}
```

---

## 文件结构

```
gre-fsrs-review/
├── SKILL.md                    # 本文件
├── README.md                   # 一句话介绍
├── learning-memory.md          # 复习数据记录（模板）
├── references/
│   ├── fsrs-algorithm.md      # FSRS算法说明
│   ├── kmf-website.md        # 学而思网站数据格式
│   └── socratic-method.md     # 苏格拉底引导法
├── scripts/
│   ├── fetch_words.js         # 获取背单词记录
│   ├── fetch_wrong.js        # 获取错题记录
│   ├── fsrs.js               # FSRS算法实现
│   ├── generate_quiz.js      # 生成抽查题目
│   ├── init-cron.js          # 初始化定时任务
│   └── auto_fetch.js         # 自动抓取学生数据
├── assets/
│   ├── quiz_template.md      # 抽查模板
│   ├── reminder_template.md  # 定时提醒模板
│   └── init_prompt.md       # 初始化提示词
└── cron/
    └── daily-review.json     # 定时任务配置
```

---

## 安装

```bash
# 一句话安装
/skill install https://github.com/openclaw-skills/gre-fsrs-review
```

---

## 使用方法

### 首次安装
安装后会自动发送初始化消息，询问学生希望每天几点抽查。

### 手动触发命令

| 命令 | 说明 |
|------|------|
| 抽查 | 启动随机抽查（实时获取数据） |
| 小考 | 启动限时小考 |
| 复习 | 开始复习今日任务 |
| 抗遗忘 | 启动抗遗忘复习 |
| 设置时间 | 重新设置每日抽查时间 |
| 查看错题 | 查看已记录的错题库 |

---

## 示例对话

```
🦞: 抽查时间到！我来获取你的复习数据...

[Chrome Relay正在打开gre.kmf.com...]

✅ 获取到你的错题：
- 72w1qk (9次错误)
- a3w3zk (12次错误)
...

✅ 获取到你的单词：30个

---

开始抽查！

第1题: Although Thaler employs an innovative mode 
of analysis, his study offers yet another examination 
of quite (i)_____ ground...

A) unfamiliar  B) well-worked  C) fruitful
D) find       E) understand  F) reveal
G) accurate   H) new         I) recognizable

> 用户: 提示

💡 这道题考察的是「取同」关系
空前说 well-studied，空后说...

> 用户: B D H

✅ 正确！答案: well-worked / find / new
下次复习: 3天后 (2026-03-21)
```

---

## 重要说明

1. **数据实时获取**：不是用固定数据，而是每次从学生自己的账户实时抓取
2. **需要登录**：学生需要先登录gre.kmf.com和dict.kmf.com
3. **Chrome Relay**：使用浏览器自动化获取数据
4. **苏格拉底引导**：必须循序渐进，不能直接给答案

---

## 依赖

- Node.js 18+
- OpenClaw Framework
- Chrome/浏览器（Chrome Relay）

---

## License

MIT
