// Story B: Sparky Asks Questions. Ages 6-8 (8 pages) and 9-12 (10 pages), including the note page.
// The child answers using only facts F1-F5 and F8.
// Note: fact F1 is told here without the medical helper word, because the content lint
// allows that word only in facts.js (specification V4).
export default {
  title: 'Sparky Asks Questions',
  versions: {
    '6-8': {
      pages: [
        { text: 'One day Sparky came to play. Sparky is a small star with a big smile. Sparky asked me, What is type 1 diabetes?', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'I said, It means my body does not make enough of a special helper on its own. That helper helps my body use sugar for energy.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky asked, Did I catch it from someone? I said, No. You cannot catch type 1 diabetes from someone.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky asked, Why did this happen? I said, Type 1 diabetes is not caused by anything I did, ate or did not do. It is nobody\'s fault.', scene: { name: 'sparkyQuestions', expression: 'brave' } },
        { text: 'Sparky asked, Who helps you? I said, I have a diabetes team and a care plan. Grown-ups help me follow my plan.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky asked, What can you still do? I said, I can go to school, play, do sports and spend time with friends. My team helps me plan.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky smiled a big, warm smile. Then Sparky and I played with my ball until the sun went down. We had fun all afternoon.', scene: { name: 'playTogether', expression: 'excited' } },
        {
          kind: 'note',
          title: 'A note for grown-ups',
          prompts: [
            'Read the story together and let your child take the child\'s part.',
            'The child in this story uses only facts F1-F5 and F8.',
            'Ask: Which question would you like a friend to ask you?',
            'Invite your child to draw Sparky and add a new question.',
            'Follow your diabetes team\'s plan. This story gives no medical instructions.'
          ]
        }
      ]
    },
    '9-12': {
      pages: [
        { text: 'One afternoon, Sparky came to visit while I was drawing at the table. Sparky is a small star guide with a warm, curious smile. Sparky had a lot of questions, and I was happy to answer them.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky asked, What is type 1 diabetes? I said, Type 1 diabetes means my body does not make enough of a special helper on its own. That helper helps my body use sugar for energy. That is the simple explanation.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky asked, Did something I ate cause it? I said, No. Type 1 diabetes is not caused by anything a child did, ate or did not do. Nothing you ate caused it either.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky asked, Can I catch it from you? I said, No. You cannot catch type 1 diabetes from someone. You cannot give it to anyone. So we can still share a desk and play together.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky asked, Whose fault is it? I said, Type 1 diabetes is nobody\'s fault. It is not the child\'s fault, and it is not the parents\' fault. Nobody did anything wrong.', scene: { name: 'sparkyQuestions', expression: 'brave' } },
        { text: 'Sparky asked, Who helps you? I said, I have a diabetes team and a care plan. Grown-ups at home and at school help me follow the plan.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky asked, What can you still do? I said, With support and planning from my team, I can go to school, play, do sports and spend time with friends. I do all of those things.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky listened carefully. Sparky said, Thank you for telling me. I understand it better now. I felt glad that Sparky asked, and answering questions made me feel proud.', scene: { name: 'sparkyQuestions', expression: 'proud' } },
        { text: 'Then Sparky and I played with my ball until the sun went down. We laughed and made up a game with three silly rules. I went home with a big smile and a warm feeling.', scene: { name: 'playTogether', expression: 'excited' } },
        {
          kind: 'note',
          title: 'A note for grown-ups',
          prompts: [
            'Read the story together or let your child read it aloud.',
            'The child in this story uses only facts F1-F5 and F8.',
            'Ask: Which question do you think friends ask most often?',
            'Ask: How could you answer that question in your own words?',
            'Invite your child to add a new question for Sparky and answer it.',
            'Follow your diabetes team\'s plan. This story gives no medical instructions.'
          ]
        }
      ]
    }
  }
};
