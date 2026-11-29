export type Answers = {
  name: string; role: string; bio: string; skills: string; projects: string; links: string;
};
export type PortfolioContent = {
  headline: string; about: string; skills: string[];
  projects: { name: string; description: string; stack: string[]; link: string }[];
  contact: string;
};
export type TemplateId = 'minimal' | 'editorial' | 'aurora';
export const emptyAnswers: Answers = { name:'', role:'', bio:'', skills:'', projects:'', links:'' };
export const templates: {id:TemplateId;name:string;description:string;accent:string}[] = [
  {id:'minimal',name:'Mono',description:'Limpo e direto',accent:'#c8f169'},
  {id:'editorial',name:'Editorial',description:'Tipografia em destaque',accent:'#ffad8b'},
  {id:'aurora',name:'Aurora',description:'Gradientes e profundidade',accent:'#bba8ff'},
];
