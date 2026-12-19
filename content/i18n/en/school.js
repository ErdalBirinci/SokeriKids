// School and caregiver pages. No medical instructions.
// Health statements use only facts F1-F5 and F8.
export default {
  teacher: {
    title: 'Teacher note',
    intro: 'A child in your class has type 1 diabetes. This page is a short guide for the classroom. It does not give medical instructions.',
    points: [
      'Ask the family for the written plan from the diabetes team.',
      'Follow the written plan. The family and the diabetes team made it for this child.',
      'Let the child attend to their needs as the plan describes, without asking for permission in front of the class.',
      'Never leave a child who feels unwell alone. Send a classmate to get another adult.',
      'Contact the family, or local emergency services, when you are unsure what to do.',
      'If classmates ask questions, use simple words from the Tell my class poster.'
    ],
    closing: 'The written plan from the family and the diabetes team is always the guide.'
  },
  caregiverCard: {
    title: 'Grandparent and caregiver card',
    intro: 'Fill in this card with the family. Keep it near the phone or in your bag.',
    contactLines: ['Family contact', 'Second family contact', 'Something that helps the child feel calm'],
    emergencyLabel: 'Emergency number',
    planLine: 'Follow the written plan from the family and the diabetes team.',
    note: 'Ask the family for the written plan before you care for the child.'
  },
  sibling: {
    title: 'Sibling page',
    intro: 'Your brother or sister has type 1 diabetes. Here is what that means, in simple words.',
    facts: [
      'Type 1 diabetes means the body does not make enough of a special helper on its own. That helper helps the body use sugar for energy.',
      'Nothing your sibling did, ate or did not do caused it.',
      'You cannot catch type 1 diabetes from your sibling, and your sibling cannot give it to you.',
      'It is nobody\'s fault, not your sibling\'s and not your parents\'.',
      'Your sibling can still play, go to school and have fun with you.'
    ],
    activityTitle: 'Activity: Our team picture',
    activitySteps: [
      'Draw your family and the people who help you.',
      'Add a heart next to each person.',
      'Pick one kind thing you can do together this week.'
    ]
  },
  classPoster: {
    title: 'Tell my class poster',
    heading: 'My classmate has type 1 diabetes',
    facts: [
      'Type 1 diabetes means the body does not make enough of a special helper on its own. That helper helps the body use sugar for energy.',
      'It is not caused by anything a child did, ate or did not do.',
      'You cannot catch it from someone, and nobody can give it to you.',
      'It is nobody\'s fault.',
      'A child with type 1 diabetes has a diabetes team and a care plan. Grown-ups help follow the plan.',
      'Kids with type 1 diabetes can go to school, play, do sports and spend time with friends.'
    ],
    footer: 'Everyone can help by being kind.'
  },
  bagList: {
    title: 'My bag list',
    intro: 'Write the things your plan says to bring. Keep this list in your bag.',
    lineLabel: 'Things my plan says to bring',
    lineCount: 8,
    note: 'Fill this in together with your diabetes team.'
  }
};
