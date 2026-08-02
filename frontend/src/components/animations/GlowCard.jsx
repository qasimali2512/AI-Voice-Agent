import { motion } from "framer-motion";

function GlowCard({children}){

return(

<motion.div

whileHover={{

scale:1.02,

boxShadow:"0 0 35px rgba(79,70,229,.45)"

}}

>

{children}

</motion.div>

)

}

export default GlowCard;