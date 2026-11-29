import { NextResponse } from 'next/server';
import { makeDemoContent } from '@/lib/content';
import type { Answers, PortfolioContent } from '@/lib/types';

export const runtime = 'nodejs';
const shape = `Responda apenas com JSON válido neste formato: {"headline":"...","about":"...","skills":["..."],"projects":[{"name":"...","description":"...","stack":["..."],"link":""}],"contact":"..."}. Escreva em português do Brasil. Não invente fatos, resultados, clientes nem links. Melhore a apresentação sem alterar os fatos. Mantenha no máximo 5 projetos e 10 habilidades.`;
function parseJson(text: string): PortfolioContent {
  const cleaned=text.replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'').trim();
  const value=JSON.parse(cleaned);
  if (!value || typeof value.headline!=='string' || typeof value.about!=='string' || !Array.isArray(value.skills) || !Array.isArray(value.projects)) throw new Error('A resposta da IA veio em um formato inesperado.');
  return {headline:value.headline,about:value.about,skills:value.skills.filter((x:unknown)=>typeof x==='string').slice(0,10),projects:value.projects.slice(0,5).map((p:Record<string,unknown>)=>({name:String(p.name||''),description:String(p.description||''),stack:Array.isArray(p.stack)?p.stack.map(String).slice(0,5):[],link:String(p.link||'')})),contact:String(value.contact||'')};
}
export async function POST(request: Request) {
  try {
    const body=await request.json() as {answers:Answers;provider:'openai'|'gemini'|'demo'};
    const a=body.answers;
    if (!a || !a.name?.trim() || !a.role?.trim() || !a.bio?.trim() || !a.skills?.trim() || !a.projects?.trim()) return NextResponse.json({error:'Preencha as cinco perguntas obrigatórias.'},{status:400});
    const provider=body.provider || 'demo';
    if(provider==='openai' && process.env.OPENAI_API_KEY){
      const response=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${process.env.OPENAI_API_KEY}`},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4o-mini',response_format:{type:'json_object'},messages:[{role:'system',content:shape},{role:'user',content:JSON.stringify(a)}],temperature:.7})});
      const data=await response.json(); if(!response.ok) throw new Error(data.error?.message||'Não foi possível gerar com OpenAI.');
      return NextResponse.json({content:parseJson(data.choices?.[0]?.message?.content||'{}'),source:'openai'});
    }
    if(provider==='gemini' && process.env.GEMINI_API_KEY){
      const model=process.env.GEMINI_MODEL||'gemini-2.0-flash';
      const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({system_instruction:{parts:[{text:shape}]},contents:[{role:'user',parts:[{text:JSON.stringify(a)}]}],generationConfig:{responseMimeType:'application/json',temperature:.7}})});
      const data=await response.json();if(!response.ok)throw new Error(data.error?.message||'Não foi possível gerar com Gemini.');
      return NextResponse.json({content:parseJson(data.candidates?.[0]?.content?.parts?.[0]?.text||'{}'),source:'gemini'});
    }
    return NextResponse.json({content:makeDemoContent(a),source:'demo'});
  } catch(error) { return NextResponse.json({error:error instanceof Error?error.message:'Falha ao gerar conteúdo.'},{status:500}); }
}
