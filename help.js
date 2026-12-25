const input=document.querySelector('input'), topics=[...document.querySelectorAll('details')]
const clean=s=>s.normalize('NFKC').toLocaleLowerCase().trim()
input.addEventListener('input',()=>{
 const query=clean(input.value)
 for(const topic of topics){
  topic.hidden=!clean(topic.textContent).includes(query)
  topic.open=Boolean(query)&&!topic.hidden
 }
 document.querySelector('[role=status]').hidden=topics.some(t=>!t.hidden)
})
function focusTopic(){
 const topic=topics.find(t=>'#'+t.id===location.hash)
 if(topic){topic.open=true;topic.scrollIntoView()}
}
window.addEventListener('hashchange',focusTopic)
focusTopic()
