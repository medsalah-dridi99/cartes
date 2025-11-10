// React JS Flip Card with responsive layout
import { useState } from "react";
import { motion } from "framer-motion";

export default function FlipCard() {
  const [flipped, setFlipped] = useState(false);

  const styles = {
    card: {
      width: '280px',
      height: '420px',
      position: 'relative',
      cursor: 'pointer',
      transformStyle: 'preserve-3d',
      margin: '10px',
    },
    face: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: '32px',
      fontWeight: 'bold',
      borderRadius: '20px',
      backfaceVisibility: 'hidden',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)',
    },
    back: {
      background: '#1e1e2f',
      color: 'white',
    },
    front: {
      background: 'white',
      color: '#222',
      transform: 'rotateY(180deg)',
    },
  };

  return (
    <motion.div
      style={styles.card}
      onClick={() => setFlipped(!flipped)}
      animate={{ rotateY: flipped ? 180 : 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* BACK */}
      <div style={{ ...styles.face, ...styles.back }}>
        صالح الدريدي
      </div>

      {/* FRONT */}
      <div style={{ ...styles.face, ...styles.front }}>
        مرحبا بك
      </div>
    </motion.div>
  );
}