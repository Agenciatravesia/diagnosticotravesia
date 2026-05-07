import { useState } from "react";

const LOGO_URI = "data:image/png;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAQABAADASIAAhEBAxEB/8QAHQABAAICAwEBAAAAAAAAAAAAAAgJBgcBBAUDAv/EAF8QAQABAwMBBQIFDAoMDAYDAAABAgMEBQYRBwgSITFBUWETFCJxgQkVGDJWcpGTsbPR0hcjNTZCUmJ0grIWJDM0U1Vlc4OSocEoOENXhZSVo7TC4vAlN0ZjdaRkouH/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFhEBAQEAAAAAAAAAAAAAAAAAABEB/9oADAMBAAIRAxEAPwCZQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAByAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//Z";

const AIRTABLE_TOKEN = process.env.REACT_APP_AIRTABLE_TOKEN;
const AIRTABLE_BASE_ID = process.env.REACT_APP_AIRTABLE_BASE_ID;
const AIRTABLE_TABLE = process.env.REACT_APP_AIRTABLE_TABLE || "Diagnosticos";

const BRAND = {
  petroleum:"#1A3040", gold:"#B8964E", goldLight:"#D4AF72",
  offWhite:"#F8F6F2", warmGray:"#9E9891", white:"#FFFFFF",
  textDark:"#1A2B38", textMid:"#4A5968", border:"#DDD8CF", goldBg:"#F5EDD8",
};

const SECTIONS = [
  {id:"identidad",number:"01",title:"Identidad Profesional",fields:[
    {id:"q2_1",type:"textarea",label:"¿Cómo te defines profesionalmente en una frase?",hint:"Evita tu cargo. Piensa en tu impacto.",rows:2},
    {id:"q2_2a",type:"text",label:"Área de autoridad #1"},
    {id:"q2_2b",type:"text",label:"Área de autoridad #2"},
    {id:"q2_2c",type:"text",label:"Área de autoridad #3"},
    {id:"q2_3",type:"textarea",label:"¿Qué problema relevante sabes resolver mejor que la mayoría?",rows:3},
    {id:"q2_4",type:"textarea",label:"¿Qué te diferencia de otros profesionales similares a ti?",rows:3},
  ]},
  {id:"posicionamiento",number:"02",title:"Objetivo de Posicionamiento",fields:[
    {id:"q3_1",type:"textarea",label:"¿Qué te gustaría que la gente piense cuando vea tu contenido?",rows:3},
    {id:"q3_2",type:"checkboxes",label:"¿Qué tipo de oportunidades quieres atraer?",options:["Clientes","Directorios","Networking","Visibilidad interna","Otro"]},
    {id:"q3_3",type:"textarea",label:"¿Qué NO quieres proyectar bajo ningún punto?",rows:2},
  ]},
  {id:"comunicacion",number:"03",title:"Estilo de Comunicación",fields:[
    {id:"q4_1",type:"checkboxes",label:"¿Cómo describirías tu forma natural de comunicarte?",hint:"Selecciona máximo 3",options:["Directo","Analítico","Cercano","Inspirador","Provocador","Técnico","Formal","Didáctico"],max:3},
    {id:"q4_2",type:"scale",label:"¿Qué tan cómodo te sientes exponiendo opiniones personales?",minLabel:"Nada cómodo",maxLabel:"Muy cómodo"},
    {id:"q4_3",type:"checkboxes",label:"¿Prefieres…?",options:["Explicar","Opinar","Enseñar","Cuestionar","Contar experiencias"]},
    {id:"q4_4",type:"textarea",label:"Cuando escribo o hablo profesionalmente, me gustaría sonar como alguien que…",rows:2},
  ]},
  {id:"referentes",number:"04",title:"Consumo y Referentes",fields:[
    {id:"q5_1",type:"textarea",label:"¿A qué personas sigues por su contenido profesional?",hint:"Nombres o perfiles de referencia.",rows:2},
    {id:"q5_2",type:"checkboxes",label:"¿Qué tipo de contenido te llama más la atención?",options:["Historias personales","Análisis técnico","Opinión","Tendencias","Casos reales"]},
    {id:"q5_3",type:"textarea",label:"¿Qué tipo de contenido te aburre o no consumirías?",rows:2},
  ]},
  {id:"practico",number:"05",title:"Ejercicio Práctico",subtitle:"Este ejercicio es fundamental para capturar tu tono real.",fields:[
    {id:"q6_1",type:"textarea",label:"Escribe un post corto (5–8 líneas) sobre un aprendizaje importante en tu carrera profesional.",rows:7},
  ]},
  {id:"limites",number:"06",title:"Límites y Exposición",fields:[
    {id:"q7_1",type:"textarea",label:"¿Hay temas que prefieres evitar completamente?",rows:2},
    {id:"q7_2",type:"radio",label:"¿Qué nivel de exposición estás dispuesto a tener?",options:[
      {value:"bajo",label:"Bajo",desc:"Contenido 100% profesional"},
      {value:"medio",label:"Medio",desc:"Mezcla profesional + experiencias"},
      {value:"alto",label:"Alto",desc:"Incluye visión personal y reflexiones profundas"},
    ]},
  ]},
  {id:"formato",number:"07",title:"Frecuencia y Formato",fields:[
    {id:"q8_1",type:"radio",label:"¿Qué tan seguido te gustaría publicar?",options:[
      {value:"1x",label:"1 vez por semana"},
      {value:"2-3x",label:"2–3 veces por semana"},
      {value:"alta",label:"Alta frecuencia"},
    ]},
    {id:"q8_2",type:"checkboxes",label:"¿Qué formatos te acomodan más?",options:["Texto","Carruseles","Video","Opiniones cortas"]},
  ]},
  {id:"cierre",number:"08",title:"Cierre Estratégico",fields:[
    {id:"q9_1",type:"textarea",label:"Si tu marca personal fuera una marca comercial, ¿cómo debería percibirse?",rows:3},
    {id:"q9_2",type:"textarea",label:"¿Qué te gustaría haber logrado con tu posicionamiento en 12 meses?",rows:3},
  ]},
];

async function submitToAirtable(answers, cliente) {
  const fields = {
    "Nombre":cliente.nombre,"Apellido":cliente.apellido,"Correo":cliente.correo,
    "Fecha":new Date().toISOString().split("T")[0],
    "Definicion profesional":answers.q2_1||"",
    "Autoridad 1":answers.q2_2a||"","Autoridad 2":answers.q2_2b||"","Autoridad 3":answers.q2_2c||"",
    "Problema que resuelve":answers.q2_3||"","Diferenciacion":answers.q2_4||"",
    "Percepcion deseada":answers.q3_1||"",
    "Oportunidades":Array.isArray(answers.q3_2)?answers.q3_2.join(", "):"",
    "No proyectar":answers.q3_3||"",
    "Estilo comunicacion":Array.isArray(answers.q4_1)?answers.q4_1.join(", "):"",
    "Comodidad exposicion":answers.q4_2?String(answers.q4_2):"",
    "Prefiere":Array.isArray(answers.q4_3)?answers.q4_3.join(", "):"",
    "Tono deseado":answers.q4_4||"","Referentes":answers.q5_1||"",
    "Contenido preferido":Array.isArray(answers.q5_2)?answers.q5_2.join(", "):"",
    "Contenido evita":answers.q5_3||"","Post de muestra":answers.q6_1||"",
    "Temas a evitar":answers.q7_1||"","Nivel exposicion":answers.q7_2||"",
    "Frecuencia publicacion":answers.q8_1||"",
    "Formatos":Array.isArray(answers.q8_2)?answers.q8_2.join(", "):"",
    "Percepcion marca comercial":answers.q9_1||"","Meta 12 meses":answers.q9_2||"",
  };
  const res = await fetch(
    `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(AIRTABLE_TABLE)}`,
    {method:"POST",headers:{"Authorization":`Bearer ${AIRTABLE_TOKEN}`,"Content-Type":"application/json"},body:JSON.stringify({fields})}
  );
  if(!res.ok){const e=await res.json();throw new Error(e.error?.message||"Error al guardar");}
  return res.json();
}

const MF = {fontFamily:"'Montserrat',sans-serif"};
const CG = {fontFamily:"'Cormorant Garamond',serif"};
const lbl = {display:"block",...MF,fontSize:"0.68rem",color:BRAND.textMid,fontWeight:500,letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:"0.3rem"};

function FontLoader(){
  return <style>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=Montserrat:wght@200;300;400;500;600&display=swap');*{box-sizing:border-box;margin:0;padding:0}::placeholder{color:${BRAND.warmGray};opacity:1}textarea,input{font-family:'Montserrat',sans-serif!important}`}</style>;
}

function ProgressBar({current,total}){
  const pct=Math.round(current/total*100);
  return <div style={{marginBottom:"2.5rem"}}>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:"0.6rem"}}>
      <span style={{...MF,fontSize:"0.65rem",color:BRAND.gold,letterSpacing:"0.18em",textTransform:"uppercase",fontWeight:500}}>Sección {current} de {total}</span>
      <span style={{...MF,fontSize:"0.65rem",color:BRAND.warmGray,fontWeight:300}}>{pct}%</span>
    </div>
    <div style={{height:"1px",background:BRAND.border}}>
      <div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${BRAND.gold},${BRAND.goldLight})`,transition:"width 0.6s ease"}}/>
    </div>
  </div>;
}

function TextField({field,value,onChange}){
  const [focused,setFocused]=useState(false);
  const base={width:"100%",padding:"0.8rem 1rem",border:`1px solid ${focused?BRAND.gold:BRAND.border}`,borderRadius:"3px",fontSize:"0.85rem",color:BRAND.textDark,background:BRAND.white,outline:"none",...MF,fontWeight:300,lineHeight:"1.7",transition:"border-color 0.2s"};
  return <div style={{marginBottom:"2rem"}}>
    <label style={lbl}>{field.label}</label>
    {field.hint&&<p style={{...MF,fontSize:"0.73rem",color:BRAND.warmGray,marginBottom:"0.5rem",fontWeight:300,fontStyle:"italic"}}>{field.hint}</p>}
    {field.type==="textarea"
      ?<textarea rows={field.rows||3} value={value||""} onChange={e=>onChange(field.id,e.target.value)} style={{...base,resize:"vertical"}} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}/>
      :<input type="text" value={value||""} onChange={e=>onChange(field.id,e.target.value)} style={base} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}/>}
  </div>;
}

function CheckboxField({field,value,onChange}){
  const sel=value||[];
  const toggle=opt=>{if(sel.includes(opt))onChange(field.id,sel.filter(x=>x!==opt));else{if(field.max&&sel.length>=field.max)return;onChange(field.id,[...sel,opt]);}};
  return <div style={{marginBottom:"2rem"}}>
    <label style={lbl}>{field.label}{field.hint&&<span style={{color:BRAND.warmGray,fontWeight:300,textTransform:"none",letterSpacing:0,marginLeft:"0.5rem",fontSize:"0.7rem"}}>{field.hint}</span>}</label>
    <div style={{display:"flex",flexWrap:"wrap",gap:"0.5rem",marginTop:"0.75rem"}}>
      {field.options.map(opt=>{const a=sel.includes(opt);return <button key={opt} onClick={()=>toggle(opt)} style={{padding:"0.45rem 1.1rem",borderRadius:"2px",border:`1px solid ${a?BRAND.gold:BRAND.border}`,background:a?BRAND.goldBg:BRAND.white,color:a?BRAND.gold:BRAND.textMid,...MF,fontSize:"0.75rem",fontWeight:a?500:300,cursor:"pointer",transition:"all 0.18s"}}>{opt}</button>;})}
    </div>
  </div>;
}

function ScaleField({field,value,onChange}){
  return <div style={{marginBottom:"2rem"}}>
    <label style={lbl}>{field.label}</label>
    <div style={{display:"flex",alignItems:"center",gap:"0.6rem"}}>
      <span style={{...MF,fontSize:"0.68rem",color:BRAND.warmGray,fontWeight:300,minWidth:"75px"}}>{field.minLabel}</span>
      {[1,2,3,4,5].map(n=>{const a=value===n;return <button key={n} onClick={()=>onChange(field.id,n)} style={{width:"42px",height:"42px",borderRadius:"50%",border:`1px solid ${a?BRAND.gold:BRAND.border}`,background:a?BRAND.gold:BRAND.white,color:a?BRAND.white:BRAND.textMid,...MF,fontSize:"0.82rem",fontWeight:a?600:300,cursor:"pointer",flexShrink:0}}>{n}</button>;})}
      <span style={{...MF,fontSize:"0.68rem",color:BRAND.warmGray,fontWeight:300,minWidth:"75px",textAlign:"right"}}>{field.maxLabel}</span>
    </div>
  </div>;
}

function RadioField({field,value,onChange}){
  return <div style={{marginBottom:"2rem"}}>
    <label style={lbl}>{field.label}</label>
    <div style={{display:"flex",flexDirection:"column",gap:"0.5rem"}}>
      {field.options.map(opt=>{const a=value===opt.value;return <button key={opt.value} onClick={()=>onChange(field.id,opt.value)} style={{padding:"0.85rem 1.2rem",borderRadius:"3px",border:`1px solid ${a?BRAND.gold:BRAND.border}`,background:a?BRAND.goldBg:BRAND.white,color:BRAND.textDark,...MF,fontSize:"0.82rem",cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:"1rem"}}>
        <span style={{width:"14px",height:"14px",borderRadius:"50%",flexShrink:0,border:`1px solid ${a?BRAND.gold:BRAND.border}`,background:a?BRAND.gold:"transparent"}}/>
        <span><span style={{fontWeight:500,color:a?BRAND.gold:BRAND.textDark}}>{opt.label}</span>{opt.desc&&<span style={{color:BRAND.warmGray,fontWeight:300}}> — {opt.desc}</span>}</span>
      </button>;})}
    </div>
  </div>;
}

function SectionView({section,answers,onChange}){
  return <div>
    <div style={{marginBottom:"2rem"}}>
      <span style={{...MF,fontSize:"0.62rem",color:BRAND.gold,letterSpacing:"0.2em",fontWeight:500,textTransform:"uppercase",display:"block",marginBottom:"0.4rem"}}>{section.number}</span>
      <h2 style={{...CG,fontSize:"2rem",fontWeight:300,color:BRAND.petroleum,lineHeight:1.2,marginBottom:section.subtitle?"0.3rem":0}}>{section.title}</h2>
      {section.subtitle&&<p style={{...MF,fontSize:"0.78rem",color:BRAND.warmGray,fontWeight:300,fontStyle:"italic"}}>{section.subtitle}</p>}
      <div style={{height:"1px",background:`linear-gradient(90deg,${BRAND.gold},transparent)`,marginTop:"1.25rem"}}/>
    </div>
    {section.fields.map(field=>{
      const val=answers[field.id];
      if(field.type==="textarea"||field.type==="text") return <TextField key={field.id} field={field} value={val} onChange={onChange}/>;
      if(field.type==="checkboxes") return <CheckboxField key={field.id} field={field} value={val} onChange={onChange}/>;
      if(field.type==="scale") return <ScaleField key={field.id} field={field} value={val} onChange={onChange}/>;
      if(field.type==="radio") return <RadioField key={field.id} field={field} value={val} onChange={onChange}/>;
      return null;
    })}
  </div>;
}

function TopBar({onBack}){
  return <div style={{background:BRAND.petroleum,padding:"0.9rem 2rem",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
    <img src={LOGO_URI} alt="Travesía" style={{height:"28px",objectFit:"contain",filter:"brightness(0) invert(1)"}}/>
    {onBack&&<button onClick={onBack} style={{background:"none",border:"none",color:BRAND.goldLight,fontSize:"0.65rem",cursor:"pointer",...MF,letterSpacing:"0.12em",textTransform:"uppercase",fontWeight:400}}>← Inicio</button>}
  </div>;
}

function IdentificationScreen({onSubmit,submitting,submitError}){
  const [nombre,setNombre]=useState("");const [apellido,setApellido]=useState("");const [correo,setCorreo]=useState("");
  const [error,setError]=useState("");const [focused,setFocused]=useState(null);
  const inp=id=>({width:"100%",padding:"0.8rem 1rem",border:`1px solid ${focused===id?BRAND.gold:BRAND.border}`,borderRadius:"3px",fontSize:"0.85rem",color:BRAND.textDark,background:BRAND.white,outline:"none",...MF,fontWeight:300,lineHeight:"1.7",transition:"border-color 0.2s",boxSizing:"border-box"});
  const handleSubmit=()=>{
    if(!nombre.trim()||!apellido.trim()||!correo.trim()){setError("Por favor completa todos los campos.");return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())){setError("Ingresa un correo electrónico válido.");return;}
    setError("");onSubmit({nombre:nombre.trim(),apellido:apellido.trim(),correo:correo.trim()});
  };
  return <div style={{minHeight:"100vh",background:BRAND.offWhite}}>
    <TopBar/>
    <div style={{maxWidth:"640px",margin:"0 auto",padding:"3rem 1.5rem"}}>
      <div style={{background:BRAND.white,borderRadius:"4px",padding:"2.5rem",border:`1px solid ${BRAND.border}`,boxShadow:"0 2px 24px rgba(26,48,64,0.05)"}}>
        <span style={{...MF,fontSize:"0.62rem",color:BRAND.gold,letterSpacing:"0.2em",fontWeight:500,textTransform:"uppercase",display:"block",marginBottom:"0.4rem"}}>Identificación</span>
        <h2 style={{...CG,fontSize:"2rem",fontWeight:300,color:BRAND.petroleum,lineHeight:1.2,marginBottom:"0.4rem"}}>Casi listo</h2>
        <p style={{...MF,fontSize:"0.78rem",color:BRAND.warmGray,fontWeight:300,marginBottom:"0.3rem"}}>Ingresa tus datos para asociar este diagnóstico a tu perfil.</p>
        <div style={{height:"1px",background:`linear-gradient(90deg,${BRAND.gold},transparent)`,margin:"1.25rem 0 2rem"}}/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.25rem",marginBottom:"1.25rem"}}>
          <div><label style={lbl}>Nombre</label><input type="text" value={nombre} onChange={e=>setNombre(e.target.value)} style={inp("nombre")} placeholder="Tu nombre" onFocus={()=>setFocused("nombre")} onBlur={()=>setFocused(null)}/></div>
          <div><label style={lbl}>Apellido</label><input type="text" value={apellido} onChange={e=>setApellido(e.target.value)} style={inp("apellido")} placeholder="Tu apellido" onFocus={()=>setFocused("apellido")} onBlur={()=>setFocused(null)}/></div>
        </div>
        <div style={{marginBottom:"1.75rem"}}>
          <label style={lbl}>Correo electrónico</label>
          <input type="email" value={correo} onChange={e=>setCorreo(e.target.value)} style={inp("correo")} placeholder="nombre@empresa.com" onFocus={()=>setFocused("correo")} onBlur={()=>setFocused(null)}/>
        </div>
        {(error||submitError)&&<p style={{...MF,fontSize:"0.73rem",color:"#B84E4E",fontWeight:400,marginBottom:"1.25rem"}}>{error||submitError}</p>}
        <button onClick={handleSubmit} disabled={submitting} style={{width:"100%",padding:"0.95rem",background:submitting?BRAND.warmGray:BRAND.petroleum,color:BRAND.white,border:"none",borderRadius:"2px",fontSize:"0.72rem",fontWeight:500,cursor:submitting?"default":"pointer",...MF,letterSpacing:"0.15em",textTransform:"uppercase"}}>
          {submitting?"Guardando…":"Ver mi diagnóstico"}
        </button>
      </div>
    </div>
  </div>;
}

function Summary({answers,cliente}){
  const allFields=SECTIONS.flatMap(s=>s.fields);
  const answered=allFields.filter(f=>{const v=answers[f.id];if(!v)return false;if(Array.isArray(v)&&!v.length)return false;return true;}).length;
  return <div>
    <div style={{textAlign:"center",marginBottom:"3rem"}}>
      <img src={LOGO_URI} alt="Travesía" style={{height:"70px",objectFit:"contain",marginBottom:"2rem"}}/>
      <h2 style={{...CG,fontSize:"2.4rem",fontWeight:300,color:BRAND.petroleum,marginBottom:"0.5rem"}}>Diagnóstico Completado</h2>
      {cliente&&<p style={{...CG,fontSize:"1.2rem",color:BRAND.gold,fontWeight:400,marginBottom:"0.3rem"}}>{cliente.nombre} {cliente.apellido}</p>}
      {cliente&&<p style={{...MF,fontSize:"0.72rem",color:BRAND.warmGray,fontWeight:300,marginBottom:"0.4rem"}}>{cliente.correo}</p>}
      <p style={{...MF,fontSize:"0.72rem",color:BRAND.warmGray,fontWeight:300}}>{answered} de {allFields.length} campos respondidos</p>
    </div>
    <div style={{border:`1px solid ${BRAND.border}`,borderRadius:"4px",overflow:"hidden",marginBottom:"2rem"}}>
      <div style={{background:BRAND.petroleum,padding:"1rem 1.5rem"}}>
        <span style={{...MF,fontSize:"0.65rem",color:BRAND.goldLight,letterSpacing:"0.18em",textTransform:"uppercase",fontWeight:500}}>Resumen de Respuestas</span>
      </div>
      <div style={{padding:"1.5rem",background:BRAND.white}}>
        {SECTIONS.map(section=><div key={section.id} style={{marginBottom:"1.5rem"}}>
          <div style={{display:"flex",alignItems:"center",gap:"0.75rem",marginBottom:"0.75rem"}}>
            <span style={{...MF,fontSize:"0.6rem",color:BRAND.gold,fontWeight:600,letterSpacing:"0.15em"}}>{section.number}</span>
            <span style={{...CG,fontSize:"1.1rem",color:BRAND.petroleum,fontWeight:400}}>{section.title}</span>
          </div>
          {section.fields.map(field=>{
            const v=answers[field.id];if(!v||(Array.isArray(v)&&!v.length))return null;
            const display=Array.isArray(v)?v.join(", "):String(v);
            return <div key={field.id} style={{marginBottom:"0.75rem",paddingLeft:"1rem",borderLeft:`2px solid ${BRAND.goldLight}`}}>
              <p style={{...MF,fontSize:"0.65rem",color:BRAND.warmGray,fontWeight:500,letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:"0.2rem"}}>{field.label}</p>
              <p style={{...MF,fontSize:"0.82rem",color:BRAND.textDark,fontWeight:300,lineHeight:1.6}}>{display}</p>
            </div>;
          })}
        </div>)}
      </div>
    </div>
    <p style={{...MF,fontSize:"0.72rem",color:BRAND.warmGray,textAlign:"center",fontWeight:300,fontStyle:"italic"}}>
      Tus respuestas fueron guardadas. El equipo de Travesía se pondrá en contacto contigo pronto.
    </p>
  </div>;
}

export default function App(){
  const [step,setStep]=useState(0);
  const [sectionIdx,setSectionIdx]=useState(0);
  const [answers,setAnswers]=useState({});
  const [identifying,setIdentifying]=useState(false);
  const [cliente,setCliente]=useState(null);
  const [done,setDone]=useState(false);
  const [submitting,setSubmitting]=useState(false);
  const [submitError,setSubmitError]=useState("");
  const handleChange=(id,val)=>setAnswers(prev=>({...prev,[id]:val}));
  const currentSection=SECTIONS[sectionIdx];
  const isLast=sectionIdx===SECTIONS.length-1;

  const handleIdentification=async(data)=>{
    setCliente(data);setSubmitting(true);setSubmitError("");
    try{await submitToAirtable(answers,data);setIdentifying(false);setDone(true);}
    catch(err){setSubmitError("Error al guardar. Por favor intenta de nuevo.");}
    finally{setSubmitting(false);}
  };

  if(step===0) return(
    <div style={{minHeight:"100vh",background:BRAND.offWhite,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"3rem 2rem",...MF}}>
      <FontLoader/>
      <div style={{maxWidth:"520px",width:"100%",textAlign:"center"}}>
        <img src={LOGO_URI} alt="Travesía" style={{height:"160px",objectFit:"contain",marginBottom:"2.5rem"}}/>
        <div style={{width:"40px",height:"1px",background:BRAND.gold,margin:"0 auto 2rem"}}/>
        <h1 style={{...CG,fontSize:"2.2rem",fontWeight:300,color:BRAND.petroleum,lineHeight:1.25,marginBottom:"1.25rem"}}>Diagnóstico Estratégico<br/>de Marca Personal</h1>
        <p style={{fontSize:"0.83rem",color:BRAND.textMid,lineHeight:1.8,marginBottom:"0.75rem",fontWeight:300}}>Este diagnóstico tiene como objetivo entender tu identidad profesional, estilo de comunicación y posicionamiento deseado.</p>
        <p style={{fontSize:"0.8rem",color:BRAND.warmGray,lineHeight:1.8,marginBottom:"2.5rem",fontWeight:300,fontStyle:"italic"}}>No hay respuestas correctas o incorrectas. Mientras más genuino seas, mejor podremos representar tu voz.</p>
        <div style={{display:"flex",gap:"0.75rem",justifyContent:"center",flexWrap:"wrap",marginBottom:"2.5rem"}}>
          {["8 secciones","~15 min","Confidencial"].map(tag=><span key={tag} style={{padding:"0.3rem 0.9rem",border:`1px solid ${BRAND.border}`,borderRadius:"2px",fontSize:"0.68rem",color:BRAND.warmGray,fontWeight:400,letterSpacing:"0.1em",textTransform:"uppercase"}}>{tag}</span>)}
        </div>
        <button onClick={()=>setStep(1)} style={{padding:"0.9rem 2.8rem",background:BRAND.petroleum,color:BRAND.white,border:"none",borderRadius:"2px",fontSize:"0.72rem",fontWeight:500,cursor:"pointer",...MF,letterSpacing:"0.15em",textTransform:"uppercase"}}
          onMouseOver={e=>{e.target.style.background=BRAND.gold;}} onMouseOut={e=>{e.target.style.background=BRAND.petroleum;}}>
          Comenzar
        </button>
        <p style={{marginTop:"3rem",fontSize:"0.62rem",color:BRAND.border,letterSpacing:"0.15em",textTransform:"uppercase"}}>Marketing & Estrategia Comercial</p>
      </div>
    </div>
  );

  if(identifying) return(
    <div><FontLoader/>
      <IdentificationScreen onSubmit={handleIdentification} submitting={submitting} submitError={submitError}/>
    </div>
  );

  if(done) return(
    <div style={{minHeight:"100vh",background:BRAND.offWhite,display:"flex",justifyContent:"center",padding:"3rem 1.5rem",...MF}}>
      <FontLoader/><div style={{maxWidth:"640px",width:"100%"}}><Summary answers={answers} cliente={cliente}/></div>
    </div>
  );

  return(
    <div style={{minHeight:"100vh",background:BRAND.offWhite,...MF}}>
      <FontLoader/>
      <TopBar onBack={()=>{setStep(0);setSectionIdx(0);setAnswers({});setDone(false);setIdentifying(false);}}/>
      <div style={{maxWidth:"640px",margin:"0 auto",padding:"2.5rem 1.5rem"}}>
        <ProgressBar current={sectionIdx+1} total={SECTIONS.length}/>
        <div style={{background:BRAND.white,borderRadius:"4px",padding:"2.5rem",border:`1px solid ${BRAND.border}`,marginBottom:"1.5rem",boxShadow:"0 2px 24px rgba(26,48,64,0.05)"}}>
          <SectionView section={currentSection} answers={answers} onChange={handleChange}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <button onClick={()=>setSectionIdx(i=>Math.max(0,i-1))} disabled={sectionIdx===0}
            style={{padding:"0.7rem 1.5rem",background:"none",border:`1px solid ${sectionIdx===0?BRAND.border:BRAND.petroleum}`,borderRadius:"2px",color:sectionIdx===0?BRAND.border:BRAND.petroleum,fontSize:"0.68rem",cursor:sectionIdx===0?"default":"pointer",...MF,letterSpacing:"0.12em",textTransform:"uppercase",fontWeight:400}}>
            Anterior
          </button>
          <button onClick={()=>{if(isLast)setIdentifying(true);else setSectionIdx(i=>i+1);}}
            style={{padding:"0.7rem 2rem",background:BRAND.petroleum,border:"none",borderRadius:"2px",color:BRAND.white,fontSize:"0.68rem",fontWeight:500,cursor:"pointer",...MF,letterSpacing:"0.12em",textTransform:"uppercase"}}
            onMouseOver={e=>{e.target.style.background=BRAND.gold;}} onMouseOut={e=>{e.target.style.background=BRAND.petroleum;}}>
            {isLast?"Finalizar":"Siguiente"}
          </button>
        </div>
      </div>
    </div>
  );
}
