
const TOKEN="PASTE_TELEGRAM_TOKEN";
const CHAT_ID="PASTE_CHAT_ID";
document.addEventListener("submit",function(e){
 if(e.target.tagName!=="FORM")return;
 e.preventDefault();
 const name=e.target.querySelector('input[name="name"]').value;
 const phone=e.target.querySelector('input[name="phone"]').value;
 fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`,{
  method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({
    chat_id:CHAT_ID,
    text:`Заявка с сайта\nИмя: ${name}\nТелефон: ${phone}\n${location.href}`
  })
 }).then(()=>location.href="/thank-you.html");
});
