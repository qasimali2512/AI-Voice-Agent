import { motion } from "framer-motion";

function ScaleIn({children}){

return(

<motion.div

initial={{

scale:.8,

opacity:0

}}

animate={{

scale:1,

opacity:1

}}

transition={{

duration:.4

}}

>

{children}

</motion.div>

)

}

export default ScaleIn;