// Family Welcome Guide: 8 printable pages for parents and carers.
// Block types: p (paragraph), h (subheading), list (items), examples (items with band + text),
// lines (fill-in labels), questions (items), note (highlighted box).
// No medical instructions. Health sentences use facts F1-F8 only.
export default {
  title: 'Family Welcome Guide',
  pages: [
    {
      id: 'welcome',
      title: 'Welcome: you are not alone',
      blocks: [
        { type: 'p', text: 'A diagnosis of type 1 diabetes brings a lot of new things at once. This guide is a calm starting point for the grown-ups around a child.' },
        { type: 'p', text: 'You are not alone. Many families have walked this road before you, and your diabetes team is there to help.' },
        { type: 'h', text: 'Feelings are normal' },
        { type: 'p', text: 'It is normal to feel worried, sad, tired or even angry after a diagnosis. Your child may feel all of these things too, sometimes in the same day.' },
        { type: 'list', items: ['Take one day at a time.', 'Ask for help when you need it.', 'Keep routines simple and predictable where you can.'] },
        { type: 'note', text: 'This guide offers comfort and ideas. It does not replace advice from your diabetes team.' }
      ]
    },
    {
      id: 'what-to-say',
      title: 'What to say to your child',
      blocks: [
        { type: 'p', text: 'Children understand more than we think, and they notice when grown-ups are worried. Simple, honest words help a child feel safe.' },
        { type: 'h', text: 'Ages 3-5' },
        {
          type: 'examples',
          items: [
            { band: '3-5', text: 'Your body needs extra help from your care team, and we will do this together.' },
            { band: '3-5', text: 'It is not because of anything you did or said.' },
            { band: '3-5', text: 'You can still play, cuddle and be you.' }
          ]
        },
        { type: 'h', text: 'Ages 6-8' },
        {
          type: 'examples',
          items: [
            { band: '6-8', text: 'Type 1 diabetes means your body does not make enough of a special helper on its own. That helper helps your body use sugar for energy.' },
            { band: '6-8', text: 'You did not cause this, and we did not cause this.' },
            { band: '6-8', text: 'Some things will change, and we will learn them together with our team.' },
            { band: '6-8', text: 'You can talk to me about anything, even the hard feelings.' }
          ]
        },
        { type: 'h', text: 'Ages 9-12' },
        {
          type: 'examples',
          items: [
            { band: '9-12', text: 'Type 1 diabetes is something your body has, not who you are.' },
            { band: '9-12', text: 'Nothing you ate, did or said caused it, and nobody can catch it from you.' },
            { band: '9-12', text: 'Your team has a plan for you, and we will learn to follow it together.' },
            { band: '9-12', text: 'You can still go to school, play sports and see your friends.' }
          ]
        },
        { type: 'p', text: 'Use your own words. Short, honest sentences are enough.' }
      ]
    },
    {
      id: 'feelings-parents',
      title: 'Feelings after a diagnosis',
      blocks: [
        { type: 'p', text: 'Worry, guilt and tiredness are common for parents after a diagnosis. Some days feel heavy. That does not mean you are doing something wrong.' },
        {
          type: 'list',
          items: [
            'Worry: you may think about your child all the time. It can help to write questions down for your team.',
            'Guilt: it is easy to ask yourself what you could have done differently. Type 1 diabetes is nobody\'s fault.',
            'Tiredness: broken nights and new routines are hard. Ask family and friends for practical help.'
          ]
        },
        { type: 'p', text: 'Support exists. Tell your diabetes team how you feel and ask about emotional support, counseling or parent groups. Many teams have someone who can listen.' },
        { type: 'p', text: 'You are allowed to take care of yourself too. A rested adult is a stronger support for a child.' }
      ]
    },
    {
      id: 'siblings',
      title: 'Siblings',
      blocks: [
        { type: 'p', text: 'Brothers and sisters may feel proud, worried, jealous or left out. All of these feelings are normal.' },
        {
          type: 'list',
          items: [
            'Give each child some one-to-one time, even a few minutes a day.',
            'Let siblings ask questions and answer them simply.',
            'Invite siblings to help in small, safe ways, such as picking a story to read.',
            'Remind them that type 1 diabetes is not caused by anything anyone did.'
          ]
        },
        { type: 'p', text: 'Siblings can use the sibling page in this kit. It explains the basics in simple words and has a small activity.' }
      ]
    },
    {
      id: 'caregivers',
      title: 'Grandparents and caregivers',
      blocks: [
        { type: 'p', text: 'Grandparents, relatives, neighbors and babysitters are an important part of a child\'s world. They may have questions and worries of their own.' },
        { type: 'p', text: 'Give caregivers the written plan from your diabetes team and the caregiver card in School and Caregivers. Fill in the family contacts together.' },
        {
          type: 'list',
          items: [
            'Share the written plan from your diabetes team and ask caregivers to follow it.',
            'Fill in the caregiver card with the family contacts together.',
            'Tell caregivers what the child likes to do for comfort, such as a story or a cuddle.',
            'Invite caregivers to a team visit or a short call with your team if they can join.'
          ]
        },
        { type: 'p', text: 'The caregiver card has space for contact names and a labeled line for the emergency number.' }
      ]
    },
    {
      id: 'school-friends',
      title: 'School and friends',
      blocks: [
        { type: 'p', text: 'School is a big part of a child\'s life. A short, calm conversation with the teacher can make the first days easier.' },
        {
          type: 'list',
          items: [
            'Give the teacher the written plan from your diabetes team.',
            'Use the teacher note in School and Caregivers as a cover page.',
            'Tell the teacher how your child likes to be supported in class.',
            'Use the Tell my class poster to help classmates understand in simple words.',
            'Use the bag list together with your team to remember what the plan says to bring.'
          ]
        },
        { type: 'p', text: 'Friends may ask questions. Simple facts and a calm voice help. Most children just want to know that their friend is still their friend.' }
      ]
    },
    {
      id: 'team-questions',
      title: 'Questions to ask your diabetes team',
      blocks: [
        { type: 'p', text: 'Write down your questions before a visit. You can also use the lines below for phone numbers.' },
        {
          type: 'questions',
          items: [
            'What is our care plan in simple words?',
            'Who should we call first, and at what number?',
            'What should the school know about the plan?',
            'What should we tell other caregivers?',
            'What does the plan say about sports and play days?',
            'What does the plan say about school trips?',
            'How do we reach the team at night or on weekends?',
            'What should our emergency plan look like?',
            'Can we get a written plan for school and caregivers?',
            'Are there parent support groups you recommend?',
            'Can you help us talk with our child\'s school?',
            'What should siblings know?',
            'How often are check-ups, and who will we see?',
            'Which forms or letters do we need for school?',
            'What is the best way to send you our questions between visits?'
          ]
        },
        { type: 'lines', items: ['Diabetes team phone', 'After-hours phone', 'School contact'] }
      ]
    },
    {
      id: 'how-to-use',
      title: 'How to use this kit with your child',
      blocks: [
        { type: 'p', text: 'Let your child choose what to do first. Coloring pages, puzzles and stories are all there to be chosen freely.' },
        {
          type: 'list',
          items: [
            'Offer two or three choices and let your child pick.',
            'Never force a page or a conversation. Leave it and come back later.',
            'Stop when your child seems tired or wants to do something else.',
            'Read stories in the order the child likes, and let the child tell the story in their own words.',
            'Keep a calm, playful tone. This kit is for comfort and fun.'
          ]
        },
        { type: 'p', text: 'You can print the pages you need from Print Pack, or print directly from any section. Print only what you will use.' }
      ]
    }
  ]
};
