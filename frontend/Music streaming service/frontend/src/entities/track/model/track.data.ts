import type { Track } from './track.types'

export const tracks:Track[] = [
 {id:1,title:'Тёплый ветер',artist:'Тихий берег',genre:'Инди',mood:'Спокойное',description:'Мягкая гитарная мелодия для тихого вечера.',audio:'SoundHelix-Song-1.mp3'},
 {id:2,title:'Медленный свет',artist:'Полюса',genre:'Инди-поп',mood:'Мечтательное',description:'Неспешная песня о маленьких радостях.',audio:'SoundHelix-Song-2.mp3'},
 {id:3,title:'До рассвета',artist:'Комната 12',genre:'Альтернатива',mood:'Задумчивое',description:'Звук ночного города и мысли перед новым днём.',audio:'SoundHelix-Song-3.mp3'},
 {id:4,title:'Город внутри',artist:'Северный двор',genre:'Рок',mood:'Энергичное',description:'Гитарный трек для прогулки по знакомым улицам.',audio:'SoundHelix-Song-4.mp3'},
 {id:5,title:'Там, где мы',artist:'Бумажный самолёт',genre:'Поп',mood:'Романтичное',description:'Тёплая мелодия о воспоминаниях.',audio:'SoundHelix-Song-5.mp3'},
 {id:6,title:'Ночной маршрут',artist:'Luna Park',genre:'Электроника',mood:'Ночное',description:'Ритм дороги и огни за окном.',audio:'SoundHelix-Song-6.mp3'},
 {id:7,title:'Неоновые окна',artist:'Тихий шум',genre:'Электроника',mood:'Энергичное',description:'Синтезаторы и ровный танцевальный бит.',audio:'SoundHelix-Song-7.mp3'},
 {id:8,title:'Тихое утро',artist:'Маяк',genre:'Поп',mood:'Спокойное',description:'Лёгкая песня для начала дня.',audio:'SoundHelix-Song-8.mp3'},
 {id:9,title:'Cloud Nine',artist:'Velvet Sky',genre:'Lo-fi',mood:'Сосредоточенное',description:'Ненавязчивый фон для учёбы и работы.',audio:'SoundHelix-Song-9.mp3'},
 {id:10,title:'Новый день',artist:'Аврора',genre:'Поп',mood:'Бодрое',description:'Позитивный трек, чтобы зарядиться энергией.',audio:'SoundHelix-Song-10.mp3'},
 {id:11,title:'Параллели',artist:'Линии',genre:'Хип-хоп',mood:'Задумчивое',description:'Спокойный бит и истории из повседневности.',audio:'SoundHelix-Song-11.mp3'},
 {id:12,title:'На повторе',artist:'Пятый этаж',genre:'Фанк',mood:'Весёлое',description:'Упругий грув для хорошего настроения.',audio:'SoundHelix-Song-12.mp3'},
]
export const audioUrl=(file:string)=>`https://www.soundhelix.com/examples/mp3/${file}`
export const genres=['Все жанры',...Array.from(new Set(tracks.map(t=>t.genre)))], moods=['Все настроения',...Array.from(new Set(tracks.map(t=>t.mood)))]
