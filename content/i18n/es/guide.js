// Guía de bienvenida para familias: 8 páginas imprimibles para madres, padres y personas cuidadoras.
// Tipos de bloque: p (párrafo), h (subtítulo), list (elementos), examples (elementos con edad y texto),
// lines (etiquetas con línea), questions (preguntas), note (recuadro destacado).
// Sin instrucciones médicas. Las frases de salud usan solo los datos F1-F8.
export default {
  title: 'Guía de bienvenida para familias',
  pages: [
    {
      id: 'welcome',
      title: 'Bienvenida: no estás sola ni solo',
      blocks: [
        { type: 'p', text: 'El diagnóstico de diabetes tipo 1 trae muchas cosas nuevas a la vez. Esta guía es un punto de partida tranquilo para las personas adultas que rodean a una criatura.' },
        { type: 'p', text: 'No estás sola ni solo. Muchas familias han recorrido este camino antes que tú y tu equipo de diabetes está ahí para ayudar.' },
        { type: 'h', text: 'Las emociones son normales' },
        { type: 'p', text: 'Es normal sentir preocupación, tristeza, cansancio o incluso enfado después de un diagnóstico. Tu criatura también puede sentir todo esto, a veces en el mismo día.' },
        { type: 'list', items: ['Ve un día cada vez.', 'Pide ayuda cuando la necesites.', 'Mantén las rutinas sencillas y predecibles siempre que puedas.'] },
        { type: 'note', text: 'Esta guía ofrece consuelo e ideas. No sustituye las indicaciones de tu equipo de diabetes.' }
      ]
    },
    {
      id: 'what-to-say',
      title: 'Qué decir a tu criatura',
      blocks: [
        { type: 'p', text: 'Las criaturas entienden más de lo que pensamos y notan cuando las personas adultas están preocupadas. Las palabras sencillas y honestas ayudan a que una criatura se sienta segura.' },
        { type: 'h', text: '3-5 años' },
        {
          type: 'examples',
          items: [
            { band: '3-5', text: 'Tu cuerpo necesita una ayuda extra de su equipo de cuidados y lo vamos a hacer en equipo.' },
            { band: '3-5', text: 'No es por nada que hayas hecho o dicho.' },
            { band: '3-5', text: 'Puedes seguir jugando, recibiendo abrazos y siendo tú.' }
          ]
        },
        { type: 'h', text: '6-8 años' },
        {
          type: 'examples',
          items: [
            { band: '6-8', text: 'La diabetes tipo 1 significa que tu cuerpo no produce suficiente ayuda especial por sí solo. Esa ayuda sirve para que tu cuerpo use el azúcar y tenga energía.' },
            { band: '6-8', text: 'Esto no lo causaste tú, y yo tampoco.' },
            { band: '6-8', text: 'Algunas cosas cambiarán y las aprenderemos con nuestro equipo.' },
            { band: '6-8', text: 'Puedes hablar conmigo de cualquier cosa, incluso de las emociones difíciles.' }
          ]
        },
        { type: 'h', text: '9-12 años' },
        {
          type: 'examples',
          items: [
            { band: '9-12', text: 'La diabetes tipo 1 es algo que tu cuerpo tiene, no es quién eres.' },
            { band: '9-12', text: 'No lo causó nada de lo que comiste, hiciste o dijiste, y nadie puede contagiarse de ti.' },
            { band: '9-12', text: 'Tu equipo tiene un plan para ti y aprenderemos a seguirlo con su ayuda.' },
            { band: '9-12', text: 'Puedes seguir yendo a la escuela, haciendo deporte y viendo a tus amigos y amigas.' }
          ]
        },
        { type: 'p', text: 'Usa tus propias palabras. Las frases cortas y honestas son suficientes.' }
      ]
    },
    {
      id: 'feelings-parents',
      title: 'Emociones después del diagnóstico',
      blocks: [
        { type: 'p', text: 'La preocupación, la culpa y el cansancio son frecuentes en las madres y los padres después de un diagnóstico. Algunos días pesan mucho. Eso no significa que estés haciendo algo mal.' },
        {
          type: 'list',
          items: [
            'Preocupación: puede que pienses en tu criatura todo el tiempo. Ayuda escribir tus preguntas para el equipo.',
            'Culpa: es fácil preguntarte qué podrías haber hecho de otra manera. La diabetes tipo 1 no es culpa de nadie.',
            'Cansancio: las noches cortadas y las rutinas nuevas son duras. Pide ayuda práctica a familiares y amistades.'
          ]
        },
        { type: 'p', text: 'Existe apoyo. Cuenta a tu equipo de diabetes cómo te sientes y pregunta por apoyo emocional, orientación o grupos de familias. Muchos equipos tienen a alguien que puede escuchar.' },
        { type: 'p', text: 'También puedes cuidar de ti. Una persona adulta descansada es un apoyo más fuerte para una criatura.' }
      ]
    },
    {
      id: 'siblings',
      title: 'Hermanos y hermanas',
      blocks: [
        { type: 'p', text: 'Los hermanos y las hermanas pueden sentir orgullo, preocupación, celos o sentirse fuera de lugar. Todas estas emociones son normales.' },
        {
          type: 'list',
          items: [
            'Dedica un rato a solas con cada criatura, aunque sean unos minutos al día.',
            'Deja que tus otras criaturas hagan preguntas y respóndelas con sencillez.',
            'Invita a tus otras criaturas a ayudar de forma pequeña y segura, como elegir un cuento para leer.',
            'Recuérdales que la diabetes tipo 1 no aparece por nada que nadie haya hecho.'
          ]
        },
        { type: 'p', text: 'Tus otras criaturas pueden usar la página para hermanos y hermanas de este conjunto. Explica lo básico con palabras sencillas y tiene una pequeña actividad.' }
      ]
    },
    {
      id: 'caregivers',
      title: 'Abuelas, abuelos y personas cuidadoras',
      blocks: [
        { type: 'p', text: 'Las abuelas, los abuelos, otros familiares, los vecinos y las personas que cuidan a las criaturas son una parte importante de su mundo. Pueden tener sus propias preguntas y preocupaciones.' },
        { type: 'p', text: 'Da a las personas cuidadoras el plan escrito de tu equipo de diabetes. Entrega también la tarjeta para personas cuidadoras de la sección Escuela y personas cuidadoras. Rellena los contactos familiares junto con ellas.' },
        {
          type: 'list',
          items: [
            'Comparte el plan escrito de tu equipo de diabetes y pide a las personas cuidadoras que lo sigan.',
            'Rellena la tarjeta para personas cuidadoras con los contactos de la familia.',
            'Cuenta a las personas cuidadoras qué le gusta hacer a la criatura para consolarse, como escuchar un cuento o recibir un abrazo.',
            'Invita a las personas cuidadoras a una visita del equipo o a una llamada breve con tu equipo si pueden participar.'
          ]
        },
        { type: 'p', text: 'La tarjeta para personas cuidadoras tiene espacio para nombres de contacto y una línea etiquetada para el número de emergencia.' }
      ]
    },
    {
      id: 'school-friends',
      title: 'La escuela y las amistades',
      blocks: [
        { type: 'p', text: 'La escuela es una gran parte de la vida de una criatura. Una conversación breve y tranquila con el equipo docente puede hacer más fáciles los primeros días.' },
        {
          type: 'list',
          items: [
            'Entrega al equipo docente el plan escrito de tu equipo de diabetes.',
            'Usa la nota para el equipo docente de la sección Escuela y personas cuidadoras como portada.',
            'Cuenta al equipo docente cómo le gusta a tu criatura recibir apoyo en clase.',
            'Usa el póster para mi clase para ayudar a entender con palabras sencillas.',
            'Usa la lista de la mochila junto con tu equipo para recordar lo que el plan dice que hay que llevar.'
          ]
        },
        { type: 'p', text: 'Las amistades pueden hacer preguntas. Los datos sencillos y una voz tranquila ayudan. Casi todas las criaturas solo quieren saber que su amigo o amiga sigue ahí.' }
      ]
    },
    {
      id: 'team-questions',
      title: 'Preguntas para tu equipo de diabetes',
      blocks: [
        { type: 'p', text: 'Escribe tus preguntas antes de una visita. También puedes usar las líneas de abajo para los números de teléfono.' },
        {
          type: 'questions',
          items: [
            '¿Cuál es nuestro plan de cuidados en palabras sencillas?',
            '¿A quién debemos llamar primero y a qué número?',
            '¿Qué debe saber la escuela sobre el plan?',
            '¿Qué debemos contar a las demás personas cuidadoras?',
            '¿Qué dice el plan sobre los días de deporte y de juego?',
            '¿Qué dice el plan sobre las salidas escolares?',
            '¿Cómo contactamos con el equipo por la noche o los fines de semana?',
            '¿Cómo debería ser nuestro plan de emergencia?',
            '¿Podemos conseguir un plan escrito para la escuela y las personas cuidadoras?',
            '¿Hay grupos de apoyo para familias que recomiendes?',
            '¿Puedes ayudarnos a hablar con la escuela de nuestra criatura?',
            '¿Qué deben saber los hermanos y las hermanas?',
            '¿Cada cuánto son las revisiones y a quién veremos?',
            '¿Qué formularios o cartas necesitamos para la escuela?',
            '¿Cuál es la mejor forma de enviarte nuestras preguntas entre visitas?'
          ]
        },
        { type: 'lines', items: ['Teléfono del equipo de diabetes', 'Teléfono fuera de horario', 'Contacto de la escuela'] }
      ]
    },
    {
      id: 'how-to-use',
      title: 'Cómo usar este conjunto con tu criatura',
      blocks: [
        { type: 'p', text: 'Deja que tu criatura elija qué hacer primero. Las páginas para colorear, los pasatiempos y los cuentos están ahí para elegirlos con libertad.' },
        {
          type: 'list',
          items: [
            'Ofrece dos o tres opciones y deja que tu criatura elija.',
            'Nunca fuerces una página ni una conversación. Déjalo y vuelve más tarde.',
            'Para cuando tu criatura parezca cansada o quiera hacer otra cosa.',
            'Lee los cuentos en el orden que le guste a tu criatura y deja que cuente el cuento con sus propias palabras.',
            'Mantén un tono tranquilo y de juego. Este conjunto es para consuelo y diversión.'
          ]
        },
        { type: 'p', text: 'Puedes imprimir las páginas que necesites desde el Paquete de impresión o directamente desde cualquier sección. Imprime solo lo que vayas a usar.' }
      ]
    }
  ]
};
