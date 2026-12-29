export const unit01 = {
  id: 'u1',
  number: 'UNIDAD 1',
  title: 'Hardware, Arquitectura & OS',
  subtitle: 'Checkpoint: Soporte TI Base · CompTIA A+',
  color: 'from-emerald-600 to-teal-700',
  accent: 'emerald',
  mentorId: 'tomas',
  lessons: [
    {
      id: 'u1-l1',
      type: 'lesson',
      title: 'CPU, RAM y Almacenamiento',
      offset: 'center',
      xp: 25,
      learn: {
        heading: 'La tríada del rendimiento',
        body: 'La CPU ejecuta instrucciones (el cerebro). La RAM es memoria volátil ultra rápida donde viven los programas abiertos (el escritorio de trabajo); si se corta la luz, se borra. El almacenamiento (SSD/NVMe/HDD) guarda tus archivos de forma permanente (el archivero).',
        example: 'Poco espacio en SSD → no puedes guardar archivos. Poca RAM → el sistema se vuelve lento al abrir varias apps.',
      },
      quiz: {
        question: 'Un equipo tarda mucho al cambiar entre 15 pestañas del navegador y programas pesados, pero el disco tiene 300 GB libres. ¿Qué es lo más probable que falte?',
        options: [
          'Más espacio en el disco duro.',
          'Memoria RAM.',
          'Una fuente de poder de mayor voltaje.',
        ],
        correct: 1,
      },
    },
    {
      id: 'u1-l2',
      type: 'lesson',
      title: 'BIOS/UEFI y secuencia de arranque',
      offset: 'left',
      xp: 25,
      learn: {
        heading: 'Qué pasa antes de que aparezca tu OS',
        body: 'Al encender el PC, el firmware (UEFI o el antiguo BIOS) ejecuta el POST (autodiagnóstico de hardware). Si todo responde, busca el gestor de arranque (bootloader, como GRUB, Limine o Windows Boot Manager) en el disco seleccionado y carga el kernel del sistema operativo.',
        example: 'Encendido → POST → UEFI → Bootloader → Kernel → Sistema Operativo',
      },
      quiz: {
        question: 'Si un PC enciende pero muestra "No bootable device found" tras un corte de luz, ¿en qué etapa falló?',
        options: [
          'El firmware no encontró un disco válido con gestor de arranque.',
          'La tarjeta de red no tiene señal Wi-Fi.',
          'El monitor está en la entrada HDMI equivocada.',
        ],
        correct: 0,
      },
    },
    {
      id: 'u1-l3',
      type: 'lesson',
      title: 'Particiones y sistemas de archivos',
      offset: 'right',
      xp: 30,
      learn: {
        heading: 'Cómo se organiza un disco',
        body: 'Una partición divide un disco físico en secciones lógicas (por ejemplo, una para EFI, otra para el sistema `/` y otra para tus datos `/home`). El sistema de archivos (ext4, Btrfs, NTFS) define cómo se guardan, indexan y recuperan los archivos dentro de esa partición.',
        example: 'Linux: ext4 / Btrfs  |  Windows: NTFS  |  Arranque UEFI: FAT32',
      },
      quiz: {
        question: '¿Cuál es la ventaja principal de separar `/home` en una partición distinta a `/` en Linux?',
        options: [
          'Hace que el procesador corra más rápido.',
          'Permite reinstalar el sistema operativo sin borrar tus archivos personales.',
          'Duplica automáticamente la capacidad del disco.',
        ],
        correct: 1,
      },
    },
    {
      id: 'u1-chest',
      type: 'chest',
      title: 'Caso Real: El servidor que no arranca',
      offset: 'center',
      xp: 60,
      learn: {
        heading: 'Desafío de Unidad 1',
        body: 'Te llaman porque un equipo de oficina quedó en pantalla negra con el mensaje "Reboot and Select proper Boot device" justo después de que alguien conectara un pendrive USB antiguo y reiniciara.',
        example: 'Objetivo: Resolverlo sin abrir el gabinete ni formatear nada.',
      },
      quiz: {
        question: '¿Cuál es la acción más lógica y rápida para verificar primero?',
        options: [
          'Reemplazar inmediatamente el SSD por uno nuevo.',
          'Desconectar el pendrive USB, revisar el orden de arranque (Boot Order) en UEFI y reiniciar.',
          'Cambiar los módulos de RAM de ranura.',
        ],
        correct: 1,
      },
    },
  ],
};
