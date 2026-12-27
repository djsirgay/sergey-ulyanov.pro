// Keep recording IDs stable across languages, sorting and additions.
// Audio is fetched only on selection or explicit offline download.
window.BreathInLanguage=(items,lang)=>items.filter(i=>!i.language||i.language===lang);
window.BreathVoices={
  en:{language:'English',title:'A voice by the lake',credit:'Synthetic voice',model:'LJSpeech',
   source:'https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD',
   tracks:[
    ["en-1","Here, on solid ground",60,420719],
    ["en-2","A little room to breathe",90,630825],
    ["en-3","Listening across the water",120,840747],
    ["en-4","A wish for two",180,1260758],
    ["en-5","A light across the lake",240,1680790]
   ]},
  ru:{language:'Русский',title:'Голос у озера',credit:'Синтезированный голос',model:'Dmitri',
   source:'https://huggingface.co/rhasspy/piper-voices/blob/main/ru/ru_RU/dmitri/medium/MODEL_CARD',
   tracks:[
    ["ru-1","Почувствовать опору",60,420735],
    ["ru-2","Опустим плечи",90,630826],
    ["ru-3","Слушая озеро",120,840744],
    ["ru-4","Одно пожелание на двоих",180,1260787],
    ["ru-5","Свет в окне",240,1680787]
   ]},
  be:{language:'Беларуская',title:'Голас ля возера',credit:'Сінтэзаваны голас',model:'Alena',
   source:'https://github.com/Dianich2/alena-belarusian-tts/releases/tag/v0.1.0',
   tracks:[
    ["be-1","Адчуй апору",60,420719],
    ["be-2","Няхай плечы адпачнуць",90,630841],
    ["be-3","Хвалі на возеры",120,840749],
    ["be-4","Цёплыя словы",180,1260767],
    ["be-5","Святло ў акне",240,1680791]
   ]},
  uk:{language:'Українська',title:'Голос біля озера',credit:'Синтезований голос',model:'Ukrainian TTS · Tetiana',
   source:'https://huggingface.co/rhasspy/piper-voices/blob/main/uk/uk_UA/ukrainian_tts/medium/MODEL_CARD',
   tracks:[
    ["uk-1","Відчуй опору",60,420721],
    ["uk-2","Нехай плечі відпочинуть",90,630845],
    ["uk-3","Хвилі на озері",120,840747],
    ["uk-4","Теплі слова",180,1260765],
    ["uk-5","Світло у вікні",240,1680793]
   ]},
  es:{language:'Español',title:'Una voz junto al lago',credit:'Voz sintética',model:'Davefx',
   source:'https://huggingface.co/rhasspy/piper-voices/blob/main/es/es_ES/davefx/medium/MODEL_CARD',
   tracks:[
    ["es-1","Los pies en la tierra",60,420719],
    ["es-2","Un respiro para los hombros",90,630828],
    ["es-3","Escuchar el lago",120,840737],
    ["es-4","Un deseo para dos",180,1260761],
    ["es-5","Una luz al otro lado del lago",240,1680796]
   ]},
  it:{language:'Italiano',title:'Una voce sul lago',credit:'Voce sintetica',model:'Paola',
   source:'https://huggingface.co/rhasspy/piper-voices/blob/main/it/it_IT/paola/medium/MODEL_CARD',
   tracks:[
    ["it-1","A partire dai piedi",60,420717],
    ["it-2","Distendere la mandibola e le spalle",90,630836],
    ["it-3","Le onde, vicine e lontane",120,840746],
    ["it-4","Un augurio anche per te",180,1260767],
    ["it-5","Una finestra sul lago",240,1680788]
   ]},
  tr:{language:'Türkçe',title:'Göl kıyısında bir ses',credit:'Yapay ses',model:'Antalia',
   source:'https://huggingface.co/ozgurguler/piper-tr-antalia-medium',
   tracks:[
    ["tr-1","Ayaklarından başlayarak",60,420723],
    ["tr-2","Çene ve omuzlarda gevşeme",90,630828],
    ["tr-3","Yakından ve uzaktan gelen dalga sesleri",120,840761],
    ["tr-4","Bir dostuna, bir de kendine",180,1260771],
    ["tr-5","Göl kıyısında bir ışık",240,1680796]
   ]}
};
window.BreathStreams=(()=>{
 const voices=window.BreathVoices;
 const duration=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
 const lake={
  id:'lake',titles:Object.fromEntries(Object.entries(voices).map(([key,v])=>[key,v.title])),
  lessons:Object.entries(voices).flatMap(([language,v])=>v.tracks.map(([key,name,seconds,bytes])=>({
   id:'lake-'+key,language,name,seconds,length:duration(seconds),bytes,credit:v.credit,
   file:'audio/lake-'+key+'.mp3'
  })))
 };
 // UCLA Mindful · Mindful Meditations. Unaltered recordings for this free
 // noncommercial library. Attribution and license are shown in the player.
 const narrators={en:'Diana Winston',ru:'Inguna Reinfelde',it:'Lulu Burton',es:'Eric Lopez, Ph.D.'};
 const ucla={id:'ucla',title:'UCLA Mindful',lessons:[
  [1,"en","Short Body Scan","Body-Scan-Meditation.mp3",165,3300874],
  [2,"en","Breathing Meditation","01_Breathing_Meditation.mp3",331,3882043],
  [3,"ru","Сканирование тела","Russian-bodyscan.mp3",239,5751247],
  [4,"es","Escaneo corporal corto","Spanish-bodyscan.mp3",196,4733267],
  [5,"it","Esplorazione del corpo","Italian-Shortbodyscan.wav",160,21202556],
  [6,"en","Body and Sound","Body-Sound-Meditation.mp3",186,2667648],
  [7,"en","Loving Kindness","05_Loving_Kindness_Meditation.mp3",571,6549684],
  [8,"en","Body Scan for Sleep","Body-Scan-for-Sleep.mp3",830,16383616],
  [9,"ru","Медитация на дыхании","Russian-breathing.mp3",473,11377615],
  [10,"ru","Дыхание, звуки и тело","Russian-breathsoundbody.mp3",624,14981733],
  [11,"ru","Доброта к себе и другим","Russian-lovingKindness.mp3",777,18654223],
  [12,"es","Meditación básica","short-meditation-espanol.mp3",293,9373906],
  [13,"es","Meditación de bondad amorosa","loving-kindness-espanol.mp3",563,18029005],
  [14,"es","Respiración, sonidos y cuerpo","Spanish-breathsoundbody.mp3",690,16578707],
  [15,"it","Meditazione sul respiro","Italian-BreathingMeditation.wav",273,36188022]
 ].map(([key,language,name,path,seconds,bytes])=>({
  id:'ucla-'+key,language,name,credit:narrators[language],seconds,length:duration(seconds),
  file:'audio/'+path,bytes,source:'https://d1cy5zxxhbcbkk.cloudfront.net/guided-meditations/'+path
 }))};
 return [lake,ucla];
})();
