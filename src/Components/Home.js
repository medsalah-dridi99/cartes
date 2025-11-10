import FlipCard from "./FlipCard";

const styles = {
  container: {
    display: 'flex',
    flexWrap: 'wrap',      // يسمح للكارطات تنزل لتحت إذا الشاشة صغيرة
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',            // مسافة بين الكارطات
    width: '100vw',
    minHeight: '100vh',
    padding: '20px',
    background: 'linear-gradient(135deg, #8fa6ff, #c084fc)',
  },
};

function Home() {
  return (
    <div style={styles.container}>
      <FlipCard/>
      <FlipCard />
      <FlipCard />
    </div>
  );
}


export default Home;
