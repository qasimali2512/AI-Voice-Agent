import { motion } from "framer-motion";

function FadeIn({children}){

return(

<motion.div

initial={{

opacity:0

}}

animate={{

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

export default FadeIn;