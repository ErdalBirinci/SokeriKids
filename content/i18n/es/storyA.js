// Cuento A: Wobbly viene de visita. Recuento de páginas con la nota final: 8 / 10 / 12.
// Usa solo el dato F6. Sin detalles de tratamiento, cantidades ni números.
export default {
  title: 'Wobbly viene de visita',
  versions: {
    '3-5': {
      pages: [
        { text: 'Hoy ha sido un día muy divertido. He jugado en el parque con mi pelota.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Después, mi cuerpo se ha sentido flojo y tembloroso. Wobbly ha venido a saludar.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'He avisado enseguida a mi persona adulta. Le he dicho: Mi cuerpo tiembla.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Hemos seguido mi plan en equipo. He descansado y he tenido un momento tranquilo.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly se ha despedido con la mano. Mi cuerpo se ha sentido fuerte otra vez.', scene: { name: 'wobblyBye', expression: 'calm' } },
        { text: 'Me ha dado orgullo haber avisado. Avisar a alguien ayuda.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'También puedo hablar de Wobbly con otras personas. Tengo una sonrisa muy grande.', scene: { name: 'friends', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Una nota para las personas adultas',
          prompts: [
            'Lee el cuento despacio. Deja que tu criatura señale a Wobbly.',
            'Pregunta: ¿Cómo se siente la criatura cuando Wobbly viene de visita?',
            'Pregunta: ¿A quién puedes avisar cuando tu cuerpo se siente flojo?',
            'Recuerda a tu criatura: avisar a una persona adulta es valiente.',
            'Sigue el plan de tu equipo de diabetes. Este cuento no da instrucciones médicas.'
          ]
        }
      ]
    },
    '6-8': {
      pages: [
        { text: 'Hoy ha sido un día divertido. He jugado en el parque con mi pelota y mi globo favorito. El sol calentaba y las nubes iban despacio.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Al cabo de un rato, mi cuerpo se ha sentido diferente. Las manos me temblaban y las piernas se sentían cansadas. He notado flojera y un poco de mal humor.', scene: { name: 'park', expression: 'worried' } },
        { text: 'Entonces Wobbly ha venido a saludar. Wobbly tiene una forma blanda y redonda. Wobbly ha flotado a mi lado y se ha quedado cerca.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'Sabía qué hacer. He avisado enseguida a mi persona adulta. Le he dicho: Mi cuerpo tiembla y tengo cansancio.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Mi persona adulta me ha escuchado y se ha quedado cerca. Hemos seguido mi plan en equipo. Me he sentado y he descansado un rato.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly se ha quedado cerca y ha hecho un saludo pequeño y suave. Después Wobbly se ha despedido con la mano y ha flotado a casa.', scene: { name: 'wobblyBye', expression: 'calm' } },
        { text: 'Pronto mi cuerpo se ha sentido fuerte otra vez. Me ha dado orgullo haber avisado enseguida. Avisar a alguien es algo valiente.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Mañana puedo hablar de Wobbly con mis amigos y amigas. Todo el mundo tiene días flojos a veces. Hablar de esos días ayuda.', scene: { name: 'friends', expression: 'happy' } },
        { text: 'Ahora tengo una sonrisa muy grande. Sé qué hacer cuando Wobbly viene de visita. Aviso a una persona adulta y seguimos mi plan.', scene: { name: 'hello', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Una nota para las personas adultas',
          prompts: [
            'Lee el cuento con tu criatura y para un momento después de cada página.',
            'Pregunta: ¿Qué hizo la criatura cuando su cuerpo se sintió flojo?',
            'Pregunta: ¿Qué puedes hacer cuando Wobbly viene de visita?',
            'Invita a tu criatura a dibujar a Wobbly y a añadir el dibujo al cuento.',
            'Este cuento usa solo el dato F6. Sigue el plan de tu equipo de diabetes.'
          ]
        }
      ]
    },
    '9-12': {
      pages: [
        { text: 'Hoy ha sido un día divertido en el parque. He jugado con mi pelota y mi globo, y el sol calentaba mi cara. He tenido alegría y mucha energía.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Al cabo de un rato, algo ha cambiado. Las manos me temblaban y las piernas pesaban mucho. Mi cuerpo se sentía flojo, y he notado un poco de mal humor y cansancio. Conocía esa sensación.', scene: { name: 'park', expression: 'worried' } },
        { text: 'Entonces Wobbly ha venido a saludar. Wobbly tiene una forma blanda y redonda, con una cara amable. Wobbly ha flotado a mi lado y se ha quedado cerca.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'He recordado qué puedo hacer. He avisado enseguida a mi persona adulta. Le he dicho: Mi cuerpo tiembla y tengo cansancio. Mi persona adulta me ha escuchado y ha mantenido la calma.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Hemos seguido mi plan en equipo. Me he sentado en un banco y he descansado un rato. Mi persona adulta se ha quedado cerca y me ha ayudado.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly se ha quedado cerca y me ha acompañado. Wobbly ha hecho un saludo pequeño y suave. Tener una nube amistosa cerca se ha sentido bien.', scene: { name: 'wobblyVisit', expression: 'calm' } },
        { text: 'Al cabo de un rato, mi cuerpo se ha sentido fuerte otra vez. He tenido calma y estabilidad. He sonreído a mi persona adulta.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly se ha despedido con la mano y ha flotado de nuevo hacia el cielo. Yo también he saludado con la mano. Me ha dado orgullo haber avisado enseguida.', scene: { name: 'wobblyBye', expression: 'happy' } },
        { text: 'Avisar a alguien es algo valiente. Está bien decir cómo se siente tu cuerpo. Las personas adultas están ahí para ayudar.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Más tarde he hablado de Wobbly con mis amigos y amigas. Todo el mundo tiene días flojos a veces. Hablar de esos días puede ayudar.', scene: { name: 'friends', expression: 'happy' } },
        { text: 'Ahora sé qué hacer cuando Wobbly viene de visita. Aviso a una persona adulta y seguimos mi plan en equipo. Puedo sentir orgullo por eso.', scene: { name: 'hello', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Una nota para las personas adultas',
          prompts: [
            'Lee el cuento con tu criatura o invita a tu criatura a leerlo en voz alta.',
            'Pregunta: ¿Por qué ayuda avisar enseguida a una persona adulta?',
            'Pregunta: ¿Cómo se sintió la criatura después de avisar?',
            'Invita a tu criatura a añadir una página sobre su propio día flojo.',
            'Este cuento usa solo el dato F6. Sigue el plan de tu equipo de diabetes.'
          ]
        }
      ]
    }
  }
};
