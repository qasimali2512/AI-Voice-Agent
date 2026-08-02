import { Mic } from "lucide-react";

import useVoice from "../../hooks/useVoice";

function VoiceControl(){

const{

status,

transcript,

startCall,

endCall

}=useVoice();

return(

<div className="voice-card">

<h2>AI Voice Assistant</h2>

<p>{status}</p>

<div className="mic-circle">

<Mic size={60}/>

</div>

<div className="voice-buttons">

<button
className="start-btn"
onClick={startCall}
>

Start Call

</button>

<button
className="end-btn"
onClick={endCall}
>

End Call

</button>

</div>

<p
style={{

marginTop:30

}}
>

{transcript}

</p>

</div>

)

}

export default VoiceControl;