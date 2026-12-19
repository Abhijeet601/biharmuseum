export const navigation=[
 {id:'home',path:'/',en:'Home',hi:'मुखपृष्ठ'},
 {id:'about',en:'About',hi:'परिचय',links:['about','architecture','contact']},
 {id:'galleries',en:'Explore',hi:'अन्वेषण',links:['galleries','map','children','shop']},
 {id:'history',en:'History',hi:'इतिहास',links:['history','ancient','mauryan','gupta','pala','nalanda','personalities']},
 {id:'collections',path:'/collections',en:'Collections',hi:'संग्रह'},
 {id:'culture',en:'Art & Culture',hi:'कला और संस्कृति',links:['culture','galleries/regional-art']},
 {id:'experiences',en:'Experiences',hi:'अनुभव',links:['virtual','nalanda','studio','map']},
 {id:'events',en:'What’s On',hi:'कार्यक्रम',links:['exhibitions','events']},
 {id:'research',en:'Research',hi:'शोध',links:['research','publications','education','studio']}
];
export const names={home:['Home','मुखपृष्ठ'],about:['About the Museum','संग्रहालय के बारे में'],architecture:['Museum Architecture','संग्रहालय वास्तुकला'],galleries:['Galleries','दीर्घाएँ'],collections:['Collections','संग्रह'],map:['Interactive Bihar Map','बिहार का मानचित्र'],children:['Children’s Discovery','बाल खोज'],shop:['Museum Shop','संग्रहालय दुकान'],history:['History of Bihar','बिहार का इतिहास'],ancient:['Ancient Civilisations','प्राचीन सभ्यताएँ'],mauryan:['Mauryan Empire','मौर्य साम्राज्य'],gupta:['Gupta Period','गुप्त काल'],pala:['Pala Dynasty','पाल राजवंश'],nalanda:['Nalanda','नालंदा'],personalities:['Historical Personalities','ऐतिहासिक व्यक्तित्व'],culture:['Art & Culture','कला और संस्कृति'],virtual:['Virtual Tour','डिजिटल यात्रा'],studio:['Infographic Studio','सूचना-चित्र स्टूडियो'],exhibitions:['Exhibitions','प्रदर्शनियाँ'],events:['Events','कार्यक्रम'],research:['Research','शोध'],publications:['Publications','प्रकाशन'],education:['Educational Programmes','शैक्षिक कार्यक्रम'],visit:['Plan Your Visit','यात्रा की योजना'],contact:['Contact','संपर्क'],privacy:['Privacy Policy','निजता नीति'],accessibility:['Accessibility','सुगम्यता'],terms:['Terms & Conditions','नियम और शर्तें'],'galleries/regional-art':['Regional Art Gallery','क्षेत्रीय कला दीर्घा']};
export const nameFor=(id,lang)=>names[id]?.[lang==='en'?0:1]||id;
