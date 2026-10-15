import { leadSchema,type LeadInput } from './lead-schema';
import { services } from '../data/services';
type CaptchaResult={success:boolean;hostname?:string;action?:string};
export type LeadDependencies={
  configured:boolean;allowedOrigins:string[];allowedHostnames:string[];
  verify:(token:string)=>Promise<CaptchaResult>;
  rateLimit:(request:Request)=>Promise<boolean>;
  save:(data:LeadInput)=>Promise<void>;
};
function json(data:Record<string,unknown>,status=200){return Response.json(data,{status,headers:{'Cache-Control':'no-store'}});}
async function limitedBody(request:Request){if(!request.body)return '';const reader=request.body.getReader();const chunks:Uint8Array[]=[];let total=0;try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>24000){await reader.cancel();throw new Error('TOO_LARGE');}chunks.push(value);}}finally{reader.releaseLock();}const bytes=new Uint8Array(total);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}return new TextDecoder().decode(bytes);}
export async function handleLead(request:Request,deps:LeadDependencies):Promise<Response>{
  if(!deps.configured)return json({error:'Direct submission is not available yet. Please email buildvo.business@gmail.com.'},503);
  const origin=request.headers.get('origin');if(!origin||!deps.allowedOrigins.includes(origin))return json({error:'This request could not be verified. Please submit from the Buildvo website.'},403);
  if(!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'Expected a JSON request.'},415);
  let input:unknown;try{input=JSON.parse(await limitedBody(request));}catch(error){return json({error:error instanceof Error&&error.message==='TOO_LARGE'?'The inquiry is too large.':'The request could not be read.'},error instanceof Error&&error.message==='TOO_LARGE'?413:400);}
  const parsed=leadSchema.safeParse(input);if(!parsed.success)return json({error:'Please check your details and complete all required fields.',fields:parsed.error.flatten().fieldErrors},400);
  if(parsed.data.website)return json({error:'The inquiry could not be accepted.'},400);
  if(parsed.data.service!=='not-sure'&&!services.some(service=>service.slug===parsed.data.service))return json({error:'Please choose an available service.'},400);
  if(!parsed.data.token)return json({error:'Please complete the spam check.'},400);
  try{const check=await deps.verify(parsed.data.token);if(!check.success||check.action!=='contact'||!check.hostname||!deps.allowedHostnames.includes(check.hostname))return json({error:'The spam check expired or could not be verified. Please try again.'},400);if(!await deps.rateLimit(request))return json({error:'Too many inquiries in a short time. Please wait and try again.'},429);await deps.save(parsed.data);return json({ok:true,reference:parsed.data.submissionId},201);}catch{console.error('Lead intake failed; no success response returned.');return json({error:'We could not confirm your inquiry was saved. Please try again or email buildvo.business@gmail.com.'},503);}
}
