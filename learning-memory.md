# GRE学习FSRS复习系统

## 系统说明
- **创建时间**: 2026-03-18
- **复习算法**: FSRS (Free Spaced Repetition Scheduler)
- **核心规则**: 遗忘→高频复习，记住→拉长周期

---

## FSRS复习算法

### 间隔规则
| 记忆状态 | 复习间隔 | 适用场景 |
|----------|----------|----------|
| 初次 | 1天 | 新导入的错题/单词 |
| 记住 | 3天 | 回答正确 |
| 记住 | 7天 | 连续2次正确 |
| 记住 | 14天 | 连续3次正确 |
| 记住 | 30天 | 连续4次正确 |
| 遗忘 | 重置1天 | 回答错误/忘记 |

### 复习优先级
1. **优先考**: 错误次数多 + 间隔时间长的
2. **其次考**: 错误次数中等
3. **最后考**: 错误次数少 + 最近刚错的

---

## 📚 蟀蟀的GRE错题库（7道完整记录）

### 错题1: 72w1qk
- **来源**: 学而思GRE最全填空题库
- **题型**: TC 六选二
- **题干**: The major _____ of much popular history is that it betrays no interest in making intellectual contributions to our understanding of an issue.
- **选项**: 
  - A. characteristic (特征)
  - B. shortcoming (缺点)
  - C. dilemma (困境)
  - D. quandary (困惑)
  - E. ploy (策略)
  - F. fault (错误)
- **答案**: **B F** (shortcoming/fault)
- **中文**: 缺点
- **解析**: 注意 betray 是"表现"的意思，后文是负评价，所以空格选负评价词即可。shortcoming 缺点，fault 错误。句意：大部分流行历史的缺点是它对为理解问题做出知识贡献不感兴趣。
- **错误次数**: 9次
- **FSRS状态**: { interval: 1, next_review: "2026-03-19", streak: 0 }

### 错题2: a3w3zk
- **来源**: 学而思GRE最全填空题库
- **题型**: TC 六选二
- **题干**: Not only was this writer content to leave the reading public in the dark, she seems to have _____ the role of trickster, seeding her works with apparent clues that led nowhere.
- **选项**: 
  - A. rejected (拒绝)
  - B. disdain (轻视)
  - C. relish (享受)
  - D. participated in (参与)
  - E. delight in (喜欢)
  - F. developed (发展)
- **答案**: **C E** (relish/delight in)
- **中文**: 享受、喜欢
- **解析**: Not only...but also 递进关系，后文说"seeding her works with apparent clues that led nowhere"（埋下明显线索却无处可寻），说明她享受这个角色。relish 享受，delight in 喜欢。句意：这位作家不仅满足于让读者蒙在鼓里，她似乎很喜欢扮演骗子的角色。
- **错误次数**: 12次
- **FSRS状态**: { interval: 1, next_review: "2026-03-19", streak: 0 }

### 错题3: 79w1pk
- **来源**: 学而思GRE最全填空题库
- **题型**: TC 六选二
- **题干**: Much of the literature of railroad seeks someone to _____, and it is thus replete with encomiums on entrepreneurs and managers.
- **选项**: 
  - A. indict (指控)
  - B. rehabilitate (修复)
  - C. exalt (赞美)
  - D. valorize (赞扬)
  - E. emulate (效仿)
  - F. excoriate (严厉批评)
- **答案**: **C D** (exalt/valorize)
- **中文**: 赞美、赞扬
- **解析**: thus reelcte with encomiums 说明空格要填入"表扬"的同义词。exalt 赞美，valorize 赞扬。句意：铁路文学的大部分内容都是在寻找值得赞美的人，因此充满了对企业家的赞誉。
- **错误次数**: 12次
- **FSRS状态**: { interval: 1, next_review: "2026-03-19", streak: 0 }

### 错题4: f8w1ok
- **来源**: 学而思GRE最全填空题库
- **题型**: TC 六选二
- **题干**: Though it may seem as if more than a century of _____ has made the electrical grid an all-encompassing web connecting the whole of the continent, many vast and beautiful areas remain without power.
- **选项**: 
  - A. refinement (精炼)
  - B. expansion (扩张)
  - C. ubiquity (普遍存在)
  - D. augmentation (增加)
  - E. omnipresence (无所不在)
  - F. isolation (隔离)
- **答案**: **B D** (expansion/augmentation)
- **中文**: 扩张、增加
- **解析**: 让步转折，后面说"many vast and beautiful areas remain without power"（许多广阔美丽的地区仍然没有电），所以前面应该说电力发展比较好。expansion 扩张，augmentation 增加。句意：虽然看起来经过一个多世纪的扩张，电网已经变成了一个覆盖整个大陆的网络，但许多广阔美丽的地区仍然没有电力。
- **错误次数**: 12次
- **FSRS状态**: { interval: 1, next_review: "2026-03-19", streak: 0 }

### 错题5: bcwank
- **来源**: 学而思GRE最全填空题库
- **题型**: TC 三空题
- **题干**: Although Thaler employs an innovative mode of analysis, his study offers yet another examination of quite (i)_____ ground—namely, the culture ideology of Norwegian-American preservationist writers in the early twentieth century. The history, literature, and changing internal dynamics of the Norwegian subculture in America constitute a particularly well-studied area. Anyone familiar with the authoritative work of scholars in the field will (ii)_____ little in Thaler's study that is (iii)_____.
- **选项**: 
  - Blank(i): A. unfamiliar / B. well-worked / C. fruitful
  - Blank(ii): A. find / B. understand / C. reveal
  - Blank(iii): A. accurate / B. new / C. recognizable
- **答案**: **B D H** (well-worked / find / new)
- **中文**: 精细研究的/发现/新颖的
- **解析**: 第一空对应后文的"particularly well-studied"，选 B；第二空对应"will (ii) little"，选 find；第三空对应 well-studied 选 new。句意：虽然Thaler采用了创新的分析方法，但他的研究仍然是对被充分研究过的领域的再次审视——即20世纪初挪威裔美国保护主义作家的文化意识形态。任何熟悉该领域权威著作的人都会发现Thaler的研究中几乎没有新内容。
- **考点**: 取同-解释说明 / 三空题
- **错误次数**: 15次
- **FSRS状态**: { interval: 1, next_review: "2026-03-19", streak: 0 }

### 错题6: a7w1lk
- **来源**: 学而思GRE最全填空题库
- **题型**: TC 双空题
- **题干**: Though many professional book reviewers would agree that criticism should be (i)_____ enterprise, a tendency to write (ii)_____ reviews has risen, partly out of the mistaken belief that sharing personal details will help reviewers stand out of the pack.
- **选项**: 
  - Blank(i): A. anonymous (匿名的) / B. evenhanded (公平的) / C. spirited (英勇的)
  - Blank(ii): A. scathing (严厉的) / B. confessional (自白的) / C. superficial (表面的)
- **答案**: **A E** (anonymous / confessional)
- **中文**: 匿名的/自白的
- **解析**: Though 前后反义，后文说"sharing personal details"（分享个人细节），对应 confessional，反义词是 anonymous。confessional 自白的，anonymous 匿名的。句意：尽管许多专业书评家认同评论应该匿名，但透露个人信息的评论已成为一种趋势。
- **考点**: 取反-让步转折 / 双空题
- **错误次数**: 22次
- **FSRS状态**: { interval: 1, next_review: "2026-03-19", streak: 0 }

### 错题7: 2bwaek
- **来源**: 2022年9月GRE机经
- **题型**: TC 单空五选一
- **题干**: Blake's reputation for weakness is _____: almost all who have worked with him say he is a disciplined, intellectually formidable, and very tough politician.
- **选项**: 
  - A. specious (虚假的)
  - B. pervasive (普遍的)
  - C. irreversible (不可逆的)
  - D. trivial (不重要的)
  - E. ambivalent (矛盾的)
- **答案**: **A** (specious)
- **中文**: 虚假的
- **解析**: 冒号后文说"he is a disciplined, intellectually formidable, and very tough politician"（他是一个守纪律、智慧超群、非常坚强的政治家），所以前面 reputation for weakness 是"虚假的"。specious 虚假的（看似正确实际错误）。句意：Blake软弱的名声是虚假的：几乎所有和他一起工作的人都说他是一个守纪律、有强大智力而且非常坚强的政治家。
- **考点**: 取同-解释说明 / 单空题
- **错误次数**: 26次
- **FSRS状态**: { interval: 1, next_review: "2026-03-19", streak: 0 }

---

## 📖 蟀蟀的背单词记录（30个）

| 单词 | 音标 | 释义 | 状态 |
|------|------|------|------|
| predictable | /prɪˈdɪktəbl/ | 可预见的;墨守成规的 | 新 |
| ignorance | /ˈɪɡnərəns/ | 无知，愚昧 | 新 |
| complexity | /kəmˈpleksəti/ | 复杂；复杂性 | 新 |
| contradict | /ˌkɒntrəˈdɪkt/ | 反驳，否定，与…矛盾 | 新 |
| controversial | /ˌkɒntrəˈvɜːʃl/ | 有争议的，引发争论的 | 新 |
| inconsistent | /ˌɪnkənˈsɪstənt/ | 不一致的，不稳定的 | 新 |
| diminish | /dɪˈmɪnɪʃ/ | 减少，削弱;贬低 | 新 |
| ambiguous | /æmˈbɪɡjuəs/ | 有歧义的，模棱两可的 | 新 |
| obscure | /əbˈskjʊə(r)/ | 晦涩难懂的;鲜为人知的 | 新 |
| indifferent | /ɪnˈdɪfərənt/ | 冷漠的 | 新 |
| exacerbate | /ɪɡˈzæspəbeɪt/ | 恶化，加剧 | 新 |
| innovate | /ˈɪnəveɪt/ | 革新；创新；改革 | 新 |
| diverse | /daɪˈvɜːs/ | 多样的，丰富的 | 新 |
| trivial | /ˈtrɪviəl/ | 琐碎的，微不足道的 | 新 |
| popularize | /ˈpɒpjələraɪz/ | 使受欢迎，使普及 | 新 |
| contentious | /kənˈtenʃəs/ | 引起争议的;好争吵的 | 新 |
| subtle | /ˈsʌtl/ | 微妙的，难以理解的;敏锐的 | 新 |
| ephemeral | /ɪˈfemərəl/ | 短暂的 | 新 |
| essential | /ɪˈsenʃl/ | 关键的 n.必需品 | 新 |
| original | /əˈrɪdʒənl/ | 最早的，最初的;原创的 | 新 |
| gratuitous | /ɡrəˈtjuːɪtəs/ | 无理由的，不必要的 | 新 |
| hypothetical | /ˌhaɪpəˈθetɪkl/ | 假设的，假定的 | 新 |
| interim | /ˈɪntərɪm/ | 过渡时期 adj.临时的 | 新 |
| mitigate | /ˈmɪtɪɡeɪt/ | 减轻，缓和 | 新 |
| mundane | /mʌnˈdeɪn/ | 世俗的，平凡的 | 新 |
| novel | /ˈnɒvl/ | 新奇的，小说 n.小说 | 新 |
| optional | /ˈɒpʃənl/ | 可选择的，非强制的 | 新 |
| phenomenon | /fəˈnɒmɪnən/ | 现象 | 新 |
| redundant | /rɪˈdʌndənt/ | 多余的，冗余的 | 新 |
| superficial | /ˌsuːpəˈfɪʃl/ | 表面的，肤浅的 | 新 |

---

## 🔄 复习状态更新记录

| 日期 | 题目 | 作答结果 | 更新后间隔 | 下次复习 |
|------|------|----------|------------|----------|
| 2026-03-18 | 72w1qk | 新导入 | 1天 | 2026-03-19 |
| 2026-03-18 | a3w3zk | 新导入 | 1天 | 2026-03-19 |
| 2026-03-18 | 79w1pk | 新导入 | 1天 | 2026-03-19 |
| 2026-03-18 | f8w1ok | 新导入 | 1天 | 2026-03-19 |
| 2026-03-18 | bcwank | 新导入 | 1天 | 2026-03-19 |
| 2026-03-18 | a7w1lk | 新导入 | 1天 | 2026-03-19 |
| 2026-03-18 | 2bwaek | 新导入 | 1天 | 2026-03-19 |

---

## 📋 待完成任务
- [x] 导入今日错题 (7道完整记录)
- [x] 导入今日单词 (30个)
- [ ] 启动每日复习提醒cron (20:30)
- [ ] 首次复习后更新FSRS状态
