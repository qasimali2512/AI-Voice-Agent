import { motion } from "framer-motion";

function Pulse({children}){

return(

<motion.div

animate={{

scale:[1,1.08,1]

}}

transition={{

repeat:Infinity,

duration:1.8

}}

>

{children}

</motion.div>

)

}

export default Pulse;