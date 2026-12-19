// كلمات ألغاز البحث عن الكلمات ومواقف التوصيل.
// البحث عن الكلمات معطل في العربية؛ الكلمات محفوظة لتماثل البنية مع الإنجليزية.
export default {
  words: {
    easy: ['نجمة', 'شجاعة', 'لعب', 'عائلة', 'ابتسامة'],
    medium: ['نجمة', 'شجاعة', 'لعب', 'عائلة', 'ابتسامة', 'مدرسة', 'فريق'],
    hard: ['نجمة', 'شجاعة', 'لعب', 'عائلة', 'ابتسامة', 'مدرسة', 'فريق', 'صديق', 'أمل']
  },
  situations: [
    { id: 's1', text: 'أركب دراجتي للمرة الأولى.', feeling: 'proud' },
    { id: 's2', text: 'أقرأ كتابًا في زاوية هادئة.', feeling: 'calm' },
    { id: 's3', text: 'أشارك ألعابي مع طفل آخر.', feeling: 'happy' },
    { id: 's4', text: 'أقول مرحبًا لتلميذ جديد في الصف.', feeling: 'brave' },
    { id: 's5', text: 'يرحل شخص عزيز إلى مدينة جديدة.', feeling: 'sad' },
    { id: 's6', text: 'أرى هدية كبيرة على الطاولة.', feeling: 'excited' },
    { id: 's7', text: 'أتحدث مع شخص ما للمرة الأولى.', feeling: 'shy' },
    { id: 's8', text: 'عليّ أن أقرأ أمام الصف.', feeling: 'worried' }
  ],
  feelingsForMatching: ['happy', 'proud', 'brave', 'calm', 'sad', 'angry'],
  shadowsProps: ['house', 'sun', 'tree', 'star'],
  dotsShapes: { '3-5': 'star', '6-8': 'heart', '9-12': 'house' }
};
