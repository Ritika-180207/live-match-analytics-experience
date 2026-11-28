// config.js: teams, constants and the shared match state variables.
// Loaded first. Every other file reads these.

const $=id=>document.getElementById(id);
const T=[
 {n:'Blue Falcons',atk:1.12,pl:['Arjun Rao','Kabir Sen','Leo Mathias','Dev Malhotra','Ravi Iyer']},
 {n:'Red Wolves',atk:1,pl:['Samir Khan','Nico Valdez','Omar Haddad','Yash Verma','Tomás Ruiz']}
];
const ICON={goal:'Goal',yellow:'Yellow',red:'Red',save:'Save',miss:'Miss',whistle:'Time'};
const GROUP={goal:'goals',yellow:'cards',red:'cards',save:'chances',miss:'chances'};
const ROWS=[['Possession','p','%'],['Shots','sh'],['Shots on target','sot'],['Corners','co'],['Fouls','fo'],['Yellow cards','yc']];
let S,tm,speed=3,filter='all',run=true;
const pick=a=>a[Math.random()*a.length|0];      // config js