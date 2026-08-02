import { motion } from "framer-motion";

function SlideLeft({children}){

return(

<motion.div

initial={{

x:-50,

opacity:0

}}

animate={{

x:0,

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

export default SlideLeft;