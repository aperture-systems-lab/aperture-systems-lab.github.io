COLORES = {
    "cian":   "#33c9d6",
    "verde":  "#4fd6a0",
    "ambar":  "#f5b94d",
    "morado": "#c79bff",
    "azul":   "#5fb0ff",
    "rojo":   "#ff5a61",
}

TITULO_PESTANA = "Aperture"

HERO_TITULO = 'SEMILLERO DE<br><span style="color:#29c5d6;">DATA SCIENCE E IA</span>'
HERO_TEXTO  = ('<span style="color:#1f8fa0;">//</span> Aplicamos '
               '<span style="color:#29c5d6;">modelos que predicen y deciden</span> '
               'en problemas reales. Los fundamentos son el punto de partida, no el destino.')

CHIPS = [
    ("Data Science",                "cian"),
    ("Machine Learning",            "verde"),
    ("IA & LLMs",                   "ambar"),
    ("High Performance Computing",  "morado"),
]

SOBRE = ('<strong style="color:#29c5d6;">Aperture</strong> es una comunidad estudiantil '
         'construida en torno al <strong style="color:#29c5d6;">Data Science y la IA</strong>. '
         'Convertimos la teoría en proyectos de valor, aportamos a la innovación y aprendemos '
         'a escalarlos hasta que funcionen de verdad en el mundo real.')

LAB_FRASE = "No solo estudiamos la IA. La construimos y la llevamos a la realidad."
LAB_INVITACION = "Conoce los proyectos del semillero."

CONTACTO_TITULO = "CONTACTO"
CONTACTO_TEXTO  = "¿Te suena? Súmate al semillero o escríbenos por cualquiera de estos canales."

REDES = [
    ("Instagram", "@aperture.systems",               "https://instagram.com/aperture.systems",                       "[o]", "morado"),
    ("Correo",    "aperture.systems.lab@gmail.com",   "mailto:aperture.systems.lab@gmail.com",                        "@",   "cian"),
    ("WhatsApp",  "Únete al grupo",                   "https://chat.whatsapp.com/Bi83DY3f9tDCSMHDUqyHDM?s=cl&p=a&ilr=4&amv=2", "#", "verde"),
]

BOOT = [
    ("SYSTEM",  "APERTURE OS v1.0"),
    ("ENFOQUE", "DATA SCIENCE & IA"),
    ("MODO",    "SEMILLERO DE INVESTIGACION"),
    ("LINEAS",  "DATA · ML · IA · LLMs"),
    ("ACCESO",  "CONCEDIDO"),
]

ACCESO_TITULO = "SIN REQUISITOS PREVIOS"
ACCESO_FRASE  = "Lo único que pedimos son ganas de aprender y de construir."

ACCESO_PUNTOS = [
    ("01", "Se entra sin saber",
     "No hace falta llegar sabiendo. La idea es aprender lo que no sepas, con la guía "
     "de los demás miembros del semillero.",
     "cian"),
    ("02", "Se aprende construyendo",
     "Fomentamos los proyectos, las competencias y todo lo práctico, porque se aprende haciendo.",
     "verde"),

    ("03", "Reuniones semanales",
     "Cada lunes de 4 a 6 p. m. nos vemos presencialmente en la Facultad de Minas para "
     "aprender juntos. El calendario está más abajo.",
     "ambar"),
]

LINEAS_TITULO = "LÍNEAS DE ESTUDIO"
LINEAS_TEXTO  = "Tres frentes de trabajo. Pulsa una tarjeta para ver de qué va."

LINEAS = [
    {
        "clave": "ds",
        "color": "cian",
        "nombre": "Data Science y Machine Learning",
        "resumen": "Análisis, estadística y modelos que predicen.",
        "alias": "Data Science & Machine Learning",
        "titulo": "Ciencia de Datos y Aprendizaje Automático",
        "esencia": "Del dato crudo al modelo en producción.",
        "temas": [
            ("Estadística y minería de datos",     "histograma"),
            ("Aprendizaje automático y profundo",  "frontera"),
            ("Modelos en producción",              "despliegue"),
        ],
    },
    {
        "clave": "ia",
        "color": "ambar",
        "nombre": "IA y Sistemas Inteligentes",
        "resumen": "Transformers, agentes y RAG.",
        "alias": "AI & Intelligent Systems",
        "titulo": "Inteligencia Artificial y Sistemas Inteligentes",
        "esencia": "De los modelos de lenguaje a los agentes que actúan.",
        "temas": [
            ("Modelos de lenguaje y Transformers", "capas"),
            ("Agentes inteligentes",               "bucle"),
            ("RAG y GraphRAG",                     "recuperar"),
        ],
    },
    {
        "clave": "hpc",
        "color": "morado",
        "nombre": "High Performance Computing",
        "resumen": "Cómputo en GPU, en paralelo y a escala.",
        "alias": "High Performance Computing",
        "titulo": "Computación de Alto Desempeño e Infraestructura para IA",
        "esencia": "El cómputo que entrena y sostiene la IA.",
        "temas": [
            ("Programación en GPU",                "chip"),
            ("Cómputo paralelo y distribuido",     "reparto"),
            ("MLOps y LLMOps",                     "ciclo"),
        ],
    },
]

PROYECTOS_TITULO = "PROYECTOS"
PROYECTOS_TEXTO  = "Del notebook a producción. Conoce los proyectos construidos en el semillero."
PROYECTOS_BOTON  = "ver los proyectos"

MARCA_SANGHELIOS = (
    '<span style="display:inline-flex; align-items:center; font-family:\'JetBrains Mono\',monospace;'
    ' font-weight:700; font-size:clamp(27px,5vw,40px); letter-spacing:-1px; line-height:1;">'
      '<span style="color:#ff5a61;">Sang</span>'
      '<span style="color:#cfe8ec;">heli</span>'
      '<svg viewBox="0 0 24 30" style="width:0.76em; height:0.95em; margin:0 0.03em;" fill="none" aria-hidden="true">'
        '<path d="M12 1.6C12 1.6 2.6 13 2.6 19.2a9.4 9.4 0 0 0 18.8 0C21.4 13 12 1.6 12 1.6Z"'
        ' stroke="#ff5a61" stroke-width="2.7"/>'
        '<path d="M7.7 19.4a4.3 4.3 0 0 0 4.3 4.3" stroke="#ff5a61" stroke-width="2.7" stroke-linecap="round"/>'
      '</svg>'
      '<span style="color:#cfe8ec;">s</span>'
    '</span>'
)

PROYECTOS = [
    {
        "clave": "sanghelios",
        "color": "rojo",
        "nombre": "Sanghelios",
        "marca": MARCA_SANGHELIOS,
        "titulo": "Inteligencia Predictiva para Bancos de Sangre",
        "periodo": "may. 2026 – jul. 2026",
        "estado": "desplegado",
        "resumen": "Anticipa la escasez de sangre 14 días antes y la convierte en campañas de donación.",
        "descripcion": ("Sistema que predice 14 días antes las posibles escaseces de sangre en el "
                        "Hospital General de Medellín utilizando un modelo XGBoost, convirtiendo esa "
                        "señal en campañas de donación diseñadas con IA, desplegadas mediante un "
                        "dashboard y un mapa 3D."),
        "claves": [
            "Predicción de escasez con 14 días de anticipación (XGBoost).",
            "Campañas de donación redactadas y segmentadas por agentes de IA.",
            "Dashboard operativo y mapa 3D de Medellín para ver dónde donar.",
        ],
        "tags": ["Python", "FastAPI", "XGBoost", "Agentes de IA", "Data Science", "Machine Learning"],
        "autores": ["Jerónimo Hoyos Botero", "Daniel Arango", "Jose Miguel García", "Valentina Muñoz"],
        "carrusel": [f"assets/proyectos/sanghelios/{i}.webp" for i in range(1, 9)],
        "enlaces": [
            ("repositorio",       "https://github.com/aperture-systems-lab/Sanghelios", False),
        ],
    },
    {
        "clave": "siis",
        "color": "verde",
        "nombre": "Semáforo de insolvencia",
        "titulo": "Alerta temprana de riesgo de insolvencia para pymes",
        "periodo": "2026-2",
        "estado": "muestra final",
        "resumen": "Anticipa con un año de ventaja qué pymes pueden caer en insolvencia.",
        "descripcion": ("Modelo LightGBM entrenado con los estados financieros públicos del SIIS de "
                        "Supersociedades que estima, con un año de anticipación, la probabilidad de que "
                        "una pyme caiga en insolvencia, y lo muestra como un semáforo explicado con SHAP."),
        "claves": [
            "19.937 pymes sanas en 2024 seguidas hasta 2025: solo el 1,52 % cayó.",
            "48 ratios financieros. ROC-AUC 0,869 y PR-AUC 0,250, 16 veces mejor que el azar.",
            "App web: busca una empresa o sube tus propios estados financieros.",
        ],
        "tags": ["Python", "LightGBM", "SHAP", "React", "Express", "Data Science"],
        "autores": ["Angely Mariana Valencia Jiménez", "Samuel Alejandro Estepa Estupiñan", "Iván Soto"],
        "carrusel": [f"assets/proyectos/siis/{i}.webp" for i in range(1, 9)],
        "enlaces": [
            ("repositorio", "https://github.com/IvanSoto20/SIIS", True),
        ],
    },
    {
        "clave": "plagia",
        "color": "morado",
        "nombre": "PlagIA",
        "titulo": "Skills de Claude para calificación e integridad académica",
        "periodo": "2026-2",
        "estado": "v1.0.0",
        "resumen": "Cuatro skills que ayudan al docente a calificar y a revisar plagio y uso de IA.",
        "descripcion": ("Cuatro skills de Claude para preparar entregas, calificar con la rúbrica del "
                        "docente y revisar plagio entre estudiantes y uso no permitido de IA, con un "
                        "benchmark reproducible sobre cuatro colecciones públicas. Apoyan al docente; "
                        "no sancionan solas."),
        "claves": [
            "0 personas señaladas en nivel alto de IA en 564 revisiones de textos humanos.",
            "Detecta el 94-96 % del texto hecho con IA y acierta el 96-100 % al decir \"plagio fuerte\".",
            "Benchmark de 30 corridas con 2 equipos, que coinciden en el 93-95 % de las decisiones.",
        ],
        "tags": ["Claude", "Skills", "Python", "Benchmark", "IA & LLMs"],
        "autores": ["Luis José Mejia", "Violeta Gómez Arteaga"],
        "carrusel": [f"assets/proyectos/plagia/{i}.webp" for i in range(1, 9)],
        "enlaces": [
            ("repositorio", "https://github.com/NoGitNoLife/Aperture_Skills_PLagIA", True),
        ],
    },
    {
        "clave": "ecg",
        "color": "cian",
        "nombre": "Anomalías en ECG",
        "titulo": "Detección de anomalías en ECG con autoencoder",
        "periodo": "2026-2",
        "estado": "proyecto ganador",
        "resumen": "Un autoencoder que aprendió cómo es un latido normal, para señalar los que no lo son.",
        "descripcion": ("Autoencoder convolucional 1D entrenado solo con latidos normales de MIT-BIH. "
                        "Los latidos que no logra reconstruir se marcan como atípicos, y una herramienta "
                        "web para médicos hace el análisis en el navegador, sin que la señal salga del "
                        "computador."),
        "claves": [
            "48 registros de MIT-BIH separados por paciente para no inflar el resultado.",
            "Cuello de 8: AUC-ROC 0,92, sensibilidad 77 % y especificidad 95 % en pacientes no vistos.",
            "Modelo exportado a ONNX que corre en el navegador del médico.",
        ],
        "tags": ["PyTorch", "Autoencoder", "ONNX", "Señales", "Machine Learning"],
        "autores": ["Samuel Garcia", "José Sánchez Alvarez", "Andrés Guerra"],
        "carrusel": [f"assets/proyectos/ecg/{i}.webp" for i in range(1, 9)],
        "enlaces": [
            ("repositorio", "https://github.com/samugarciar/ecg-encoder", True),
        ],
    },
]

CALENDARIO_TITULO = "CALENDARIO"
CALENDARIO_TEXTO  = "Las reuniones del semillero, semana a semana."

REUNION_INICIO = "2026-09-07"
REUNION_FIN    = "2026-12-14"
REUNION_DIA    = 0
REUNION_TITULO = "Reunión del semillero"
REUNION_LUGAR  = "Facultad de Minas"
REUNION_HORA   = "4:00 – 6:00 p. m."

REUNIONES = {
    # fecha: (título, ponente, de qué va)
    "2026-09-07": ("Cuando la IA se convierte en el motor de transformación de una empresa",
                   "Juan Carlos González",
                   "Qué cambia dentro de una organización cuando la IA deja de ser un "
                   "experimento y pasa a mover el negocio."),
    "2026-09-14": ("¿Cómo funcionan las redes neuronales?", "Jerónimo Hoyos Botero",
                   "Qué hay debajo de una red neuronal. De la neurona artificial al "
                   "entrenamiento que la hace aprender."),
    "2026-09-18": ("Introducción a Git y GitHub", "Jerónimo Hoyos Botero",
                   "Control de versiones desde cero. Cómo guardar la historia de tu "
                   "código, volver atrás cuando algo se rompe y trabajar con otros sin "
                   "pisarse el trabajo."),
    "2026-09-21": ("Introducción a la Regresión", "Valentina Muñoz",
                   "El modelo con el que todo empieza. Cómo trazar la relación entre "
                   "variables y usarla para predecir."),
    "2026-09-28": ("Visión Artificial", "Nicolás Meza Ortega (Asesor Ágora)",
                   "Cómo una máquina aprende a ver. De los píxeles crudos al modelo "
                   "que reconoce lo que hay dentro de una imagen."),
    "2026-09-25": ("¿Cómo hacer redes neuronales en Python?", "Jerónimo Hoyos Botero",
                   "De la teoría al código. Construir y entrenar una red neuronal en "
                   "Python con PyTorch."),
    "2026-10-05": ("Introducción a los sistemas RAG", "Esteban López Aguirre",
                   "Cómo darle a un modelo de lenguaje una fuente de verdad. Recuperar, "
                   "dar contexto y responder sin inventar."),
    "2026-10-19": ("Detectives de bases de datos: una muy breve introducción a SQL",
                   "Ronald Hernández",
                   "Preguntarle cosas a una base de datos y que responda. Las consultas "
                   "mínimas para encontrar lo que está escondido entre las tablas."),
    "2026-10-26": ("Topología aplicada al análisis de datos", "Carlos Reza",
                   "La forma de los datos también dice cosas. Cómo la topología "
                   "encuentra estructura donde la estadística clásica no llega."),
    "2026-11-18": ("De Prompts a Agentes: Inteligencia Artificial Agéntica con Python",
                   "Jerónimo Hoyos Botero",
                   "Del prompt suelto al agente que razona, usa herramientas y actúa. "
                   "Cómo construir sistemas de IA agéntica en Python."),
    "2026-12-14": ("Muestra final de proyectos", "",
                   "Cierre del semestre. Cada equipo presenta lo que construyó: qué "
                   "problema atacó, cómo lo resolvió y qué sigue."),
}

# Detalles opcionales de cada reunión. Una fecha que no caiga en el día habitual
# (REUNION_DIA) se agrega al calendario como sesión extra.
# fecha: {"flyer", "hora", "lugar", "enlace", "color", "etiqueta"}
DETALLES = {
    "2026-09-07": {"flyer": "assets/flyers/2026-09-07.webp"},
    "2026-09-14": {"flyer": "assets/flyers/2026-09-14.webp"},
    "2026-09-18": {"flyer":  "assets/flyers/2026-09-18.webp",
                   "hora":   "6:00 p. m.",
                   "lugar":  "Reunión virtual",
                   "enlace": "https://meet.google.com/hui-pkwe-boi"},
    "2026-09-21": {"flyer": "assets/flyers/2026-09-21.webp"},
    "2026-09-25": {"flyer": "assets/flyers/2026-09-25.webp",
                   "hora":  "6:00 p. m.",
                   "lugar": "Reunión virtual"},
    "2026-09-28": {"flyer": "assets/flyers/2026-09-28.webp"},
    "2026-10-05": {"flyer": "assets/flyers/2026-10-05.webp"},
    "2026-10-19": {"flyer": "assets/flyers/2026-10-19.webp"},
    "2026-10-26": {"flyer": "assets/flyers/2026-10-26.webp"},
    "2026-11-18": {"flyer": "assets/flyers/2026-11-18.webp",
                   "hora":  "2:00 – 4:00 p. m.",
                   "lugar": "Aula M3-224"},
    "2026-12-14": {"flyer": "assets/flyers/2026-12-14.webp",
                   "hora":  "4:00 p. m.",
                   "lugar": "Aula M3-116"},
}

FESTIVOS = {
    "2026-10-12": "Día de la Raza",
    "2026-11-02": "Día de Todos los Santos",
    "2026-11-16": "Independencia de Cartagena",
}

SIN_REUNION = {
    "2026-11-09": "Sin reunión",
    "2026-11-23": "Sin reunión",
    "2026-11-30": "La Alborada",
    "2026-12-07": "Sin reunión",
}

HITOS = {
}

# Todos los semestres del calendario, del más antiguo al más reciente. La página
# abre el más reciente que ya haya empezado, y el selector permite moverse entre
# ellos. Para abrir uno nuevo, copia la plantilla de abajo y quítale los "#".
SEMESTRES = [
    {
        "nombre":      "2026-2",
        "titulo":      CALENDARIO_TITULO,
        "texto":       CALENDARIO_TEXTO,
        "inicio":      REUNION_INICIO,
        "fin":         REUNION_FIN,
        "dia":         REUNION_DIA,
        "reunion":     REUNION_TITULO,
        "lugar":       REUNION_LUGAR,
        "hora":        REUNION_HORA,
        "reuniones":   REUNIONES,
        "detalles":    DETALLES,
        "festivos":    FESTIVOS,
        "sin_reunion": SIN_REUNION,
        "hitos":       HITOS,
    },
    # {
    #     "nombre":      "2027-1",
    #     "titulo":      "CALENDARIO",
    #     "texto":       "Las reuniones del semillero, semana a semana.",
    #     "inicio":      "2027-02-08",          # primer día con reunión
    #     "fin":         "2027-06-07",          # último día con reunión
    #     "dia":         0,                     # 0 = lunes … 6 = domingo
    #     "reunion":     "Reunión del semillero",
    #     "lugar":       "Facultad de Minas",
    #     "hora":        "4:00 – 6:00 p. m.",
    #     "reuniones":   {
    #         # "2027-02-08": ("Título", "Ponente", "De qué va"),
    #     },
    #     "detalles":    {
    #         # "2027-02-08": {"flyer": "assets/flyers/2027-02-08.webp"},
    #     },
    #     "festivos":    {},
    #     "sin_reunion": {},
    #     "hitos":       {},
    # },
]
