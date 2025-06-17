// src/lib/predefined-quiz.ts
/**
 * @fileOverview 预定义的人生大事测试题目。
 */

export interface PredefinedQuizQuestion {
  question: string;
  answers: string[]; // 供用户选择的答案选项
  correctAnswerIndex: number; // 正确答案在 answers 数组中的索引
  explanation: string; // 对正确答案或相关思考方向的解释
}

export const defaultQuizTitle = "人生大事准备度评测";

export const predefinedQuizQuestions: PredefinedQuizQuestion[] = [
  {
    question: "您认为理想的婚姻关系中，最重要的基石是什么？",
    answers: [
      "深厚的感情和爱情",
      "经济稳定和物质保障",
      "相似的价值观和生活目标",
      "双方家庭的认可和支持",
    ],
    correctAnswerIndex: 2,
    explanation: "虽然感情、经济和家庭支持都很重要，但相似的价值观和生活目标是维持长期稳定关系、共同克服困难、实现共同成长的核心基础。",
  },
  {
    question: "当与伴侣发生严重冲突时，您通常会如何应对？",
    answers: [
      "避免争吵，暂时搁置问题",
      "坚持自己的观点，直到对方让步",
      "积极沟通，尝试理解对方并寻求解决方案",
      "向朋友或家人倾诉，寻求外部支持",
    ],
    correctAnswerIndex: 2,
    explanation: "积极沟通是解决冲突的关键。理解对方的立场，并共同寻找双方都能接受的解决方案，有助于关系的健康发展。暂时搁置或单方面坚持己见可能导致问题积累或恶化。",
  },
  {
    question: "对于生育子女，您的主要考虑是什么？",
    answers: [
      "传承家族血脉，延续后代",
      "体验为人父母的乐趣和完整人生",
      "有充分的心理、生理和经济准备，能为孩子提供良好的成长环境",
      "顺其自然，不刻意追求或回避",
    ],
    correctAnswerIndex: 2,
    explanation: "为人父母是一项重大的责任。在决定生育前，充分评估自身的准备度，确保能为孩子提供稳定、健康的成长环境，是对孩子和自己负责任的表现。",
  },
  {
    question: "您认为在育儿过程中，父母最重要的角色是什么？",
    answers: [
      "提供物质满足和优质教育资源",
      "塑造孩子的品行，严格管教",
      "成为孩子的引导者、支持者和榜样，给予爱和陪伴",
      "培养孩子的独立性，尽早放手",
    ],
    correctAnswerIndex: 2,
    explanation: "父母的角色是多方面的，但成为孩子的引导者、支持者和榜样，在充满爱的环境中陪伴其成长，对其心理健康和全面发展至关重要。物质和教育资源是辅助，严格管教需与关爱并行，独立性培养也需循序渐进。",
  },
  {
    question: "如果您的育儿观念与伴侣或家中长辈存在较大差异，您会如何处理？",
    answers: [
      "坚持自己的方法，认为自己是对的",
      "完全听从长辈的经验或伴侣的意见",
      "基于科学育儿知识，与伴侣协商一致，并与长辈耐心沟通，寻求理解和折中方案",
      "感到困惑，不知道该听谁的",
    ],
    correctAnswerIndex: 2,
    explanation: "育儿是共同的责任。在尊重科学育儿知识的前提下，与伴侣达成共识至关重要。面对与长辈的观念差异，应采取耐心沟通、解释和寻求合理折中的方式，避免直接冲突，共同为孩子营造和谐的成长氛围。",
  },
];
