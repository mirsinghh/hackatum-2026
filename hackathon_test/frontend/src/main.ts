const py = import.meta.env.VITE_PYTHON_URL || 'http://localhost:8000';
const node = import.meta.env.VITE_NODE_URL || 'http://localhost:3000';
async function check(name: string, base: string) {
 const target=document.getElementById(name);
 if(!target)return;
 target.textContent='Comprobando...';
 try {
  const response=await fetch(`${base}/api/test`,{signal:AbortSignal.timeout(5000)});
  if(!response.ok)throw new Error(`HTTP ${response.status}`);
  const result=await response.json();
  target.textContent=`Conexión correcta\n${JSON.stringify(result.rows,null,2)}`;
 } catch(error) {target.textContent=`Error: ${error instanceof Error?error.message:String(error)}`;}
}
document.getElementById('refresh')?.addEventListener('click',()=>{void check('python-result',py);void check('node-result',node)});
void check('python-result',py);void check('node-result',node);
document.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach((box,i)=>{const key=`hack-check-${i}`;box.checked=localStorage.getItem(key)==='true';box.addEventListener('change',()=>localStorage.setItem(key,String(box.checked)))});
const notes=document.querySelector<HTMLTextAreaElement>('#team-notes');
if(notes){notes.value=localStorage.getItem('hack-notes')||'';notes.addEventListener('input',()=>localStorage.setItem('hack-notes',notes.value));}
