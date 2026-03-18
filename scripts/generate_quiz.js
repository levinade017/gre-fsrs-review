/**
 * generate_quiz.js - 生成抽查题目
 * 
 * 根据FSRS算法从单词和错题中生成复习队列
 * 
 * 使用方法: node generate_quiz.js [options]
 * 
 * Options:
 *   --type <type>       题目类型: word|wrong|mixed (默认: mixed)
 *   --count <number>    题目数量 (默认: 10)
 *   --words <path>      单词数据文件路径
 *   --wrong <path>      错题数据文件路径
 *   --output <path>     输出文件路径
 * 
 * 示例:
 *   node generate_quiz.js --type mixed --count 10 --words words.json --wrong wrong.json
 */

const fs = require('fs');
const { FSRS } = require('./fsrs.js');

// 命令行参数解析
const args = process.argv.slice(2);
const options = {
  type: 'mixed',
  count: 10,
  words: null,
  wrong: null,
  output: null
};

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--type' && args[i + 1]) {
    options.type = args[i + 1];
    i++;
  } else if (args[i] === '--count' && args[i + 1]) {
    options.count = parseInt(args[i + 1], 10);
    i++;
  } else if (args[i] === '--words' && args[i + 1]) {
    options.words = args[i + 1];
    i++;
  } else if (args[i] === '--wrong' && args[i + 1]) {
    options.wrong = args[i + 1];
    i++;
  } else if (args[i] === '--output' && args[i + 1]) {
    options.output = args[i + 1];
    i++;
  }
}

// FSRS 实例
const fsrs = new FSRS();

/**
 * 从单词数据生成抽查题目
 * @param {Array} words - 单词数组
 * @param {number} count - 题目数量
 * @returns {Array} 单词抽查题目
 */
function generateWordQuiz(words, count) {
  // 随机打乱
  const shuffled = [...words].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, Math.min(count, shuffled.length));
  
  return selected.map(word => ({
    type: 'word',
    id: word.word,
    question: `${word.word} (${word.phonetic || ''})`,
    hint_1: `首字母: ${word.word[0]}`,
    hint_2: `词根: ${extractRoot(word.word)}`,
    hint_3: `例句: ${word.example || '无例句'}`,
    answer: word.meaning,
    word: word.word,
    difficulty: word.difficulty || 5
  }));
}

/**
 * 从错题数据生成抽查题目
 * @param {Array} questions - 错题数组
 * @param {number} count - 题目数量
 * @returns {Array} 错题抽查题目
 */
function generateWrongQuiz(questions, count) {
  // 按错误次数排序，错的多的优先
  const sorted = [...questions].sort((a, b) => (b.wrong_count || 1) - (a.wrong_count || 1));
  const selected = sorted.slice(0, Math.min(count, sorted.length));
  
  return selected.map(q => {
    // 生成选项（打乱顺序）
    const options = q.options ? [...q.options].sort(() => Math.random() - 0.5) : [];
    
    return {
      type: 'wrong',
      id: q.id,
      question: q.question_text,
      options: options.map(o => `${o.id}) ${o.text}`),
      correct_answer: q.correct_answer,
      // 苏格拉底引导
      hints: [
        { level: 1, content: `回想一下：这道题考察的是什么知识点？` },
        { level: 2, content: `题目关键词: ${extractKeywords(q.question_text).join(', ')}` },
        { level: 3, content: `选项分析:\n${options.map(o => `${o.id}) ${o.text}`).join('\n')}` },
        { level: 4, content: q.explanation, answer: q.correct_answer }
      ],
      word: q.word,
      word_meaning: q.word_meaning,
      wrong_count: q.wrong_count
    };
  });
}

/**
 * 提取单词词根（简化版）
 * @param {string} word - 单词
 * @returns {string} 词根
 */
function extractRoot(word) {
  // 常见词根
  const roots = {
    'ab': '离开',
    'ad': '向',
    're': '回',
    'pre': '前',
    'dis': '分离',
    'un': '不',
    'mis': '错误',
    'over': '过度',
    'under': '在下',
    'inter': '之间',
    'trans': '跨越'
  };
  
  for (const [root, meaning] of Object.entries(roots)) {
    if (word.startsWith(root)) {
      return `${root} (${meaning})`;
    }
  }
  
  return '未知';
}

/**
 * 提取题目关键词
 * @param {string} text - 题目文本
 * @returns {Array} 关键词数组
 */
function extractKeywords(text) {
  const keywords = [];
  
  // 检测题型
  if (/blank/i.test(text)) keywords.push('填空题');
  if (/similar|opposite/i.test(text)) keywords.push('类比/反义');
  if (/reading|comprehension/i.test(text)) keywords.push('阅读');
  
  return keywords;
}

/**
 * 生成混合抽查
 * @param {Object} data - 数据对象
 * @param {number} count - 总题目数
 * @returns {Array} 混合题目
 */
function generateMixedQuiz(data, count) {
  const halfCount = Math.floor(count / 2);
  const wordQuiz = data.words ? generateWordQuiz(data.words, halfCount) : [];
  const wrongQuiz = data.wrong ? generateWrongQuiz(data.wrong, count - halfCount) : [];
  
  // 合并并打乱
  return [...wordQuiz, ...wrongQuiz].sort(() => Math.random() - 0.5);
}

/**
 * 生成苏格拉底式引导文本
 * @param {Object} quiz - 题目对象
 * @param {number} hintLevel - 提示级别
 * @returns {string} 引导文本
 */
function generateSocraticHint(quiz, hintLevel) {
  if (quiz.type === 'word') {
    // 单词引导
    if (hintLevel === 1) return quiz.hint_1;
    if (hintLevel === 2) return quiz.hint_2;
    if (hintLevel === 3) return quiz.hint_3;
    return `答案: ${quiz.answer}`;
  } else {
    // 错题引导
    const hint = quiz.hints?.find(h => h.level === hintLevel);
    return hint?.content || '';
  }
}

/**
 * 主函数
 */
function main() {
  console.log('📝 生成抽查题目...\n');
  console.log(`类型: ${options.type}, 数量: ${options.count}`);
  
  // 加载数据
  let wordsData = [];
  let wrongData = [];
  
  if (options.words && fs.existsSync(options.words)) {
    const data = JSON.parse(fs.readFileSync(options.words, 'utf8'));
    wordsData = data.words || [];
    console.log(`加载单词: ${wordsData.length}个`);
  }
  
  if (options.wrong && fs.existsSync(options.wrong)) {
    const data = JSON.parse(fs.readFileSync(options.wrong, 'utf8'));
    wrongData = data.questions || [];
    console.log(`加载错题: ${wrongData.length}道`);
  }
  
  // 生成题目
  let quizzes = [];
  
  if (options.type === 'word') {
    quizzes = generateWordQuiz(wordsData, options.count);
  } else if (options.type === 'wrong') {
    quizzes = generateWrongQuiz(wrongData, options.count);
  } else {
    quizzes = generateMixedQuiz({ words: wordsData, wrong: wrongData }, options.count);
  }
  
  console.log(`\n✅ 生成题目: ${quizzes.length}道`);
  
  // 显示题目
  console.log('\n📋 题目预览:');
  quizzes.forEach((q, i) => {
    console.log(`  ${i + 1}. [${q.type}] ${q.question.substring(0, 40)}...`);
  });
  
  // 输出到文件
  if (options.output) {
    const outputData = {
      type: options.type,
      count: quizzes.length,
      generated_at: new Date().toISOString(),
      quizzes: quizzes
    };
    fs.writeFileSync(options.output, JSON.stringify(outputData, null, 2));
    console.log(`\n✅ 已保存到: ${options.output}`);
  }
  
  return quizzes;
}

// 导出模块
module.exports = { 
  generateWordQuiz, 
  generateWrongQuiz, 
  generateMixedQuiz,
  generateSocraticHint 
};

// 直接运行
if (require.main === module) {
  main();
}
