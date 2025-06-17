// src/lib/predefined-quiz.ts
/**
 * @fileOverview 预定义的人生大事测试题目。
 */

export interface AnswerOption {
  text: string;
  points: number;
}

export interface PredefinedQuizQuestion {
  question: string;
  answers: AnswerOption[]; // 答案选项现在包含文本和分数
  explanation: string; // 对问题的通用思考方向或解析
}

export const defaultQuizTitle = "人生大事准备度评测";

export const predefinedQuizQuestions: PredefinedQuizQuestion[] = [
  {
    question: "您认为理想的婚姻关系中，最重要的基石是什么？",
    answers: [
      { text: "深厚的感情和爱情", points: 3 },
      { text: "经济稳定和物质保障", points: 2 },
      { text: "相似的价值观和生活目标", points: 5 },
      { text: "双方家庭的认可和支持", points: 1 },
    ],
    explanation: "理想的婚姻关系是多方面因素的结合。相似的价值观和生活目标有助于双方长远发展和共同应对挑战，通常被认为是长期稳定关系的核心。深厚的感情是重要的驱动力，经济基础和家庭支持也是现实的考量因素，但核心的内在契合度更为关键。",
  },
  {
    question: "当与伴侣发生严重冲突时，您通常会如何应对？",
    answers: [
      { text: "避免争吵，暂时搁置问题", points: 1 },
      { text: "坚持自己的观点，直到对方让步", points: 0 },
      { text: "积极沟通，尝试理解对方并寻求解决方案", points: 5 },
      { text: "向朋友或家人倾诉，寻求外部支持", points: 2 },
    ],
    explanation: "冲突是关系中难以避免的部分。积极、建设性的沟通是解决冲突、增进理解的关键。尝试理解对方的立场，并共同寻找双方都能接受的解决方案，有助于关系的健康发展。回避问题或固执己见可能导致矛盾激化。",
  },
  {
    question: "对于生育子女，您的主要考虑是什么？",
    answers: [
      { text: "传承家族血脉，延续后代", points: 1 },
      { text: "体验为人父母的乐趣和完整人生", points: 3 },
      { text: "有充分的心理、生理和经济准备，能为孩子提供良好的成长环境", points: 5 },
      { text: "顺其自然，不刻意追求或回避", points: 2 },
    ],
    explanation: "生育子女是一个重大的决定，涉及到长期的责任和承诺。深思熟虑并确保自己具备抚养孩子的各项条件（心理、生理、经济、环境等），是对孩子未来负责任的表现。体验为人父母的乐趣是美好的，但更应建立在充分准备的基础上。",
  },
  {
    question: "您认为在育儿过程中，父母最重要的角色是什么？",
    answers: [
      { text: "提供物质满足和优质教育资源", points: 2 },
      { text: "塑造孩子的品行，严格管教", points: 3 },
      { text: "成为孩子的引导者、支持者和榜样，给予爱和陪伴", points: 5 },
      { text: "培养孩子的独立性，尽早放手", points: 2 }, // 需要平衡，过早或完全放手可能不妥
    ],
    explanation: "父母在育儿中扮演多重角色。提供爱、陪伴、情感支持，并以身作则成为孩子的榜样，对其健康成长至关重要。物质条件和教育资源是重要的辅助，但不能替代情感的投入。管教和独立性培养也需要在爱和理解的框架下进行。",
  },
  {
    question: "如果您的育儿观念与伴侣或家中长辈存在较大差异，您会如何处理？",
    answers: [
      { text: "坚持自己的方法，认为自己是对的", points: 0 },
      { text: "完全听从长辈的经验或伴侣的意见", points: 1 },
      { text: "基于科学育儿知识，与伴侣协商一致，并与长辈耐心沟通，寻求理解和折中方案", points: 5 },
      { text: "感到困惑，不知道该听谁的", points: 1 },
    ],
    explanation: "育儿是夫妻双方共同的责任，首先应与伴侣基于科学知识和共同目标达成一致。面对与长辈的观念差异，应采取尊重、耐心沟通的方式，解释自己的想法，并尝试寻求合理的折中，避免直接冲突，共同为孩子营造和谐的成长氛围。",
  },
];
