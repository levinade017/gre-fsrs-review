/**
 * fetch_wrong.js - 获取错题记录
 * 
 * 从学而思GRE网站获取错题记录（近7天）
 * 
 * 使用方法: node fetch_wrong.js [options]
 * 
 * Options:
 *   --token <token>    登录Token
 *   --days <number>    获取天数 (默认7天)
 *   --output <path>    输出文件路径
 * 
 * 示例:
 *   node fetch_wrong.js --token abc123 --days 7 --output wrong.json
 */

const fs = require('fs');

// 配置
const API_BASE = 'https://gre.kmf.com/api/v1';
const DEFAULT_DAYS = 7;

// 命令行参数解析
const args = process.argv.slice(2);
const options = {
  token: null,
  days: DEFAULT_DAYS,
  output: null
};

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--token' && args[i + 1]) {
    options.token = args[i + 1];
    i++;
  } else if (args[i] === '--days' && args[i + 1]) {
    options.days = parseInt(args[i + 1], 10);
    i++;
  } else if (args[i] === '--output' && args[i + 1]) {
    options.output = args[i + 1];
    i++;
  }
}

/**
 * 获取错题记录
 * @param {string} token - 登录Token
 * @param {number} days - 获取天数
 * @returns {Promise<Object>} 错题数据
 */
async function fetchWrongQuestions(token, days = 7) {
  if (!token) {
    console.log('⚠️ 未提供Token，使用模拟数据');
    return getMockData();
  }

  try {
    const url = `${API_BASE}/profile/wrong?days=${days}&page=1&page_size=100`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    return data.data || data;
  } catch (error) {
    console.error('获取错题失败:', error.message);
    return getMockData();
  }
}

/**
 * 筛选近N天的错题
 * @param {Array} questions - 全部错题
 * @param {number} days - 天数
 * @returns {Array} 筛选后的错题
 */
function filterRecentQuestions(questions, days = 7) {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  
  return questions.filter(q => {
    const wrongTime = new Date(q.wrong_time);
    return wrongTime >= cutoffDate;
  });
}

/**
 * 按错误次数排序（错的多的优先）
 * @param {Array} questions - 错题数组
 * @returns {Array} 排序后的错题
 */
function sortByWrongCount(questions) {
  return [...questions].sort((a, b) => b.wrong_count - a.wrong_count);
}

/**
 * 获取错题复习队列
 * @param {Object} data - 错题数据
 * @returns {Array} 复习队列
 */
function getWrongReviewQueue(data) {
  if (!data || !data.wrong_questions) {
    return [];
  }

  const recentQuestions = filterRecentQuestions(data.wrong_questions, options.days);
  const sortedQuestions = sortByWrongCount(recentQuestions);

  return sortedQuestions.map(q => ({
    id: q.id,
    question_id: q.question_id,
    question_text: q.question_text,
    options: q.options,
    correct_answer: q.correct_answer,
    explanation: q.explanation,
    word: q.word,
    word_meaning: q.word_meaning,
    wrong_time: q.wrong_time,
    wrong_count: q.wrong_count
  }));
}

/**
 * 生成苏格拉底式引导问题
 * @param {Object} question - 错题对象
 * @returns {Array} 引导提示数组
 */
function generateHints(question) {
  const hints = [];
  
  // Hint 1: 回忆解题思路
  hints.push({
    level: 1,
    type: 'recall',
    content: '回想一下：这道题考察的是什么知识点？'
  });

  // Hint 2: 关键词提示
  const keywords = extractKeywords(question.question_text);
  if (keywords.length > 0) {
    hints.push({
      level: 2,
      type: 'keyword',
      content: `题目关键词: ${keywords.join(', ')}`
    });
  }

  // Hint 3: 选项分析
  hints.push({
    level: 3,
    type: 'options',
    content: '试着分析每个选项的含义：\n' + 
      question.options.map(o => `${o.id}) ${o.text}`).join('\n')
  });

  // Hint 4: 完整解析
  hints.push({
    level: 4,
    type: 'explanation',
    content: question.explanation,
    answer: question.correct_answer,
    word: question.word,
    meaning: question.word_meaning
  });

  return hints;
}

/**
 * 提取题目关键词
 * @param {string} text - 题目文本
 * @returns {Array} 关键词数组
 */
function extractKeywords(text) {
  // 简单的关键词提取
  const blanks = text.match(/_____+/g);
  if (blanks) {
    return ['填空题', `空格数: ${blanks.length}`];
  }
  
  // 检测题型
  const patterns = [
    { regex: /most\s+(similar|opposite)/i, type: '类比/反义题' },
    { regex: /sentence\s+completion/i, type: '句子补全' },
    { regex: /reading\s+comprehension/i, type: '阅读理解' },
    { regex: /text\s+completion/i, type: '文本补全' }
  ];

  for (const p of patterns) {
    if (p.regex.test(text)) {
      return [p.type];
    }
  }

  return [];
}

/**
 * 获取模拟错题数据
 */
function getMockData() {
  return {
    wrong_questions: [
      {
        id: 'q_001',
        question_id: 1001,
        question_text: 'The _______ nature of the debate made it difficult to reach a conclusion.',
        options: [
          { id: 'A', text: 'acrimonious' },
          { id: 'B', text: 'ambiguous' },
          { id: 'C', text: 'trivial' },
          { id: 'D', text: 'superficial' }
        ],
        correct_answer: 'A',
        explanation: '"acrimonious" 意为"激烈的、充满火药味的"，形容辩论激烈，难以达成结论。其他选项：ambiguous（模棱两可的）、trivial（琐碎的）、superficial（表面的）都不符合句意。',
        word: 'acrimonious',
        word_meaning: 'adj. 激烈的；充满火药味的',
        wrong_time: new Date().toISOString(),
        wrong_count: 2
      },
      {
        id: 'q_002',
        question_id: 1002,
        question_text: 'Despite the scientist\'s _______ findings, the academic community remained skeptical.',
        options: [
          { id: 'A', text: 'arcane' },
          { id: 'B', text: 'empirical' },
          { id: 'C', text: 'speculative' },
          { id: 'D', text: 'theoretical' }
        ],
        correct_answer: 'B',
        explanation: '"empirical" 意为"经验主义的、基于观察的"，指基于实际观察或实验的发现。其他选项：arcane（神秘的）、speculative（推测的）、theoretical（理论的）都不符合"尽管有...发现"仍被质疑的转折逻辑。',
        word: 'empirical',
        word_meaning: 'adj. 经验主义的；基于观察的',
        wrong_time: new Date(Date.now() - 86400000).toISOString(),
        wrong_count: 3
      },
      {
        id: 'q_003',
        question_id: 1003,
        question_text: 'The professor\'s lecture was so _______ that only a few students could follow it.',
        options: [
          { id: 'A', text: 'lucid' },
          { id: 'B', text: 'obscure' },
          { id: 'C', text: 'concise' },
          { id: 'D', text: 'coherent' }
        ],
        correct_answer: 'B',
        explanation: '"obscure" 意为"晦涩的、难懂的"，符合句意"讲座太晦涩以至于只有几个学生能跟上"。其他选项：lucid（清晰的）、concise（简洁的）、coherent（有逻辑的）都与句意相反。',
        word: 'obscure',
        word_meaning: 'adj. 晦涩的；难懂的；不出名的',
        wrong_time: new Date(Date.now() - 172800000).toISOString(),
        wrong_count: 1
      },
      {
        id: 'q_004',
        question_id: 1004,
        question_text: 'His _______ attitude toward the project frustrated his teammates.',
        options: [
          { id: 'A', text: 'diligent' },
          { id: 'B', text: 'apathetic' },
          { id: 'C', text: 'meticulous' },
          { id: 'D', text: 'enthusiastic' }
        ],
        correct_answer: 'B',
        explanation: '"apathetic" 意为"冷漠的、漠不关心的"，符合"他对项目的冷漠态度使队友沮丧"。其他选项：diligent（勤勉的）、meticulous（一丝不苟的）、enthusiastic（热情的）都与句意相反。',
        word: 'apathetic',
        word_meaning: 'adj. 冷漠的；无动于衷的',
        wrong_time: new Date(Date.now() - 259200000).toISOString(),
        wrong_count: 2
      }
    ],
    total: 4,
    page: 1,
    page_size: 20
  };
}

/**
 * 主函数
 */
async function main() {
  console.log('📝 获取错题记录...\n');
  
  const data = await fetchWrongQuestions(options.token, options.days);
  const reviewQueue = getWrongReviewQueue({ wrong_questions: data.wrong_questions || [] });

  console.log(`📊 近${options.days}天错题数: ${reviewQueue.length}`);
  
  // 显示错题列表
  console.log('\n📝 错题列表:');
  reviewQueue.forEach((q, index) => {
    console.log(`  ${index + 1}. [${q.word}] 错误${q.wrong_count}次 - ${q.question_text.substring(0, 50)}...`);
  });

  // 输出到文件
  if (options.output) {
    const outputData = {
      date: new Date().toISOString().split('T')[0],
      days: options.days,
      total: reviewQueue.length,
      questions: reviewQueue
    };
    fs.writeFileSync(options.output, JSON.stringify(outputData, null, 2));
    console.log(`\n✅ 已保存到: ${options.output}`);
  }

  return reviewQueue;
}

// 导出模块
module.exports = { fetchWrongQuestions, getWrongReviewQueue, generateHints, getMockData };

// 直接运行
if (require.main === module) {
  main().catch(console.error);
}
