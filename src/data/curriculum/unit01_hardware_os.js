export const unit01 = {
  id: 'u1',
  number: 'UNIDAD 1',
  title: 'CompTIA A+ Core 1: Hardware (3.0)',
  subtitle: 'Pantallas, Cables, RAM, RAID, UEFI, PSU e Impresoras (25% del examen)',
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
      xp: 45,
      learnSlides: [
        {
          heading: 'Tecnologías de panel (LCD vs OLED vs Mini-LED)',
          body: 'En CompTIA A+ debes distinguir qué panel priorizar según el caso de uso. LCD requiere retroiluminación (backlight) —en equipos antiguos CCFL necesitaba un inverter para convertir DC a AC—. OLED no usa backlight: cada píxel emite su propia luz, logrando negros puros pero con riesgo de burn-in (retención permanente de imagen).',
          table: [
            ['Panel', 'Ángulo de visión', 'Tiempo respuesta', 'Fortaleza / Riesgo'],
            ['TN (Twisted Nematic)', 'Pobre', 'Muy rápido', 'Barato, gaming competitivo, colores lavados'],
            ['IPS (In-Plane Switching)', 'Excelente', 'Medio', 'Precisión de color (diseño/foto), más caro'],
            ['VA (Vertical Alignment)', 'Medio', 'Medio-lento', 'Alto contraste, negros profundos en LCD'],
            ['OLED', 'Excelente', 'Instantáneo', 'Sin backlight, negros puros, riesgo de burn-in'],
            ['Mini-LED', 'Excelente', 'Rápido', 'LCD con miles de zonas de atenuación local'],
          ],
        },
        {
          heading: 'Componentes críticos en laptops y táctiles',
          body: 'En una pantalla táctil, el panel LCD/OLED solo muestra la imagen. El componente que registra el toque del dedo o stylus es el digitizer (digitalizador). Si la pantalla da video pero no responde al tacto, falla el digitizer. Los atributos clave de evaluación son: resolución, densidad de píxeles (PPI), tasa de refresco (Hz) y gamut de color (sRGB / DCI-P3).',
          example: 'Pantalla con imagen correcta pero no responde al tacto → Reemplazar Digitizer.\nPantalla muy tenue pero se ve una silueta con linterna → Backlight o Inverter defectuoso.',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Un diseñador gráfico exige un monitor con la mayor precisión de color posible y ángulos de visión amplios dentro de un presupuesto moderado (evitando riesgo de burn-in). ¿Qué tecnología de panel recomiendas?',
          options: ['TN', 'IPS', 'OLED', 'Inverter CCFL'],
          correct: 1,
          explanation: 'IPS (In-Plane Switching) ofrece la mejor precisión cromática y ángulos de visión entre los paneles LCD, sin el riesgo de burn-in propio de OLED.',
        },
        {
          kind: 'single',
          question: 'Una tablet muestra la imagen nítida y sin artefactos, pero no registra ninguna pulsación en la zona derecha de la pantalla. ¿Qué componente es el responsable directo?',
          options: ['Inverter', 'Digitizer', 'Tasa de refresco', 'Polarizador TN'],
          correct: 1,
          explanation: 'El digitizer (digitalizador) es la capa encargada de detectar las entradas táctiles y convertirlas en coordenadas para el sistema operativo.',
        },
        {
          kind: 'multi',
          question: 'Selecciona las DOS afirmaciones verdaderas sobre los paneles OLED y TN:',
          options: [
            'OLED no requiere retroiluminación (backlight) porque cada píxel emite luz.',
            'TN es el panel con mejor fidelidad de color para edición profesional.',
            'OLED puede sufrir burn-in si muestra imágenes estáticas durante mucho tiempo.',
            'TN requiere obligatoriamente un inverter de alto voltaje.',
          ],
          correct: [0, 2],
          explanation: 'OLED es autoemisivo (sin backlight) y susceptible a burn-in. TN destaca por bajo costo y respuesta rápida, pero tiene pobres ángulos de visión y fidelidad de color.',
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
      xp: 55,
      learnSlides: [
        {
          heading: 'Cableado de red: Cobre (T568A/B) y Fibra Óptica',
          body: 'El cable de par trenzado sin blindaje (UTP) es el estándar en oficinas; STP añade blindaje contra interferencia electromagnética (EMI). En falsos techos con circulación de aire (conductos de retorno), la norma exige cable Plenum-rated (recubrimiento retardante de llama que no emite humo tóxico). Para exteriores bajo tierra se usa Direct burial.',
          table: [
            ['Medio / Conector', 'Uso principal', 'Característica clave'],
            ['RJ45 (8P8C)', 'Ethernet (cobre)', 'Estándares T568A y T568B'],
            ['RJ11 (6P2C/4C)', 'Telefonía analógica / DSL', 'Más angosto que RJ45'],
            ['F-type / Coaxial', 'Cable módem / TV', 'Conector roscado'],
            ['LC / SC / ST', 'Fibra óptica', 'LC (pequeño, SFP), SC (cuadrado), ST (bayoneta)'],
            ['DB9', 'Consola serial (RS-232)', '9 pines, equipos de red legacy'],
          ],
        },
        {
          heading: 'Fibra Monomodo vs Multimodo y Video',
          body: 'Fibra Monomodo (Single-mode / SMF) usa núcleo muy estrecho (~9 µm) y láser para largas distancias (kilómetros). Multimodo (MMF) usa núcleo más ancho (~50/62.5 µm) y LED para distancias cortas (dentro de un edificio/datacenter). En video: HDMI y DisplayPort transportan audio y video digital; VGA es analógico (15 pines); DVI puede ser analógico o digital según variante.',
          example: 'Unir dos edificios a 2 km → Single-mode (SMF) + conectores LC.\nRack dentro de la misma sala → Multimode (MMF) o Cat6/6A.',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Debes tender cable Ethernet UTP por encima de un cielo falso que funciona como ducto de retorno de aire acondicionado. ¿Qué clasificación de recubrimiento es obligatoria por normativa contra incendios?',
          options: ['Direct burial', 'Plenum-rated', 'STP blindado', 'Multimodo OM4'],
          correct: 1,
          explanation: 'El cable Plenum-rated tiene un revestimiento especial resistente al fuego que evita propagar humo tóxico por los conductos de aire.',
        },
        {
          kind: 'single',
          question: 'Necesitas enlazar dos switches ubicados en edificios separados por 1.5 kilómetros evitando interferencia electromagnética. ¿Qué tipo de cable eliges?',
          options: ['Cat6A STP', 'Fibra Multimodo (MMF)', 'Fibra Monomodo (SMF)', 'Coaxial RG-6'],
          correct: 2,
          explanation: 'La fibra monomodo (Single-mode) utiliza láser con mínima dispersión y alcanza kilómetros sin atenuación severa ni EMI.',
        },
        {
          kind: 'multi',
          question: 'Selecciona los DOS conectores que pertenecen exclusivamente a fibra óptica:',
          options: ['LC', 'RJ11', 'ST', 'DB9'],
          correct: [0, 2],
          explanation: 'LC (Lucent Connector) y ST (Straight Tip) son conectores de fibra óptica. RJ11 es telefonía y DB9 es serial RS-232.',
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
      xp: 45,
      learnSlides: [
        {
          heading: 'Factores de forma y arquitectura DDR',
          body: 'Las placas madre de escritorio y servidores usan módulos DIMM (Dual In-line Memory Module). Las laptops y mini-PCs usan SODIMM (Small Outline DIMM), más corto. Cada generación DDR (DDR3, DDR4, DDR5) tiene la muesca (notch) en una posición física distinta: NO son compatibles entre sí.',
          table: [
            ['Tipo RAM', 'Aplicación', 'Característica'],
            ['DIMM', 'PC escritorio / Servidor', 'Tamaño completo'],
            ['SODIMM', 'Laptops / Equipos compactos', 'Formato reducido'],
            ['Non-ECC', 'Desktop / Gaming / Oficina', 'Menor costo y latencia'],
            ['ECC', 'Servidores / Workstations críticas', 'Detecta y corrige errores de 1 bit en vuelo'],
          ],
        },
        {
          heading: 'Configuración de canales (Single/Dual/Quad Channel)',
          body: 'Instalar módulos idénticos en las ranuras del mismo color (generalmente A2 y B2 en placas de 4 slots) activa Dual-Channel, duplicando el ancho de banda teórico hacia el controlador de memoria. Si mezclas módulos de distintas velocidades, todos trabajarán a la velocidad del más lento.',
          example: 'PC Gaming de alto rendimiento → DDR5 DIMM Non-ECC en Dual-Channel.\nServidor Proxmox de producción → DDR4/DDR5 ECC.',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Un técnico instala RAM en un PC de escritorio orientado a alto rendimiento (gaming). ¿Qué tecnología es la más adecuada?',
          options: ['ECC Registered', 'Non-ECC', 'SODIMM DDR4', 'Single-channel DDR3'],
          correct: 1,
          explanation: 'Los PCs de escritorio y gaming utilizan memoria Non-ECC (más económica y sin sobrecarga de corrección de errores) en módulos DIMM.',
        },
        {
          kind: 'single',
          question: 'Tienes un servidor con 2 módulos de 16 GB DDR4-3200 y agregas un tercer módulo idéntico de 16 GB pero DDR4-2400. ¿A qué velocidad operará toda la memoria?',
          options: [
            '3200 MT/s en los dos primeros y 2400 MT/s en el tercero.',
            '2400 MT/s en los tres módulos.',
            '2800 MT/s promedio.',
            'El equipo solo reconocerá el módulo de 2400 MT/s.',
          ],
          correct: 1,
          explanation: 'El controlador de memoria sincroniza todos los módulos a la velocidad del módulo más lento instalado (2400 MT/s).',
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
      xp: 60,
      learnSlides: [
        {
          heading: 'Interfaces y formatos de almacenamiento',
          body: 'HDDs usan platos magnéticos (2.5" en laptops, 3.5" en escritorio/servidores; velocidades típicas 5400/7200/10000 RPM). Los SSDs usan memoria flash y pueden conectarse por SATA (cuello de botella ~600 MB/s), SAS (entorno empresarial) o NVMe sobre PCIe (M.2, varios GB/s). Ojo: M.2 es el factor de forma físico, puede ser SATA o NVMe.',
          table: [
            ['Nivel RAID', 'Mín. discos', 'Tolerancia a fallos', 'Capacidad útil'],
            ['RAID 0 (Striping)', '2', '0 discos (ninguna)', '100%'],
            ['RAID 1 (Mirroring)', '2', '1 disco', '50%'],
            ['RAID 5 (Paridad)', '3', '1 disco', 'N - 1'],
            ['RAID 6 (Doble paridad)', '4', '2 discos', 'N - 2'],
            ['RAID 10 (1+0)', '4', '1 por cada espejo', '50%'],
          ],
        },
        {
          heading: 'Regla de oro de examen',
          body: 'Un RAID NUNCA sustituye un backup: si borras un archivo o entra ransomware, el cambio se replica al instante. Además, en RAID 5 si un segundo disco falla durante la reconstrucción (rebuild), pierdes todo el volumen.',
          example: '4 discos de 4 TB en RAID 5 → 12 TB útiles (tolera 1 fallo).\n4 discos de 4 TB en RAID 6 → 8 TB útiles (tolera 2 fallos simultáneos).\n4 discos de 4 TB en RAID 10 → 8 TB útiles (mayor rendimiento de escritura).',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Tienes 4 discos idénticos de 4 TB y necesitas la máxima capacidad útil tolerando la falla simultánea de 2 discos cualesquiera. ¿Qué nivel configuras?',
          options: ['RAID 0', 'RAID 5', 'RAID 6', 'RAID 1'],
          correct: 2,
          explanation: 'RAID 6 usa doble paridad distribuida, requiere mínimo 4 discos y tolera la pérdida simultánea de 2 discos cualesquiera con 8 TB útiles (N-2).',
        },
        {
          kind: 'single',
          question: 'Un arreglo RAID 0 de 2 discos pierde uno de sus HDDs. ¿Cuál es el estado de los datos?',
          options: [
            'El arreglo sigue funcionando en modo degradado.',
            'Se pierde el 100% de los datos del arreglo.',
            'Solo se pierden los archivos mayores a 4 GB.',
            'El sistema reconstruye los datos usando paridad.',
          ],
          correct: 1,
          explanation: 'RAID 0 solo hace striping (reparto de bloques para velocidad) sin redundancia ni paridad; si falla 1 disco, todo el volumen se pierde.',
        },
        {
          kind: 'multi',
          question: 'Selecciona las DOS afirmaciones verdaderas sobre RAID 10 (1+0):',
          options: [
            'Requiere un mínimo de 4 discos.',
            'Ofrece 75% de capacidad útil.',
            'Combina espejado (mirroring) y fraccionamiento (striping).',
            'Utiliza paridad distribuida para tolerar fallos.',
          ],
          correct: [0, 2],
          explanation: 'RAID 10 requiere mínimo 4 discos, combina RAID 1 + RAID 0 (espejo + striping) y entrega 50% de capacidad útil sin usar paridad.',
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
      xp: 55,
      learnSlides: [
        {
          heading: 'Factores de forma y arquitectura de CPU',
          body: 'Los factores de forma de placa madre van de mayor a menor: ATX (estándar torre, más ranuras PCIe), microATX (compacta intermedia) e ITX / Mini-ITX (muy pequeña, usualmente 1 slot PCIe y 2 slots RAM). En CPU, x86/x64 es el estándar de escritorio/servidores (AMD/Intel); ARM se usa en móviles y equipos de ultra bajo consumo.',
          table: [
            ['Ajuste UEFI / Seguridad', 'Función principal'],
            ['Secure Boot', 'Impide cargar bootloaders o drivers sin firma digital válida'],
            ['TPM (Trusted Platform Module)', 'Chip criptográfico para guardar claves (BitLocker, Windows 11)'],
            ['Virtualization (VT-x / AMD-V)', 'Requerido para hipervisores (Proxmox, KVM, Hyper-V)'],
            ['HSM (Hardware Security Module)', 'Dispositivo físico dedicado de gestión de claves empresarial'],
          ],
        },
        {
          heading: 'Refrigeración y tarjetas de expansión',
          body: 'Al instalar un CPU, siempre aplica una fina capa de pasta térmica (thermal paste) entre el IHS del procesador y el disipador (heatsink) para eliminar micro-bolsas de aire. Si un equipo no virtualiza en Proxmox o VirtualBox, lo primero que revisas es que VT-x / AMD-V esté activado en UEFI.',
          example: 'Error "Hardware virtualization is disabled" → Entrar a UEFI → Habilitar Intel VT-x o AMD-V (SVM Mode).',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Al arrancar un equipo con Windows 11, el sistema rechaza cargar un controlador de arranque no firmado para evitar rootkits de bajo nivel. ¿Qué función de UEFI está actuando?',
          options: ['TPM 2.0', 'Secure Boot', 'AMD-V', 'ECC'],
          correct: 1,
          explanation: 'Secure Boot verifica las firmas criptográficas de cada componente antes de transferirse el control al sistema operativo.',
        },
        {
          kind: 'single',
          question: 'Quieres instalar un hipervisor Tipo 1 en un PC nuevo, pero el instalador indica que las instrucciones de virtualización por hardware no están disponibles. ¿Dónde lo corriges?',
          options: [
            'Reemplazando la fuente de poder.',
            'Habilitando VT-x / AMD-V (SVM) en la configuración UEFI/BIOS.',
            'Cambiando el modo de RAM a Single-channel.',
            'Deshabilitando Secure Boot y formateando en MBR.',
          ],
          correct: 1,
          explanation: 'La virtualización por hardware (Intel VT-x / AMD-V) viene deshabilitada de fábrica en algunas placas y debe activarse en UEFI.',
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
      xp: 45,
      learnSlides: [
        {
          heading: 'Voltajes AC de entrada vs DC de salida',
          body: 'Una PSU (Power Supply Unit) convierte corriente alterna (AC) de la pared (110–120 VAC en Norteamérica, 220–240 VAC en Chile/Europa) en corriente continua (DC) regulada para los componentes internos. Las fuentes modernas son auto-sensing (ajustan el voltaje de entrada solas); las antiguas tenían un selector rojo manual.',
          table: [
            ['Riel DC', 'Componentes principales alimentados'],
            ['+12V', 'CPU, GPU (PCIe), motores de HDDs, ventiladores'],
            ['+5V', 'Lógica de SSD/HDD, puertos USB, circuitería placa'],
            ['+3.3V', 'RAM, chips de placa madre, slots M.2/PCIe'],
          ],
        },
        {
          heading: 'Conectores, eficiencia y redundancia',
          body: 'El conector principal de placa madre es 20+4 pines ATX. Los servidores usan fuentes redundantes (hot-swappable): si una falla, la segunda sostiene el equipo sin apagado. La certificación 80 PLUS (Bronze/Gold/Platinum/Titanium) mide eficiencia energética: menos calor desperdiciado.',
          example: 'Conectar una PSU vieja con selector en 115V a una toma de 220V en Chile → Daño catastrófico inmediato.',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Un servidor de producción no puede sufrir caídas si una fuente de poder falla. ¿Qué característica de PSU debes especificar en la compra?',
          options: ['PSU modular 80+ Bronze', 'PSU redundante (dual hot-swap)', 'PSU de 12V únicamente', 'Adaptador 20+4 a Molex'],
          correct: 1,
          explanation: 'Una fuente redundante (habitualmente en pares hot-swap) permite mantener el servidor encendido incluso si una de las fuentes muere.',
        },
        {
          kind: 'single',
          question: '¿Qué riel de voltaje DC de una fuente ATX entrega la mayor parte de la potencia para una tarjeta gráfica (GPU) dedicada y el procesador (CPU)?',
          options: ['+3.3V', '+5V', '+12V', '-12V'],
          correct: 2,
          explanation: 'Tanto CPU como GPU y motores de ventiladores/discos duros se alimentan principalmente del riel de +12V.',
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
      xp: 55,
      learnSlides: [
        {
          heading: 'Tecnologías de impresión y lenguajes (PCL vs PostScript)',
          body: 'PCL (Printer Command Language) de HP es rápido y nativo para documentos de oficina. PostScript (PS) de Adobe es el estándar en diseño gráfico y entornos macOS porque garantiza fidelidad vectorial exacta. En oficinas se configuran servicios de escaneo en red hacia Email, SMB (carpetas compartidas) o Cloud.',
          table: [
            ['Tipo', 'Consumible', 'Mantenimiento clave'],
            ['Láser', 'Tóner (polvo)', 'Reemplazar tóner, maintenance kit, calibrar, limpiar'],
            ['Inkjet (Tinta)', 'Cartuchos líquidos', 'Limpiar cabezales, reemplazar cartuchos, desatascar'],
            ['Térmica', 'Papel térmico especial', 'Reemplazar rollo, limpiar elemento calefactor'],
            ['Impacto (Matriz)', 'Cinta + papel autocopiativo', 'Cambiar cinta, cabezal de agujas y papel continuo'],
          ],
        },
        {
          heading: 'Seguridad en impresoras multifunción (MFP)',
          body: 'En entornos corporativos se usa autenticación por credencial (badging), registro de auditoría (audit logs) e impresión segura (secured print / follow-me print): el documento no sale hasta que el usuario pasa su tarjeta física frente a la impresora.',
          example: 'Imprimir boletas en caja sin tinta → Térmica.\nFacturas con copia carbón (multipart paper) → Impacto.',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Una empresa necesita imprimir recibos rápidos en un punto de venta sin comprar tinta ni tóner. ¿Qué tecnología y mantenimiento aplican?',
          options: [
            'Láser — reemplazar kit de fusión.',
            'Térmica — reemplazar papel térmico especial y limpiar el elemento calefactor.',
            'Impacto — limpiar cabezales con alcohol isopropílico.',
            'Inkjet — calibrar rodillos de transferencia.',
          ],
          correct: 1,
          explanation: 'Las impresoras térmicas aplican calor sobre papel térmico recubierto; su mantenimiento consiste en cambiar el rollo y limpiar el elemento calefactor.',
        },
        {
          kind: 'single',
          question: 'Una imprenta requiere que los archivos vectoriales complejos se impriman exactamente igual en Windows y macOS. ¿Qué lenguaje de descripción de página debes usar en el driver?',
          options: ['PCL', 'PostScript (PS)', 'SMB', 'ADF'],
          correct: 1,
          explanation: 'PostScript es independiente del dispositivo y garantiza precisión gráfica/vectorial en entornos de diseño y multiplataforma.',
        },
      ],
    },

    // ─────────────────────────────────────────────
    // COFRE FINAL: CASOS REALES HARDWARE
    // ─────────────────────────────────────────────
    {
      id: 'u1-chest',
      objectiveCode: '3.0',
      type: 'chest',
      title: 'Cofre de Examen: Hardware 3.0',
      offset: 'center',
      xp: 100,
      learnSlides: [
        {
          heading: 'Simulacro Final Dominio 3.0 (25% Core 1)',
          body: 'Este cofre evalúa integración de conocimientos reales sin pistas. Revisa mentalmente: compatibilidad de cables/conectores, niveles RAID, voltajes de PSU y diferencias entre componentes de pantalla.',
          example: 'Objetivo: responder 100% correcto en el primer intento.',
        },
      ],
      exercises: [
        {
          kind: 'single',
          question: 'Un usuario necesita reemplazar la placa madre de un chasis Mini-ITX. ¿Qué factor de forma debe comprar para garantizar que entre físicamente?',
          options: ['ATX', 'microATX', 'ITX (Mini-ITX)', 'E-ATX'],
          correct: 2,
          explanation: 'Un gabinete Mini-ITX solo admite placas ITX; ATX y microATX son físicamente más grandes y no caben.',
        },
        {
          kind: 'multi',
          question: 'Selecciona las DOS acciones correctas al reemplazar la fuente de poder (PSU) de un PC:',
          options: [
            'Desconectar el cable AC de la pared antes de abrir el equipo.',
            'Abrir la caja metálica interna de la PSU para descargar sus capacitores con la mano.',
            'Verificar que el conector ATX de 20+4 pines quede bien asentado.',
            'Usar cables modulares de otra marca aunque el pinout no esté confirmado.',
          ],
          correct: [0, 2],
          explanation: 'Siempre desconecta la energía AC antes de manipular componentes y verifica el asentamiento del conector 20+4 pines. Nunca abras una PSU (riesgo letal de descarga) ni mezcles cables modulares de otras marcas.',
        },
        {
          kind: 'single',
          question: '¿Qué combinación de disco e interfaz ofrece la mayor velocidad de lectura/escritura en un equipo moderno?',
          options: ['HDD 3.5" 7200 RPM SATA', 'SSD M.2 SATA', 'SSD M.2 NVMe PCIe', 'HDD 2.5" 5400 RPM'],
          correct: 2,
          explanation: 'NVMe sobre el bus PCIe evita el cuello de botella de la interfaz SATA (~600 MB/s) y entrega velocidades de varios GB/s.',
        },
      ],
    },
  ],
};
