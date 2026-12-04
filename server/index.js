const express = require('express');
const cors = require('cors');

const app = express();
const normalizeOrigin = (value) => {
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
};
const configuredOrigins = (process.env.CLIENT_ORIGIN || '').split(',').map((origin) => origin.trim()).filter(Boolean);
const allowedOrigins = configuredOrigins
  .map(normalizeOrigin)
  .filter(Boolean);
app.use(cors({ origin(origin, callback) {
  const requestOrigin = origin && normalizeOrigin(origin);
  if (!origin || configuredOrigins.length === 0 || allowedOrigins.includes(requestOrigin)) return callback(null, true);
  const error = new Error('Origin is not allowed by CORS.');
  error.status = 403;
  return callback(error);
} }));
app.use(express.json());

const profile = {name:'Prekshithaa',title:'AI & Machine Learning Enthusiast',tagline:'Curious by Nature. Learning by Building.',location:'Bengaluru, Karnataka, India',email:'prekshithaa1306@gmail.com',linkedin:'https://www.linkedin.com/in/prekshithaa-43557041a/',github:'https://github.com/Prekshithaa',about:["I'm Prekshithaa, a Computer Science and Engineering undergraduate at the University Visvesvaraya College of Engineering (UVCE), Bengaluru.","I'm passionate about the intersection of Computer Science, Mathematics, Data and Research, with a curiosity for turning theoretical concepts into practical solutions.","Currently, I'm strengthening my foundations in C, Python, Java and SQL while exploring Software Development, Data Science and Artificial Intelligence & Machine Learning."],interests:['Software Engineering and Development','Data Science and AI/ML','Mathematics and Computer Science','Research and Emerging Technologies'],vision:'To become a strong Software Engineer, contribute to meaningful research and pursue a Ph.D. in Computer Science.',education:[{title:'B.Tech – Computer Science and Engineering',place:'University Visvesvaraya College of Engineering (UVCE), Bengaluru',detail:'2026–2030'},{title:'Class 12 – Karnataka PUC',place:'MGM PU College',detail:'98.2%'},{title:'Class 10 – ICSE',place:'Trinity Central School',detail:'96%'},{title:'KCET 2026',place:'',detail:'Rank: 7745'}],certifications:['Honeywell AI Training and Certification']};
const achievements=['Class Representative – CSE A, UVCE','Member – MARVEL UVCE','International Hackathon 5.0 – ShadowPulse, Round 2','SBI Youth Ideathon 2026 – CocoShield 360, Round 3','PromptWars × UVCE – BankSim','Class 12 Karnataka PUC – 98.2%','Class 10 ICSE – 96%','KCET 2026 – Rank 7745'];
const projects=[['FoodLoop','Food Waste Management','A food waste management and surplus food redistribution platform connecting food providers with verified recipient organisations. Supports student meal feedback and food-waste tracking.',['Student meal feedback','Surplus food listings','Recipient requests','Food-waste tracking','Meal analytics and planning']],['ShadowPulse',"Women's Safety | International Hackathon 5.0",'A privacy-focused journey companion designed to help users plan safer journeys and stay connected with trusted contacts.',['Safer-route intelligence','Pre-boarding vehicle verification','Scheduled check-ins and ETA monitoring','Overdue journey alerts','Trusted-contact notifications','Privacy-first location sharing','Community safety reports'],'Selected for Round 1 and progressed to Round 2 of International Hackathon 5.0.'],['BankSim','AI-assisted Banking Security | PromptWars × UVCE','An AI-assisted banking input firewall prototype that classifies inputs into APPROVED, BLOCKED or REQUIRES_CLARIFICATION.',['Banking input validation','Risk-based classification','Input firewall','Test cases for different risk scenarios'],null,'https://github.com/Prekshithaa/banksim-blue-team-ai-firewall'],['CocoShield 360','Safety Innovation | SBI Youth Ideathon 2026','A coconut harvesting safety concept using an upright funnel/ring structure with cushioning and collection mechanism.',['360-degree collection concept','Coconut-fibre cushioning','Collection basket','Manual pulley mechanism','Future scope for sensor-based alerts'],'Progressed to Round 3 of SBI Youth Ideathon 2026.']].map((x,i)=>({id:String(i+1),name:x[0],category:x[1],description:x[2],features:x[3],achievement:x[4]||'',link:x[5]||''}));
const skills=['C','Python','Java','SQL','NumPy','Pandas','Matplotlib','Scikit-learn','Streamlit','React','Node.js','Express','Git and GitHub','Visual Studio Code','MySQL','SQLite','HTML','CSS','JavaScript','Power BI','Tableau'].map((name,i)=>({id:String(i+1),name,category:i<4?'Programming languages':i<12?'Libraries and frameworks':'Tools and technologies',level:'Learning'}));
const collections={projects,skills};
const nextId={projects:5,skills:22};
const clean=(v)=>typeof v==='string'?v.trim():'';
function validate(type,body){if(!body||typeof body!=='object'||Array.isArray(body))return 'A JSON object is required.';if(!clean(body.name)||!clean(body.category))return 'Name and category are required.';if(type==='projects'&&!clean(body.description))return 'Description is required.';if(type==='projects'&&body.features!==undefined&&!Array.isArray(body.features))return 'Features must be an array.';return null;}
app.get('/api/profile',(req,res)=>res.json(profile));
app.get('/api/achievements',(req,res)=>res.json(achievements));
for(const type of Object.keys(collections)){
 const path='/api/'+type, data=collections[type];
 app.get(path,(req,res)=>res.json(data));
 app.post(path,(req,res)=>{const error=validate(type,req.body);if(error)return res.status(400).json({error});const item={...req.body,id:String(nextId[type]++),name:clean(req.body.name),category:clean(req.body.category)};data.push(item);return res.status(201).json(item);});
 app.put(path+'/:id',(req,res)=>{const error=validate(type,req.body);if(error)return res.status(400).json({error});const i=data.findIndex(item=>item.id===req.params.id);if(i<0)return res.status(404).json({error:'Item not found.'});data[i]={...req.body,id:req.params.id,name:clean(req.body.name),category:clean(req.body.category)};return res.json(data[i]);});
 app.delete(path+'/:id',(req,res)=>{const i=data.findIndex(item=>item.id===req.params.id);if(i<0)return res.status(404).json({error:'Item not found.'});data.splice(i,1);return res.status(204).end();});
}
app.use((err,req,res,next)=>{if(err instanceof SyntaxError&&err.status===400)return res.status(400).json({error:'Invalid JSON body.'});if(err.status===403)return res.status(403).json({error:err.message});console.error(err);return res.status(500).json({error:'Internal server error.'});});
app.use((req,res)=>res.status(404).json({error:'Route not found.'}));
if(require.main===module)app.listen(process.env.PORT||4000,()=>console.log('API listening on '+(process.env.PORT||4000)));
module.exports=app;
