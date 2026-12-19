// Páginas de escuela y personas cuidadoras. Sin instrucciones médicas.
// Las frases de salud usan solo los datos F1-F5 y F8.
export default {
  teacher: {
    title: 'Nota para el equipo docente',
    intro: 'En tu clase hay una criatura con diabetes tipo 1. Esta página es una guía breve para el aula. No da instrucciones médicas.',
    points: [
      'Pide a la familia el plan escrito de su equipo de diabetes.',
      'Sigue el plan escrito. La familia y el equipo de diabetes lo han hecho para esta criatura.',
      'Deja que la criatura atienda sus necesidades como describe el plan, sin pedir permiso delante de la clase.',
      'Nunca dejes sola a una criatura que no se encuentre bien. Pide a alguien de la clase que avise a otra persona adulta.',
      'Contacta con la familia o con los servicios de emergencia locales cuando no sepas qué hacer.',
      'Si el grupo hace preguntas, usa palabras sencillas del póster para mi clase.'
    ],
    closing: 'El plan escrito de la familia y del equipo de diabetes siempre es la guía.'
  },
  caregiverCard: {
    title: 'Tarjeta para abuelas, abuelos y personas cuidadoras',
    intro: 'Rellena esta tarjeta con la familia. Guárdala cerca del teléfono o en tu bolso.',
    contactLines: ['Contacto familiar', 'Segundo contacto familiar', 'Algo que ayuda a la criatura a calmarse'],
    emergencyLabel: 'Número de emergencia',
    planLine: 'Sigue el plan escrito de la familia y del equipo de diabetes.',
    note: 'Pide a la familia el plan escrito antes de cuidar a la criatura.'
  },
  sibling: {
    title: 'Página para hermanos y hermanas',
    intro: 'Tu hermano o tu hermana tiene diabetes tipo 1. Aquí tienes lo que significa, con palabras sencillas.',
    facts: [
      'La diabetes tipo 1 significa que el cuerpo no produce suficiente ayuda especial por sí solo. Esa ayuda sirve para que el cuerpo use el azúcar y tenga energía.',
      'Nada de lo que hizo, comió o dejó de hacer tu hermano o tu hermana lo causó.',
      'La diabetes tipo 1 no se contagia de tu hermano o tu hermana a ti, y tú tampoco puedes transmitírsela.',
      'No es culpa de nadie, ni de tu hermano o tu hermana ni de tus padres y madres.',
      'Tu hermano o tu hermana sigue pudiendo jugar, ir a la escuela y divertirse contigo.'
    ],
    activityTitle: 'Actividad: El dibujo de nuestro equipo',
    activitySteps: [
      'Dibuja a tu familia y a las personas que te ayudan.',
      'Añade un corazón junto a cada persona.',
      'Elige una cosa amable que podáis hacer en equipo esta semana.'
    ]
  },
  classPoster: {
    title: 'Póster para mi clase',
    heading: 'En mi clase hay alguien con diabetes tipo 1',
    facts: [
      'La diabetes tipo 1 significa que el cuerpo no produce suficiente ayuda especial por sí solo. Esa ayuda sirve para que el cuerpo use el azúcar y tenga energía.',
      'No aparece por nada que una criatura haya hecho, comido o dejado de hacer.',
      'No se contagia de una persona a otra y nadie puede transmitirla.',
      'No es culpa de nadie.',
      'Una criatura con diabetes tipo 1 tiene un equipo de diabetes y un plan de cuidados. Las personas adultas ayudan a seguir el plan.',
      'Las niñas y los niños con diabetes tipo 1 pueden ir a la escuela, jugar, hacer deporte y pasar tiempo con sus amigos y amigas.'
    ],
    footer: 'Todo el mundo puede ayudar siendo amable.'
  },
  bagList: {
    title: 'La lista de mi mochila',
    intro: 'Escribe las cosas que tu plan dice que lleves. Guarda esta lista en tu mochila.',
    lineLabel: 'Cosas que mi plan dice que lleve',
    lineCount: 8,
    note: 'Rellénala junto con tu equipo de diabetes.'
  }
};
