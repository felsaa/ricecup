export const unit01 = {
  id: 'u1',
  number: 'UNIDAD 1',
  title: 'CompTIA A+ Core 1: Hardware (3.0) [2X]',
  subtitle: 'Nivel dopado · Distractores reales, restricciones negativas y PBQs',
  color: 'from-emerald-600 to-teal-700',
  accent: 'emerald',
  mentorId: 'tomas',
  lessons: [
    // ─────────────────────────────────────────────
    // 3.1 DISPLAYS & ATRIBUTOS
    // ─────────────────────────────────────────────
    {
      id: 'c1-3.1-displays',
      objectiveCode: '3.1',
      type: 'lesson',
      title: 'Pantallas, Paneles y Digitizer',
      offset: 'center',
      xp: 65,
      learnSlides: [
        {
          heading: 'Matriz de selección técnica (LCD vs OLED vs Mini-LED)',
          body: 'En un examen real no te preguntan "qué es un monitor". Te ponen restricciones contradictorias (presupuesto, ángulo, contraste, latencia, retención de imagen). Todo panel LCD requiere backlight; los antiguos CCFL usaban un inverter (DC→AC de alto voltaje), los modernos usan LED. OLED es autoemisivo (píxel a píxel): contraste infinito y respuesta instantánea, pero sufre degradación orgánica (burn-in).',
          table: [
            ['Panel', 'Ángulo', 'Respuesta', 'Contraste', 'Riesgo / Trampa de examen'],
            ['TN', 'Pobre', 'Ultra rápida', 'Bajo', 'Inversión de color vertical; barato para eSports'],
            ['IPS', 'Excelente', 'Media', 'Medio (glow)', 'Estándar en diseño/color; IPS glow en oscuros'],
            ['VA', 'Medio', 'Lenta (ghosting)', 'Muy alto', 'Arrastre oscuro (black smearing) en movimiento'],
            ['OLED', 'Excelente', 'Instantánea', 'Infinito', 'Burn-in en UIs estáticas (POS, dashboards)'],
            ['Mini-LED', 'Excelente', 'Rápida', 'Alto', 'Blooming alrededor de texto blanco en fondo negro'],
          ],
        },
        {
          heading: 'Diagnóstico en pantallas portátiles y táctiles',
          body: 'Separa siempre la capa lógica de imagen (panel LCD/OLED), la iluminación (LED backlight / CCFL inverter) y la entrada táctil (digitizer). En laptops, una bisagra dañada suele cortar el cable coaxial/eDP de video o las antenas Wi-Fi que suben por el bisel.',
          example: '• Imagen tenue visible con linterna → Backlight o Inverter (CCFL).\n• Imagen normal, sin respuesta táctil → Digitizer o controlador USB/I2C del táctil.\n• Cursor fantasma / drift táctil → Calibración o digitizer fisurado.',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Una clínica instalará monitores que mostrarán un dashboard de signos vitales con marcos y tablas estáticas 24/7 en una sala muy iluminada. ¿Qué tecnología es la MENOS recomendable para este escenario?',
          options: ['IPS', 'VA', 'OLED', 'Mini-LED'],
          correct: 2,
          explanation: 'OLED es la PEOR opción para UIs estáticas 24/7 en salas muy iluminadas: sus píxeles orgánicos sufren burn-in (retención permanente) y su brillo sostenido a pantalla completa suele ser menor que Mini-LED/IPS.',
        },
        {
          kind: 'single',
          question: 'Una laptop con pantalla táctil IPS se enciende y muestra el escritorio nítidamente, pero el toque solo falla en una franja vertical de 3 cm al centro. El touchpad funciona bien. ¿Cuál es la causa MÁS probable?',
          options: [
            'Controlador gráfico corrupto en el sistema operativo.',
            'Falla parcial del digitizer (matriz capacitiva).',
            'Inverter de retroiluminación defectuoso.',
            'Degradación de subpíxeles en el panel IPS.',
          ],
          correct: 1,
          explanation: 'Una franja vertical muerta al tacto con imagen íntegra es síntoma clásico de un digitizer defectuoso o fisurado. Un driver corrupto o inverter afectarían toda la señal táctil o el brillo, nunca una franja física de coordenadas.',
        },
        {
          kind: 'multi',
          question: 'Un estudio de postproducción necesita calibrar monitores para etalonaje HDR. Selecciona los DOS atributos que impactan DIRECTAMENTE en la fidelidad cromática y nitidez del texto:',
          options: [
            'Color gamut (ej. cobertura DCI-P3 / Adobe RGB).',
            'Tasa de refresco de 240 Hz.',
            'Densidad de píxeles (PPI) y resolución nativa.',
            'Presencia de un digitizer capacitivo.',
          ],
          correct: [0, 2],
          explanation: 'Color gamut define el rango de colores reproducibles y la densidad de píxeles (PPI) define la nitidez del texto/detalle. 240 Hz mejora fluidez de movimiento (gaming) y un digitizer agrega entrada táctil.',
        },
        {
          kind: 'single',
          question: 'Un usuario reporta que su laptop antigua tiene la pantalla completamente oscura, pero al alumbrarla de cerca con una linterna logra distinguir los iconos del escritorio. ¿Qué debes probar PRIMERO?',
          options: [
            'Reemplazar la placa madre por falla en el puerto eDP.',
            'Conectar un monitor externo y verificar si hay brillo/tecla Fn o inverter/backlight fallido.',
            'Reemplazar la memoria RAM DDR4.',
            'Cambiar el digitizer de la pantalla.',
          ],
          correct: 1,
          explanation: 'Si ves imagen con linterna, la GPU y el panel LCD están generando imagen: solo falla la retroiluminación (backlight/inverter). Probar con monitor externo descarta GPU/placa madre antes de desarmar el bisel.',
        },
      ],
    },

    // ─────────────────────────────────────────────
    // 3.2 CABLES Y CONECTORES
    // ─────────────────────────────────────────────
    {
      id: 'c1-3.2-cables',
      objectiveCode: '3.2',
      type: 'lesson',
      title: 'Cables, Fibra y Conectores',
      offset: 'left',
      xp: 75,
      learnSlides: [
        {
          heading: 'Cobre, blindaje y normativas físicas',
          body: 'En CompTIA A+ no basta saber que RJ45 es Ethernet. Debes dominar el entorno físico: UTP (sin blindaje) en oficinas estándar; STP (blindado) cerca de motores o balastros fluorescentes con EMI. Plenum-rated (CMP) es obligatorio en cielos falsos que sirven como retorno de aire HVAC porque no propaga humo tóxico. Direct burial lleva gel/cubierta resistente para zanjas subterráneas.',
          table: [
            ['Conector', 'Medio', 'Uso / Detalle crítico'],
            ['RJ45 (8P8C)', 'Par trenzado cobre', 'Estándares T568A (blanco-verde/verde) y T568B (blanco-naranja/naranja)'],
            ['RJ11 (6P2C/4C)', 'Cobre telefónico', 'DSL / Telefonía analógica; no encaja firme en RJ45'],
            ['LC (Lucent)', 'Fibra óptica', 'Factor pequeño (SFP/SFP+), traba tipo RJ45'],
            ['SC (Subscriber)', 'Fibra óptica', 'Cuadrado, push-pull (muy común en ONTs FTTH)'],
            ['ST (Straight Tip)', 'Fibra óptica', 'Redondo con traba de bayoneta (equipos legacy)'],
            ['DB9 (RS-232)', 'Serial cobre', '9 pines; consola de gestión Out-of-Band en switches/routers'],
          ],
        },
        {
          heading: 'Video, periféricos y fibra SMF vs MMF',
          body: 'Fibra Monomodo (SMF, núcleo ~9 µm, LED no, usa LÁSER, chaqueta típicamente amarilla) cubre kilómetros con mínima dispersión modal. Multimodo (MMF, núcleo 50/62.5 µm, usa LED/VCSEL, chaqueta naranja/aqua) es para distancias cortas en edificios. En video, VGA es estrictamente analógico (15 pines). DisplayPort y HDMI llevan audio+video digital.',
          example: '• Tramo de 1.8 km entre bodegas → Fibra SMF + SFP LC.\n• Cruce sobre cielo falso con aire acondicionado → Cat6 Plenum (CMP).\n• Configurar switch Cisco nuevo sin IP → Cable consola USB-to-Serial (DB9/RJ45 roll-over).',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Debes certificar un enlace de cobre nuevo entre dos oficinas. Al probarlo con el cable tester, el extremo A está ponchado en T568A y el extremo B en T568B, y ambos switches son antiguos (no soportan Auto-MDIX). ¿Qué ocurrirá al conectar un PC a un switch?',
          options: [
            'Funcionará a 1 Gbps sin problemas porque Ethernet ignora el orden de pares.',
            'El enlace no negociará correctamente porque es un cable cruzado (crossover).',
            'Se dañarán los puertos del switch por inversión de polaridad PoE.',
            'El enlace negociará automáticamente en modo half-duplex a 10 Mbps.',
          ],
          correct: 1,
          explanation: 'T568A en un extremo y T568B en el otro forma un cable cruzado (crossover). Sin Auto-MDIX en equipos antiguos, un enlace PC↔Switch requiere cable directo (T568B↔T568B o T568A↔T568A).',
        },
        {
          kind: 'single',
          question: 'Un técnico va a tender un enlace Ethernet junto a un banco de variadores de frecuencia (VFD) y luego pasará por un ducto de retorno de aire acondicionado hacia otra ala del edificio. ¿Qué especificación de cable de cobre debe comprar?',
          options: [
            'Cat6 UTP Direct burial',
            'Cat6A STP Plenum-rated',
            'Cat5e UTP PVC estándar',
            'Coaxial RG-6 Riser-rated',
          ],
          correct: 1,
          explanation: 'Necesita STP (Shielded Twisted Pair) para mitigar la fuerte interferencia electromagnética (EMI) de los variadores y Plenum-rated por normativa contra incendios al pasar por el conducto de retorno de aire.',
        },
        {
          kind: 'single',
          question: 'Necesitas interconectar dos switches a través de un patio de 800 metros donde no hay ductos eléctricos cerca. ¿Cuál de las siguientes opciones es la MENOS adecuada?',
          options: [
            'Fibra Monomodo (SMF) con conectores LC.',
            'Fibra Monomodo (SMF) con conectores SC.',
            'Cable de cobre Cat6A STP.',
            'Fibra óptica exterior en ducto.',
          ],
          correct: 2,
          explanation: 'El estándar Ethernet sobre cobre de par trenzado (Cat5e/6/6A) tiene un límite máximo de 100 metros por canal. A 800 metros el cobre sufre atenuación severa y pérdida total de enlace; se requiere fibra óptica.',
        },
        {
          kind: 'multi',
          question: 'Selecciona las DOS afirmaciones correctas sobre conectores y estándares de video/almacenamiento:',
          options: [
            'VGA transporta únicamente señal de video analógica y no incluye audio.',
            'eSATA requiere obligatoriamente un cable de alimentación adicional en su variante estándar no alimentada (eSATA sin "p").',
            'DisplayPort no puede transportar señal de audio.',
            'DVI-D soporta exclusivamente señal analógica.',
          ],
          correct: [0, 1],
          explanation: 'VGA (DE-15) es estrictamente analógico de video. eSATA estándar (sin ser eSATAp) no entrega energía, por lo que el disco externo necesita fuente aparte. DisplayPort sí lleva audio y DVI-D es exclusivamente digital.',
        },
      ],
    },

    // ─────────────────────────────────────────────
    // 3.3 RAM: CARACTERÍSTICAS
    // ─────────────────────────────────────────────
    {
      id: 'c1-3.3-ram',
      objectiveCode: '3.3',
      type: 'lesson',
      title: 'RAM: ECC, DIMM/SODIMM y Canales',
      offset: 'right',
      xp: 60,
      learnSlides: [
        {
          heading: 'Compatibilidad física, eléctrica y lógica',
          body: 'DDR3, DDR4 y DDR5 tienen voltajes distintos y muescas (key notches) en posiciones diferentes: NO son intercambiables. En servidores, la memoria ECC (Error-Correcting Code) añade chips adicionales para detectar y corregir errores de 1 bit en vuelo (y detectar errores de 2 bits). En placas madre de escritorio típicas (non-ECC), un módulo Registered/Buffered (RDIMM) ni siquiera arrancará.',
          table: [
            ['Característica', 'PC Escritorio / Gaming', 'Servidor / Workstation Crítica'],
            ['Formato', 'DIMM (288 pines DDR4/5)', 'DIMM / RDIMM / LRDIMM'],
            ['Laptops / Mini-PC', 'SODIMM', 'No aplica (excepto micro-servers)'],
            ['Corrección', 'Non-ECC Unbuffered (UDIMM)', 'ECC (UDIMM o RDIMM)'],
            ['Canales típicos', 'Dual-Channel (A2 + B2)', 'Quad / Octa-Channel'],
          ],
        },
        {
          heading: 'Trampas reales de configuración',
          body: '1) Si mezclas módulos DDR4-3200 con DDR4-2400, el controlador de memoria reduce TODO el sistema a 2400 MT/s. 2) Si instalas dos módulos en slots A1 y A2 en lugar de A2 y B2 (en una placa dual-channel estándar), pierdes el doble de ancho de banda y corres en Single-Channel.',
          example: 'Dual-Channel correcto en 4 slots: Slot 2 (A2) + Slot 4 (B2).\nFalla de servidor con RDIMM en placa gamer → No pasa el POST.',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Instalas un kit de 2x16 GB DDR5-6000 en una placa madre de 4 ranuras y los colocas en los dos primeros slots adyacentes (A1 y A2). El sistema arranca y reconoce 32 GB, pero el rendimiento de memoria es casi la mitad de lo esperado. ¿Cuál es la causa?',
          options: [
            'Los módulos no tienen soporte ECC.',
            'Están operando en Single-Channel porque ocupan el mismo canal físico.',
            'DDR5 no soporta más de 16 GB por canal.',
            'El perfil XMP solo funciona si se ocupan los 4 slots.',
          ],
          correct: 1,
          explanation: 'Colocar ambos módulos en A1 y A2 los conecta al mismo canal A. Para activar Dual-Channel en placas de 4 slots se debe distribuir uno en cada canal (normalmente A2 y B2).',
        },
        {
          kind: 'single',
          question: 'Un administrador retira 64 GB de RAM DDR4 ECC Registered (RDIMM) de un servidor Dell dado de baja y los instala en una workstation de escritorio estándar que usa chipset consumidor y soporte solo UDIMM Non-ECC. Al encender, no hay video y se escuchan pitidos POST. ¿Por qué?',
          options: [
            'El voltaje de 220V de la PSU es insuficiente para ECC.',
            'El controlador de memoria de la placa consumidora no soporta memoria Registered (RDIMM).',
            'Los módulos DDR4 ECC tienen la muesca física en otro lugar.',
            'Primero debe activarse el perfil XMP en el BIOS.',
          ],
          correct: 1,
          explanation: 'Aunque comparten factor físico DDR4 de 288 pines, los módulos RDIMM (Registered) tienen un registro eléctrico que el controlador de memoria consumidor no puede direccionar, impidiendo el POST.',
        },
        {
          kind: 'single',
          question: 'Una laptop con 8 GB DDR4-3200 soldada y un slot libre recibe una ampliación con un módulo SODIMM DDR4-2666 de 8 GB. ¿Cuál será el comportamiento exacto?',
          options: [
            'La laptop no encenderá por incompatibilidad de frecuencias.',
            'Ambos bloques de 8 GB operarán a 2666 MT/s.',
            'La RAM soldada seguirá a 3200 MT/s y el slot a 2666 MT/s.',
            'El sistema desactivará la RAM soldada para usar solo el módulo nuevo.',
          ],
          correct: 1,
          explanation: 'El controlador sincroniza toda la memoria a la frecuencia del módulo más lento instalado (2666 MT/s). El equipo funcionará con 16 GB totales a esa velocidad común.',
        },
      ],
    },

    // ─────────────────────────────────────────────
    // 3.4 ALMACENAMIENTO Y RAID
    // ─────────────────────────────────────────────
    {
      id: 'c1-3.4-raid',
      objectiveCode: '3.4',
      type: 'lesson',
      title: 'Almacenamiento (NVMe/SATA) y RAID',
      offset: 'left',
      xp: 75,
      learnSlides: [
        {
          heading: 'Interfaces vs Factores de forma',
          body: 'Error de novato: confundir M.2 con NVMe. M.2 es solo el conector físico. Una tarjeta M.2 puede hablar por protocolo SATA (límite teórico ~600 MB/s) o por NVMe sobre líneas PCIe (3,500–14,000 MB/s). En servidores, SAS ofrece full-duplex, mayor confiabilidad y colas de comandos superiores a SATA.',
          table: [
            ['RAID', 'Mín. Discos', 'Tolerancia', 'Capacidad Útil', 'Uso Real / Riesgo'],
            ['RAID 0', '2', '0 discos', '100% (N)', 'Solo caché/scratch; 1 fallo = pérdida total'],
            ['RAID 1', '2', '1 disco', '50% (N/2)', 'Sistema operativo / boot mirror'],
            ['RAID 5', '3', '1 disco', 'N - 1', 'Riesgo URE en rebuild con discos >4 TB'],
            ['RAID 6', '4', '2 discos', 'N - 2', 'Almacenamiento masivo de archivos'],
            ['RAID 10', '4', '1 por par', '50% (N/2)', 'Bases de datos (alto IOPS escritura)'],
          ],
        },
        {
          heading: 'Cálculo rápido y degradación',
          body: 'En un RAID 5 de 4x4 TB tienes 12 TB útiles (se pierde 1 disco en paridad). En RAID 6 de 4x4 TB tienes 8 TB útiles (se pierden 2). En RAID 10 de 4x4 TB tienes 8 TB útiles, pero reconstruir un espejo en RAID 10 solo copia el disco gemelo (mucho más rápido y seguro que recalcular paridad en toda una matriz RAID 5).',
          example: 'Un RAID NUNCA es un backup:\nRansomware, rm -rf o incendio → destruye todos los discos del RAID por igual.',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Una base de datos transaccional requiere máximo rendimiento de escritura (IOPS) y la reconstrucción más rápida y segura posible si muere un disco. Tienes 4 NVMe idénticos de 2 TB y el presupuesto permite sacrificar la mitad del espacio. ¿Qué RAID eliges?',
          options: ['RAID 0', 'RAID 5', 'RAID 6', 'RAID 10'],
          correct: 3,
          explanation: 'RAID 10 (1+0) no tiene penalización de cálculo de paridad en escritura y ante un fallo solo copia el disco espejo gemelo, siendo muy superior a RAID 5/6 para bases de datos.',
        },
        {
          kind: 'single',
          question: 'En un servidor con 5 discos de 6 TB en RAID 5, falla el disco #2. Mientras el equipo está en modo degradado y esperas el repuesto, falla el disco #4. ¿Cuál es el estado de la información?',
          options: [
            'El arreglo continúa operando en modo de solo lectura.',
            'Se pierde la integridad de todo el arreglo y debes restaurar desde backup.',
            'Solo se pierden los datos almacenados en los discos #2 y #4.',
            'La paridad distribuida permite sobrevivir hasta 2 fallos simultáneos.',
          ],
          correct: 1,
          explanation: 'RAID 5 tolera únicamente 1 disco fallido. La pérdida de un segundo disco antes de completar el rebuild destruye todo el volumen; solo RAID 6 tolera 2 fallos simultáneos cualesquiera.',
        },
        {
          kind: 'single',
          question: 'Un técnico compra un SSD M.2 NVMe PCIe Gen4 y lo instala en el segundo slot M.2 de una placa madre antigua, pero el BIOS no lo detecta. El SSD funciona perfectamente en otro PC. ¿Cuál es la causa MÁS probable?',
          options: [
            'El SSD requiere un cable de alimentación SATA adicional.',
            'Ese slot M.2 secundario solo está cableado para protocolo SATA (no NVMe/PCIe).',
            'Los SSDs NVMe solo funcionan en el formato de 2.5 pulgadas.',
            'El sistema operativo no tiene activado RAID 0.',
          ],
          correct: 1,
          explanation: 'M.2 es solo el formato físico. Muchas placas antiguas tienen slots M.2 secundarios cableados únicamente al bus SATA, por lo que un SSD NVMe puro no será reconocido.',
        },
      ],
    },

    // ─────────────────────────────────────────────
    // 3.5 PLACAS MADRE, CPU, UEFI & SEGURIDAD
    // ─────────────────────────────────────────────
    {
      id: 'c1-3.5-mobo-uefi',
      objectiveCode: '3.5',
      type: 'lesson',
      title: 'Placas Madre, CPU, UEFI y TPM',
      offset: 'right',
      xp: 65,
      learnSlides: [
        {
          heading: 'Factores de forma, sockets y firmware',
          body: 'ATX es estándar torre (máxima expansión PCIe); microATX es compacta; Mini-ITX es muy reducida (1 PCIe). En CPUs, x86/x64 (AMD/Intel) domina escritorio/servidores; ARM domina dispositivos de bajo consumo. En UEFI, tres ajustes críticos siempre caen en examen: Secure Boot (bloquea bootloaders/drivers no firmados), TPM 2.0 (chip criptográfico para BitLocker/Win11) y VT-x / AMD-V (requerido por hipervisores).',
          table: [
            ['Ajuste UEFI', 'Síntoma si está mal configurado'],
            ['VT-x / AMD-V (SVM) Off', 'Error al iniciar VMs en Proxmox / Hyper-V / VirtualBox'],
            ['Secure Boot On (sin firma)', 'Linux custom o kernel no firmado rechazado en el arranque'],
            ['TPM 2.0 Deshabilitado', 'BitLocker pide clave de recuperación o Win11 falla requisito'],
            ['Boot Order incorrecto', '"No bootable device found" tras conectar USB'],
          ],
        },
        {
          heading: 'HSM vs TPM y gestión térmica',
          body: 'TPM es un chip integrado en la placa madre o CPU para una sola máquina. HSM (Hardware Security Module) es un appliance físico dedicado y auditable usado en banca/PKI empresarial. En refrigeración, pasta térmica seca o un disipador mal anclado provoca thermal throttling (bajada brusca de reloj) y apagado de emergencia.',
          example: 'PC se apaga a los 10 minutos bajo carga y los ventiladores rugen al 100% → Revisar pasta térmica y asentamiento del disipador antes de culpar a la CPU.',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Una empresa actualiza el firmware UEFI de 20 laptops corporativas cifradas con BitLocker. Tras reiniciar, todas las laptops se detienen exigiendo la clave de recuperación de 48 dígitos. ¿Qué componente/cambio desencadenó esta protección?',
          options: [
            'La batería CMOS se agotó en las 20 laptops al mismo tiempo.',
            'El TPM detectó un cambio en la medición de arranque/firmware y bloqueó la liberación automática de la clave.',
            'El procesador cambió de arquitectura x64 a ARM.',
            'Se deshabilitó la virtualización VT-x.',
          ],
          correct: 1,
          explanation: 'BitLocker almacena la clave de descifrado en el TPM vinculada a los registros PCR (mediciones del firmware/arranque). Al actualizar el firmware sin suspender BitLocker primero, el TPM bloquea el arranque automático.',
        },
        {
          kind: 'single',
          question: '¿Cuál es la diferencia fundamental entre un TPM (Trusted Platform Module) y un HSM (Hardware Security Module)?',
          options: [
            'TPM es exclusivamente software; HSM es un chip en el CPU.',
            'TPM protege una única estación/servidor localmente; HSM es un módulo físico dedicado de grado empresarial para gestión centralizada de claves.',
            'HSM solo sirve para almacenar contraseñas de BIOS/UEFI.',
            'TPM no soporta cifrado asimétrico.',
          ],
          correct: 1,
          explanation: 'El TPM está vinculado al hardware local de un equipo (ej. BitLocker). El HSM es un dispositivo físico externo/PCIe diseñado para cargas criptográficas de alta seguridad y cumplimiento regulatorio.',
        },
        {
          kind: 'single',
          question: 'Instalas Proxmox VE en un PC nuevo con Ryzen, pero al crear una máquina virtual KVM muestra error de que la aceleración por hardware no está disponible. ¿Qué ajuste debes habilitar en UEFI?',
          options: ['Secure Boot', 'AMD-V / SVM Mode', 'TPM 2.0', 'Legacy CSM'],
          correct: 1,
          explanation: 'En procesadores AMD la virtualización por hardware se denomina AMD-V (o SVM Mode en UEFI). Sin ella, KVM no puede virtualizar eficientemente.',
        },
      ],
    },

    // ─────────────────────────────────────────────
    // 3.6 FUENTES DE PODER (PSU)
    // ─────────────────────────────────────────────
    {
      id: 'c1-3.6-psu',
      objectiveCode: '3.6',
      type: 'lesson',
      title: 'Fuentes de Poder (PSU) y Voltajes',
      offset: 'left',
      xp: 60,
      learnSlides: [
        {
          heading: 'Rieles DC, eficiencia y peligro real',
          body: 'La PSU convierte AC de red (110–120 VAC o 220–240 VAC) en corriente continua regulada: +12V (CPU, GPU, motores HDD, ventiladores), +5V (lógica de unidades, USB) y +3.3V (RAM, chipsets placa). La certificación 80 PLUS indica qué porcentaje de energía tomada de la pared llega realmente al equipo (el resto se disipa como calor).',
          table: [
            ['Prueba / Escenario', 'Lectura normal / Regla de oro'],
            ['+12V DC', 'Tolerancia ATX: ±5% (11.40V a 12.60V)'],
            ['+5V DC', 'Tolerancia ATX: ±5% (4.75V a 5.25V)'],
            ['+3.3V DC', 'Tolerancia ATX: ±5% (3.135V a 3.465V)'],
            ['Cables modulares', 'PROHIBIDO mezclar cables de distintas marcas/modelos'],
          ],
        },
        {
          heading: 'La trampa del pinout modular',
          body: 'El lado que se conecta a la placa madre/GPU está estandarizado por ATX, pero el lado que se enchufa dentro de la PSU modular NO tiene estándar universal. Usar el cable modular de una PSU Corsair en una Seasonic puede inyectar +12V directo en un pin de +5V o GND y freír todos los discos duros al instante.',
          example: 'PSU modular fallida → Reemplazar PSU Y TODOS sus cables modulares.\nServidor 24/7 crítico → Fuente redundante (dual hot-swap).',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Al medir una fuente ATX con un tester digital bajo carga, el riel de +12V marca 10.6V, el de +5V marca 5.0V y el de +3.3V marca 3.3V. El equipo se reinicia solo al abrir software pesado o juegos. ¿Cuál es el diagnóstico?',
          options: [
            'La lectura de 10.6V es normal en modo ahorro de energía.',
            'La PSU está fuera de tolerancia ATX (±5% en +12V) y debe reemplazarse.',
            'El problema está únicamente en los módulos de RAM.',
            'Debes cambiar el cable de poder IEC de la pared.',
          ],
          correct: 1,
          explanation: 'El límite inferior de tolerancia ATX (±5%) para el riel de +12V es 11.40V. Una caída a 10.6V indica fuente degradada o sobrecargada, causando reinicios bajo demanda de CPU/GPU.',
        },
        {
          kind: 'single',
          question: 'Un técnico reemplaza una fuente de poder modular de 650W dañada por una nueva de 850W de otro fabricante. Para ahorrar tiempo en el manejo de cables, deja conectados los cables SATA y PCIe antiguos dentro del chasis y solo los enchufa a la PSU nueva. ¿Cuál es el resultado MÁS probable?',
          options: [
            'Funcionará normalmente porque los cables modulares son 100% universales.',
            'Posible daño eléctrico catastrófico a discos/GPU por diferencias en el pinout del lado de la PSU.',
            'Los dispositivos solo recibirán la mitad de la velocidad de transferencia.',
            'La fuente nueva limitará su potencia automáticamente a 650W.',
          ],
          correct: 1,
          explanation: 'No existe un estándar universal para la distribución de pines en el extremo que entra a la PSU modular. Mezclar cables entre marcas/modelos puede inyectar voltajes erróneos y quemar los componentes.',
        },
      ],
    },

    // ─────────────────────────────────────────────
    // 3.7 Y 3.8 IMPRESORAS Y MANTENIMIENTO
    // ─────────────────────────────────────────────
    {
      id: 'c1-3.7-printers',
      objectiveCode: '3.7 / 3.8',
      type: 'lesson',
      title: 'Impresoras: Láser, Térmica e Impacto',
      offset: 'right',
      xp: 65,
      learnSlides: [
        {
          heading: 'Diagnóstico y mantenimiento por tecnología',
          body: 'En CompTIA A+ siempre evalúan qué componente del proceso láser/térmico/impacto causa un defecto visual. En impresoras láser: el drum (tambor) transfiere la imagen con carga eléctrica, el fuser (fusor) aplica calor+presión para fijar el tóner al papel, y los rodillos (pickup rollers) alimentan el papel.',
          table: [
            ['Síntoma en Láser', 'Causa más probable'],
            ['Línea vertical continua en toda la hoja', 'Tambor fotosensible (imaging drum) rayado'],
            ['El tóner se mancha/sale al pasar el dedo', 'Fusor (fuser) defectuoso o frío'],
            ['Hojas fantasma (impresión repetida tenue)', 'Cuchilla limpiadora / drum dañado'],
            ['Múltiples hojas atascadas o no alimenta', 'Pickup rollers desgastados o sucios'],
          ],
        },
        {
          heading: 'Lenguajes, seguridad y escaneo en red',
          body: 'PCL (HP) es rápido para texto/oficina; PostScript (Adobe) es obligatorio en diseño vectorial y macOS. En oficinas se protege la confidencialidad con secured print (la hoja no sale hasta autenticar con PIN o credencial/badge).',
          example: 'Recibos en caja sin tinta → Térmica (limpiar elemento calefactor).\nFacturas autocopiativas con carbón → Impacto (cambiar cinta).',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Una impresora láser departamental entrega hojas donde el texto se ve nítido al salir, pero al rozar la página con la mano el tóner negro se corre fácilmente como polvo suelto. ¿Qué componente falló?',
          options: [
            'Los pickup rollers de la bandeja.',
            'El conjunto fusor (fuser assembly).',
            'El controlador PCL en el servidor de impresión.',
            'La cuchilla de limpieza del tambor.',
          ],
          correct: 1,
          explanation: 'El fusor (fuser) derrite y fija permanentemente el tóner al papel mediante calor y presión. Si el tóner queda suelto y mancha al tacto, el fusor no está alcanzando temperatura.',
        },
        {
          kind: 'single',
          question: 'Todos los documentos impresos desde una impresora láser muestran una fina línea vertical oscura en exactamente la misma posición de cada hoja. ¿Qué acción resuelve el problema?',
          options: [
            'Reinstalar el driver en modo PostScript.',
            'Reemplazar el cartucho/unidad del tambor fotosensible (drum).',
            'Aumentar la memoria RAM de la impresora.',
            'Limpiar el cristal del escáner plano (flatbed).',
          ],
          correct: 1,
          explanation: 'Una marca vertical repetida en el mismo eje en cada página indica un rayón o residuo adherido al tambor fotosensible (imaging drum).',
        },
      ],
    },

    // ─────────────────────────────────────────────
    // COFRE FINAL 2X: CASOS REALES HARDWARE
    // ─────────────────────────────────────────────
    {
      id: 'u1-chest',
      objectiveCode: '3.0',
      type: 'chest',
      title: 'Cofre 2X: Integración Hardware',
      offset: 'center',
      xp: 120,
      learnSlides: [
        {
          heading: 'Evaluación Final Integrada — Dominio 3.0',
          body: 'Sin tablas ni pistas. Preguntas diseñadas para emular el estrés y la ambigüedad de un examen real de certificación.',
          example: 'Regla: Si fallas una, vuelve al final de la cola hasta que demuestres dominio total.',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Te entregan un servidor en rack que no arranca y presenta capacitores abombados en la placa madre tras una tormenta eléctrica sin UPS. ¿Cuál es la acción MÁS apropiada y segura?',
          options: [
            'Reemplazar únicamente la fuente de poder y seguir usando la placa madre.',
            'Respaldar los datos de los discos en otro equipo y reemplazar la placa madre (y verificar la PSU).',
            'Descargar los capacitores con un destornillador aislado para ver si enciende.',
            'Restablecer el BIOS/UEFI quitando la pila CMOS por 5 minutos.',
          ],
          correct: 1,
          explanation: 'Los capacitores hinchados indican daño físico permanente en la etapa de regulación de voltaje. Operar la placa arriesga los datos y otros componentes; debe aislarse, respaldar los discos y reemplazar placa (revisando la PSU).',
        },
        {
          kind: 'multi',
          question: 'Un equipo de ingeniería necesita armar una workstation para compilar código pesado y virtualizar 6 VMs simultáneas. Selecciona las DOS decisiones de hardware con mayor impacto real:',
          options: [
            'Instalar RAM en Dual-Channel de alta capacidad (ej. 64 GB DIMM).',
            'Priorizar un panel TN con tasa de refresco de 240 Hz.',
            'Usar un SSD M.2 NVMe PCIe en lugar de un HDD 7200 RPM.',
            'Añadir una fuente redundante de 1600W aunque el equipo consuma 300W.',
          ],
          correct: [0, 2],
          explanation: 'La virtualización múltiple y compilación dependen críticamente de la capacidad/ancho de banda de RAM y de los altos IOPS de un NVMe. Un monitor 240 Hz o una PSU sobredimensionada no aceleran VMs ni compilaciones.',
        },
        {
          kind: 'single',
          question: 'Debes enviar una placa madre defectuosa bajo garantía de vuelta al fabricante. Después de retirarla de la laptop usando pulsera ESD, ¿qué procedimiento es el correcto para protegerla durante el envío?',
          options: [
            'Envolverla en papel burbuja plástico normal.',
            'Colocarla dentro de una bolsa antiestática (ESD shielding bag) antes del acolchado.',
            'Envolverla en papel de aluminio de cocina.',
            'Guardarla en una bolsa ziploc hermética con sílica gel.',
          ],
          correct: 1,
          explanation: 'El plástico común y el papel burbuja generan electricidad estática. Siempre se debe introducir el componente en una bolsa antiestática cerrada antes de añadir protección física contra golpes.',
        },
      ],
    },
  ],
};
