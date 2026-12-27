// UCLA Mindful, Mindful Meditations. Unaltered spoken recordings for this free,
// noncommercial library. Attribution and license shown with every recording.
window.BreathStreams=[
 {id:'ucla',title:'UCLA Mindful',lessons:[
  ['en','Short Body Scan','Diana Winston','2:45','Body-Scan-Meditation.mp3',3300874],
  ['en','Breathing Meditation','Diana Winston','5:31','01_Breathing_Meditation.mp3',3882043],
  ['ru','Сканирование тела','Inguna Reinfelde','3:59','Russian-bodyscan.mp3',5751247],
  ['es','Escaneo corporal corto','Eric Lopez, Ph.D.','3:16','Spanish-bodyscan.mp3',4733267],
  ['it','Esplorazione del corpo','Lulu Burton','2:40','Italian-Shortbodyscan.wav',21202556]
 ].map(([language,name,credit,length,path,bytes])=>({
  language,name,credit,length,file:'audio/'+path,bytes,
  source:'https://d1cy5zxxhbcbkk.cloudfront.net/guided-meditations/'+path
 }))},
 {id:'chopra',title:'Deepak Chopra',lessons:[
  ['Breathing Meditation','p6b6pvV7fps'],
  ['Mindfulness Meditation','gYm_p9BHykM'],
  ['Inner Peace','BiYWp6I-RcE'],
  ['Gratitude','7INicyrZzk4'],
  ['The Power of Positive Thinking','4CuZR_MXZoQ'],
  ['Positive Energy','5K5G7m112Vk'],
  ['Guided Sleep Meditation','DxT9fTYgJcg']
 ].map(([name,video])=>({name,video,language:'en'}))}
];
