import React from 'react';
import Tilt from 'react-parallax-tilt';

const TiltCard = ({ children, className = "", ...props }) => {
    return (
        <Tilt
            tiltMaxAngleX={5}
            tiltMaxAngleY={5}
            perspective={1000}
            scale={1.02}
            transitionSpeed={1500}
            gyroscope={true}
            className={className}
            {...props}
        >
            {children}
        </Tilt>
    );
};

export default TiltCard;
