import React from 'react'

 function whatsap(){
    var options={
        whatsapp:"+905442030662",
        call_to_action:"Merhaba",
        position:"right"
    }; 
    var proto=document.location.protocol, host="getbutton.oi",url=proto+"//static."+host;
    var s=document.createElement("script");s.type="text/javascript"; s.async=true; s.src=url +"/widget-send-button/js/init.js";
    s.onload=function(){WhWidgetSendButton.init(host,proto,options);};
    var x=document.getElementsByTagName("script")[0]; x.parentNode.insertBefore(s,x);
}
whatsap();
function page() {
  return (
    <div>
      
    </div>
  )
}

export default page



