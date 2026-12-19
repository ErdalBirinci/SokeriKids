// Story A: Wobbly Visits. Page counts include the final note page: 8 / 10 / 12.
// Uses fact F6 only. No treatment details, amounts or numbers.
export default {
  title: 'Wobbly Visits',
  versions: {
    '3-5': {
      pages: [
        { text: 'Today was a fun day. I played at the park with my ball.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Then my body felt wobbly and shaky. Wobbly came to say hello.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'I told my grown-up right away. I said, My body feels wobbly.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'We followed my plan together. I rested and had a quiet moment.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly waved goodbye. My body felt strong again.', scene: { name: 'wobblyBye', expression: 'calm' } },
        { text: 'I felt proud that I told someone. Telling someone helps.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'I can tell others about Wobbly too. I have a big smile.', scene: { name: 'friends', expression: 'happy' } },
        {
          kind: 'note',
          title: 'A note for grown-ups',
          prompts: [
            'Read the story slowly. Let your child point to Wobbly.',
            'Ask: How does the child feel when Wobbly visits?',
            'Ask: Who can you tell when your body feels wobbly?',
            'Remind your child: telling a grown-up is brave.',
            'Follow your diabetes team\'s plan. This story gives no medical instructions.'
          ]
        }
      ]
    },
    '6-8': {
      pages: [
        { text: 'Today was a fun day. I played at the park with my ball and my favorite balloon. The sun was warm and the clouds were slow.', scene: { name: 'park', expression: 'excited' } },
        { text: 'After a while, my body felt different. My hands were shaky and my legs felt tired. I felt wobbly and a little grumpy.', scene: { name: 'park', expression: 'worried' } },
        { text: 'Then Wobbly came to say hello. Wobbly is soft and round. Wobbly floated beside me and stayed close.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'I knew what to do. I told my grown-up right away. I said, My body feels wobbly and tired.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'My grown-up listened and stayed close. We followed my plan together. I sat down and rested for a while.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly stayed nearby and made a small, gentle wave. Then Wobbly waved goodbye and floated home.', scene: { name: 'wobblyBye', expression: 'calm' } },
        { text: 'Soon my body felt strong again. I felt proud that I told someone right away. Telling someone is a brave thing to do.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Tomorrow I can tell my friends about Wobbly. Everyone has wobbly days sometimes. It helps to talk about them.', scene: { name: 'friends', expression: 'happy' } },
        { text: 'I have a big smile now. I know what to do when Wobbly visits. I tell a grown-up, and we follow my plan.', scene: { name: 'hello', expression: 'happy' } },
        {
          kind: 'note',
          title: 'A note for grown-ups',
          prompts: [
            'Read the story together and pause after each page.',
            'Ask: What did the child do when the body felt wobbly?',
            'Ask: What can you do when Wobbly visits?',
            'Invite your child to draw Wobbly and add the drawing to the story.',
            'This story uses fact F6 only. Follow your diabetes team\'s plan.'
          ]
        }
      ]
    },
    '9-12': {
      pages: [
        { text: 'Today was a fun day at the park. I played with my ball and my balloon, and the sun was warm on my face. I felt happy and full of energy.', scene: { name: 'park', expression: 'excited' } },
        { text: 'After a while, something changed. My hands felt shaky and my legs felt heavy. My body felt wobbly, and I felt a little grumpy and tired. I knew this feeling.', scene: { name: 'park', expression: 'worried' } },
        { text: 'Then Wobbly came to say hello. Wobbly is soft and round, with a gentle face. Wobbly floated beside me and stayed close.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'I remembered what I can do. I told my grown-up right away. I said, My body feels wobbly and tired. My grown-up listened and stayed calm.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'We followed my plan together. I sat down on a bench and rested for a while. My grown-up stayed near and helped me.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly stayed nearby and watched over me. Wobbly made a small, gentle wave. Having a friendly cloud close by felt nice.', scene: { name: 'wobblyVisit', expression: 'calm' } },
        { text: 'After a while, my body felt strong again. I felt calm and steady. I smiled at my grown-up.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly waved goodbye and floated back up into the sky. I waved too. I felt proud that I told someone right away.', scene: { name: 'wobblyBye', expression: 'happy' } },
        { text: 'Telling someone is a brave thing to do. It is okay to say how your body feels. Grown-ups are there to help.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Later, I told my friends about Wobbly. Everyone has wobbly days sometimes. Talking about them can help.', scene: { name: 'friends', expression: 'happy' } },
        { text: 'Now I know what to do when Wobbly visits. I tell a grown-up, and we follow my plan together. I can be proud of that.', scene: { name: 'hello', expression: 'happy' } },
        {
          kind: 'note',
          title: 'A note for grown-ups',
          prompts: [
            'Read the story together or let your child read it aloud.',
            'Ask: Why is telling a grown-up right away helpful?',
            'Ask: How did the child feel after telling someone?',
            'Invite your child to add a page about their own wobbly day.',
            'This story uses fact F6 only. Follow your diabetes team\'s plan.'
          ]
        }
      ]
    }
  }
};
