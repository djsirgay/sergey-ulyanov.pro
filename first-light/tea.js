window.BreathTea={
 en:['A New Breath is my gift to you. If my video made you smile, that’s enough for me. And if you’d like to treat me to tea by the lake, let your heart pick the amount. 🙃','Treat me to tea'],
 pl:['A New Breath to mój prezent dla ciebie. Jeśli mój film wywołał uśmiech na twojej twarzy, już mi ciepło. A jeśli masz ochotę postawić mi herbatę nad jeziorem, daj tyle, ile podpowie ci serce. 🙃','Postaw mi herbatę'],
 lt:['A New Breath – mano dovana tau. Jei mano vaizdo žinutė sukėlė šypseną, man jau šilta širdyje. O jei norėtum pavaišinti mane arbata prie ežero, skirk tiek, kiek širdis kužda. 🙃','Pavaišink mane arbata'],
 lv:['A New Breath ir mana dāvana tev. Ja mans video lika tev pasmaidīt, man jau silti ap sirdi. Un, ja vēlies mani pacienāt ar tēju ezera krastā, dod tik, cik sirds saka priekšā. 🙃','Pacienā mani ar tēju'],
 et:['A New Breath on minu kingitus sulle. Kui mu video tõi sulle naeratuse näole, on mul juba süda soe. Ja kui tahad mulle järve ääres tassi teed välja teha, siis anna nii palju, kui süda ütleb. 🙃','Tee mulle tass teed välja'],
 ro:['A New Breath e darul meu pentru tine. Dacă filmulețul meu ți-a adus un zâmbet, mie îmi e de ajuns. Iar dacă vrei să-mi faci cinste cu un ceai pe malul lacului, lasă inima să aleagă suma. 🙃','Fă-mi cinste cu un ceai'],
 it:['A New Breath è il mio regalo per te. Se con questo video ti ho strappato un sorriso, mi basta così. E se ti va di offrirmi un tè in riva al lago, lascia che sia il cuore a scegliere la cifra. 🙃','Offrimi un tè'],
 ru:['A New Breath — мой подарок тебе. Если моё видео вызвало улыбку, мне уже тепло. А если захочется угостить меня чаем у озера — сколько подскажет сердце. 🙃','Угости меня чаем'],
 tr:['A New Breath sana hediyem. Videom yüzünü güldürdüyse bu bana yeter. Bir de göl kıyısında bana çay ısmarlamak istersen, miktarı gönlüne bırak. 🙃','Bana bir çay ısmarla'],
 be:['A New Breath — мой падарунак табе. Калі маё відэа выклікала ў цябе ўсмешку, мне ўжо цёпла на душы. А калі захочацца пачаставаць мяне гарбатай ля возера, няхай суму падкажа сэрца. 🙃','Пачастуй мяне гарбатай'],
 uk:['A New Breath — мій подарунок тобі. Якщо моє відео викликало в тебе усмішку, мені вже тепло. А якщо захочеться пригостити мене чаєм біля озера, нехай суму підкаже серце. 🙃','Пригости мене чаєм'],
 es:['A New Breath es mi regalo para ti. Si con este vídeo te saqué una sonrisa, con eso me basta. Y si te apetece invitarme a un té junto al lago, que tu corazón decida cuánto. 🙃','Invítame a un té']
};
/* Show only a verified live checkout. No suggested price or link on the practice screen. */
window.BreathTea.paint=function(lang){
 const checkout='';
 if(!checkout.startsWith('https://buy.stripe.com/')||checkout.includes('/test_'))return;
 const [text,button]=this[lang];
 const note=document.getElementById('teaText'),link=document.getElementById('teaLink');
 note.textContent=text;
 document.getElementById('teaLabel').textContent=button;
 link.href=checkout;
 link.hidden=note.hidden=false;
};
