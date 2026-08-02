import { motion } from "framer-motion";

function SlideUp({children}){

return(

<motion.div

initial={{

y:40,

opacity:0

}}

animate={{

y:0,

opacity:1

}}

transition={{

duration:.5

}}

>

{children}

</motion.div>

)

}

export default SlideUp;