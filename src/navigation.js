export const navigation=[
{id:'home',path:'/',en:'Home',hi:'मुखपृष्ठ'},
{id:'about',en:'The Museum',hi:'संग्रहालय',links:['about','vision-mission','architecture','leadership','contact']},
{id:'history',en:'Explore History',hi:'इतिहास',links:['history','magadha','mauryan','ashoka','gupta','pala','medieval','modern','personalities']},
{id:'collections',en:'The Collections',hi:'संग्रह',links:['collections','sculptures','coins','terracotta','paintings','galleries']},
{id:'culture',en:'Art & Culture',hi:'कला और संस्कृति',links:['culture','madhubani','mithila','manjusha','sujani','traditional-crafts']},
{id:'map',en:'Heritage Atlas',hi:'विरासत मानचित्र',links:['map','nalanda','vaishali','rajgir','bodh-gaya','vikramshila']},
{id:'experiences',en:'Experiences',hi:'अनुभव',links:['virtual','audio-guides','nalanda','studio','children']},
{id:'research',en:'Knowledge Centre',hi:'ज्ञान केन्द्र',links:['research','publications','education','exhibitions','events']}
];
export const names={home:['Home','मुखपृष्ठ'],about:['About the Museum','संग्रहालय के बारे में'],architecture:['Museum Architecture','संग्रहालय वास्तुकला'],galleries:['Galleries','दीर्घाएँ'],collections:['Collections','संग्रह'],map:['Interactive Bihar Map','बिहार का मानचित्र'],children:['Children’s Discovery','बाल खोज'],shop:['Museum Shop','संग्रहालय दुकान'],history:['History of Bihar','बिहार का इतिहास'],ancient:['Ancient Civilisations','प्राचीन सभ्यताएँ'],mauryan:['Mauryan Empire','मौर्य साम्राज्य'],gupta:['Gupta Period','गुप्त काल'],pala:['Pala Dynasty','पाल राजवंश'],nalanda:['Nalanda','नालंदा'],personalities:['Historical Personalities','ऐतिहासिक व्यक्तित्व'],culture:['Art & Culture','कला और संस्कृति'],virtual:['Virtual Tour','डिजिटल यात्रा'],studio:['Infographic Studio','सूचना-चित्र स्टूडियो'],exhibitions:['Exhibitions','प्रदर्शनियाँ'],events:['Events','कार्यक्रम'],research:['Research','शोध'],publications:['Publications','प्रकाशन'],education:['Educational Programmes','शैक्षिक कार्यक्रम'],visit:['Plan Your Visit','यात्रा की योजना'],contact:['Contact','संपर्क'],privacy:['Privacy Policy','निजता नीति'],accessibility:['Accessibility','सुगम्यता'],terms:['Terms & Conditions','नियम और शर्तें'],'galleries/regional-art':['Regional Art Gallery','क्षेत्रीय कला दीर्घा']};
export const nameFor=(id,lang)=>names[id]?.[lang==='en'?0:1]||id;
import {extendedContent} from './extendedContent.js';
for(const [id,en,hi] of extendedContent)names[id]=[en,hi];

names['audio-guides']=['Audio Guides','श्रव्य मार्गदर्शिका'];

Object.assign(names,{'grammar-of-earth':['A Grammar of Earth','धरती का व्याकरण'],'bhojpuri-painting':['Bhojpuri Painting','भोजपुरी चित्रकला'],'hindi-literature':['Hindi Literature','हिंदी साहित्य']});
