import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

const Section = ({ children, className, id, ...props }) => {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={clsx('py-20 md:py-32', className)}
            {...props}
        >
            {children}
        </motion.section>
    );
};

export default Section;
