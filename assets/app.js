const TOOLS = {"json-formatter": {"slug": "json-formatter", "title": "JSON Formatter and Validator", "desc": "Format, minify, validate, and inspect JSON payloads.", "category": "JSON and Data", "kind": "jsonFormatter", "fields": [{"id": "input", "label": "JSON input", "type": "textarea", "value": "{\"name\":\"BayMaxHome\",\"tools\":3}"}], "manual": false}, "json-to-csv": {"slug": "json-to-csv", "title": "JSON to CSV Converter", "desc": "Convert arrays of JSON objects into CSV for spreadsheets and reports.", "category": "JSON and Data", "kind": "jsonToCsv", "fields": [{"id": "input", "label": "JSON array", "type": "textarea", "value": "[{\"name\":\"Alice\",\"sales\":120},{\"name\":\"Bob\",\"sales\":95}]"}], "manual": false}, "regex-tester": {"slug": "regex-tester", "title": "Regex Tester", "desc": "Test regular expressions against sample text and inspect matches.", "category": "Debugging", "kind": "regexTester", "fields": [{"id": "pattern", "label": "Pattern", "type": "text", "value": "\\b\\w+@\\w+\\.\\w+\\b"}, {"id": "flags", "label": "Flags", "type": "text", "value": "g"}, {"id": "text", "label": "Sample text", "type": "textarea", "value": "Contact us at hello@example.com"}], "manual": false}, "timestamp-converter": {"slug": "timestamp-converter", "title": "Timestamp Converter", "desc": "Convert Unix timestamps and ISO dates across common formats.", "category": "Web Utilities", "kind": "timestampConverter", "fields": [{"id": "mode", "label": "Input type", "type": "select", "options": [["unix", "Unix seconds"], ["date", "Date string"]]}, {"id": "value", "label": "Value", "type": "text", "value": "1715600000"}], "manual": false}, "base64-encoder": {"slug": "base64-encoder", "title": "Base64 Encoder and Decoder", "desc": "Encode and decode Base64 text in the browser.", "category": "Encoding", "kind": "base64", "fields": [{"id": "text", "label": "Text or Base64", "type": "textarea", "value": "Hello world"}], "manual": false}, "url-encoder": {"slug": "url-encoder", "title": "URL Encoder and Decoder", "desc": "Encode and decode URL components and query strings.", "category": "Encoding", "kind": "urlCodec", "fields": [{"id": "text", "label": "Text or URL component", "type": "textarea", "value": "hello world & tools"}], "manual": false}, "jwt-decoder": {"slug": "jwt-decoder", "title": "JWT Decoder", "desc": "Decode JWT header and payload locally without verifying signatures.", "category": "Debugging", "kind": "jwtDecoder", "fields": [{"id": "token", "label": "JWT token", "type": "textarea", "value": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMifQ.signature"}], "manual": false}, "uuid-generator": {"slug": "uuid-generator", "title": "UUID Generator", "desc": "Generate UUID v4 values for testing, fixtures, and identifiers.", "category": "Web Utilities", "kind": "uuidGenerator", "fields": [{"id": "count", "label": "How many UUIDs", "type": "number", "value": 5}], "manual": false}, "hash-generator": {"slug": "hash-generator", "title": "Hash Generator", "desc": "Generate SHA-256 hashes from text using the browser Web Crypto API.", "category": "Encoding", "kind": "hashGenerator", "fields": [{"id": "text", "label": "Text", "type": "textarea", "value": "Hello world"}], "manual": false}, "query-string-parser": {"slug": "query-string-parser", "title": "Query String Parser", "desc": "Parse query strings into readable key-value pairs.", "category": "Web Utilities", "kind": "queryParser", "fields": [{"id": "query", "label": "Query string", "type": "textarea", "value": "?utm_source=google&utm_medium=cpc&page=tools"}], "manual": false}, "html-entity-encoder": {"slug": "html-entity-encoder", "title": "HTML Entity Encoder", "desc": "Escape and unescape common HTML entities.", "category": "Encoding", "kind": "htmlEntities", "fields": [{"id": "text", "label": "HTML text", "type": "textarea", "value": "<div class=\"card\">Hello & welcome</div>"}], "manual": false}, "api-payload-formatter": {"slug": "api-payload-formatter", "title": "API Payload Formatter", "desc": "Clean, format, and inspect API request or response payloads.", "category": "JSON and Data", "kind": "apiFormatter", "fields": [{"id": "payload", "label": "API payload", "type": "textarea", "value": "{\"status\":\"ok\",\"items\":[1,2,3]}"}], "manual": false}, "json-minifier": {"slug": "json-minifier", "title": "JSON Minifier", "desc": "Minify formatted JSON into compact payload text.", "category": "JSON and Data", "kind": "jsonFormatter", "fields": [{"id": "input", "label": "JSON input", "type": "textarea", "value": "{\"name\":\"BayMaxHome\",\"tools\":3}"}], "manual": false}, "json-validator": {"slug": "json-validator", "title": "JSON Validator", "desc": "Validate JSON and show parse errors before using API data.", "category": "JSON and Data", "kind": "jsonFormatter", "fields": [{"id": "input", "label": "JSON input", "type": "textarea", "value": "{\"name\":\"BayMaxHome\",\"tools\":3}"}], "manual": false}, "api-response-prettifier": {"slug": "api-response-prettifier", "title": "API Response Prettifier", "desc": "Format API JSON responses for debugging and documentation.", "category": "JSON and Data", "kind": "apiFormatter", "fields": [{"id": "payload", "label": "API payload", "type": "textarea", "value": "{\"status\":\"ok\",\"items\":[1,2,3]}"}], "manual": false}, "query-parameter-decoder": {"slug": "query-parameter-decoder", "title": "Query Parameter Decoder", "desc": "Decode and inspect URL query parameters from copied links.", "category": "Web Utilities", "kind": "queryParser", "fields": [{"id": "query", "label": "Query string", "type": "textarea", "value": "?utm_source=google&utm_medium=cpc&page=tools"}], "manual": false}, "url-component-encoder": {"slug": "url-component-encoder", "title": "URL Component Encoder", "desc": "Encode URL components for links, redirects, and API requests.", "category": "Encoding", "kind": "urlCodec", "fields": [{"id": "text", "label": "Text or URL component", "type": "textarea", "value": "hello world & tools"}], "manual": false}, "jwt-payload-viewer": {"slug": "jwt-payload-viewer", "title": "JWT Payload Viewer", "desc": "Inspect JWT header and payload fields locally in the browser.", "category": "Debugging", "kind": "jwtDecoder", "fields": [{"id": "token", "label": "JWT token", "type": "textarea", "value": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMifQ.signature"}], "manual": false}, "sha256-text-hash": {"slug": "sha256-text-hash", "title": "SHA-256 Text Hash", "desc": "Generate SHA-256 hashes for text snippets and examples.", "category": "Encoding", "kind": "hashGenerator", "fields": [{"id": "text", "label": "Text", "type": "textarea", "value": "Hello world"}], "manual": false}, "uuid-batch-generator": {"slug": "uuid-batch-generator", "title": "UUID Batch Generator", "desc": "Generate batches of UUID v4 values for fixtures and tests.", "category": "Web Utilities", "kind": "uuidGenerator", "fields": [{"id": "count", "label": "How many UUIDs", "type": "number", "value": 5}], "manual": false}, "epoch-time-converter": {"slug": "epoch-time-converter", "title": "Epoch Time Converter", "desc": "Convert epoch timestamps for logs, databases, and APIs.", "category": "Web Utilities", "kind": "timestampConverter", "fields": [{"id": "mode", "label": "Input type", "type": "select", "options": [["unix", "Unix seconds"], ["date", "Date string"]]}, {"id": "value", "label": "Value", "type": "text", "value": "1715600000"}], "manual": false}, "html-escape-tool": {"slug": "html-escape-tool", "title": "HTML Escape Tool", "desc": "Escape HTML snippets for safe display in examples.", "category": "Encoding", "kind": "htmlEntities", "fields": [{"id": "text", "label": "HTML text", "type": "textarea", "value": "<div class=\"card\">Hello & welcome</div>"}], "manual": false}, "base64-decoder": {"slug": "base64-decoder", "title": "Base64 Decoder", "desc": "Decode Base64 strings for safe inspection and debugging.", "category": "Encoding", "kind": "base64", "fields": [{"id": "text", "label": "Text or Base64", "type": "textarea", "value": "Hello world"}], "manual": false}, "regex-match-counter": {"slug": "regex-match-counter", "title": "Regex Match Counter", "desc": "Count regex matches and inspect matched text.", "category": "Debugging", "kind": "regexTester", "fields": [{"id": "pattern", "label": "Pattern", "type": "text", "value": "\\b\\w+@\\w+\\.\\w+\\b"}, {"id": "flags", "label": "Flags", "type": "text", "value": "g"}, {"id": "text", "label": "Sample text", "type": "textarea", "value": "Contact us at hello@example.com"}], "manual": false}};

const byId = (id) => document.getElementById(id);
const money = (v) => Number.isFinite(v) ? new Intl.NumberFormat("en-US", {style:"currency", currency:"USD", maximumFractionDigits:2}).format(v) : "$0.00";
const num = (v) => Number.isFinite(v) ? new Intl.NumberFormat("en-US", {maximumFractionDigits:2}).format(v) : "0";
const pct = (v) => Number.isFinite(v) ? `${v.toFixed(2)}%` : "0.00%";
const escapeHtml = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const readFields = (fields) => {
  const out = {};
  fields.forEach(f => {
    const el = byId(f.id);
    if (!el) return;
    if (f.type === "file") out[f.id] = el.files?.[0] || null;
    else if (f.type === "textarea" || f.type === "text" || f.type === "select") out[f.id] = el.value;
    else out[f.id] = Number(el.value || 0);
  });
  return out;
};
const fieldHtml = (f) => {
  if (f.type === "textarea") return `<div class="field wide"><label for="${f.id}">${f.label}</label><textarea id="${f.id}" placeholder="${f.placeholder || ""}">${f.value || ""}</textarea></div>`;
  if (f.type === "select") return `<div class="field"><label for="${f.id}">${f.label}</label><select id="${f.id}">${f.options.map(o => `<option value="${o[0]}">${o[1]}</option>`).join("")}</select></div>`;
  if (f.type === "file") return `<div class="field wide"><label for="${f.id}">${f.label}</label><input id="${f.id}" type="file" accept="${f.accept || ""}"></div>`;
  return `<div class="field"><label for="${f.id}">${f.label}</label><input id="${f.id}" type="${f.type || "number"}" step="any" value="${f.value ?? ""}" placeholder="${f.placeholder || ""}"></div>`;
};
let generatedExtra = "";
const show = (rows, extra="") => {
  byId("results").innerHTML = rows.map(([k,v]) => `<div class="result-card"><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`).join("") + (extra || generatedExtra);
  generatedExtra = "";
};
const copyText = () => navigator.clipboard?.writeText(byId("results").innerText);

async function loadImage(file) {
  if (!file) throw new Error("Choose an image file, then select Run tool.");
  const img = new Image();
  img.src = URL.createObjectURL(file);
  await img.decode();
  return img;
}
function canvasFromImage(img, w=img.width, h=img.height, rotate=0, gray=false, bg="#ffffff") {
  const c = document.createElement("canvas");
  const swap = rotate === 90 || rotate === 270;
  c.width = swap ? h : w;
  c.height = swap ? w : h;
  const ctx = c.getContext("2d");
  ctx.fillStyle = bg;
  ctx.fillRect(0,0,c.width,c.height);
  if (rotate) {
    ctx.translate(c.width/2, c.height/2);
    ctx.rotate(rotate * Math.PI / 180);
    ctx.drawImage(img, -w/2, -h/2, w, h);
  } else ctx.drawImage(img, 0, 0, w, h);
  if (gray) {
    const data = ctx.getImageData(0,0,c.width,c.height);
    for (let i=0;i<data.data.length;i+=4) {
      const g = Math.round(data.data[i]*0.299 + data.data[i+1]*0.587 + data.data[i+2]*0.114);
      data.data[i]=data.data[i+1]=data.data[i+2]=g;
    }
    ctx.putImageData(data,0,0);
  }
  return c;
}
function downloadCanvas(c, type="image/png", name="image.png", quality=.85) {
  const url = c.toDataURL(type, quality);
  generatedExtra = `<div class="result-card"><span>Preview</span><strong><a class="button" href="${url}" download="${name}">Download ${name}</a></strong><img class="preview-image" src="${url}" alt="Generated output preview"></div>`;
}

const calculator = {
  jsonFormatter: v => { try { const o=JSON.parse(v.input); return [["Valid JSON","Yes"],["Characters",num(v.input.length)],["Formatted", JSON.stringify(o,null,2)],["Minified", JSON.stringify(o)]]; } catch(e){ return [["Valid JSON","No"],["Error",e.message]]; } },
  jsonToCsv: v => { try { const arr=JSON.parse(v.input); const rows=Array.isArray(arr)?arr:[arr]; const keys=[...new Set(rows.flatMap(o=>Object.keys(o||{})))]; const csv=[keys.join(","),...rows.map(o=>keys.map(k=>`"${String(o?.[k]??"").replaceAll('"','""')}"`).join(","))].join("\n"); return [["Rows",num(rows.length)],["Columns",num(keys.length)],["CSV",csv]]; } catch(e){ return [["Error",e.message]]; } },
  regexTester: v => { try { const re=new RegExp(v.pattern,v.flags); const m=[...v.text.matchAll(re)]; return [["Matches",num(m.length)],["Matched text",m.map(x=>x[0]).join("\n") || "No matches"]]; } catch(e){ return [["Error",e.message]]; } },
  timestampConverter: v => { const d = v.mode==="unix" ? new Date(Number(v.value)*1000) : new Date(v.value); return [["Local time",d.toString()],["ISO",d.toISOString?.() || "Invalid date"],["Unix seconds",Number.isFinite(d.getTime())?Math.floor(d.getTime()/1000).toString():"Invalid date"]]; },
  base64: v => { try { return [["Encoded",btoa(unescape(encodeURIComponent(v.text)))],["Decoded",decodeURIComponent(escape(atob(v.text)))] ]; } catch { return [["Encoded",btoa(unescape(encodeURIComponent(v.text)))],["Decoded","Input is not valid Base64"]]; } },
  urlCodec: v => [["Encoded",encodeURIComponent(v.text)],["Decoded",decodeURIComponent(v.text)]],
  jwtDecoder: v => { const p=v.token.split("."); const dec=s=>JSON.stringify(JSON.parse(atob(s.replace(/-/g,"+").replace(/_/g,"/"))),null,2); try { return [["Header",dec(p[0])],["Payload",dec(p[1])],["Signature present",p[2]?"Yes":"No"]]; } catch(e){ return [["Error","Invalid JWT format"]]; } },
  uuidGenerator: v => [["UUIDs",Array.from({length:Math.max(1,Math.min(50,v.count||5))},()=>crypto.randomUUID()).join("\n")]],
  hashGenerator: async v => { const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(v.text)); return [["SHA-256",[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")]]; },
  queryParser: v => { const q=v.query.replace(/^\?/,""); const params=[...new URLSearchParams(q).entries()]; return [["Parameters",num(params.length)],["Parsed",params.map(([k,val])=>`${k}: ${val}`).join("\n") || "No parameters"]]; },
  htmlEntities: v => [["Escaped",escapeHtml(v.text)],["Unescaped",v.text.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'")]],
  apiFormatter: v => calculator.jsonFormatter({input:v.payload}),

  aspectRatio: v => { const ratio=v.width/v.height; return [["Aspect ratio",`${num(v.width)}:${num(v.height)} (${ratio.toFixed(4)})`],["New height from width",num(v.newWidth/ratio)],["New width from height",num(v.newHeight*ratio)]]; },
  favicon: v => { const c=document.createElement("canvas"); c.width=c.height=512; const ctx=c.getContext("2d"); ctx.fillStyle=v.bg||"#1f7a4d"; ctx.fillRect(0,0,512,512); ctx.fillStyle=v.color||"#ffffff"; ctx.font="bold 190px Georgia"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText((v.text||"BH").slice(0,3).toUpperCase(),256,270); downloadCanvas(c,"image/png","favicon.png"); return [["Generated","Download link ready"],["Size","512 x 512"]]; },
  socialSize: async v => { const img=await loadImage(v.image); const r=img.width/img.height; return [["Dimensions",`${img.width} x ${img.height}`],["Aspect ratio",r.toFixed(3)],["Open Graph 1200x630 fit",Math.abs(r-1200/630)<.08?"Good fit":"May crop"],["Square social fit",Math.abs(r-1)<.08?"Good fit":"May crop"]]; },
  imageMeta: async v => { const img=await loadImage(v.image); return [["File name",v.image.name],["File size",`${(v.image.size/1024).toFixed(1)} KB`],["Type",v.image.type],["Dimensions",`${img.width} x ${img.height}`],["Aspect ratio",(img.width/img.height).toFixed(4)]]; },
  imageResize: async v => { const img=await loadImage(v.image); const c=canvasFromImage(img, v.width||img.width, v.height||img.height); downloadCanvas(c,"image/png","resized-image.png"); return [["Output","Download link ready"],["Dimensions",`${c.width} x ${c.height}`]]; },
  imageCompress: async v => { const img=await loadImage(v.image); const c=canvasFromImage(img); downloadCanvas(c,"image/jpeg","compressed-image.jpg",(v.quality||80)/100); return [["Output","Download link ready"],["Quality",`${v.quality}%`]]; },
  imageWebp: async v => { const img=await loadImage(v.image); const c=canvasFromImage(img); downloadCanvas(c,"image/webp","converted-image.webp",(v.quality||85)/100); return [["Output","Download link ready"],["Quality",`${v.quality}%`]]; },
  imageJpg: async v => { const img=await loadImage(v.image); const c=canvasFromImage(img,img.width,img.height,0,false,v.bg||"#ffffff"); downloadCanvas(c,"image/jpeg","converted-image.jpg",.9); return [["Output","Download link ready"],["Background",v.bg||"#ffffff"]]; },
  imagePng: async v => { const img=await loadImage(v.image); const c=canvasFromImage(img); downloadCanvas(c,"image/png","converted-image.png"); return [["Output","Download link ready"],["Dimensions",`${c.width} x ${c.height}`]]; },
  imageRotate: async v => { const img=await loadImage(v.image); const c=canvasFromImage(img,img.width,img.height,Number(v.degrees)); downloadCanvas(c,"image/png","rotated-image.png"); return [["Output","Download link ready"],["Rotation",`${v.degrees} degrees`]]; },
  imageGray: async v => { const img=await loadImage(v.image); const c=canvasFromImage(img,img.width,img.height,0,true); downloadCanvas(c,"image/png","grayscale-image.png"); return [["Output","Download link ready"],["Dimensions",`${c.width} x ${c.height}`]]; },
  imageColor: async v => { const img=await loadImage(v.image); const c=canvasFromImage(img); const d=c.getContext("2d").getImageData(Math.floor(c.width/2),Math.floor(c.height/2),1,1).data; const hex="#"+[d[0],d[1],d[2]].map(x=>x.toString(16).padStart(2,"0")).join(""); return [["Center HEX",hex],["Center RGB",`rgb(${d[0]}, ${d[1]}, ${d[2]})`]]; },

  wordCounter: v => { const words=(v.text.trim().match(/\b[\w'-]+\b/g)||[]).length; return [["Words",num(words)],["Characters",num(v.text.length)],["Sentences",num((v.text.match(/[.!?]+/g)||[]).length)],["Paragraphs",num(v.text.split(/\n\s*\n/).filter(Boolean).length)],["Reading time",`${Math.max(1,Math.ceil(words/200))} min`]]; },
  caseConverter: v => { const title=v.text.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()); const slug=v.text.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); return [["Title Case",title],["Sentence case",v.text.charAt(0).toUpperCase()+v.text.slice(1).toLowerCase()],["Uppercase",v.text.toUpperCase()],["Lowercase",v.text.toLowerCase()],["Slug",slug]]; },
  slugGenerator: v => [["Slug",v.title.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")],["Length",num(v.title.length)]],
  metaHelper: v => [["Characters",num(v.text.length)],["Status",v.text.length<120?"Too short":v.text.length>160?"Too long":"Good"],["Preview",v.text]],
  titleChecker: v => [["Characters",num(v.title.length)],["Estimated pixels",num(v.title.length*8.5)],["Status",v.title.length>60?"May truncate":"Good"]],
  subtitleCleaner: v => [["Cleaned transcript",v.text.replace(/^\d+\s*$/gm,"").replace(/\d{2}:\d{2}:\d{2}[,\.]\d{3}\s*-->\s*\d{2}:\d{2}:\d{2}[,\.]\d{3}/g,"").replace(/[ \t]+/g," ").replace(/\n{3,}/g,"\n\n").trim()]],
  markdownCleaner: v => [["Cleaned markdown",v.text.replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,"\n\n").trim()]],
  readingTime: v => { const words=(v.text.trim().match(/\b[\w'-]+\b/g)||[]).length; return [["Words",num(words)],["Reading time",`${Math.max(1,Math.ceil(words/(v.wpm||200)))} min`],["Speaking time",`${Math.max(1,Math.ceil(words/140))} min`]]; },
  headlineIdeas: v => [["Ideas",[`How to ${v.topic} Without Wasting Time`,`A Practical Guide to ${v.topic}`,`${v.topic}: Common Mistakes and Better Options`,`What I Check Before ${v.topic}`,`${v.topic} Checklist for Beginners`].join("\n")]],
  hashtags: v => [["Hashtags",v.keywords.split(/[,\n]+/).map(x=>"#"+x.trim().toLowerCase().replace(/[^a-z0-9]+/g,"")).filter(x=>x.length>1).join(" ")]],
  dedupe: v => { const seen=new Set(); const lines=v.text.split(/\r?\n/).filter(l=>{const k=l.trim(); if(!k||seen.has(k)) return false; seen.add(k); return true;}); return [["Unique lines",lines.join("\n")],["Line count",num(lines.length)]]; },
  utmBuilder: v => { const u=new URL(v.url); [["utm_source",v.source],["utm_medium",v.medium],["utm_campaign",v.campaign],["utm_content",v.content]].forEach(([k,val])=>val&&u.searchParams.set(k,val)); return [["Campaign URL",u.toString()]]; },

  compoundInterest: v => { let bal=v.principal; const r=v.rate/100/v.compounds; for(let y=0;y<v.years;y++) for(let c=0;c<v.compounds;c++) bal=bal*(1+r)+v.monthly*12/v.compounds; return [["Future value",money(bal)],["Total contributions",money(v.principal+v.monthly*12*v.years)],["Estimated interest",money(bal-v.principal-v.monthly*12*v.years)]]; },
  loanPayoff: v => loanCalc(v.balance,v.rate,v.payment,v.extra),
  mortgage: v => { const r=v.rate/100/12,n=v.years*12,p=v.amount*r/(1-Math.pow(1+r,-n)); return [["Principal and interest",money(p)],["Estimated monthly total",money(p+v.tax/12+v.insurance/12)],["Total interest",money(p*n-v.amount)]]; },
  creditCard: v => loanCalc(v.balance,v.apr,v.payment,0),
  savingsGoal: v => { const months=v.months, need=(v.goal-v.current)/months; return [["Monthly savings needed",money(need)],["Weekly savings needed",money(need*12/52)],["Remaining target",money(v.goal-v.current)]]; },
  emergencyFund: v => [["Recommended fund",money(v.expenses*v.months)],["Current gap",money(Math.max(0,v.expenses*v.months-v.current))],["Coverage now",`${(v.current/v.expenses).toFixed(1)} months`]],
  retirement: v => calculator.compoundInterest({principal:v.current,monthly:v.monthly,rate:v.rate,years:v.years,compounds:12}),
  inflation: v => { const future=v.amount*Math.pow(1+v.rate/100,v.years); return [["Future cost",money(future)],["Buying power loss",money(future-v.amount)]]; },
  salaryHourly: v => [["Hourly rate",money(v.salary/(v.weeks*v.hours))],["Monthly pay",money(v.salary/12)],["Weekly pay",money(v.salary/v.weeks)]],
  hourlySalary: v => [["Annual salary",money(v.rate*v.hours*v.weeks)],["Monthly pay",money(v.rate*v.hours*v.weeks/12)],["Weekly pay",money(v.rate*v.hours)]],
  dti: v => [["DTI ratio",pct(v.debt/v.income*100)],["Status",v.debt/v.income>.43?"High":"Manageable"]],
  investmentReturn: v => { const gain=v.end-v.start+v.withdrawals-v.deposits; return [["Net gain",money(gain)],["ROI",pct(gain/(v.start+v.deposits)*100)],["Ending value",money(v.end)]]; },

  seoTitle: v => calculator.titleChecker({title:v.title}),
  seoMeta: v => calculator.metaHelper({text:v.description}),
  serpPreview: v => [["Preview",`${v.title}\n${v.url}\n${v.description}`],["Title length",num(v.title.length)],["Description length",num(v.description.length)]],
  robotsTester: v => { const blocked=v.rules.split(/\r?\n/).some(l=>l.toLowerCase().startsWith("disallow:") && v.path.startsWith(l.split(":").slice(1).join(":").trim())); return [["Result",blocked?"Potentially blocked":"Not blocked by simple rules"],["Path",v.path]]; },
  sitemapExtractor: v => { const urls=[...v.xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]); return [["URLs found",num(urls.length)],["URLs",urls.join("\n")]]; },
  canonicalChecker: v => [["Match",v.page.replace(/\/$/,"")===v.canonical.replace(/\/$/,"")?"Yes":"No"],["Page URL",v.page],["Canonical URL",v.canonical]],
  schemaGenerator: v => [["JSON-LD",JSON.stringify({"@context":"https://schema.org","@type":v.type,name:v.name,description:v.description,url:v.url},null,2)]],
  ogPreview: v => [["Preview",`${v.title}\n${v.url}\n${v.description}\nImage: ${v.image}`]],
  keywordDensity: v => { const words=(v.text.toLowerCase().match(/\b[\w'-]+\b/g)||[]); const kw=v.keyword.toLowerCase(); const count=words.filter(w=>w===kw).length; return [["Keyword count",num(count)],["Total words",num(words.length)],["Density",pct(count/words.length*100)]]; },
  slugChecker: v => { const words=v.slug.split("-").filter(Boolean); return [["Words",num(words.length)],["Characters",num(v.slug.length)],["Status",v.slug.length>75?"Long":"Good"]]; },
  hreflang: v => [["Tags",v.lines.split(/\r?\n/).map(line=>{const [lang,url]=line.split(",").map(x=>x?.trim()); return lang&&url?`<link rel="alternate" hreflang="${lang}" href="${url}">`:"";}).filter(Boolean).join("\n")]],
  faqSchema: v => { const pairs=v.text.split(/\n\s*\n/).map(b=>b.split(/\r?\n/)); return [["JSON-LD",JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:pairs.map(p=>({"@type":"Question",name:p[0]||"",acceptedAnswer:{"@type":"Answer",text:p.slice(1).join(" ")}}))},null,2)]]; }
};
function loanCalc(balance, rate, payment, extra=0){let b=balance, i=0, m=0, p=payment+extra; while(b>0.01&&m<1200){const interest=b*rate/100/12; i+=interest; b+=interest; b-=Math.min(p,b); m++; if(p<=interest) break;} return [["Payoff months",m>=1200?"More than 100 years":num(m)],["Total interest",money(i)],["Monthly payment",money(p)]];}
async function runTool() {
  const slug = document.body.dataset.tool;
  if (!slug || !TOOLS[slug]) return;
  const t = TOOLS[slug];
  byId("calculatorForm").innerHTML = t.fields.map(fieldHtml).join("");
  const run = async () => {
    try { const rows = await calculator[t.kind](readFields(t.fields)); show(rows); }
    catch (e) { show([["Action needed", e.message]]); }
  };
  byId("runTool")?.addEventListener("click", run);
  byId("calculatorForm").querySelectorAll("input,textarea,select").forEach(el => {
    if (!t.manual) {
      el.addEventListener("input", run);
      el.addEventListener("change", run);
    }
  });
  byId("copyResults")?.addEventListener("click", copyText);
  if (t.manual) show([["Ready", "Enter values, choose any required file, then select Run tool."]]);
  else run();
}
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-year]").forEach(n => n.textContent = new Date().getFullYear());
  runTool();
});
