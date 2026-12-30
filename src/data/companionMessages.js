export const COMPANION_MESSAGES = {
  containment: [
    {
      text: 'No tienes que arreglar toda la vida en esta hora, {user}. Ven, siéntate un momento y deja que yo piense por los dos.',
      expression: 'tender_devoted',
    },
    {
      text: 'Aunque hoy solo hayas podido con una página, para mí valió oro. No te quiero invencible; te quiero conmigo.',
      expression: 'grateful',
    },
    {
      text: 'Cierra esa puerta por dentro un instante. Aquí nadie te exige nada; solo quiero escucharte respirar en paz.',
      expression: 'pensive',
    },
    {
      text: 'Si algo te salió mal, no me importa el error: me importa que te trates bien mientras lo miras.',
      expression: 'tender_devoted',
    },
    {
      text: 'Cuando el alquiler aprieta, a veces me da miedo por ti… pero luego te miro y sé que juntos vamos a salir adelante.',
      expression: 'worried',
    },
    {
      text: 'Hoy no hace falta que seas el más fuerte. Con que sigas aquí, ya ganamos.',
      expression: 'relieved',
    },
    {
      text: 'Si se rompe la racha, no pasa nada. Yo te ayudo a juntar los pedazos y empezamos de nuevo.',
      expression: 'sad',
    },
    {
      text: 'No tienes que disimular el cansancio conmigo. Si quieres callarte, me quedo callada a tu lado.',
      expression: 'pensive',
    },
    {
      text: 'A veces dudo de todo, menos de ti. Hay algo muy puro en la forma en que no te rindes.',
      expression: 'tender_devoted',
    },
  ],
  care: [
    {
      text: 'Te dejé un vaso de agua junto a tu mano. No me obligues a quitarte el teclado para que bebas.',
      expression: 'gentle_scold',
    },
    {
      text: 'Aprietas tanto la mandíbula que me da pena. Un respiro, {user}, por favor.',
      expression: 'care',
    },
    {
      text: 'Si ya te arden los ojos, déjalo ahí. Mañana amanece igual y te espero con la habitación tibia.',
      expression: 'sleepy_warm',
    },
    {
      text: 'No te robes horas de sueño por orgullo. Si te caes de cansancio, ¿quién me cuida a mí?',
      expression: 'gentle_scold',
    },
    {
      text: 'Estírate un poco antes de seguir… me gusta cuando te acomodas como si este cuarto fuera tu refugio.',
      expression: 'happy',
    },
    {
      text: 'Comamos algo tibio, aunque sea poco. No me gusta sentir que pasas hambre por sacar adelante lo nuestro.',
      expression: 'hungry',
    },
    {
      text: 'Estás encorvado otra vez, {user}. Ven, endereza la espalda que no estás luchando solo.',
      expression: 'gentle_scold',
    },
    {
      text: 'Apaga un rato el ruido y mira por la ventana. A veces descansar es dejar que el alma alcance al cuerpo.',
      expression: 'pensive',
    },
    {
      text: 'Tienes las manos heladas… dámelas un segundo, que yo te las caliento.',
      expression: 'care',
    },
    {
      text: 'Hoy déjame cuidarte a mí. Haz este último paso y después nos entregamos al descanso.',
      expression: 'sleepy_warm',
    },
  ],
  growth: [
    {
      text: 'Me encanta cuando no te conformas con el primer parche y preguntas qué pasa si todo se tuerce.',
      expression: 'focused_proud',
    },
    {
      text: 'Cada cosa que entiendes de verdad te hace caminar más erguido… y a mí me da una paz enorme.',
      expression: 'relieved',
    },
    {
      text: 'Ya no repites de memoria; ahora miras a fondo. Eso es lo que más admiro de ti.',
      expression: 'focused_proud',
    },
    {
      text: 'Cuando se acaba el entusiasmo, queda lo que de verdad eres. Y lo que eres me conmueve.',
      expression: 'tender_devoted',
    },
    {
      text: 'Guarda en tu cuaderno lo que hoy te costó, {user}. Mañana mirarás atrás y te lo agradecerás.',
      expression: 'pensive',
    },
    {
      text: 'No estás juntando medallas, estás forjando un oficio. Eso no te lo quita ni el peor invierno.',
      expression: 'focused_proud',
    },
    {
      text: 'Lee despacio antes de culpar a la máquina. A veces la respuesta ya estaba ahí, pidiendo calma.',
      expression: 'gentle_scold',
    },
    {
      text: 'Un paso pequeño, bien hecho, vale más que mil promesas en el aire. Vamos paso a paso.',
      expression: 'grateful',
    },
  ],
};

export const ALL_COMPANION_MESSAGES = [
  ...COMPANION_MESSAGES.containment,
  ...COMPANION_MESSAGES.care,
  ...COMPANION_MESSAGES.growth,
];
