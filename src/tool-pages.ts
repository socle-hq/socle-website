// One page per tool, for people who search for what it does. Every fact is checked against the app
// (socle-tools v0.0.13); option names are the app's own. Check them again when a tool changes.
import type { Locale } from './i18n';

export interface ToolPage { title: string; description: string; h1: string; intro: string; steps?: [string, string][]; result?: ToolResult; facts: [string, string][] }
// A real file put through the app, shown in place of the steps. Sizes are the ones measured (MB).
export interface ToolResult { title: string; note: string; before: string; after: string; beforeNote: string; afterNote: string; unit: string }
export const toolResults: Partial<Record<ToolPageId, { before: number; after: number }>> = { 'compress-video': { before: 99, after: 8 } };
export const toolPageIds = ['convert-images', 'compress-video', 'extract-audio', 'compress-pdf', 'merge-pdf'] as const;
export type ToolPageId = (typeof toolPageIds)[number];

// Heights of the captures in public/assets/screens (1488 px wide, 700 px on phones and tablets).
export const toolScreens: Record<ToolPageId, { wide: number; phone: number }> = {
  'convert-images': { wide: 928, phone: 868 },
  'compress-video': { wide: 972, phone: 1038 },
  'extract-audio': { wide: 593, phone: 1000 },
  'compress-pdf': { wide: 851, phone: 874 },
  'merge-pdf': { wide: 671, phone: 1110 },
};

export const toolLabels: Record<Locale, { back: string; facts: string; others: string }> = {
  en: { back: 'All tools', facts: 'Good to know', others: 'Other tools' },
  fr: { back: 'Tous les outils', facts: 'Bon à savoir', others: 'Autres outils' },
  de: { back: 'Alle Werkzeuge', facts: 'Gut zu wissen', others: 'Weitere Werkzeuge' },
  es: { back: 'Todas las herramientas', facts: 'Bueno saberlo', others: 'Otras herramientas' },
  'pt-br': { back: 'Todas as ferramentas', facts: 'Bom saber', others: 'Outras ferramentas' },
  id: { back: 'Semua alat', facts: 'Perlu diketahui', others: 'Alat lainnya' },
};

export const toolPages: Record<Locale, Record<ToolPageId, ToolPage>> = {
  en: {
    'convert-images': {
      title: 'Convert HEIC to JPG offline, free — Socle Tools',
      description: 'Turn iPhone photos from HEIC to JPG on Windows, Mac or Linux, several at a time. Also PNG, WEBP, AVIF, TIFF and BMP. Free, and nothing is uploaded.',
      h1: 'Convert your images without uploading them.',
      intro: 'A photo won’t open, or a site refuses it? Turn it into a JPG, right on your computer.',
      steps: [['Add your images.', 'Several at a time if you like.'], ['Choose a format.', 'JPG opens everywhere.'], ['The new images appear next to the originals.', 'The originals stay as they were.']],
      facts: [['Why your photos won’t open', 'iPhones save photos in a format called HEIC. Many websites and some computers can’t open it. JPG works everywhere.'], ['The location stays private', 'Phones often save the place where a photo was taken. The new photo leaves it out, unless you choose to keep it.'], ['Images from the web too', 'Some images saved from the web won’t open everywhere either. You can turn them into JPG or PNG too.']],
    },
    'compress-video': {
      title: 'Compress a video for WhatsApp, Discord or email — Socle Tools',
      description: 'Make a video small enough for WhatsApp, Discord or an email, right on your computer. Free app for Windows, Mac and Linux. No upload, no watermark.',
      h1: 'Make a video small enough to send.',
      intro: 'Say what the video is for, and the app takes care of the settings. It all happens on your computer, with no upload and no watermark.',
      result: { title: 'Same video, much lighter.', note: '37 seconds filmed in 4K, compressed with “For a message”.', before: 'Before', after: 'After', beforeNote: 'Too big for an email', afterNote: 'Ready to send', unit: 'MB' },
      facts: [['Why your video is refused', 'One minute filmed on a phone can weigh more than 100 MB. Many email services refuse anything over 25 MB.'], ['No settings to learn', 'You say where the video is going, not which resolution you need. If a site gives you a limit, just type it.'], ['When the video is long', 'A very long video can’t be tiny and still look good. For an email, the limit is about 9 minutes.']],
    },
    'extract-audio': {
      title: 'Extract audio from a video offline, free — Socle Tools',
      description: 'Save the sound of a video as MP3, M4A or WAV, right on your computer. For MP4, MOV, MKV and WEBM. Free app for Windows, Mac and Linux.',
      h1: 'Save the sound of a video.',
      intro: 'Keep only the audio, without the picture. Your video never leaves your computer.',
      steps: [['Add your videos.', 'One or several at a time.'], ['Choose MP3, M4A or WAV.', 'Not sure? Take MP3.'], ['The audio file appears next to the video.', 'The video stays as it was.']],
      facts: [['What it’s good for', 'Listen to a class again on the way home, send only the interview, or keep the sound of a concert.'], ['To edit the sound afterwards', 'Take WAV. The file is bigger, but nothing is lost.'], ['Several videos', 'Add them all at once. You get one audio file for each.']],
    },
    'compress-pdf': {
      title: 'Compress a PDF without uploading it, free — Socle Tools',
      description: 'Make a PDF smaller for an email or an online form without sending it to a website. Three levels, several files at a time. Free for Windows, Mac and Linux.',
      h1: 'Make a PDF smaller without uploading it.',
      intro: 'For the PDF that an email or an online form refuses because it’s too big.',
      steps: [['Add your PDFs.', 'One or several at a time.'], ['Choose how small.', 'Recommended works for most PDFs.'], ['The smaller PDFs appear next to the originals.', 'The originals stay as they were.']],
      facts: [['Scans shrink the most', 'A scan is really a set of photos, and that’s why it’s so heavy. A PDF with only text is already light.'], ['Still easy to read', 'Typed text stays sharp. Only the pictures get lighter, and you choose how much.'], ['Why not use a website?', 'A contract or a payslip says a lot about you. Here, it never leaves your computer.']],
    },
    'merge-pdf': {
      title: 'Merge PDF files offline, free — Socle Tools',
      description: 'Combine several PDFs into one, in the order you want, without uploading them. Free, open source app for Windows, Mac and Linux. No account.',
      h1: 'Merge your PDFs without uploading them.',
      intro: 'Put your documents in one file, in the order you want. They stay on your computer.',
      steps: [['Add your PDFs.', 'Two or more.'], ['Put them in order.', 'Drag a file up or down.'], ['The merged PDF appears next to the originals.', 'The originals stay as they were.']],
      facts: [['One file instead of five', 'For a job, an apartment or a loan, a single PDF is easier to open and nothing gets lost.'], ['The pages don’t change', 'The quality stays the same, links still work and forms can still be filled in.'], ['If a PDF is locked', 'Remove its password first, then add it.']],
    },
  },
  fr: {
    'convert-images': {
      title: 'Convertir HEIC en JPG gratuitement, hors ligne — Socle Tools',
      description: 'Convertissez vos photos iPhone de HEIC en JPG sur Windows, Mac ou Linux, plusieurs à la fois. Aussi PNG, WEBP, AVIF, TIFF et BMP. Gratuit, sans envoi.',
      h1: 'Convertissez vos images sans les envoyer sur un site.',
      intro: 'Une photo ne s’ouvre pas, ou un site la refuse ? Passez-la en JPG, directement sur votre ordinateur.',
      steps: [['Ajoutez vos images.', 'Plusieurs à la fois si vous voulez.'], ['Choisissez un format.', 'Le JPG s’ouvre partout.'], ['Les nouvelles images arrivent à côté des originaux.', 'Les originaux restent tels quels.']],
      facts: [['Pourquoi vos photos ne s’ouvrent pas', 'L’iPhone enregistre les photos dans un format appelé HEIC. Beaucoup de sites et certains ordinateurs ne l’ouvrent pas. Le JPG passe partout.'], ['Le lieu reste privé', 'Le téléphone enregistre souvent l’endroit où la photo a été prise. La nouvelle photo ne l’indique plus, sauf si vous voulez le garder.'], ['Les images du web aussi', 'Certaines images enregistrées sur le web ne s’ouvrent pas partout. Vous pouvez aussi les convertir en JPG ou en PNG.']],
    },
    'compress-video': {
      title: 'Compresser une vidéo pour WhatsApp, Discord ou un e-mail — Socle Tools',
      description: 'Réduisez une vidéo pour WhatsApp, Discord ou un e-mail, directement sur votre ordinateur. Logiciel gratuit pour Windows, Mac et Linux. Sans filigrane.',
      h1: 'Une vidéo assez légère pour être envoyée.',
      intro: 'Dites à quoi va servir la vidéo, l’application s’occupe des réglages. Tout se passe sur votre ordinateur, sans filigrane.',
      result: { title: 'La même vidéo, bien plus légère.', note: '37 secondes filmées en 4K, compressées avec « Pour un message ».', before: 'Avant', after: 'Après', beforeNote: 'Trop lourde pour un e-mail', afterNote: 'Prête à envoyer', unit: 'Mo' },
      facts: [['Pourquoi votre vidéo est refusée', 'Une minute filmée au téléphone peut peser plus de 100 Mo. Beaucoup de messageries refusent les pièces jointes de plus de 25 Mo.'], ['Aucun réglage à connaître', 'Vous dites où va la vidéo, pas quelle résolution il faut. Si un site impose une limite, indiquez-la.'], ['Quand la vidéo est longue', 'Une très longue vidéo ne peut pas être minuscule et rester belle. Pour un e-mail, la limite est d’environ 9 minutes.']],
    },
    'extract-audio': {
      title: 'Extraire l’audio d’une vidéo, gratuit et hors ligne — Socle Tools',
      description: 'Récupérez le son d’une vidéo en MP3, M4A ou WAV, directement sur votre ordinateur. Pour MP4, MOV, MKV et WEBM. Gratuit sur Windows, Mac et Linux.',
      h1: 'Récupérez le son d’une vidéo.',
      intro: 'Gardez seulement le son, sans l’image. Votre vidéo ne quitte jamais votre ordinateur.',
      steps: [['Ajoutez vos vidéos.', 'Une seule ou plusieurs à la fois.'], ['Choisissez MP3, M4A ou WAV.', 'Vous hésitez ? Prenez MP3.'], ['Le fichier audio arrive à côté de la vidéo.', 'La vidéo reste telle quelle.']],
      facts: [['À quoi ça sert', 'Réécouter un cours dans les transports, envoyer seulement l’interview, garder le son d’un concert.'], ['Pour retravailler le son ensuite', 'Prenez WAV. Le fichier est plus lourd, mais rien n’est perdu.'], ['Plusieurs vidéos', 'Ajoutez-les toutes d’un coup. Vous obtenez un fichier audio pour chacune.']],
    },
    'compress-pdf': {
      title: 'Compresser un PDF gratuitement, hors ligne — Socle Tools',
      description: 'Réduisez la taille d’un PDF pour un e-mail ou un formulaire, sans l’envoyer sur un site. Trois niveaux, plusieurs fichiers à la fois. Windows, Mac et Linux.',
      h1: 'Allégez un PDF sans l’envoyer sur un site.',
      intro: 'Pour le PDF qu’un e-mail ou un formulaire refuse parce qu’il est trop lourd.',
      steps: [['Ajoutez vos PDF.', 'Un seul ou plusieurs à la fois.'], ['Choisissez un niveau.', 'Recommandé convient à la plupart des PDF.'], ['Les PDF allégés arrivent à côté des originaux.', 'Les originaux restent tels quels.']],
      facts: [['Les scans y gagnent le plus', 'Un scan est en fait une suite de photos, c’est pour ça qu’il est si lourd. Un PDF avec seulement du texte est déjà léger.'], ['Toujours facile à lire', 'Le texte tapé reste net. Seules les images sont allégées, et vous choisissez à quel point.'], ['Pourquoi pas un site ?', 'Un contrat ou une fiche de paie en dit long sur vous. Ici, il ne quitte pas votre ordinateur.']],
    },
    'merge-pdf': {
      title: 'Fusionner des PDF gratuitement, hors ligne — Socle Tools',
      description: 'Réunissez plusieurs PDF en un seul, dans l’ordre voulu, sans les envoyer sur un site. Logiciel gratuit et open source pour Windows, Mac et Linux. Sans compte.',
      h1: 'Fusionnez vos PDF sans les envoyer sur un site.',
      intro: 'Réunissez vos documents dans un seul fichier, dans l’ordre que vous voulez. Ils restent sur votre ordinateur.',
      steps: [['Ajoutez vos PDF.', 'Deux ou plus.'], ['Mettez-les dans l’ordre.', 'Faites glisser un fichier vers le haut ou le bas.'], ['Le PDF fusionné arrive à côté des originaux.', 'Les originaux restent tels quels.']],
      facts: [['Un fichier au lieu de cinq', 'Pour un emploi, un logement ou un prêt, un seul PDF est plus simple à ouvrir et rien ne se perd.'], ['Les pages ne changent pas', 'La qualité est la même, les liens marchent toujours et les formulaires se remplissent encore.'], ['Si un PDF est protégé', 'Retirez d’abord son mot de passe, puis ajoutez-le.']],
    },
  },
  de: {
    'convert-images': {
      title: 'HEIC in JPG umwandeln, kostenlos und offline — Socle Tools',
      description: 'iPhone-Fotos von HEIC in JPG umwandeln, mehrere auf einmal, unter Windows, Mac oder Linux. Auch PNG, WEBP, AVIF, TIFF und BMP. Kostenlos, ohne Upload.',
      h1: 'Bilder umwandeln, ohne sie hochzuladen.',
      intro: 'Ein Foto lässt sich nicht öffnen oder eine Website lehnt es ab? Wandeln Sie es in JPG um, direkt auf Ihrem Computer.',
      steps: [['Fügen Sie Ihre Bilder hinzu.', 'Gern auch mehrere auf einmal.'], ['Wählen Sie ein Format.', 'JPG lässt sich überall öffnen.'], ['Die neuen Bilder landen neben den Originalen.', 'Die Originale bleiben, wie sie waren.']],
      facts: [['Warum sich Ihre Fotos nicht öffnen lassen', 'iPhones speichern Fotos in einem Format namens HEIC. Viele Websites und manche Computer können es nicht öffnen. JPG geht überall.'], ['Der Aufnahmeort bleibt privat', 'Handys speichern oft, wo ein Foto entstanden ist. Im neuen Bild fehlt diese Angabe, außer Sie möchten sie behalten.'], ['Auch für Bilder aus dem Internet', 'Manche gespeicherten Bilder lassen sich nicht überall öffnen. Auch sie können Sie in JPG oder PNG umwandeln.']],
    },
    'compress-video': {
      title: 'Video verkleinern für WhatsApp, Discord oder E-Mail — Socle Tools',
      description: 'Videos für WhatsApp, Discord oder E-Mails komprimieren, direkt auf Ihrem Computer. Kostenlose App für Windows, Mac und Linux. Ohne Upload und Wasserzeichen.',
      h1: 'Videos klein genug zum Verschicken.',
      intro: 'Sagen Sie, wofür das Video gedacht ist, um die Einstellungen kümmert sich die App. Alles auf Ihrem Computer, ohne Wasserzeichen.',
      result: { title: 'Dasselbe Video, viel kleiner.', note: '37 Sekunden in 4K gefilmt, komprimiert mit „Für eine Nachricht“.', before: 'Vorher', after: 'Nachher', beforeNote: 'Zu groß für eine E-Mail', afterNote: 'Bereit zum Verschicken', unit: 'MB' },
      facts: [['Warum Ihr Video abgelehnt wird', 'Eine Minute Handyvideo kann über 100 MB groß sein. Viele E-Mail-Anbieter lassen höchstens 25 MB zu.'], ['Keine Einstellungen nötig', 'Sie sagen, wohin das Video soll, nicht welche Auflösung es braucht. Nennt eine Website ein Limit, geben Sie es einfach ein.'], ['Wenn das Video lang ist', 'Ein sehr langes Video kann nicht winzig sein und trotzdem gut aussehen. Für eine E-Mail sind etwa 9 Minuten das Maximum.']],
    },
    'extract-audio': {
      title: 'Audio aus Video extrahieren, kostenlos und offline — Socle Tools',
      description: 'Den Ton eines Videos als MP3, M4A oder WAV speichern, direkt auf Ihrem Computer. Für MP4, MOV, MKV und WEBM. Kostenlos für Windows, Mac und Linux.',
      h1: 'Den Ton eines Videos speichern.',
      intro: 'Behalten Sie nur den Ton, ohne das Bild. Ihr Video verlässt nie Ihren Computer.',
      steps: [['Fügen Sie Ihre Videos hinzu.', 'Eines oder mehrere auf einmal.'], ['Wählen Sie MP3, M4A oder WAV.', 'Unsicher? Nehmen Sie MP3.'], ['Die Audiodatei landet neben dem Video.', 'Das Video bleibt, wie es war.']],
      facts: [['Wofür das gut ist', 'Einen Vortrag unterwegs noch einmal hören, nur das Interview verschicken oder den Klang eines Konzerts behalten.'], ['Zum späteren Bearbeiten', 'Nehmen Sie WAV. Die Datei ist größer, dafür geht nichts verloren.'], ['Mehrere Videos', 'Fügen Sie alle auf einmal hinzu. Sie erhalten für jedes eine Audiodatei.']],
    },
    'compress-pdf': {
      title: 'PDF verkleinern ohne Upload, kostenlos — Socle Tools',
      description: 'PDFs für E-Mails oder Onlineformulare komprimieren, ohne sie auf eine Website zu laden. Drei Stufen, mehrere Dateien auf einmal. Für Windows, Mac und Linux.',
      h1: 'PDFs verkleinern, ohne sie hochzuladen.',
      intro: 'Für das PDF, das für eine E-Mail oder ein Onlineformular zu groß ist.',
      steps: [['Fügen Sie Ihre PDFs hinzu.', 'Eines oder mehrere auf einmal.'], ['Wählen Sie eine Stufe.', 'Empfohlen passt für die meisten PDFs.'], ['Die kleineren PDFs landen neben den Originalen.', 'Die Originale bleiben, wie sie waren.']],
      facts: [['Bei Scans bringt es am meisten', 'Ein Scan besteht eigentlich aus Fotos, deshalb ist er so groß. Ein PDF nur mit Text ist schon klein.'], ['Weiterhin gut lesbar', 'Getippter Text bleibt scharf. Nur die Bilder werden kleiner, und Sie bestimmen, wie stark.'], ['Warum nicht einfach eine Website?', 'Ein Vertrag oder eine Gehaltsabrechnung verrät viel über Sie. Hier bleibt beides auf Ihrem Computer.']],
    },
    'merge-pdf': {
      title: 'PDF zusammenfügen, kostenlos und offline — Socle Tools',
      description: 'Mehrere PDFs in der gewünschten Reihenfolge verbinden, ohne sie hochzuladen. Kostenlose Open-Source-App für Windows, Mac und Linux. Ohne Konto.',
      h1: 'PDFs zusammenfügen, ohne sie hochzuladen.',
      intro: 'Bringen Sie Ihre Dokumente in eine Datei, in der Reihenfolge, die Sie möchten. Sie bleiben auf Ihrem Computer.',
      steps: [['Fügen Sie Ihre PDFs hinzu.', 'Zwei oder mehr.'], ['Bringen Sie sie in die richtige Reihenfolge.', 'Ziehen Sie eine Datei nach oben oder unten.'], ['Das fertige PDF landet neben den Originalen.', 'Die Originale bleiben, wie sie waren.']],
      facts: [['Eine Datei statt fünf', 'Ob Bewerbung, Wohnung oder Kredit: Ein einziges PDF ist leichter zu öffnen, und nichts geht verloren.'], ['Die Seiten ändern sich nicht', 'Die Qualität bleibt gleich, Links funktionieren weiter und Formulare lassen sich noch ausfüllen.'], ['Wenn ein PDF geschützt ist', 'Entfernen Sie zuerst das Passwort. Dann lässt sich die Datei wie die anderen hinzufügen.']],
    },
  },
  es: {
    'convert-images': {
      title: 'Convertir HEIC a JPG gratis y sin conexión — Socle Tools',
      description: 'Convierte fotos de iPhone de HEIC a JPG en Windows, Mac o Linux, varias a la vez. También PNG, WEBP, AVIF, TIFF y BMP. Gratis y sin subir nada.',
      h1: 'Convierte tus imágenes sin subirlas a internet.',
      intro: '¿Una foto no se abre o un sitio la rechaza? Pásala a JPG, directamente en tu equipo.',
      steps: [['Agrega tus imágenes.', 'Varias a la vez, si quieres.'], ['Elige un formato.', 'JPG se abre en todas partes.'], ['Las imágenes nuevas quedan junto a los originales.', 'Los originales quedan como estaban.']],
      facts: [['Por qué no se abren tus fotos', 'El iPhone guarda las fotos en un formato llamado HEIC. Muchos sitios y algunas computadoras no lo abren. JPG funciona en todas partes.'], ['El lugar queda en privado', 'El teléfono suele guardar dónde tomaste la foto. La nueva ya no lo indica, salvo que quieras conservarlo.'], ['También las imágenes de internet', 'Algunas imágenes guardadas de internet no se abren en todas partes. También puedes pasarlas a JPG o PNG.']],
    },
    'compress-video': {
      title: 'Comprimir un video para WhatsApp, Discord o correo — Socle Tools',
      description: 'Reduce un video para WhatsApp, Discord o el correo, directamente en tu equipo. App gratis para Windows, Mac y Linux. Sin subir nada y sin marca de agua.',
      h1: 'Un video ligero, listo para enviar.',
      intro: 'Di para qué es el video y la app se encarga de los ajustes. Todo ocurre en tu equipo, sin marca de agua.',
      result: { title: 'El mismo video, mucho más ligero.', note: '37 segundos grabados en 4K, comprimidos con «Para un mensaje».', before: 'Antes', after: 'Después', beforeNote: 'Demasiado pesado para un correo', afterNote: 'Listo para enviar', unit: 'MB' },
      facts: [['Por qué rechazan tu video', 'Un minuto grabado con el teléfono puede pesar más de 100 MB. Muchos servicios de correo no aceptan más de 25 MB.'], ['Sin ajustes que aprender', 'Dices adónde va el video, no qué resolución necesita. Si un sitio pone un límite, solo escríbelo.'], ['Si el video es largo', 'Un video muy largo no puede ser diminuto y verse bien. Para un correo, el límite es de unos 9 minutos.']],
    },
    'extract-audio': {
      title: 'Extraer el audio de un video gratis, sin conexión — Socle Tools',
      description: 'Guarda el sonido de un video en MP3, M4A o WAV, directamente en tu equipo. Para MP4, MOV, MKV y WEBM. Gratis en Windows, Mac y Linux.',
      h1: 'Guarda el sonido de un video.',
      intro: 'Quédate solo con el audio, sin la imagen. Tu video nunca sale de tu equipo.',
      steps: [['Agrega tus videos.', 'Uno o varios a la vez.'], ['Elige MP3, M4A o WAV.', '¿Tienes dudas? Elige MP3.'], ['El archivo de audio queda junto al video.', 'El video queda como estaba.']],
      facts: [['Para qué sirve', 'Volver a escuchar una clase de camino a casa, enviar solo la entrevista o guardar el sonido de un concierto.'], ['Para editar el sonido después', 'Elige WAV. El archivo pesa más, pero no se pierde nada.'], ['Varios videos', 'Agrégalos todos a la vez. Obtienes un archivo de audio por cada uno.']],
    },
    'compress-pdf': {
      title: 'Comprimir un PDF gratis, sin subirlo a internet — Socle Tools',
      description: 'Reduce el tamaño de un PDF para un correo o un formulario sin subirlo a ningún sitio. Tres niveles, varios archivos a la vez. Windows, Mac y Linux.',
      h1: 'Reduce un PDF sin subirlo a internet.',
      intro: 'Para ese PDF que un correo o un formulario rechaza porque pesa demasiado.',
      steps: [['Agrega tus PDF.', 'Uno o varios a la vez.'], ['Elige un nivel.', 'Recomendado va bien para la mayoría de los PDF.'], ['Los PDF más ligeros quedan junto a los originales.', 'Los originales quedan como estaban.']],
      facts: [['Los documentos escaneados se reducen más', 'En realidad son una serie de fotos, por eso pesan tanto. Un PDF solo con texto ya es ligero.'], ['Se sigue leyendo bien', 'El texto escrito sigue nítido. Solo se aligeran las imágenes, y tú decides cuánto.'], ['¿Por qué no usar un sitio web?', 'Un contrato o una nómina dice mucho de ti. Aquí no sale de tu equipo.']],
    },
    'merge-pdf': {
      title: 'Unir PDF gratis y sin conexión — Socle Tools',
      description: 'Une varios PDF en uno solo, en el orden que quieras, sin subirlos a internet. App gratis y de código abierto para Windows, Mac y Linux. Sin cuenta.',
      h1: 'Une tus PDF sin subirlos a internet.',
      intro: 'Reúne tus documentos en un solo archivo, en el orden que quieras. Se quedan en tu equipo.',
      steps: [['Agrega tus PDF.', 'Dos o más.'], ['Ponlos en orden.', 'Arrastra un archivo hacia arriba o hacia abajo.'], ['El PDF unido queda junto a los originales.', 'Los originales quedan como estaban.']],
      facts: [['Un archivo en lugar de cinco', 'Para un empleo, un alquiler o un préstamo, un solo PDF es más fácil de abrir y no se pierde nada.'], ['Las páginas no cambian', 'La calidad es la misma, los enlaces siguen funcionando y los formularios se pueden rellenar.'], ['Si un PDF está protegido', 'Quítale primero la contraseña y luego agrégalo.']],
    },
  },
  'pt-br': {
    'convert-images': {
      title: 'Converter HEIC para JPG grátis e offline — Socle Tools',
      description: 'Converta fotos do iPhone de HEIC para JPG no Windows, Mac ou Linux, várias de uma vez. Também PNG, WEBP, AVIF, TIFF e BMP. Grátis, sem enviar nada.',
      h1: 'Converta suas imagens direto no computador.',
      intro: 'Uma foto não abre ou um site não aceita? Converta para JPG, direto no seu computador.',
      steps: [['Adicione suas imagens.', 'Várias de uma vez, se quiser.'], ['Escolha um formato.', 'JPG abre em qualquer lugar.'], ['As imagens novas ficam ao lado dos originais.', 'Os originais continuam como estavam.']],
      facts: [['Por que suas fotos não abrem', 'O iPhone salva as fotos em um formato chamado HEIC. Muitos sites e alguns computadores não conseguem abrir. JPG funciona em todo lugar.'], ['O local da foto fica só com você', 'O celular costuma guardar onde a foto foi tirada. A nova não leva essa informação, a não ser que você queira manter.'], ['Imagens da internet também', 'Algumas imagens salvas da internet não abrem em qualquer programa. Você também pode converter essas imagens para JPG ou PNG.']],
    },
    'compress-video': {
      title: 'Comprimir vídeo para WhatsApp, Discord ou e-mail — Socle Tools',
      description: 'Diminua um vídeo para o WhatsApp, o Discord ou um e-mail, direto no seu computador. App grátis para Windows, Mac e Linux. Sem marca-d’água.',
      h1: 'Um vídeo leve, pronto para enviar.',
      intro: 'Diga para que serve o vídeo e o app cuida dos ajustes. Tudo acontece no seu computador, sem marca-d’água.',
      result: { title: 'O mesmo vídeo, bem mais leve.', note: '37 segundos filmados em 4K, comprimidos com “Para uma mensagem”.', before: 'Antes', after: 'Depois', beforeNote: 'Pesado demais para um e-mail', afterNote: 'Pronto para enviar', unit: 'MB' },
      facts: [['Por que seu vídeo é recusado', 'Um minuto filmado no celular pode passar de 100 MB. Muitos serviços de e-mail não aceitam mais de 25 MB.'], ['Nenhum ajuste para aprender', 'Você diz para onde vai o vídeo, não qual resolução ele precisa ter. Se um site tiver um limite, é só digitar.'], ['Quando o vídeo é longo', 'Um vídeo muito longo não pode ser minúsculo e continuar bonito. Para um e-mail, o limite é de uns 9 minutos.']],
    },
    'extract-audio': {
      title: 'Extrair áudio de vídeo grátis e offline — Socle Tools',
      description: 'Salve o som de um vídeo em MP3, M4A ou WAV, direto no seu computador. Para MP4, MOV, MKV e WEBM. Grátis para Windows, Mac e Linux.',
      h1: 'Salve o som de um vídeo.',
      intro: 'Fique só com o áudio, sem a imagem. Seu vídeo nunca sai do seu computador.',
      steps: [['Adicione seus vídeos.', 'Um ou vários de uma vez.'], ['Escolha MP3, M4A ou WAV.', 'Na dúvida, escolha MP3.'], ['O arquivo de áudio fica ao lado do vídeo.', 'O vídeo continua como estava.']],
      facts: [['Para que serve', 'Ouvir uma aula de novo no caminho de casa, mandar só a entrevista ou guardar o som de um show.'], ['Para editar o som depois', 'Escolha WAV. O arquivo é maior, mas nada se perde.'], ['Vários vídeos', 'Adicione todos de uma vez. Você recebe um arquivo de áudio para cada um.']],
    },
    'compress-pdf': {
      title: 'Comprimir PDF grátis, sem enviar a um site — Socle Tools',
      description: 'Diminua um PDF para um e-mail ou um formulário sem enviá-lo a um site. Três níveis, vários arquivos de uma vez. Grátis para Windows, Mac e Linux.',
      h1: 'Diminua um PDF direto no computador.',
      intro: 'Para aquele PDF que o e-mail ou o formulário recusa por ser pesado demais.',
      steps: [['Adicione seus PDFs.', 'Um ou vários de uma vez.'], ['Escolha um nível.', 'Recomendado serve para a maioria dos PDFs.'], ['Os PDFs menores ficam ao lado dos originais.', 'Os originais continuam como estavam.']],
      facts: [['Os documentos digitalizados diminuem mais', 'Na verdade, eles são uma série de fotos, por isso pesam tanto. Um PDF só com texto já é leve.'], ['Continua fácil de ler', 'O texto digitado continua nítido. Só as imagens ficam mais leves, e você decide quanto.'], ['Por que não usar um site?', 'Um contrato ou um holerite diz muito sobre você. Aqui, ele não sai do seu computador.']],
    },
    'merge-pdf': {
      title: 'Juntar PDF grátis e offline — Socle Tools',
      description: 'Junte vários PDFs em um só, na ordem que quiser, sem enviá-los a um site. App grátis e de código aberto para Windows, Mac e Linux. Sem conta.',
      h1: 'Junte seus PDFs direto no computador.',
      intro: 'Reúna seus documentos em um só arquivo, na ordem que quiser. Eles ficam no seu computador.',
      steps: [['Adicione seus PDFs.', 'Dois ou mais.'], ['Coloque na ordem.', 'Arraste um arquivo para cima ou para baixo.'], ['O PDF final fica ao lado dos originais.', 'Os originais continuam como estavam.']],
      facts: [['Um arquivo em vez de cinco', 'Para um emprego, um aluguel ou um empréstimo, um só PDF é mais fácil de abrir e nada se perde.'], ['As páginas não mudam', 'A qualidade é a mesma, os links continuam funcionando e os formulários ainda podem ser preenchidos.'], ['Se um PDF estiver protegido', 'Remova a senha primeiro e depois adicione o arquivo.']],
    },
  },
  id: {
    'convert-images': {
      title: 'Ubah HEIC ke JPG gratis dan offline — Socle Tools',
      description: 'Ubah foto iPhone dari HEIC ke JPG di Windows, Mac, atau Linux, beberapa sekaligus. Juga PNG, WEBP, AVIF, TIFF, dan BMP. Gratis, tanpa unggah.',
      h1: 'Ubah format gambar tanpa mengunggahnya.',
      intro: 'Foto tidak bisa dibuka, atau ditolak situs web? Ubah ke JPG, langsung di komputer Anda.',
      steps: [['Tambahkan gambar Anda.', 'Bisa beberapa sekaligus.'], ['Pilih format.', 'JPG bisa dibuka di mana saja.'], ['Gambar baru muncul di samping file asli.', 'File asli tetap seperti semula.']],
      facts: [['Mengapa foto Anda tidak bisa dibuka', 'iPhone menyimpan foto dalam format bernama HEIC. Banyak situs dan sebagian komputer tidak bisa membukanya. JPG bisa dipakai di mana saja.'], ['Lokasi foto tetap pribadi', 'Ponsel sering mencatat tempat foto diambil. Foto yang baru tidak memuatnya, kecuali Anda memilih untuk menyimpannya.'], ['Gambar dari internet juga', 'Sebagian gambar yang disimpan dari internet tidak bisa dibuka di semua aplikasi. Anda juga bisa mengubahnya ke JPG atau PNG.']],
    },
    'compress-video': {
      title: 'Kompres video untuk WhatsApp, Discord, atau email — Socle Tools',
      description: 'Kecilkan video untuk WhatsApp, Discord, atau email, langsung di komputer Anda. Aplikasi gratis untuk Windows, Mac, dan Linux. Tanpa watermark.',
      h1: 'Kecilkan video agar mudah dikirim.',
      intro: 'Pilih untuk apa videonya, aplikasi yang mengurus pengaturannya. Semuanya berjalan di komputer Anda, tanpa watermark.',
      result: { title: 'Video yang sama, jauh lebih ringan.', note: 'Rekaman 4K berdurasi 37 detik, dikompres dengan “Untuk pesan”.', before: 'Sebelum', after: 'Sesudah', beforeNote: 'Terlalu besar untuk email', afterNote: 'Siap dikirim', unit: 'MB' },
      facts: [['Mengapa video Anda ditolak', 'Satu menit rekaman ponsel bisa lebih dari 100 MB. Banyak layanan email menolak file di atas 25 MB.'], ['Tidak perlu paham pengaturan', 'Cukup pilih ke mana videonya dikirim, bukan resolusinya. Jika ada batas ukuran, tinggal ketik angkanya.'], ['Jika videonya panjang', 'Video yang sangat panjang sulit dibuat kecil tanpa menurunkan kualitasnya. Untuk email, batasnya sekitar 9 menit.']],
    },
    'extract-audio': {
      title: 'Ekstrak audio dari video gratis dan offline — Socle Tools',
      description: 'Simpan suara video sebagai MP3, M4A, atau WAV, langsung di komputer Anda. Untuk MP4, MOV, MKV, dan WEBM. Gratis untuk Windows, Mac, dan Linux.',
      h1: 'Simpan suara dari video.',
      intro: 'Ambil suaranya saja, tanpa gambar. Video Anda tidak pernah keluar dari komputer.',
      steps: [['Tambahkan video Anda.', 'Satu atau beberapa sekaligus.'], ['Pilih MP3, M4A, atau WAV.', 'Ragu? Pilih MP3.'], ['File audio muncul di samping video.', 'Video tetap seperti semula.']],
      facts: [['Untuk apa saja', 'Mendengarkan ulang kuliah di perjalanan, mengirim wawancaranya saja, atau menyimpan suara konser.'], ['Untuk diedit lagi nanti', 'Pilih WAV. Filenya lebih besar, tetapi kualitas suaranya tetap utuh.'], ['Beberapa video', 'Tambahkan semuanya sekaligus. Anda mendapat satu file audio untuk setiap video.']],
    },
    'compress-pdf': {
      title: 'Kompres PDF gratis tanpa unggah — Socle Tools',
      description: 'Kecilkan PDF untuk email atau formulir online tanpa mengirimnya ke situs web. Tiga tingkat, beberapa file sekaligus. Gratis untuk Windows, Mac, dan Linux.',
      h1: 'Kecilkan PDF tanpa mengunggahnya.',
      intro: 'Untuk PDF yang ditolak email atau formulir online karena terlalu besar.',
      steps: [['Tambahkan PDF Anda.', 'Satu atau beberapa sekaligus.'], ['Pilih tingkat.', 'Disarankan cocok untuk kebanyakan PDF.'], ['PDF yang lebih kecil muncul di samping file asli.', 'File asli tetap seperti semula.']],
      facts: [['Hasil scan paling banyak mengecil', 'Hasil scan sebenarnya kumpulan foto, karena itu ukurannya besar. PDF yang hanya berisi teks sudah ringan.'], ['Tetap mudah dibaca', 'Teks ketikan tetap tajam. Hanya gambarnya yang diperkecil, dan Anda yang menentukan seberapa banyak.'], ['Mengapa tidak lewat situs web?', 'Kontrak atau slip gaji berisi banyak hal tentang Anda. Di sini, file itu tidak keluar dari komputer Anda.']],
    },
    'merge-pdf': {
      title: 'Gabungkan PDF gratis dan offline — Socle Tools',
      description: 'Gabungkan beberapa PDF menjadi satu, sesuai urutan yang Anda mau, tanpa mengunggahnya. Aplikasi gratis untuk Windows, Mac, dan Linux. Tanpa akun.',
      h1: 'Gabungkan PDF tanpa mengunggahnya.',
      intro: 'Satukan dokumen Anda dalam satu file, dengan urutan yang Anda mau. Semuanya tetap di komputer Anda.',
      steps: [['Tambahkan PDF Anda.', 'Dua atau lebih.'], ['Atur urutannya.', 'Seret file ke atas atau ke bawah.'], ['PDF gabungan muncul di samping file asli.', 'File asli tetap seperti semula.']],
      facts: [['Satu file, bukan lima', 'Untuk melamar kerja, menyewa rumah, atau mengajukan pinjaman, satu PDF lebih mudah dibuka dan tidak ada yang tercecer.'], ['Halamannya tidak berubah', 'Kualitasnya sama, tautan tetap berfungsi, dan formulir masih bisa diisi.'], ['Jika PDF terkunci', 'Hapus kata sandinya dulu, lalu tambahkan.']],
    },
  },
};
