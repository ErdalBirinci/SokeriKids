// Cuento B: Sparky hace preguntas. Para 6-8 años (8 páginas) y 9-12 años (10 páginas), con la nota final.
// La criatura responde usando solo los datos F1-F5 y F8.
// El dato F1 se cuenta aquí sin la palabra médica, que solo aparece en facts.js.
export default {
  title: 'Sparky hace preguntas',
  versions: {
    '6-8': {
      pages: [
        { text: 'Un día, Sparky ha venido a jugar. Sparky tiene forma de estrella pequeña y una sonrisa enorme. Sparky me ha preguntado: ¿Qué es la diabetes tipo 1?', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Le he dicho: Significa que mi cuerpo no produce suficiente ayuda especial por sí solo. Esa ayuda sirve para que mi cuerpo use el azúcar y tenga energía.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky ha preguntado: ¿Me lo has pegado tú? Le he dicho: No. La diabetes tipo 1 no se contagia de una persona a otra.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky ha preguntado: ¿Por qué ha pasado? Le he dicho: La diabetes tipo 1 no se debe a nada que yo haya hecho, comido o dejado de hacer. No es culpa de nadie.', scene: { name: 'sparkyQuestions', expression: 'brave' } },
        { text: 'Sparky ha preguntado: ¿Quién te ayuda? Le he dicho: Tengo un equipo de diabetes y un plan de cuidados. Las personas adultas me ayudan a seguir mi plan.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky ha preguntado: ¿Qué puedes seguir haciendo? Le he dicho: Puedo ir a la escuela, jugar y hacer deporte. También puedo pasar tiempo con mis amigos y amigas, y mi equipo me ayuda a planificarlo.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky me ha regalado una sonrisa grande y cálida. Después Sparky y yo hemos jugado con mi pelota hasta que se ha puesto el sol. Nos lo hemos pasado muy bien toda la tarde.', scene: { name: 'playTogether', expression: 'excited' } },
        {
          kind: 'note',
          title: 'Una nota para las personas adultas',
          prompts: [
            'Lee el cuento con tu criatura y deja que haga el papel de la criatura.',
            'La criatura de este cuento usa solo los datos F1-F5 y F8.',
            'Pregunta: ¿Qué pregunta te gustaría que te hiciera otra persona?',
            'Invita a tu criatura a dibujar a Sparky y a añadir una pregunta nueva.',
            'Sigue el plan de tu equipo de diabetes. Este cuento no da instrucciones médicas.'
          ]
        }
      ]
    },
    '9-12': {
      pages: [
        { text: 'Una tarde, Sparky ha venido de visita mientras yo dibujaba en la mesa. Sparky tiene forma de estrella pequeña, con una sonrisa cálida y curiosa. Sparky tenía muchas preguntas y a mí me ha gustado responderlas.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky ha preguntado: ¿Qué es la diabetes tipo 1? Le he dicho: La diabetes tipo 1 significa que mi cuerpo no produce suficiente ayuda especial por sí solo. Esa ayuda sirve para que mi cuerpo use el azúcar y tenga energía. Esa es la explicación sencilla.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky ha preguntado: ¿Lo ha causado algo que comí? Le he dicho: No. La diabetes tipo 1 no se debe a nada que una criatura haya hecho, comido o dejado de hacer. Nada de lo que comiste lo causó tampoco.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky ha preguntado: ¿Puedo contagiarme de ti? Le he dicho: No. La diabetes tipo 1 no se contagia de una persona a otra. Tampoco se puede transmitir a nadie. Así que podemos seguir compartiendo pupitre y jugando.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky ha preguntado: ¿De quién es la culpa? Le he dicho: La diabetes tipo 1 no es culpa de nadie. No es culpa de la criatura ni de las madres y los padres. Nadie ha hecho nada mal.', scene: { name: 'sparkyQuestions', expression: 'brave' } },
        { text: 'Sparky ha preguntado: ¿Quién te ayuda? Le he dicho: Tengo un equipo de diabetes y un plan de cuidados. Las personas adultas de casa y de la escuela me ayudan a seguir el plan.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky ha preguntado: ¿Qué puedes seguir haciendo? Le he dicho: Con el apoyo y la planificación de mi equipo, puedo ir a la escuela, jugar y hacer deporte. También puedo pasar tiempo con mis amigos y amigas. Hago todas esas cosas.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky ha escuchado con atención. Sparky ha dicho: Gracias por contármelo. Ahora lo entiendo mejor. Me ha alegrado que Sparky preguntara, y responder preguntas me ha dado orgullo.', scene: { name: 'sparkyQuestions', expression: 'proud' } },
        { text: 'Después Sparky y yo hemos jugado con mi pelota hasta que se ha puesto el sol. Hemos reído e inventado un juego con tres reglas divertidas. He vuelto a casa con una sonrisa grande y una sensación cálida.', scene: { name: 'playTogether', expression: 'excited' } },
        {
          kind: 'note',
          title: 'Una nota para las personas adultas',
          prompts: [
            'Lee el cuento con tu criatura o invita a tu criatura a leerlo en voz alta.',
            'La criatura de este cuento usa solo los datos F1-F5 y F8.',
            'Pregunta: ¿Qué pregunta crees que hacen más a menudo los amigos y amigas?',
            'Pregunta: ¿Cómo podrías responder a esa pregunta con tus propias palabras?',
            'Invita a tu criatura a añadir una pregunta nueva para Sparky y a responderla.',
            'Sigue el plan de tu equipo de diabetes. Este cuento no da instrucciones médicas.'
          ]
        }
      ]
    }
  }
};
